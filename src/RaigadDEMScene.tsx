import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Html } from '@react-three/drei';
import RaigadLandmarks from './RaigadLandmarks';

type Dem = {
  size:number; mpp:number; elevations:Float32Array; min:number; max:number;
  summitX:number; summitY:number; x0:number; y0:number;
  verticalScale:number;
};

async function loadRaigadDem():Promise<Dem>{
  const url=`${import.meta.env.BASE_URL}data/raigad-terrarium.b64`;
  const response=await fetch(url);
  if(!response.ok) throw new Error(`Elevation data request failed: ${response.status}`);
  const source=await response.text();
  // The checked-in asset starts with attribution comments and wraps Base64
  // across lines. atob accepts whitespace, but not the comment text.
  const encoded=source
    .split(/\r?\n/)
    .filter(line=>line.trim() && !line.trim().startsWith('//'))
    .join('')
    .replace(/\s/g,'');
  if(!encoded || !/^[A-Za-z0-9+/]*={0,2}$/.test(encoded) || encoded.length%4!==0){
    throw new Error('Elevation image data is malformed (invalid Base64 payload)');
  }
  let binary:string;
  try { binary=atob(encoded); }
  catch { throw new Error('Elevation image data is not valid Base64'); }
  if(binary.length<8 || binary.charCodeAt(0)!==0x89 || binary.slice(1,4)!=='PNG'){
    throw new Error('Elevation image data is not a valid PNG');
  }
  const bytes=new Uint8Array(binary.length);
  for(let i=0;i<binary.length;i++) bytes[i]=binary.charCodeAt(i);
  // Use the browser's regular Image decoder instead of createImageBitmap.
  // This is more compatible with mobile browsers and avoids option-specific
  // createImageBitmap failures on some Android devices.
  const objectUrl=URL.createObjectURL(new Blob([bytes],{type:'image/png'}));
  const image=new Image();
  try {
    await new Promise<void>((resolve,reject)=>{
      image.onload=()=>resolve();
      image.onerror=()=>reject(new Error('Browser could not decode the elevation PNG'));
      image.src=objectUrl;
    });
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
  const canvas=document.createElement('canvas');
  canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;
  if(!canvas.width||!canvas.height) throw new Error('Elevation PNG decoded with zero dimensions');
  const context=canvas.getContext('2d',{willReadFrequently:true});
  if(!context) throw new Error('Could not create elevation canvas');
  context.drawImage(image,0,0);
  const rgba=context.getImageData(0,0,canvas.width,canvas.height).data;
  const elevations=new Float32Array(canvas.width*canvas.height);
  let min=Infinity,max=-Infinity;
  for(let i=0;i<elevations.length;i++){
    const h=rgba[i*4]*256+rgba[i*4+1]+rgba[i*4+2]/256-32768;
    elevations[i]=h;min=Math.min(min,h);max=Math.max(max,h);
  }
  // Exact global Web-Mercator pixel origin from the source DEM metadata.
  return {size:canvas.width,mpp:9.074858,elevations,min,max,summitX:258,summitY:152,x0:2952566,y0:1880806,verticalScale:0.16};
}

/**
 * Satellite basemap crop aligned to the DEM's exact global pixel origin.
 * Zoom 15 gives ~4.5 m imagery pixels over the complete 4.06 km terrain crop.
 * The terrain mesh remains the measured elevation surface; imagery is only draped on it.
 */
async function loadSatelliteTexture(dem:Dem):Promise<THREE.CanvasTexture>{
  const zoom=15,factor=2**(zoom-14),cropSize=dem.size*factor;
  const globalX=dem.x0*factor,globalY=dem.y0*factor;
  const tileX0=Math.floor(globalX/256),tileY0=Math.floor(globalY/256);
  const offsetX=globalX-tileX0*256,offsetY=globalY-tileY0*256;
  const tileCountX=Math.ceil((offsetX+cropSize)/256),tileCountY=Math.ceil((offsetY+cropSize)/256);
  const mosaic=document.createElement('canvas');
  mosaic.width=tileCountX*256;mosaic.height=tileCountY*256;
  const ctx=mosaic.getContext('2d');
  if(!ctx) throw new Error('Satellite imagery canvas unavailable');
  const jobs:Array<Promise<void>>=[];
  for(let ty=0;ty<tileCountY;ty++)for(let tx=0;tx<tileCountX;tx++){
    jobs.push(new Promise((resolve,reject)=>{
      const img=new Image();
      img.crossOrigin='anonymous';
      img.onload=()=>{ctx.drawImage(img,tx*256,ty*256,256,256);resolve();};
      img.onerror=()=>reject(new Error(`Satellite tile unavailable at ${zoom}/${tileY0+ty}/${tileX0+tx}`));
      img.src=`https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${zoom}/${tileY0+ty}/${tileX0+tx}`;
    }));
  }
  await Promise.all(jobs);
  const crop=document.createElement('canvas');
  crop.width=cropSize;crop.height=cropSize;
  const cropCtx=crop.getContext('2d');
  if(!cropCtx) throw new Error('Satellite crop canvas unavailable');
  cropCtx.drawImage(mosaic,offsetX,offsetY,cropSize,cropSize,0,0,cropSize,cropSize);
  const texture=new THREE.CanvasTexture(crop);
  texture.colorSpace=THREE.SRGBColorSpace;
  texture.anisotropy=8;
  texture.generateMipmaps=true;
  texture.minFilter=THREE.LinearMipmapLinearFilter;
  texture.magFilter=THREE.LinearFilter;
  texture.needsUpdate=true;
  return texture;
}

function buildTerrain(dem:Dem){
  const {size,mpp,elevations,min,summitX,summitY,verticalScale}=dem;
  const positions=new Float32Array(size*size*3);
  const colors=new Float32Array(size*size*3);
  const uvs=new Float32Array(size*size*2);
  const indices=new Uint32Array((size-1)*(size-1)*6);
  const at=(x:number,y:number)=>elevations[Math.max(0,Math.min(size-1,y))*size+Math.max(0,Math.min(size-1,x))];
  for(let z=0;z<size;z++)for(let x=0;x<size;x++){
    const i=z*size+x,h=(at(x,z)-min)*verticalScale;
    positions.set([(x-summitX)*mpp,h,(z-summitY)*mpp],i*3);
    uvs.set([x/(size-1),1-z/(size-1)],i*2);
    const dx=(at(x+1,z)-at(x-1,z))/(2*mpp),dz=(at(x,z+1)-at(x,z-1))/(2*mpp);
    const slope=Math.min(1,Math.hypot(dx,dz));
    const variation=(Math.sin(x*.37+z*.19)+Math.cos(z*.23-x*.31))*.018;
    const low=new THREE.Color('#766b56'),mid=new THREE.Color('#88795f'),high=new THREE.Color('#8a806d'),basalt=new THREE.Color('#514b40');
    const heightMix=THREE.MathUtils.clamp((at(x,z)-min)/850,0,1);
    const earth=low.clone().lerp(mid,THREE.MathUtils.smoothstep(heightMix,.08,.48)).lerp(high,THREE.MathUtils.smoothstep(heightMix,.48,.95));
    const c=earth.lerp(basalt,THREE.MathUtils.smoothstep(slope,.22,.82));
    c.offsetHSL(variation*.08,variation*.12,variation*.25);
    colors.set([c.r,c.g,c.b],i*3);
    if(x<size-1&&z<size-1){
      const a=i,b=i+1,c0=i+size,d=i+size+1,k=(z*(size-1)+x)*6;
      indices.set([a,c0,b,b,c0,d],k);
    }
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.BufferAttribute(positions,3));
  geometry.setAttribute('color',new THREE.BufferAttribute(colors,3));
  geometry.setAttribute('uv',new THREE.BufferAttribute(uvs,2));
  geometry.setIndex(new THREE.BufferAttribute(indices,1));
  geometry.computeVertexNormals();
  return geometry;
}

export default function RaigadDEMScene({night,autoRotate,satelliteEnabled}:{night:boolean;autoRotate:boolean;satelliteEnabled:boolean}){
  const [dem,setDem]=useState<Dem|null>(null);
  const [imagery,setImagery]=useState<THREE.CanvasTexture|null>(null);
  const [error,setError]=useState('');
  const [imageryError,setImageryError]=useState('');
  const spin=useRef<THREE.Group>(null);
  useEffect(()=>{
    let active=true;
    loadRaigadDem().then(v=>{if(active)setDem(v)}).catch(e=>{if(active)setError(String(e))});
    return()=>{active=false};
  },[]);
  useEffect(()=>{
    if(!dem || !satelliteEnabled){
      setImagery(current=>{current?.dispose();return null;});
      setImageryError('');
      return;
    }
    let active=true;
    setImageryError('');
    loadSatelliteTexture(dem).then(t=>{if(active)setImagery(t);else t.dispose();}).catch(e=>{if(active)setImageryError(String(e))});
    return()=>{active=false;};
  },[dem,satelliteEnabled]);
  useEffect(()=>()=>{imagery?.dispose();},[imagery]);
  useFrame((_,delta)=>{if(autoRotate&&spin.current)spin.current.rotation.y+=delta*.003;});
  const terrain=useMemo(()=>dem?buildTerrain(dem):null,[dem]);
  const groundHeight=useMemo(()=>dem?(x:number,z:number)=>{
    const px=THREE.MathUtils.clamp(dem.summitX+x/dem.mpp,0,dem.size-1.001);
    const py=THREE.MathUtils.clamp(dem.summitY+z/dem.mpp,0,dem.size-1.001);
    const x0=Math.floor(px),y0=Math.floor(py),tx=px-x0,ty=py-y0;
    const at=(ix:number,iy:number)=>dem.elevations[iy*dem.size+ix];
    const a=THREE.MathUtils.lerp(at(x0,y0),at(x0+1,y0),tx);
    const b=THREE.MathUtils.lerp(at(x0,y0+1),at(x0+1,y0+1),tx);
    return (THREE.MathUtils.lerp(a,b,ty)-dem.min)*dem.verticalScale;
  }:()=>0,[dem]);
  if(error)return <Html center><div style={{color:'#fff',background:'#251b18',padding:16,borderRadius:8}}>Raigad elevation data could not load. {error}</div></Html>;
  if(!dem||!terrain)return <Html center><div style={{color:'#e9d1a6',background:'#111c2b',padding:14,borderRadius:8}}>Loading Raigad elevation surface…</div></Html>;
  return <group ref={spin}>
    <mesh geometry={terrain} receiveShadow castShadow>
      <meshStandardMaterial map={imagery||undefined} vertexColors={!imagery} roughness={1} metalness={0}/>
    </mesh>
    <RaigadLandmarks groundHeight={groundHeight}/>
    <ambientLight intensity={night?.42:.82}/>
    <directionalLight position={[-900,1600,800]} color={night?'#d8b98a':'#fff0cf'} intensity={night?.65:1.65} castShadow shadow-mapSize={[2048,2048]}/>
    <hemisphereLight args={[night?'#9b8060':'#dce7e9',night?'#17130f':'#30251b',night?.22:.48]}/>
    <Html position={[0,(dem.max-dem.min)*dem.verticalScale+45,0]} center distanceFactor={900}>
      <div className="world-label">RAIGAD · REAL TERRAIN + SATELLITE <span>4.06 KM TERRAIN EXTENT · 1 KM LOCAL SURROUNDINGS</span></div>
    </Html>
    <Html position={[-1250,(dem.max-dem.min)*dem.verticalScale+20,900]} center distanceFactor={1050}>
      <div style={{color:'#f4ead8',background:'#101a25cc',border:'1px solid #ffffff44',padding:'5px 8px',borderRadius:4,fontSize:9,letterSpacing:'.06em',whiteSpace:'nowrap'}}>
        {imagery?'SATELLITE IMAGERY LOADED':imageryError?'SATELLITE UNAVAILABLE · ELEVATION ONLY':satelliteEnabled?'LOADING SATELLITE IMAGERY…':'SATELLITE OFF · DATA SAVED'}
      </div>
    </Html>
  </group>;
}

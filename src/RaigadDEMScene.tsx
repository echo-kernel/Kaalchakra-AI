import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Html } from '@react-three/drei';

type Dem = { size:number; mpp:number; elevations:Float32Array; min:number; max:number; summitX:number; summitY:number };

async function loadRaigadDem():Promise<Dem>{
  const url=`${import.meta.env.BASE_URL}data/raigad-terrarium.b64`;
  const response=await fetch(url);
  if(!response.ok) throw new Error(`Elevation data request failed: ${response.status}`);
  const encoded=(await response.text()).trim();
  const binary=atob(encoded);
  const bytes=new Uint8Array(binary.length);
  for(let i=0;i<binary.length;i++) bytes[i]=binary.charCodeAt(i);
  const bitmap=await createImageBitmap(new Blob([bytes],{type:'image/png'}));
  const canvas=document.createElement('canvas');
  canvas.width=bitmap.width;canvas.height=bitmap.height;
  const context=canvas.getContext('2d',{willReadFrequently:true});
  if(!context) throw new Error('Could not decode elevation image');
  context.drawImage(bitmap,0,0);
  const rgba=context.getImageData(0,0,bitmap.width,bitmap.height).data;
  const elevations=new Float32Array(bitmap.width*bitmap.height);
  let min=Infinity,max=-Infinity;
  for(let i=0;i<elevations.length;i++){
    const h=rgba[i*4]*256+rgba[i*4+1]+rgba[i*4+2]/256-32768;
    elevations[i]=h;min=Math.min(min,h);max=Math.max(max,h);
  }
  return {size:bitmap.width,mpp:9.074858,elevations,min,max,summitX:258,summitY:152};
}
function buildTerrain(dem:Dem){
  const {size,mpp,elevations,min,summitX,summitY}=dem;
  const positions=new Float32Array(size*size*3);
  const colors=new Float32Array(size*size*3);
  const indices=new Uint32Array((size-1)*(size-1)*6);
  const at=(x:number,y:number)=>elevations[Math.max(0,Math.min(size-1,y))*size+Math.max(0,Math.min(size-1,x))];
  for(let z=0;z<size;z++)for(let x=0;x<size;x++){
    const i=z*size+x,h=at(x,z)-min;
    positions.set([(x-summitX)*mpp,h,(z-summitY)*mpp],i*3);
    const dx=(at(x+1,z)-at(x-1,z))/(2*mpp),dz=(at(x,z+1)-at(x,z-1))/(2*mpp);
    const slope=Math.min(1,Math.hypot(dx,dz));
    const variation=(Math.sin(x*.37+z*.19)+Math.cos(z*.23-x*.31))*.018;
    const low=new THREE.Color('#66583d'),mid=new THREE.Color('#806b4d'),high=new THREE.Color('#756b5b'),basalt=new THREE.Color('#39352f');
    const heightMix=THREE.MathUtils.clamp(h/850,0,1);
    const earth=low.clone().lerp(mid,THREE.MathUtils.smoothstep(heightMix,.08,.48)).lerp(high,THREE.MathUtils.smoothstep(heightMix,.48,.95));
    const c=earth.lerp(basalt,THREE.MathUtils.smoothstep(slope,.22,.82));
    c.offsetHSL(variation*.22,variation*.55,variation);
    colors.set([c.r,c.g,c.b],i*3);
    if(x<size-1&&z<size-1){
      const a=i,b=i+1,c0=i+size,d=i+size+1,k=(z*(size-1)+x)*6;
      indices.set([a,c0,b,b,c0,d],k);
    }
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.BufferAttribute(positions,3));
  geometry.setAttribute('color',new THREE.BufferAttribute(colors,3));
  geometry.setIndex(new THREE.BufferAttribute(indices,1));
  geometry.computeVertexNormals();
  return geometry;
}
function traceFortWall(dem:Dem){
  const {size,mpp,elevations,summitX,summitY}=dem;
  const at=(x:number,y:number)=>elevations[Math.max(0,Math.min(size-1,Math.round(y)))*size+Math.max(0,Math.min(size-1,Math.round(x)))];
  const summit=at(summitX,summitY),count=256,points:{x:number;z:number;y:number}[]=[];
  for(let k=0;k<count;k++){
    const angle=k/count*Math.PI*2,dx=Math.cos(angle),dz=Math.sin(angle);
    let r=0,last=0,miss=0;
    while(r<Math.max(size*.45,180)){
      r+=.35;
      if(at(summitX+dx*r,summitY+dz*r)>=summit-60){last=r;miss=0;}
      else if(++miss>4) break;
    }
    points.push({x:dx*last*mpp,z:dz*last*mpp,y:at(summitX+dx*last,summitY+dz*last)-dem.min});
  }
  const smooth=points.map((_,i)=>{
    const prev=points[(i+count-1)%count],cur=points[i],next=points[(i+1)%count];
    return {x:(prev.x+2*cur.x+next.x)/4,z:(prev.z+2*cur.z+next.z)/4,y:(prev.y+2*cur.y+next.y)/4};
  });
  const vertices:number[]=[],indices:number[]=[];
  for(const p of smooth){
    vertices.push(p.x,p.y+6,p.z,p.x,p.y-2,p.z);
  }
  for(let i=0;i<count;i++){
    const a=i*2,b=((i+1)%count)*2;
    indices.push(a,a+1,b,b,a+1,b+1);
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  geometry.setIndex(indices);geometry.computeVertexNormals();
  return {geometry,points:smooth};
}
function WallDetails({points}:{points:{x:number;z:number;y:number}[]}){
  const instances=useMemo(()=>{
    const count=Math.floor(points.length/5);
    const mesh=new THREE.InstancedMesh(new THREE.BoxGeometry(4.5,2.4,3.2),new THREE.MeshStandardMaterial({color:'#66513a',roughness:1}),count);
    const dummy=new THREE.Object3D();
    for(let i=0;i<count;i++){
      const p=points[i*5];dummy.position.set(p.x,p.y+7.2,p.z);
      dummy.rotation.y=Math.atan2(points[(i*5+1)%points.length].x-p.x,points[(i*5+1)%points.length].z-p.z);
      dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);
    }
    mesh.castShadow=true;mesh.receiveShadow=true;return mesh;
  },[points]);
  return <primitive object={instances}/>;
}
export default function RaigadDEMScene({night,autoRotate}:{night:boolean;autoRotate:boolean}){
  const [dem,setDem]=useState<Dem|null>(null);
  const [error,setError]=useState('');
  const spin=useRef<THREE.Group>(null);
  useEffect(()=>{let active=true;loadRaigadDem().then(v=>{if(active)setDem(v)}).catch(e=>{if(active)setError(String(e))});return()=>{active=false}},[]);
  useFrame((_,delta)=>{if(autoRotate&&spin.current)spin.current.rotation.y+=delta*.006;});
  const terrain=useMemo(()=>dem?buildTerrain(dem):null,[dem]);
  const wall=useMemo(()=>dem?traceFortWall(dem):null,[dem]);
  if(error)return <Html center><div style={{color:'#fff',background:'#251b18',padding:16,borderRadius:8}}>Raigad elevation data could not load. {error}</div></Html>;
  if(!dem||!terrain||!wall)return <Html center><div style={{color:'#e9d1a6',background:'#111c2b',padding:14,borderRadius:8}}>Loading real Raigad elevation data…</div></Html>;
  return <group ref={spin}>
    <mesh geometry={terrain} receiveShadow castShadow><meshStandardMaterial vertexColors roughness={1}/></mesh>
    <mesh geometry={wall.geometry} castShadow receiveShadow><meshStandardMaterial color="#514538" roughness={.98} side={THREE.DoubleSide}/></mesh>
    <WallDetails points={wall.points}/>
    <ambientLight intensity={night?.32:.72}/>
    <directionalLight position={[-900,1600,800]} color={night?'#d8b98a':'#fff0cf'} intensity={night?.65:1.8} castShadow shadow-mapSize={[2048,2048]}/>
    <hemisphereLight args={[night?'#9b8060':'#f0d6a6',night?'#17130f':'#30251b',night?.22:.38]}/>
    <Html position={[0,dem.max-dem.min+35,0]} center distanceFactor={800}><div className="world-label">RAIGAD · REAL ELEVATION TERRAIN <span>SRTM / TERRARIUM · ~9 M SOURCE GRID</span></div></Html>
  </group>;
}

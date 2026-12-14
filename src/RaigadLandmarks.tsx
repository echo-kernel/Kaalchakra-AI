import * as THREE from 'three';
import { Html } from '@react-three/drei';

type Props = { groundHeight:(x:number,z:number)=>number };

/**
 * Evidence-led Raigad monument study.
 * Geometry is dimensionally informed where published dimensions exist, but the
 * local placements are relational/illustrative because no georeferenced ASI
 * monument plan is available in this project. Never present these anchors as
 * survey coordinates.
 */
const basalt = new THREE.MeshStandardMaterial({color:'#514b43',roughness:0.96});
const basaltLight = new THREE.MeshStandardMaterial({color:'#71685a',roughness:0.98});
const shadowStone = new THREE.MeshStandardMaterial({color:'#282722',roughness:1});
const water = new THREE.MeshStandardMaterial({color:'#315d68',roughness:0.24,metalness:0.08});
const warmStone = new THREE.MeshStandardMaterial({color:'#887b67',roughness:0.98});

function Label({name,sub}:{name:string;sub:string}){
  return <Html position={[0,3,0]} center distanceFactor={100} style={{pointerEvents:'none'}}>
    <div style={{background:'#101923df',border:'1px solid #d8c39a88',color:'#f4ead8',padding:'5px 8px',borderRadius:3,whiteSpace:'nowrap',fontSize:10,letterSpacing:'.07em',boxShadow:'0 3px 12px #0008'}}>
      <b>{name.toUpperCase()}</b><div style={{fontSize:8,color:'#d2bd98',marginTop:2}}>{sub}</div>
    </div>
  </Html>;
}
function StoneCourse({x,z,width,depth,height=1.1,rows=3}:{x:number;z:number;width:number;depth:number;height?:number;rows?:number}){
  const blocks:JSX.Element[]=[];
  const count=Math.max(2,Math.ceil(width/2.1));
  for(let r=0;r<rows;r++)for(let i=0;i<count;i++){
    const w=width/count*(.88+((i+r)%3)*.05);
    blocks.push(<mesh key={r+'-'+i} position={[x-width/2+(i+.5)*width/count,height/rows*(r+.5),z]} castShadow receiveShadow>
      <boxGeometry args={[w,height/rows*.92,depth]}/><primitive object={r%2?basaltLight:basalt} attach="material"/>
    </mesh>);
  }
  return <group>{blocks}</group>;
}
function Bastion({x,z}:{x:number;z:number}){
  return <group position={[x,0,z]}>
    <mesh position={[0,9.5,0]} castShadow receiveShadow><cylinderGeometry args={[10.5,12,19,16]}/><primitive object={basalt} attach="material"/></mesh>
    <mesh position={[0,19,0]} castShadow><cylinderGeometry args={[11.4,10.5,1.3,16]}/><primitive object={basaltLight} attach="material"/></mesh>
    <mesh position={[0,20,0]}><cylinderGeometry args={[9.8,10.8,.8,16]}/><primitive object={basalt} attach="material"/></mesh>
    {Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return <mesh key={i} position={[Math.cos(a)*10.5,20.7,Math.sin(a)*10.5]} rotation={[0,-a,0]}><boxGeometry args={[2.2,1.2,1.6]}/><primitive object={basaltLight} attach="material"/></mesh>;})}
  </group>;
}
function MahaDarwaja(){
  return <group>
    <Bastion x={-20} z={0}/><Bastion x={20} z={0}/>
    <StoneCourse x={0} z={0} width={30} depth={5} height={12} rows={6}/>
    {/* Deep dark opening and voussoir-like arch ring. */}
    <mesh position={[0,5,2.65]}><boxGeometry args={[7.2,10,0.12]}/><primitive object={shadowStone} attach="material"/></mesh>
    {Array.from({length:11},(_,i)=>{const a=Math.PI+(i/10)*Math.PI;return <mesh key={i} position={[Math.cos(a)*4,10+Math.sin(a)*4,2.9]} rotation={[0,0,-a]}><boxGeometry args={[1.15,1.05,.9]}/><primitive object={basaltLight} attach="material"/></mesh>;})}
    <mesh position={[0,12.3,0]}><boxGeometry args={[13,1.1,7]}/><primitive object={basaltLight} attach="material"/></mesh>
    {Array.from({length:8},(_,i)=><mesh key={i} position={[0,.35+i*.42,8+i*1.25]}><boxGeometry args={[9,.55,1.6]}/><primitive object={warmStone} attach="material"/></mesh>)}
    <Label name="Maha Darwaja" sub="paired bastions · gateway study"/>
  </group>;
}
function RajSabha(){
  return <group>
    <mesh position={[0,.35,0]} receiveShadow><boxGeometry args={[67,.7,38]}/><primitive object={warmStone} attach="material"/></mesh>
    <mesh position={[0,.75,0]}><boxGeometry args={[65,.18,36]}/><primitive object={basaltLight} attach="material"/></mesh>
    {/* Low surviving perimeter and measured court proportion: 220 × 124 ft. */}
    {[-1,1].map(s=><group key={s}>
      <StoneCourse x={s*32} z={0} width={1.8} depth={38} height={1.5}/>
      <StoneCourse x={0} z={s*18} width={67} depth={1.8} height={1.5}/>
    </group>)}
    <mesh position={[0,1.05,-10]}><boxGeometry args={[5,.45,3]}/><primitive object={basalt} attach="material"/></mesh>
    <mesh position={[0,1.55,-10]}><boxGeometry args={[2.8,.55,1.8]}/><primitive object={warmStone} attach="material"/></mesh>
    <Label name="Raj Sadar / Rajsabha" sub="open audience court · 220 × 124 ft source dimension"/>
  </group>;
}
function Nagarkhana(){
  return <group>
    <StoneCourse x={0} z={0} width={18} depth={4} height={9} rows={5}/>
    <mesh position={[0,4,2.1]}><boxGeometry args={[5.5,7,.15]}/><primitive object={shadowStone} attach="material"/></mesh>
    <mesh position={[0,7.65,2.25]}><boxGeometry args={[7.5,.8,1.2]}/><primitive object={basaltLight} attach="material"/></mesh>
    <mesh position={[0,9.3,0]}><boxGeometry args={[20,1.2,7]}/><primitive object={basalt} attach="material"/></mesh>
    <Label name="Nagarkhana Darwaja" sub="court-facing ceremonial entrance"/>
  </group>;
}
function Bazaar(){
  return <group>
    {[-1,1].map((s)=> <group key={s} position={[s*10,0,0]}>
      {Array.from({length:8},(_,i)=><group key={i} position={[0,0,(i-3.5)*7]}>
        <mesh position={[0,.35,0]}><boxGeometry args={[12,.7,6]}/><primitive object={warmStone} attach="material"/></mesh>
        <StoneCourse x={0} z={-2.35} width={11} depth={.65} height={2.3} rows={2}/>
        <StoneCourse x={0} z={2.35} width={11} depth={.65} height={2.3} rows={2}/>
        <mesh position={[0,1.5,0]}><boxGeometry args={[10,.25,5]}/><primitive object={basaltLight} attach="material"/></mesh>
      </group>)}
    </group>)}
    <Label name="Bazaar Peth" sub="parallel shop ranges · reconstructed as low ruins"/>
  </group>;
}
function Jagdishwar(){
  return <group rotation={[0,-Math.PI/2,0]}>
    <mesh position={[0,.35,0]}><boxGeometry args={[24,.7,18]}/><primitive object={basalt} attach="material"/></mesh>
    <mesh position={[0,.8,0]}><boxGeometry args={[19,.2,14]}/><primitive object={warmStone} attach="material"/></mesh>
    {/* Mandapa at front, compact sanctum behind; east-facing entrance. */}
    <mesh position={[0,2.1,-3.3]}><boxGeometry args={[11,2.5,7]}/><primitive object={basaltLight} attach="material"/></mesh>
    <mesh position={[0,2.7,4.1]}><boxGeometry args={[9,3.7,7]}/><primitive object={basalt} attach="material"/></mesh>
    <mesh position={[0,4.8,4.1]}><boxGeometry args={[10,.45,8]}/><primitive object={basaltLight} attach="material"/></mesh>
    <mesh position={[0,6.4,4.1]}><cylinderGeometry args={[4.3,5.1,2.9,8]}/><primitive object={basalt} attach="material"/></mesh>
    <mesh position={[0,8.1,4.1]}><coneGeometry args={[4.4,1.2,8]}/><primitive object={basaltLight} attach="material"/></mesh>
    {[-4,0,4].map(x=><mesh key={x} position={[x,1.8,-6.2]}><cylinderGeometry args={[.48,.58,2.8,10]}/><primitive object={basaltLight} attach="material"/></mesh>)}
    <Label name="Jagdishwar Temple" sub="east-facing mandapa + sanctum study"/>
  </group>;
}
function Samadhi(){
  return <group>
    <mesh position={[0,.45,0]}><cylinderGeometry args={[6.2,6.6,.9,8]}/><primitive object={basalt} attach="material"/></mesh>
    <mesh position={[0,1.1,0]}><cylinderGeometry args={[4.6,5.1,.45,8]}/><primitive object={basaltLight} attach="material"/></mesh>
    <mesh position={[0,3.6,0]}><cylinderGeometry args={[.24,.35,4.6,8]}/><primitive object={basalt} attach="material"/></mesh>
    <mesh position={[0,6.1,0]}><sphereGeometry args={[2.4,12,8]}/><primitive object={basaltLight} attach="material"/></mesh>
    <mesh position={[0,7.7,0]}><coneGeometry args={[2.5,1.2,8]}/><primitive object={basalt} attach="material"/></mesh>
    <Label name="Chhatrapati Shivaji Maharaj Samadhi" sub="memorial form · adjacent to Jagdishwar"/>
  </group>;
}
function Tank({name,radius}:{name:string;radius:number}){
  return <group>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,.12,0]}><circleGeometry args={[radius,48]}/><primitive object={water} attach="material"/></mesh>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,.2,0]}><ringGeometry args={[radius,radius+2.3,48]}/><primitive object={basaltLight} attach="material"/></mesh>
    <mesh position={[0,-.35,0]}><cylinderGeometry args={[radius,radius+1.8,.8,48,1,true]}/><primitive object={basalt} attach="material"/></mesh>
    <Label name={name} sub="historic water feature · footprint illustrative"/>
  </group>;
}
function Hirkani(){
  return <group>
    <mesh position={[0,2,0]}><boxGeometry args={[18,4,12]}/><primitive object={basalt} attach="material"/></mesh>
    <mesh position={[0,5.5,0]}><cylinderGeometry args={[6.5,8,3,12]}/><primitive object={basaltLight} attach="material"/></mesh>
    <mesh position={[0,7.2,0]}><cylinderGeometry args={[7,7,.5,12]}/><primitive object={basalt} attach="material"/></mesh>
    <Label name="Hirkani Buruj" sub="cliff-edge bastion · placement indicative"/>
  </group>;
}

export default function RaigadLandmarks({groundHeight}:Props){
  // Relative anchors encode published relationships, not surveyed coordinates.
  const y=(x:number,z:number)=>groundHeight(x,z)+.5;
  return <group>
    <group position={[-230,y(-230,250),250]}><MahaDarwaja/></group>
    <group position={[-25,y(-25,-10),-10]}><RajSabha/></group>
    <group position={[9,y(9,-10),-10]}><Nagarkhana/></group>
    <group position={[-125,y(-125,-125),-125]}><Bazaar/></group>
    <group position={[155,y(155,-115),-115]}><Jagdishwar/></group>
    <group position={[190,y(190,-105),-105]}><Samadhi/></group>
    <group position={[-165,y(-165,180),180]}><Tank name="Ganga Sagar Tank" radius={29}/></group>
    <group position={[-205,y(-205,120),120]}><Tank name="Hatti Tank" radius={17}/></group>
    <group position={[280,y(280,90),90]}><Hirkani/></group>
    <Html position={[0,105,0]} center distanceFactor={420}>
      <div style={{background:'#111b26e8',border:'1px solid #d4bd8d88',padding:'7px 10px',color:'#f1e4c9',fontSize:10,letterSpacing:'.08em',whiteSpace:'nowrap'}}>
        MONUMENT STUDY LAYER <span style={{color:'#d5b57a'}}>· APPROXIMATE RELATIVE PLACEMENT</span>
      </div>
    </Html>
  </group>;
}

import { useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Html } from '@react-three/drei';
import * as THREE from 'three';
import RaigadDEMScene from './RaigadDEMScene';
import { Activity, BookOpen, Camera, Clock3, Compass, Eye, EyeOff, Layers3, MapPin, Moon, Play, RotateCcw, Sun, Volume2 } from 'lucide-react';

type Era = { year:number; name:string; summary:string; status:string };
const eras:Era[] = [
  {year:600,name:'Early institutional growth · c. 600 CE',summary:'An interpretive view of the expanding monastic complex. Nalanda developed over many centuries; this is not a precise dated phase model.',status:'Evidence-informed study'},
  {year:800,name:'Mature Mahavihara · c. 800 CE',summary:'The scene uses documented site characteristics: quadrangular viharas with central courts, a north–south organizing axis, stupas, chaityas and shrines. Exact placement and lost elevations remain interpretive.',status:'Evidence-informed reconstruction'},
  {year:1100,name:'Later Pala period · c. 1100 CE',summary:'A late-period visual study. The archaeological site preserves multiple construction phases; this scene does not claim to reproduce a single excavated phase exactly.',status:'Interpretive reconstruction'}
];

const brick = '#9b6040';
const brickLight = '#c18a5d';
const sandstone = '#d0ae7b';

function Material({color,roughness=0.94}:{color:string;roughness?:number}) {
  return <meshStandardMaterial color={color} roughness={roughness}/>;
}
function Tree({x,z,scale=1}:{x:number;z:number;scale?:number}) {
  return <group position={[x,0,z]} scale={scale}>
    <mesh position={[0,1.05,0]} castShadow><cylinderGeometry args={[.13,.22,2.1,8]}/><Material color="#60412e"/></mesh>
    {[[-.35,2.15,0,.9],[.35,2.35,.12,.82],[0,2.8,-.12,1.05],[0,3.35,.05,.72]].map(([a,b,c,d],i)=><mesh key={i} position={[a,b,c]} castShadow><icosahedronGeometry args={[d,1]}/><Material color={i%2?'#426447':'#56764d'}/></mesh>)}
  </group>;
}
function Column({x,z,height=2.25}:{x:number;z:number;height?:number}) {
  return <group position={[x,0,z]}>
    <mesh position={[0,.12,0]}><boxGeometry args={[.55,.24,.55]}/><Material color={brickLight}/></mesh>
    <mesh position={[0,height/2+.22,0]} castShadow><cylinderGeometry args={[.16,.2,height,12]}/><Material color="#bd9168"/></mesh>
    <mesh position={[0,height+.28,0]}><boxGeometry args={[.64,.2,.64]}/><Material color={sandstone}/></mesh>
  </group>;
}
function CellBlock({x,z,rotation=0}:{x:number;z:number;rotation?:number}) {
  // Schematic four-sided monastic range: small cells face a shared open court.
  const doors = [-2.55,-1.55,-.55,.55,1.55,2.55];
  return <group position={[x,0,z]} rotation={[0,rotation,0]}>
    <mesh position={[0,.12,0]} receiveShadow><boxGeometry args={[9.4,.24,9.1]}/><Material color="#9b795b"/></mesh>
    <mesh position={[0,.27,0]}><boxGeometry args={[8.9,.12,8.6]}/><Material color="#d0ad82"/></mesh>
    {[-1,1].map(side=><group key={side}>
      <mesh position={[side*3.92,1.25,0]} castShadow receiveShadow><boxGeometry args={[1.05,2.35,8.45]}/><Material color={brick}/></mesh>
      <mesh position={[0,1.25,side*3.72]} castShadow receiveShadow><boxGeometry args={[6.9,2.35,1.05]}/><Material color={brick}/></mesh>
      <mesh position={[side*3.92,2.48,0]}><boxGeometry args={[1.28,.2,8.7]}/><Material color={brickLight}/></mesh>
      <mesh position={[0,2.48,side*3.72]}><boxGeometry args={[7.2,.2,1.28]}/><Material color={brickLight}/></mesh>
      {doors.map((p,i)=><group key={i}>
        <mesh position={[side*3.37,.92,p]}><boxGeometry args={[.045,1.48,.62]}/><Material color="#392b25"/></mesh>
        <mesh position={[p,.92,side*3.17]}><boxGeometry args={[.62,1.48,.045]}/><Material color="#392b25"/></mesh>
        <mesh position={[side*3.34,1.72,p]}><boxGeometry args={[.18,.13,.82]}/><Material color={sandstone}/></mesh>
        <mesh position={[p,1.72,side*3.14]}><boxGeometry args={[.82,.13,.18]}/><Material color={sandstone}/></mesh>
      </group>)}
      {[-2.8,-1.4,0,1.4,2.8].map((p,i)=><Column key={i} x={side*3.05} z={p} height={2.05}/>)}
    </group>)}
    {[-3.2,-1.6,0,1.6,3.2].map((p,i)=><mesh key={i} position={[p,.23,0]}><boxGeometry args={[.035,.025,6.6]}/><Material color="#8e6d50"/></mesh>)}
    <mesh position={[0,2.65,0]}><boxGeometry args={[9.25,.16,8.95]}/><Material color="#c28b60"/></mesh>
    {[-1,1].map(side=><mesh key={side} position={[side*3.92,2.79,0]}><boxGeometry args={[1.38,.22,9.15]}/><Material color="#d3a879"/></mesh>)}
    {[-1,1].map(side=><mesh key={side} position={[0,2.79,side*3.72]}><boxGeometry args={[7.55,.22,1.38]}/><Material color="#d3a879"/></mesh>)}
    <mesh position={[0,.18,0]}><boxGeometry args={[5.9,.08,5.9]}/><Material color="#b99a76"/></mesh>
    <mesh position={[0,.235,0]}><cylinderGeometry args={[.65,.72,.08,20]}/><Material color="#8b684b"/></mesh>
    <mesh position={[0,.38,0]}><cylinderGeometry args={[.42,.5,.22,20]}/><Material color="#c2a17a"/></mesh>
  </group>;
}
function Vihara({x,z,rotation=0}:{x:number;z:number;rotation?:number}) {
  return <group position={[x,0,z]} rotation={[0,rotation,0]}>
    <mesh position={[0,.14,0]} castShadow><boxGeometry args={[10.8,.28,10.4]}/><Material color="#b18a65"/></mesh>
    <mesh position={[0,.29,0]}><boxGeometry args={[10.2,.12,9.8]}/><Material color="#d3b38a"/></mesh>
    <CellBlock x={0} z={0}/>
    {/* Entry stair and ceremonial threshold on the south-facing side. */}
    {[0,1,2].map(i=><mesh key={i} position={[0,.12+i*.16,5.15+i*.42]} castShadow><boxGeometry args={[2.6,.22,.48]}/><Material color="#b68b63"/></mesh>)}
    <mesh position={[0,1.1,4.38]}><boxGeometry args={[1.35,1.75,.16]}/><Material color="#4b3028"/></mesh>
    <mesh position={[0,2.02,4.38]}><boxGeometry args={[1.75,.18,.38]}/><Material color={sandstone}/></mesh>
    {[-4.2,4.2].map((p,i)=><group key={i} position={[p,0,4.25]}>
      <mesh position={[0,1.12,0]} castShadow><boxGeometry args={[.22,2.25,.22]}/><Material color="#c59b70"/></mesh>
      <mesh position={[0,2.28,0]}><boxGeometry args={[.75,.18,.75]}/><Material color={sandstone}/></mesh>
    </group>)}
  </group>;
}
function MiniStupa({x,z,scale=1}:{x:number;z:number;scale?:number}) {
  return <group position={[x,0,z]} scale={scale}>
    <mesh position={[0,.18,0]} castShadow><boxGeometry args={[1.7,.36,1.7]}/><Material color="#b87d55"/></mesh>
    <mesh position={[0,.48,0]}><cylinderGeometry args={[.7,.88,.28,16]}/><Material color="#d2a879"/></mesh>
    <mesh position={[0,1.03,0]} castShadow><sphereGeometry args={[.66,20,14]}/><Material color="#d4b183"/></mesh>
    <mesh position={[0,1.67,0]}><cylinderGeometry args={[.1,.16,.72,10]}/><Material color="#a87951"/></mesh>
    <mesh position={[0,2.12,0]}><coneGeometry args={[.27,.42,8]}/><Material color="#d9b77e"/></mesh>
  </group>;
}
function GreatChaitya({x,z,scale=1}:{x:number;z:number;scale?:number}) {
  return <group position={[x,0,z]} scale={scale}>
    <mesh position={[0,.35,0]} castShadow><boxGeometry args={[7,.7,7]}/><Material color="#a86e4b"/></mesh>
    <mesh position={[0,.82,0]}><boxGeometry args={[6.4,.24,6.4]}/><Material color="#d1a879"/></mesh>
    <mesh position={[0,1.7,0]} castShadow><cylinderGeometry args={[2.35,2.8,1.55,8]}/><Material color="#b87953"/></mesh>
    <mesh position={[0,3.25,0]} castShadow><sphereGeometry args={[2.05,24,16]}/><Material color="#d0a16c"/></mesh>
    <mesh position={[0,4.8,0]}><cylinderGeometry args={[.24,.36,1.1,10]}/><Material color="#a16d49"/></mesh>
    <mesh position={[0,5.42,0]}><coneGeometry args={[.58,.65,8]}/><Material color="#d6b17e"/></mesh>
    {Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return <mesh key={i} position={[Math.cos(a)*2.42,1.65,Math.sin(a)*2.42]} rotation={[0,-a,0]}><boxGeometry args={[.62,.78,.16]}/><Material color="#704637"/></mesh>;})}
  </group>;
}
function Temple({x,z,scale=1}:{x:number;z:number;scale?:number}) {
  return <group position={[x,0,z]} scale={scale}>
    <mesh position={[0,.28,0]} castShadow><boxGeometry args={[6,.56,6]}/><Material color="#a96e4b"/></mesh>
    <mesh position={[0,.72,0]}><boxGeometry args={[5.5,.18,5.5]}/><Material color="#d0a675"/></mesh>
    <mesh position={[0,1.55,0]} castShadow><boxGeometry args={[4.6,1.5,4.6]}/><Material color="#b87952"/></mesh>
    <mesh position={[0,2.38,0]}><boxGeometry args={[5.1,.18,5.1]}/><Material color="#d3ab79"/></mesh>
    <mesh position={[0,2.85,0]} castShadow><coneGeometry args={[2.35,1.0,4]}/><Material color="#8e5a40"/></mesh>
    <mesh position={[0,3.42,0]}><boxGeometry args={[1.2,.16,1.2]}/><Material color="#d6b17e"/></mesh>
    {[-1.5,0,1.5].map((p,i)=><mesh key={i} position={[p,1.1,2.32]}><boxGeometry args={[.55,.9,.12]}/><Material color="#51352b"/></mesh>)}
  </group>;
}
function Site({year,showBuildings,showTrees,showGround,showWater,night,autoRotate}:{year:number;showBuildings:boolean;showTrees:boolean;showGround:boolean;showWater:boolean;night:boolean;autoRotate:boolean}) {
  const spin=useMemo(()=>new THREE.Group(),[]);
  const trees=useMemo(()=>Array.from({length:44},(_,i)=>({x:Math.cos(i*2.399)* (17+(i%4)*2),z:Math.sin(i*2.399)*(15+(i%5)*2),s:.72+(i%4)*.12})),[]);
  useFrame((_,delta)=>{if(autoRotate) spin.rotation.y+=delta*.025;});
  const late=year>=1000;
  return <group>
    <primitive object={spin}>
      {showGround && <>
        <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.28,0]} receiveShadow><planeGeometry args={[120,120]}/><Material color={night?'#26352e':'#657653'}/></mesh>
        <mesh position={[0,-.04,0]} receiveShadow><boxGeometry args={[42,.42,48]}/><Material color="#a98b69"/></mesh>
        <mesh position={[0,.18,0]}><boxGeometry args={[36,.12,43]}/><Material color="#c5a77d"/></mesh>
        <mesh position={[0,.255,0]}><boxGeometry args={[2.2,.025,42]}/><Material color="#80694f"/></mesh>
        {[-10,-6,6,10].map(x=><mesh key={x} position={[x,.24,0]}><boxGeometry args={[.16,.035,42]}/><Material color="#8c7355"/></mesh>)}
        {[-17,-13,13,17].map(x=><mesh key={x} position={[x,-.02,0]}><boxGeometry args={[.22,.16,44]}/><Material color="#8e6e50"/></mesh>)}
      </>}
      {showBuildings && <>
        {/* North–south axis with monastery courts to the east and sacred structures to the west. */}
        {[-17,-11,-5,1,7,13,19].map((z)=><Vihara key={z} x={8.2} z={z} rotation={0}/>)}
        {[-15,-7,1,9,17].map((z,i)=><Temple key={z} x={-10.5} z={z} scale={i===2?1.12:.82}/>)}
        <GreatChaitya x={-10.5} z={-22} scale={late?1.08:1}/>
        <GreatChaitya x={-10.5} z={23} scale={.72}/>
        <MiniStupa x={-5} z={-7} scale={.75}/><MiniStupa x={-5} z={-2} scale={.55}/>
        <MiniStupa x={-5} z={6} scale={.7}/><MiniStupa x={-5} z={11} scale={.52}/>
        <MiniStupa x={-15} z={-5} scale={.48}/><MiniStupa x={-15} z={7} scale={.5}/>
        {[-16,-12,-8,-4,0,4,8,12,16].map((z,i)=><mesh key={z} position={[-1.3,.38,z]} castShadow><boxGeometry args={[.35,.72,.35]}/><Material color="#b17d55"/></mesh>)}
        {/* Small satellite shrines, paved processional court and low boundary markers. */}
        {[-19,-14,14,19].map((z,i)=><group key={z} position={[17,.0,z]}>
          <mesh position={[0,.22,0]} castShadow><boxGeometry args={[2.1,.44,2.1]}/><Material color="#a97551"/></mesh>
          <mesh position={[0,.82,0]}><cylinderGeometry args={[.65,.82,.78,10]}/><Material color="#c18c62"/></mesh>
          <mesh position={[0,1.42,0]}><coneGeometry args={[.55,.55,8]}/><Material color="#d0a878"/></mesh>
        </group>)}
        {Array.from({length:18},(_,i)=><mesh key={i} position={[-19+i*2.15,.31,27]} castShadow><boxGeometry args={[.55,.62,.55]}/><Material color="#b17d55"/></mesh>)}
        {[-22,-18,-14,-10,-6,-2,2,6,10,14,18,22].map((z,i)=><mesh key={z} position={[2,.29,z]}><boxGeometry args={[.045,.025,.9]}/><Material color="#8c6c4f"/></mesh>)}
        <mesh position={[8,.38,21]}><boxGeometry args={[10,.7,1]}/><Material color="#ad7954"/></mesh>
      </>}
      {showTrees && trees.map((p,i)=><Tree key={i} x={p.x} z={p.z} scale={p.s}/>)}
      {showWater && <group position={[22,-.05,-18]}><mesh rotation={[-Math.PI/2,0,0]}><circleGeometry args={[5,48]}/><meshStandardMaterial color="#426f7c" roughness={.22} metalness={.16}/></mesh><mesh rotation={[-Math.PI/2,0,0]} position={[0,.02,0]}><ringGeometry args={[4.65,4.82,48]}/><Material color="#a9c6bb"/></mesh></group>}
      <Html position={[0,8,0]} center distanceFactor={19}><div className="world-label">NALANDA · {year} CE <span>RECONSTRUCTION STUDY</span></div></Html>
    </primitive>
    <ambientLight intensity={night?.28:.72}/>
    <directionalLight position={[16,25,12]} intensity={night?.65:2.15} castShadow shadow-mapSize={[2048,2048]}/>
    <pointLight position={[-12,8,-12]} intensity={night?22:2.2} color={night?'#91b8e7':'#ffd7a2'} distance={50}/>
  </group>;
}

type FortInfo={name:string;district:string;summary:string;feature:string};
const forts:FortInfo[]=[{name:'Raigad',district:'Raigad · Maharashtra',summary:'Hill-fort capital associated with Chhatrapati Shivaji Maharaj. The terrain is elevation-derived; named monument forms are evidence-led studies with approximate relative placement, not survey-positioned models.',feature:'Mahadarwaja · royal precinct · elevated plateau'},{name:'Rajgad',district:'Pune · Maharashtra',summary:'Major hill fort associated with Shivaji Maharaj’s state-building period. Multiple fortified ridges are simplified here.',feature:'Padmavati machi · Sanjivani machi · Balekilla'},{name:'Pratapgad',district:'Satara · Maharashtra',summary:'Sahyadri hill fort associated with the 1659 encounter between Shivaji Maharaj and Afzal Khan. Terrain and plan are schematic.',feature:'Upper fort · lower fort · Bhavani temple precinct'},{name:'Sinhagad',district:'Pune · Maharashtra',summary:'Historic Sahyadri hill fort associated with the 1670 campaign led by Tanaji Malusare. This is a schematic landscape study.',feature:'Fortification line · gateways · plateau buildings'}];
function RaigadScene({night,autoRotate}:{night:boolean;autoRotate:boolean}) {
  return <RaigadDEMScene night={night} autoRotate={autoRotate}/>;
}
function FortScene({fortIndex,night,autoRotate}:{fortIndex:number;night:boolean;autoRotate:boolean}){
  if(fortIndex===0)return <RaigadScene night={night} autoRotate={autoRotate}/>;
  const spin=useMemo(()=>new THREE.Group(),[]);const f=forts[fortIndex];useFrame((_,d)=>{if(autoRotate)spin.rotation.y+=d*.015;});
  return <group><primitive object={spin}><mesh rotation={[-Math.PI/2,0,0]} position={[0,-.5,0]} receiveShadow><planeGeometry args={[130,130]}/><meshStandardMaterial color={night?'#1c2927':'#52694e'}/></mesh><mesh position={[0,1,0]} scale={[1.7,1,1.45]} castShadow><dodecahedronGeometry args={[9,2]}/><meshStandardMaterial color="#655f51" roughness={1}/></mesh><mesh position={[0,4.1,0]} scale={[1.25,.5,1.1]} castShadow><dodecahedronGeometry args={[8,1]}/><meshStandardMaterial color="#77705c" roughness={1}/></mesh><mesh position={[0,6,0]}><cylinderGeometry args={[13,15,1.2,14]}/><meshStandardMaterial color="#82775f"/></mesh>{Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return <group key={i} position={[Math.cos(a)*11.8,6.8,Math.sin(a)*11.8]} rotation={[0,-a,0]}><mesh castShadow><boxGeometry args={[7.3,1.8,.9]}/><meshStandardMaterial color="#77766a"/></mesh>{[-2.6,-1.3,0,1.3,2.6].map((v,j)=><mesh key={j} position={[v,1.08,0]}><boxGeometry args={[.55,.4,1.05]}/><meshStandardMaterial color="#99917c"/></mesh>)}</group>;})}{[-1,1].map(side=><group key={side} position={[side*11.8,6.8,0]}><mesh position={[0,.5,0]}><cylinderGeometry args={[2.2,2.5,2.3,12]}/><meshStandardMaterial color="#77766a"/></mesh><mesh position={[0,1.75,0]}><cylinderGeometry args={[2.2,2.2,.2,12]}/><meshStandardMaterial color="#9a927b"/></mesh></group>)}<group position={[0,6.8,12.3]}><mesh position={[0,1.3,0]}><boxGeometry args={[5.4,3,1.4]}/><meshStandardMaterial color="#777467"/></mesh><mesh position={[0,1,.8]}><boxGeometry args={[1.5,2,.1]}/><meshStandardMaterial color="#302e29"/></mesh></group>{[-5,0,5].map((x,i)=><group key={x} position={[x,6.8,-2+(i%2)*4]}><mesh position={[0,.5,0]}><boxGeometry args={[3.6,.8,3.1]}/><meshStandardMaterial color="#9a8b70"/></mesh><mesh position={[0,1.5,0]}><boxGeometry args={[3,1.2,2.5]}/><meshStandardMaterial color="#9c7957"/></mesh><mesh position={[0,2.3,0]}><coneGeometry args={[2.2,1,4]}/><meshStandardMaterial color="#514b3e"/></mesh></group>)}<mesh position={[-7,6.9,5]}><boxGeometry args={[3.4,.15,2.8]}/><meshStandardMaterial color="#3d7881"/></mesh>{Array.from({length:30},(_,i)=>{const a=i*2.399,r=18+(i%5)*3;return <Tree key={i} x={Math.cos(a)*r} z={Math.sin(a)*r} scale={.65+(i%4)*.12}/>})}<Html position={[0,14,0]} center distanceFactor={20}><div className="world-label">{f.name.toUpperCase()} FORT · SAHYADRI <span>HISTORICAL STUDY</span></div></Html></primitive><ambientLight intensity={night?.3:.8}/><directionalLight position={[16,28,12]} intensity={night?.7:2} castShadow shadow-mapSize={[2048,2048]}/></group>;
}
export default function App() {
  const [eraIndex,setEraIndex]=useState(1);
  const [fortMode,setFortMode]=useState(false);
  const [fortIndex,setFortIndex]=useState(0);
  const [night,setNight]=useState(false);
  const [autoRotate,setAutoRotate]=useState(false);
  const [showBuildings,setShowBuildings]=useState(true);
  const [showTrees,setShowTrees]=useState(true);
  const [showGround,setShowGround]=useState(true);
  const [showWater,setShowWater]=useState(true);
  const [resetKey,setResetKey]=useState(0);
  const [cinema,setCinema]=useState(false);
  const era=eras[eraIndex];
  const fort=forts[fortIndex];
  const layers=[{name:'Architecture',value:showBuildings,set:setShowBuildings},{name:'Vegetation',value:showTrees,set:setShowTrees},{name:'Terrain & axis',value:showGround,set:setShowGround},{name:'Water features',value:showWater,set:setShowWater}];
  return <main className="app-shell">
    <header className="topbar">
      <div className="brand"><div className="brand-mark">क</div><div><strong>KAALCHAKRA <span>AI</span></strong><small>HISTORICAL WORLD ENGINE</small></div></div>
      <div className="top-actions"><span className="status-dot"/> DEVELOPMENT BUILD <span className="region">INDIA PILOT</span></div>
    </header>
    <section className="hero">
      <div><div className="eyebrow"><Activity size={14}/> AN INTERACTIVE AI TIME MACHINE</div><h1>Walk through<br/><em>lost worlds.</em></h1><p>{fortMode?'Explore the Sahyadri hill forts associated with Chhatrapati Shivaji Maharaj. Raigad now combines elevation and satellite terrain with 3D studies of its principal gates, court, market, temple, memorial and water features. Monument anchors remain approximate pending a georeferenced ASI plan.':'Explore an evidence-informed Nalanda site study. Orbit the environment, inspect architectural layers and move through broad historical periods.'}</p></div>
      <div className="hero-meta"><div><small>ACTIVE EXPERIENCE</small><strong><MapPin size={15}/> {fortMode?fort.name+' Fort · '+fort.district:'Nalanda, Bihar · India'}</strong></div><div><small>TIME PERIOD</small><strong><Clock3 size={15}/> {era.year} CE · approximate</strong></div></div>
    </section>
    <nav className="site-selector"><span>HISTORICAL WORLDS</span><button className={!fortMode?'chosen':''} onClick={()=>setFortMode(false)}>Nalanda</button><button className={fortMode?'chosen':''} onClick={()=>setFortMode(true)}>Shivaji Maharaj’s Forts</button>{fortMode&&<select aria-label="Choose fort" value={fortIndex} onChange={e=>setFortIndex(Number(e.target.value))}>{forts.map((f,i)=><option key={f.name} value={i}>{f.name} Fort</option>)}</select>}</nav>
    <section className="workspace">
      <div className="viewer">
        <div className="viewer-head"><div><span className="live-indicator"/> 3D HISTORICAL ENVIRONMENT <small>INTERACTIVE SITE STUDY</small></div><div className="view-tools"><button className={!cinema?'active':''} onClick={()=>setCinema(false)}><Compass size={15}/> Explore</button><button className={cinema?'active':''} onClick={()=>setCinema(true)}><Camera size={15}/> Cinema</button></div></div>
        <div className="canvas-wrap">
          <Canvas key={resetKey} shadows gl={{antialias:true,powerPreference:"high-performance",toneMapping:THREE.ACESFilmicToneMapping}} camera={{position:fortMode&&fortIndex===0?[2400,1600,2800]:[38,30,43],fov:fortMode&&fortIndex===0?42:38,near:0.1,far:16000}} dpr={[1,1.6]}>
            <color attach="background" args={[night?'#0a1423':'#182535']}/><fog attach="fog" args={[night?'#0a1423':'#182535',fortMode&&fortIndex===0?5200:42,fortMode&&fortIndex===0?11500:105]}/>
            {fortMode?<FortScene fortIndex={fortIndex} night={night} autoRotate={autoRotate}/>:<Site year={era.year} showBuildings={showBuildings} showTrees={showTrees} showGround={showGround} showWater={showWater} night={night} autoRotate={autoRotate}/>}
            <Environment preset={night?'night':'sunset'}/>
            <OrbitControls makeDefault target={fortMode&&fortIndex===0?[0,680,0]:[0,0,0]} minDistance={fortMode&&fortIndex===0?180:12} maxDistance={fortMode&&fortIndex===0?9000:82} maxPolarAngle={Math.PI/2.04} enableDamping/>
          </Canvas>
          <div className="canvas-hint">DRAG TO ORBIT · SCROLL TO ZOOM · TWO-FINGER PAN</div><div className="canvas-stamp">SITE STUDY <span>REAL SATELLITE + ELEVATION</span></div>
          {cinema && <div className="cinema-overlay"><span><Camera size={15}/> CINEMA FRAMING MODE</span><b>Compose your camera angle</b><small>Video rendering is not connected yet.</small></div>}
        </div>
        <div className="viewer-footer"><span><MapPin size={14}/> {fortMode?(fortIndex===0?'Raigad · terrain + landmark studies · 1 km surroundings':fort.name+' Fort · schematic study'):'Nalanda Mahavihara · schematic reconstruction'}</span><span>4.06 KM TERRAIN CROP · SATELLITE SOURCE ATTRIBUTED</span></div>
        <div className="scene-toolbar"><button onClick={()=>setAutoRotate(!autoRotate)} className={autoRotate?'selected':''}><RotateCcw size={14}/> {autoRotate?'Stop rotation':'Auto rotate'}</button><button onClick={()=>setNight(!night)}>{night?<Sun size={14}/>:<Moon size={14}/>} {night?'Day lighting':'Night lighting'}</button><button onClick={()=>setResetKey(k=>k+1)}><Compass size={14}/> Reset camera</button></div>
      </div>
      <aside className="side-panel">
        <div className="panel-title">{fortMode?'FORT FIELD GUIDE':'TIME MACHINE'} <span>{fortMode?'MAHARASHTRA':'01 / 03'}</span></div>
        {fortMode?<div className="year-display"><small>{fort.district.toUpperCase()}</small><strong style={{fontSize:29}}>{fort.name} <i>FORT</i></strong><p>Maratha hill-fort heritage</p><div className="fort-feature"><b>FEATURES</b><span>{fort.feature}</span></div></div>:<><div className="year-display"><small>SELECT HISTORICAL PERIOD</small><strong>{era.year} <i>CE</i></strong><p>{era.name}</p></div><input aria-label="Historical era" type="range" min="0" max="2" step="1" value={eraIndex} onChange={e=>setEraIndex(Number(e.target.value))}/><div className="range-labels"><span>600 CE</span><span>800 CE</span><span>1100 CE</span></div></>}
        <div className="divider"/>
        <div className="panel-title"><span className="title-icon"><Layers3 size={13}/> SCENE LAYERS</span><span>TOGGLE</span></div>
        <div className="layer-list">{layers.map(layer=><button key={layer.name} onClick={()=>layer.set(!layer.value)}><span>{layer.value?<Eye size={14}/>:<EyeOff size={14}/>} {layer.name}</span><i className={layer.value?'switch on':'switch'}/></button>)}</div>
        <div className="divider"/>
        <div className="panel-title">HISTORICAL INTEGRITY</div>
        <div className="confidence"><BookOpen size={16}/><div><b>{fortMode?'Evidence-informed fort study':era.status}</b><small>{fortMode?'Raigad uses SRTM-derived relief and satellite imagery. Named monuments have individually modelled forms, but their relative anchors are illustrative—not surveyed footprints. No invented perimeter wall is shown.':'Documented site typologies; interpretive placement and elevations.'}</small></div></div>
        <p className="description">{fortMode?fort.summary:era.summary}</p>
        <div className="source-note"><b>{fortMode?'Research basis · Maharashtra fort heritage':'Research basis · UNESCO / ASI'}</b><span>{fortMode?'The 4.06 × 4.06 km terrain crop includes the 1 km local surroundings. Landmark studies include the paired-bastion Maha Darwaja, 220 × 124 ft Rajsabha court, Nagarkhana entrance, parallel Bazaar Peth ranges, east-facing Jagdishwar temple, adjacent Samadhi, Hatti and Ganga Sagar tanks, and Hirkani bastion. Forms follow Maharashtra Government and PIB descriptions; positions are approximate because published georeferenced monument plans are not yet integrated. Satellite: Esri, Maxar, Earthstar Geographics and the GIS User Community. Elevation: Terrarium / SRTM (~30 m source resolution).':'Quadrangular viharas, central courtyards, axial site planning, stupas and chaityas are documented. Lost structures and exact phase-by-phase placement are not invented as facts.'}</span></div>
        <button className="primary-btn" onClick={()=>setCinema(!cinema)}><Play size={15} fill="currentColor"/> {cinema?'Return to exploration':'Prepare cinema view'}</button>
        <div className="small-note"><Volume2 size={12}/> Narration, camera-path recording and MP4 export are not active yet.</div>
      </aside>
    </section>
    <section className="roadmap"><div><div className="eyebrow">KAALCHAKRA DEVELOPMENT</div><h2>From archaeological evidence to explorable history.</h2></div><div className="roadmap-grid">
      <article><span>01</span><b>Evidence-led Nalanda scene</b><p>Site typologies, axial arrangement and explicit reconstruction confidence.</p><small className="tag current">IN PROGRESS</small></article>
      <article><span>02</span><b>Measured 3D assets</b><p>Model excavated structures from published plans, elevations and conservation records.</p><small className="tag">NEXT MILESTONE</small></article>
      <article><span>03</span><b>Time Cinema renderer</b><p>Camera paths, narration, transitions and downloadable video output.</p><small className="tag">PLANNED</small></article>
      <article><span>04</span><b>Global history atlas</b><p>Connect verified historical sites and eras across civilizations.</p><small className="tag">FUTURE</small></article>
    </div></section>
    <footer><span>KAALCHAKRA AI · ADVANCED PROTOTYPE</span><span>Evidence-informed does not mean exact. Consult linked source records for every factual claim.</span></footer>
  </main>;
}

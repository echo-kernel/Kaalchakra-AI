import { useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Html } from '@react-three/drei';
import * as THREE from 'three';
import { Activity, BookOpen, Camera, Clock3, Compass, Eye, EyeOff, Layers3, MapPin, Moon, Play, RotateCcw, Sun, Volume2 } from 'lucide-react';

type Era = { year:number; name:string; summary:string; status:string };
const eras:Era[] = [
  {year:400,name:'Early learning-centre period',summary:'A conceptual view of the early monastic-learning landscape. Building forms and site layout are not asserted as exact.',status:'Interpretive reconstruction'},
  {year:800,name:'Nalanda Mahavihara · c. 800 CE',summary:'Nalanda was a major Buddhist monastic and learning complex. The courtyard-and-vihara arrangement here is a visual study, not a surveyed archaeological plan.',status:'Evidence-informed concept'},
  {year:1200,name:'Late medieval period · c. 1200 CE',summary:'A late-period interpretive scene. Individual structures, materials and daily activities require further source-by-source verification.',status:'Interpretive reconstruction'}
];

function Tree({x,z}:{x:number;z:number}) {
  return <group position={[x,0,z]}>
    <mesh position={[0,.8,0]} castShadow><cylinderGeometry args={[.12,.2,1.6,7]}/><meshStandardMaterial color="#6e4930"/></mesh>
    <mesh position={[0,2,0]} castShadow><icosahedronGeometry args={[1.05,1]}/><meshStandardMaterial color="#456b4b" roughness={1}/></mesh>
    <mesh position={[-.35,1.75,.18]} castShadow><icosahedronGeometry args={[.62,1]}/><meshStandardMaterial color="#587d50" roughness={1}/></mesh>
  </group>;
}
function Vihara({x,z,rotation=0}:{x:number;z:number;rotation?:number}) {
  return <group position={[x,0,z]} rotation={[0,rotation,0]}>
    <mesh position={[0,.62,0]} castShadow receiveShadow><boxGeometry args={[4.2,1.24,3.3]}/><meshStandardMaterial color="#a66f48" roughness={.94}/></mesh>
    <mesh position={[0,1.42,0]} castShadow><boxGeometry args={[4.35,.28,3.45]}/><meshStandardMaterial color="#d0a16c" roughness={.9}/></mesh>
    {[-1.35,-.45,.45,1.35].map((p,i)=><group key={i} position={[p,.3,1.68]}>
      <mesh position={[0,.55,0]}><boxGeometry args={[.48,1.1,.08]}/><meshStandardMaterial color="#493329"/></mesh>
      <mesh position={[0,1.12,0]}><boxGeometry args={[.66,.12,.18]}/><meshStandardMaterial color="#d8b27c"/></mesh>
    </group>)}
    <mesh position={[0,1.7,-.15]} castShadow><boxGeometry args={[4.15,.18,3.35]}/><meshStandardMaterial color="#815035"/></mesh>
  </group>;
}
function Stupa({x,z,scale=1}:{x:number;z:number;scale?:number}) {
  return <group position={[x,0,z]} scale={scale}>
    <mesh position={[0,.18,0]} castShadow><cylinderGeometry args={[1.35,1.55,.36,24]}/><meshStandardMaterial color="#c49a6d"/></mesh>
    <mesh position={[0,1.05,0]} castShadow><sphereGeometry args={[1,24,16]}/><meshStandardMaterial color="#d4b183" roughness={.9}/></mesh>
    <mesh position={[0,2.02,0]} castShadow><cylinderGeometry args={[.16,.25,1.1,12]}/><meshStandardMaterial color="#9b6d45"/></mesh>
    <mesh position={[0,2.62,0]}><coneGeometry args={[.38,.55,8]}/><meshStandardMaterial color="#d9b77e"/></mesh>
  </group>;
}
function Pillar({x,z}:{x:number;z:number}) {
  return <group position={[x,0,z]}>
    <mesh position={[0,.65,0]} castShadow><cylinderGeometry args={[.16,.2,1.3,10]}/><meshStandardMaterial color="#b99064"/></mesh>
    <mesh position={[0,1.35,0]}><boxGeometry args={[.55,.16,.55]}/><meshStandardMaterial color="#d6b487"/></mesh>
  </group>;
}
function Scene({year,showBuildings,showTrees,showGround,showWater,night,autoRotate}:{year:number;showBuildings:boolean;showTrees:boolean;showGround:boolean;showWater:boolean;night:boolean;autoRotate:boolean}) {
  const world=useMemo(()=>Array.from({length:18},(_,i)=>({x:Math.cos(i*Math.PI/9)*13,z:Math.sin(i*Math.PI/9)*13})),[]);
  const spin=useMemo(()=>new THREE.Group(),[]);
  useFrame((_,delta)=>{if(autoRotate) spin.rotation.y+=delta*.045;});
  return <group>
    <primitive object={spin}>
      {showGround && <>
        <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.2,0]} receiveShadow><planeGeometry args={[100,100]}/><meshStandardMaterial color={night?'#202c32':'#697b58'} roughness={1}/></mesh>
        <mesh position={[0,-.06,0]} receiveShadow><boxGeometry args={[31,.25,27]}/><meshStandardMaterial color="#bda17a" roughness={1}/></mesh>
        <mesh position={[0,.08,0]}><boxGeometry args={[21,.12,18]}/><meshStandardMaterial color="#d0b58c"/></mesh>
        {[-11,-7,-3,3,7,11].map(x=><mesh key={x} position={[x,-.035,0]}><boxGeometry args={[.16,.05,24]}/><meshStandardMaterial color="#8f795e"/></mesh>)}
      </>}
      {showBuildings && <>
        <mesh position={[0,.48,0]} castShadow><boxGeometry args={[13,.9,11]}/><meshStandardMaterial color="#b78a60"/></mesh>
        <mesh position={[0,.98,0]}><boxGeometry args={[11.8,.12,9.8]}/><meshStandardMaterial color="#d7bd96"/></mesh>
        {[-4.3,4.3].flatMap(x=>[-3.3,3.3].map(z=><Vihara key={x+'-'+z} x={x} z={z}/>))}
        <Vihara x={0} z={-7.2} rotation={Math.PI}/>
        <Stupa x={0} z={0} scale={1.25}/>
        <Stupa x={-8} z={-7} scale={.75}/><Stupa x={8} z={7} scale={.7}/>
        {[-2.2,2.2].flatMap(x=>[-2.1,2.1].map(z=><Pillar key={x+'-'+z} x={x} z={z}/>))}
        {world.map((p,i)=><mesh key={i} position={[p.x,.4,p.z]} castShadow><boxGeometry args={[1.1,.8,1.1]}/><meshStandardMaterial color={i%2?'#a87951':'#b98c62'}/></mesh>)}
      </>}
      {showTrees && <>
        {[-17,-13,13,17].flatMap(x=>[-13,-7,0,7,13].map(z=><Tree key={x+'-'+z} x={x+(z%2)*.8} z={z}/>))}
        <Tree x={-8} z={9}/><Tree x={9} z={-9}/><Tree x={-14} z={8}/>
      </>}
      {showWater && <group position={[15,-.05,-4]}><mesh rotation={[-Math.PI/2,0,0]}><circleGeometry args={[4,48]}/><meshStandardMaterial color="#426f7c" roughness={.24} metalness={.18}/></mesh><mesh rotation={[-Math.PI/2,0,0]} position={[0,.015,0]}><ringGeometry args={[3.7,3.82,48]}/><meshStandardMaterial color="#a9c6bb"/></mesh></group>}
      <Html position={[0,4.4,0]} center distanceFactor={16}><div className="world-label">NALANDA · {year} CE <span>CONCEPT SCENE</span></div></Html>
    </primitive>
    <ambientLight intensity={night?.22:.8}/>
    <directionalLight position={[10,18,8]} intensity={night?.55:2.1} castShadow shadow-mapSize={[2048,2048]}/>
    <pointLight position={[-8,6,-7]} intensity={night?18:3} color={night?'#8eb6df':'#ffd5a0'} distance={35}/>
  </group>;
}
export default function App() {
  const [eraIndex,setEraIndex]=useState(1);
  const [night,setNight]=useState(false);
  const [autoRotate,setAutoRotate]=useState(false);
  const [showBuildings,setShowBuildings]=useState(true);
  const [showTrees,setShowTrees]=useState(true);
  const [showGround,setShowGround]=useState(true);
  const [showWater,setShowWater]=useState(true);
  const [resetKey,setResetKey]=useState(0);
  const [cinema,setCinema]=useState(false);
  const era=eras[eraIndex];
  const layers=[{name:'Architecture',value:showBuildings,set:setShowBuildings},{name:'Vegetation',value:showTrees,set:setShowTrees},{name:'Terrain & paths',value:showGround,set:setShowGround},{name:'Water features',value:showWater,set:setShowWater}] as const;
  return <main className="app-shell">
    <header className="topbar">
      <div className="brand"><div className="brand-mark">क</div><div><strong>KAALCHAKRA <span>AI</span></strong><small>HISTORICAL WORLD ENGINE</small></div></div>
      <div className="top-actions"><span className="status-dot"/> DEVELOPMENT BUILD <span className="region">INDIA PILOT</span></div>
    </header>
    <section className="hero">
      <div><div className="eyebrow"><Activity size={14}/> AN INTERACTIVE AI TIME MACHINE</div><h1>Walk through<br/><em>lost worlds.</em></h1><p>Explore layered historical environments, move across eras and prepare cinematic journeys through the places that shaped our world.</p></div>
      <div className="hero-meta"><div><small>ACTIVE EXPERIENCE</small><strong><MapPin size={15}/> Nalanda, Bihar · India</strong></div><div><small>TIME PERIOD</small><strong><Clock3 size={15}/> {era.year} CE · approximate</strong></div></div>
    </section>
    <section className="workspace">
      <div className="viewer">
        <div className="viewer-head"><div><span className="live-indicator"/> 3D HISTORICAL ENVIRONMENT <small>INTERACTIVE PREVIEW</small></div><div className="view-tools">
          <button className={!cinema?'active':''} onClick={()=>setCinema(false)}><Compass size={15}/> Explore</button>
          <button className={cinema?'active':''} onClick={()=>setCinema(true)}><Camera size={15}/> Cinema</button>
        </div></div>
        <div className="canvas-wrap">
          <Canvas key={resetKey} shadows camera={{position:[22,17,24],fov:39}} dpr={[1,2]}>
            <color attach="background" args={[night?'#0a1423':'#182535']}/><fog attach="fog" args={[night?'#0a1423':'#182535',32,85]}/>
            <Scene year={era.year} showBuildings={showBuildings} showTrees={showTrees} showGround={showGround} showWater={showWater} night={night} autoRotate={autoRotate}/>
            <Environment preset={night?'night':'sunset'}/>
            <OrbitControls makeDefault minDistance={8} maxDistance={58} maxPolarAngle={Math.PI/2.03} enableDamping/>
          </Canvas>
          <div className="canvas-hint">DRAG TO ORBIT · SCROLL TO ZOOM · TWO-FINGER PAN</div>
          <div className="canvas-stamp">3D WORLD PREVIEW <span>NOT TO SCALE</span></div>
          {cinema && <div className="cinema-overlay"><span><Camera size={15}/> CINEMA FRAMING MODE</span><b>Compose your camera angle</b><small>Actual video rendering is not connected yet.</small></div>}
        </div>
        <div className="viewer-footer"><span><MapPin size={14}/> Nalanda historical landscape · concept model</span><span>PROCEDURAL 3D · NOT A SURVEY MODEL</span></div>
        <div className="scene-toolbar">
          <button onClick={()=>setAutoRotate(!autoRotate)} className={autoRotate?'selected':''}><RotateCcw size={14}/> {autoRotate?'Stop rotation':'Auto rotate'}</button>
          <button onClick={()=>setNight(!night)}>{night?<Sun size={14}/>:<Moon size={14}/>} {night?'Day lighting':'Night lighting'}</button>
          <button onClick={()=>setResetKey(k=>k+1)}><Compass size={14}/> Reset camera</button>
        </div>
      </div>
      <aside className="side-panel">
        <div className="panel-title">TIME MACHINE <span>01 / 03</span></div>
        <div className="year-display"><small>SELECT HISTORICAL ERA</small><strong>{era.year} <i>CE</i></strong><p>{era.name}</p></div>
        <input aria-label="Historical era" type="range" min="0" max="2" step="1" value={eraIndex} onChange={e=>setEraIndex(Number(e.target.value))}/>
        <div className="range-labels"><span>400 CE</span><span>800 CE</span><span>1200 CE</span></div>
        <div className="divider"/>
        <div className="panel-title"><span className="title-icon"><Layers3 size={13}/> SCENE LAYERS</span><span>TOGGLE</span></div>
        <div className="layer-list">{layers.map(layer=><button key={layer.name} onClick={()=>layer.set(!layer.value)}><span>{layer.value?<Eye size={14}/>:<EyeOff size={14}/>} {layer.name}</span><i className={layer.value?'switch on':'switch'}/></button>)}</div>
        <div className="divider"/>
        <div className="panel-title">HISTORICAL INTEGRITY</div>
        <div className="confidence"><BookOpen size={16}/><div><b>{era.status}</b><small>Scene is not an exact archaeological reconstruction.</small></div></div>
        <p className="description">{era.summary}</p>
        <div className="source-note"><b>Evidence ledger</b><span>Source records and measured site geometry are not yet attached to this demo scene. Verification is required before publication as a factual reconstruction.</span></div>
        <button className="primary-btn" onClick={()=>setCinema(!cinema)}><Play size={15} fill="currentColor"/> {cinema?'Return to exploration':'Prepare cinema view'}</button>
        <div className="small-note"><Volume2 size={12}/> Narration, camera-path recording and MP4 export are planned; not active in this build.</div>
      </aside>
    </section>
    <section className="roadmap"><div><div className="eyebrow">KAALCHAKRA DEVELOPMENT</div><h2>Building a historical world, layer by layer.</h2></div><div className="roadmap-grid">
      <article><span>01</span><b>India site foundation</b><p>Source-linked locations, timelines, terrain and archaeological records.</p><small className="tag current">ACTIVE FOUNDATION</small></article>
      <article><span>02</span><b>High-detail world assets</b><p>Photogrammetry, Blender models, materials, people and period objects.</p><small className="tag">NEXT MILESTONE</small></article>
      <article><span>03</span><b>Time Cinema renderer</b><p>Directed camera paths, narration, transitions and downloadable video.</p><small className="tag">PLANNED</small></article>
      <article><span>04</span><b>Global history atlas</b><p>Connect historical sites and eras across civilizations worldwide.</p><small className="tag">FUTURE</small></article>
    </div></section>
    <footer><span>KAALCHAKRA AI · ADVANCED PROTOTYPE TRACK</span><span>Visual detail is not proof of historical accuracy. Evidence and interpretation remain separate.</span></footer>
  </main>;
}
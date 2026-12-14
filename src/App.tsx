import { useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Html } from '@react-three/drei';
import * as THREE from 'three';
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
  return <group position={[x,0,z]} rotation={[0,rotation,0]}>
    <mesh position={[0,.55,0]} castShadow receiveShadow><boxGeometry args={[7.5,1.1,7.2]}/><Material color={brick}/></mesh>
    <mesh position={[0,1.12,0]}><boxGeometry args={[7.7,.18,7.4]}/><Material color={brickLight}/></mesh>
    <mesh position={[0,1.48,0]}><boxGeometry args={[6.25,.58,5.95]}/><Material color="#4c342b"/></mesh>
    <mesh position={[0,1.8,0]}><boxGeometry args={[7.15,.2,6.85]}/><Material color={brickLight}/></mesh>
    {[-2.65,-1.6,-.55,.55,1.6,2.65].map((p,i)=><group key={i} position={[p,0,3.62]}>
      <mesh position={[0,.86,0]}><boxGeometry args={[.78,1.52,.1]}/><Material color="#4b3028"/></mesh>
      <mesh position={[0,1.65,0]}><boxGeometry args={[.94,.16,.24]}/><Material color={sandstone}/></mesh>
    </group>)}
    {[-2.7,-1.35,0,1.35,2.7].map((p,i)=><Column key={i} x={p} z={-3.02} height={1.9}/>)}
    <mesh position={[0,1.95,0]}><boxGeometry args={[7.45,.16,7.12]}/><Material color="#d0a16c"/></mesh>
    <mesh position={[0,2.12,0]}><boxGeometry args={[5.8,.12,5.5]}/><Material color="#634131"/></mesh>
    <mesh position={[0,1.65,0]}><boxGeometry args={[3.5,.12,3.5]}/><Material color="#9b7859"/></mesh>
  </group>;
}
function Vihara({x,z,rotation=0}:{x:number;z:number;rotation?:number}) {
  return <group position={[x,0,z]} rotation={[0,rotation,0]}>
    <mesh position={[0,.14,0]}><boxGeometry args={[9,.28,8.6]}/><Material color="#c7a078"/></mesh>
    <mesh position={[0,.28,0]}><boxGeometry args={[8.5,.16,8.1]}/><Material color="#76513b"/></mesh>
    <CellBlock x={0} z={0}/>
    <mesh position={[0,1.4,0]}><boxGeometry args={[2.1,.12,2.1]}/><Material color="#b48b62"/></mesh>
    <mesh position={[0,1.75,0]}><boxGeometry args={[1.5,.58,1.5]}/><Material color="#d5b98c"/></mesh>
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
  const layers=[{name:'Architecture',value:showBuildings,set:setShowBuildings},{name:'Vegetation',value:showTrees,set:setShowTrees},{name:'Terrain & axis',value:showGround,set:setShowGround},{name:'Water features',value:showWater,set:setShowWater}];
  return <main className="app-shell">
    <header className="topbar">
      <div className="brand"><div className="brand-mark">क</div><div><strong>KAALCHAKRA <span>AI</span></strong><small>HISTORICAL WORLD ENGINE</small></div></div>
      <div className="top-actions"><span className="status-dot"/> DEVELOPMENT BUILD <span className="region">INDIA PILOT</span></div>
    </header>
    <section className="hero">
      <div><div className="eyebrow"><Activity size={14}/> AN INTERACTIVE AI TIME MACHINE</div><h1>Walk through<br/><em>lost worlds.</em></h1><p>Explore an evidence-informed Nalanda site study. Orbit the environment, inspect architectural layers and move through broad historical periods.</p></div>
      <div className="hero-meta"><div><small>ACTIVE EXPERIENCE</small><strong><MapPin size={15}/> Nalanda, Bihar · India</strong></div><div><small>TIME PERIOD</small><strong><Clock3 size={15}/> {era.year} CE · approximate</strong></div></div>
    </section>
    <section className="workspace">
      <div className="viewer">
        <div className="viewer-head"><div><span className="live-indicator"/> 3D HISTORICAL ENVIRONMENT <small>INTERACTIVE SITE STUDY</small></div><div className="view-tools"><button className={!cinema?'active':''} onClick={()=>setCinema(false)}><Compass size={15}/> Explore</button><button className={cinema?'active':''} onClick={()=>setCinema(true)}><Camera size={15}/> Cinema</button></div></div>
        <div className="canvas-wrap">
          <Canvas key={resetKey} shadows camera={{position:[34,27,37],fov:38}} dpr={[1,1.7]}>
            <color attach="background" args={[night?'#0a1423':'#182535']}/><fog attach="fog" args={[night?'#0a1423':'#182535',42,105]}/>
            <Site year={era.year} showBuildings={showBuildings} showTrees={showTrees} showGround={showGround} showWater={showWater} night={night} autoRotate={autoRotate}/>
            <Environment preset={night?'night':'sunset'}/>
            <OrbitControls makeDefault minDistance={12} maxDistance={82} maxPolarAngle={Math.PI/2.04} enableDamping/>
          </Canvas>
          <div className="canvas-hint">DRAG TO ORBIT · SCROLL TO ZOOM · TWO-FINGER PAN</div><div className="canvas-stamp">SITE STUDY <span>SCHEMATIC SCALE</span></div>
          {cinema && <div className="cinema-overlay"><span><Camera size={15}/> CINEMA FRAMING MODE</span><b>Compose your camera angle</b><small>Video rendering is not connected yet.</small></div>}
        </div>
        <div className="viewer-footer"><span><MapPin size={14}/> Nalanda Mahavihara · schematic reconstruction</span><span>PROCEDURAL 3D · NOT A SURVEY MODEL</span></div>
        <div className="scene-toolbar"><button onClick={()=>setAutoRotate(!autoRotate)} className={autoRotate?'selected':''}><RotateCcw size={14}/> {autoRotate?'Stop rotation':'Auto rotate'}</button><button onClick={()=>setNight(!night)}>{night?<Sun size={14}/>:<Moon size={14}/>} {night?'Day lighting':'Night lighting'}</button><button onClick={()=>setResetKey(k=>k+1)}><Compass size={14}/> Reset camera</button></div>
      </div>
      <aside className="side-panel">
        <div className="panel-title">TIME MACHINE <span>01 / 03</span></div>
        <div className="year-display"><small>SELECT HISTORICAL PERIOD</small><strong>{era.year} <i>CE</i></strong><p>{era.name}</p></div>
        <input aria-label="Historical era" type="range" min="0" max="2" step="1" value={eraIndex} onChange={e=>setEraIndex(Number(e.target.value))}/>
        <div className="range-labels"><span>600 CE</span><span>800 CE</span><span>1100 CE</span></div>
        <div className="divider"/>
        <div className="panel-title"><span className="title-icon"><Layers3 size={13}/> SCENE LAYERS</span><span>TOGGLE</span></div>
        <div className="layer-list">{layers.map(layer=><button key={layer.name} onClick={()=>layer.set(!layer.value)}><span>{layer.value?<Eye size={14}/>:<EyeOff size={14}/>} {layer.name}</span><i className={layer.value?'switch on':'switch'}/></button>)}</div>
        <div className="divider"/>
        <div className="panel-title">HISTORICAL INTEGRITY</div>
        <div className="confidence"><BookOpen size={16}/><div><b>{era.status}</b><small>Documented site typologies; interpretive placement and elevations.</small></div></div>
        <p className="description">{era.summary}</p>
        <div className="source-note"><b>Research basis · UNESCO / ASI</b><span>Quadrangular viharas, central courtyards, axial site planning, stupas and chaityas are documented. Lost structures and exact phase-by-phase placement are not invented as facts.</span></div>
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

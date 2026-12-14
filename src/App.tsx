import { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Html } from '@react-three/drei';
import * as THREE from 'three';
import { Clock3, Compass, Film, Info, MapPin, Play, RotateCcw, Sparkles } from 'lucide-react';

type Era = { year:number; label:string; description:string; confidence:string };
const eras:Era[] = [
 {year:400,label:'Gupta-era learning centre (illustrative)',description:'A historically inspired learning-campus scene. Exact structures for this date are uncertain.',confidence:'Illustrative reconstruction'},
 {year:800,label:'Nalanda Mahavihara · c. 800 CE',description:'Nalanda was a major Buddhist monastic and learning complex. This scene is a simplified spatial concept, not a verified archaeological plan.',confidence:'Evidence-informed concept'},
 {year:1200,label:'Late medieval period · c. 1200 CE',description:'A transition-era view. The appearance of individual buildings and activity is not asserted as exact.',confidence:'Illustrative reconstruction'}
];
function Tower({position=[0,0,0] as [number,number,number],height=3}:{position?:[number,number,number],height?:number}) {
 return <group position={position}>
  <mesh position={[0,height/2,0]} castShadow><boxGeometry args={[1.5,height,1.5]}/><meshStandardMaterial color="#b87845" roughness={0.92}/></mesh>
  <mesh position={[0,height+0.25,0]} castShadow><coneGeometry args={[1.15,0.5,4]}/><meshStandardMaterial color="#8e5133"/></mesh>
  <mesh position={[0,1.1,0.76]}><boxGeometry args={[0.36,1.2,0.06]}/><meshStandardMaterial color="#33251f"/></mesh>
 </group>
}
function World({year}:{year:number}) {
 const group=useRef<THREE.Group>(null);
 useFrame((_,d)=>{if(group.current) group.current.rotation.y += d*0.018;});
 const layout=useMemo(()=>Array.from({length:12},(_,i)=>({x:Math.cos(i*Math.PI/6)*5,z:Math.sin(i*Math.PI/6)*5,h:2.4+(i%4)*0.45})),[]);
 return <group ref={group}>
  <mesh rotation={[-Math.PI/2,0,0]} position={[0,-0.12,0]} receiveShadow><planeGeometry args={[80,80]}/><meshStandardMaterial color="#687c55"/></mesh>
  <mesh position={[0,0.01,0]}><cylinderGeometry args={[7.8,8.2,0.18,48]}/><meshStandardMaterial color="#c6a477"/></mesh>
  {layout.map((p,i)=><Tower key={i} position={[p.x,0,p.z]} height={p.h*(year<700?0.92:1)}/>)}
  <Tower position={[0,0,0]} height={5.2}/>
  <mesh position={[0,0.11,0]}><cylinderGeometry args={[2.1,2.3,0.12,32]}/><meshStandardMaterial color="#d7b98a"/></mesh>
  <mesh position={[0,0.2,0]}><cylinderGeometry args={[1.15,1.15,0.08,32]}/><meshStandardMaterial color="#426a76"/></mesh>
  <mesh position={[0,0.5,0]}><sphereGeometry args={[0.18,16,16]}/><meshStandardMaterial color="#e7c783" emissive="#8b5b2c"/></mesh>
 </group>
}
function Scene({year}:{year:number}) {
 return <Canvas shadows camera={{position:[13,11,16],fov:42}} dpr={[1,1.7]}>
  <color attach="background" args={['#101b2a']}/><fog attach="fog" args={['#101b2a',25,65]}/>
  <ambientLight intensity={0.8}/><directionalLight position={[8,15,7]} intensity={2.1} castShadow shadow-mapSize={[1024,1024]}/>
  <World year={year}/><Environment preset="sunset"/><OrbitControls makeDefault minDistance={7} maxDistance={35} maxPolarAngle={Math.PI/2.05}/>
  <Html position={[0,7,0]} center><div className="scene-label">NALANDA · HISTORICAL CONCEPT MODEL</div></Html>
 </Canvas>
}
export default function App(){
 const [eraIndex,setEraIndex]=useState(1); const [mode,setMode]=useState<'explore'|'cinema'>('explore'); const [playing,setPlaying]=useState(false); const [notice,setNotice]=useState('Prototype scene: not an exact archaeological reconstruction.');
 const era=eras[eraIndex];
 const timer=useRef<number|undefined>(undefined);
 function startTour(){setMode('cinema');setPlaying(true);setNotice('Cinema tour preview: use the 3D camera controls to frame your shot. Video rendering is a later milestone.');}
 function stopTour(){setPlaying(false);if(timer.current)window.clearInterval(timer.current);}
 return <main className="app-shell">
  <header className="topbar"><div className="brand"><div className="brand-mark">क</div><div><strong>KAALCHAKRA <span>AI</span></strong><small>HISTORICAL WORLD RECONSTRUCTION</small></div></div><div className="top-actions"><span className="status-dot"/> PROTOTYPE BUILD <span className="region">INDIA FIRST</span></div></header>
  <section className="hero"><div><div className="eyebrow"><Sparkles size={14}/> EXPLORE THE PAST</div><h1>History you can<br/><em>step inside.</em></h1><p>Explore evidence-informed historical environments and create cinematic journeys through time.</p></div><div className="hero-meta"><div><small>DEMO LOCATION</small><strong><MapPin size={15}/> Nalanda, Bihar, India</strong></div><div><small>SELECTED ERA</small><strong><Clock3 size={15}/> {era.year} CE · approximate</strong></div></div></section>
  <section className="workspace">
   <div className="viewer">
    <div className="viewer-head"><div><span className="live-indicator"/> 3D TIME EXPLORER <small>EARLY PROTOTYPE</small></div><div className="view-tools"><button onClick={()=>setMode('explore')} className={mode==='explore'?'active':''}><Compass size={15}/> Explore</button><button onClick={()=>setMode('cinema')} className={mode==='cinema'?'active':''}><Film size={15}/> Cinema</button></div></div>
    <div className="canvas-wrap"><Scene year={era.year}/><div className="canvas-hint">DRAG TO ORBIT · SCROLL TO ZOOM</div><div className="canvas-stamp">RECONSTRUCTION PREVIEW <span>NOT TO SCALE</span></div></div>
    <div className="viewer-footer"><span><MapPin size={14}/> Nalanda Mahavihara region</span><span>3D SCENE · PROCEDURAL PLACEHOLDER</span></div>
   </div>
   <aside className="side-panel"><div className="panel-title">TIME CONTROLS <span>01 / 03</span></div><div className="year-display"><small>HISTORICAL TIMELINE</small><strong>{era.year} <i>CE</i></strong><p>{era.label}</p></div><input aria-label="Historical era" type="range" min="0" max="2" step="1" value={eraIndex} onChange={e=>setEraIndex(Number(e.target.value))}/><div className="range-labels"><span>400 CE</span><span>1200 CE</span></div><div className="divider"/><div className="panel-title">RECONSTRUCTION NOTES</div><p className="description">{era.description}</p><div className="confidence"><Info size={15}/><div><b>{era.confidence}</b><small>Evidence status for this prototype</small></div></div><div className="divider"/><div className="panel-title">CINEMA MODE</div><p className="muted">Prepare a guided camera journey through this historical scene.</p>{!playing?<button className="primary-btn" onClick={startTour}><Play size={16} fill="currentColor"/> Start cinema preview</button>:<button className="primary-btn stop" onClick={stopTour}><RotateCcw size={16}/> End preview</button>}<div className="small-note">MP4 generation, voice narration and scene sequencing are planned for the next development stage.</div></aside>
  </section>
  <section className="roadmap"><div><div className="eyebrow">DEVELOPMENT ROADMAP</div><h2>From one site to a living historical atlas.</h2></div><div className="roadmap-grid"><article><span>01</span><b>India pilot</b><p>Nalanda, Hampi, Sanchi and selected sites with cited evidence.</p><small className="tag current">CURRENT PHASE</small></article><article><span>02</span><b>Historical scene engine</b><p>Terrain, architecture kits, people, objects and era-specific assets.</p><small className="tag">NEXT</small></article><article><span>03</span><b>Time Cinema</b><p>Camera paths, narration, scene rendering and MP4 export.</p><small className="tag">PLANNED</small></article><article><span>04</span><b>World expansion</b><p>Connect global historical places, timelines and source collections.</p><small className="tag">FUTURE</small></article></div></section>
  <footer><span>KAALCHAKRA AI · CONCEPT BUILD 0.1</span><span>{notice}</span></footer>
 </main>
}
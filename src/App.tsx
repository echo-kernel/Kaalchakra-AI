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
const forts:FortInfo[]=[{name:'Raigad',district:'Raigad · Maharashtra',summary:'Hill-fort capital associated with Chhatrapati Shivaji Maharaj and his coronation. This is an interpretive visual study, not a measured reconstruction.',feature:'Mahadarwaja · royal precinct · elevated plateau'},{name:'Rajgad',district:'Pune · Maharashtra',summary:'Major hill fort associated with Shivaji Maharaj’s state-building period. Multiple fortified ridges are simplified here.',feature:'Padmavati machi · Sanjivani machi · Balekilla'},{name:'Pratapgad',district:'Satara · Maharashtra',summary:'Sahyadri hill fort associated with the 1659 encounter between Shivaji Maharaj and Afzal Khan. Terrain and plan are schematic.',feature:'Upper fort · lower fort · Bhavani temple precinct'},{name:'Sinhagad',district:'Pune · Maharashtra',summary:'Historic Sahyadri hill fort associated with the 1670 campaign led by Tanaji Malusare. This is a schematic landscape study.',feature:'Fortification line · gateways · plateau buildings'}];
function RaigadTerrain({night}:{night:boolean}) {
  const geometry=useMemo(()=>{
    const n=150, size=118, positions:number[]=[], colors:number[]=[], indices:number[]=[];
    const smooth=(a:number,b:number,v:number)=>{const t=THREE.MathUtils.clamp((v-a)/(b-a),0,1);return t*t*(3-2*t);};
    for(let iz=0;iz<=n;iz++) for(let ix=0;ix<=n;ix++){
      const x=(ix/n-.5)*size, z=(iz/n-.5)*size;
      const d=Math.sqrt((x/31)**2+(z/24)**2);
      const mesa=1-smooth(.78,1.17,d);
      const cliff=smooth(.78,.94,d)*(1-smooth(1.02,1.28,d));
      const ridge=Math.sin(x*.18+z*.11)*.72+Math.sin(z*.31-x*.07)*.34;
      const noise=Math.sin(x*1.7+z*.8)*.17+Math.cos(z*1.31-x*.9)*.14;
      const outer=2.4+Math.max(0,Math.sin(x*.12)*1.4+Math.cos(z*.15)*1.1)+ridge*.65+noise;
      const y=outer+mesa*(9.6+ridge*.42+noise*.35)-cliff*1.4;
      positions.push(x,y,z);
      const h=THREE.MathUtils.clamp((y-1)/12,0,1);
      const rock=(Math.sin(x*2.2+z*1.3)*.035+Math.cos(z*2.5-x*.7)*.025);
      const c=new THREE.Color().setRGB(
        .24+h*.17+rock,
        .25+h*.15+rock*.7,
        .20+h*.10+rock*.4
      );
      colors.push(c.r,c.g,c.b);
      if(ix<n&&iz<n){const a=iz*(n+1)+ix,b=a+1,c0=a+n+1,d0=c0+1;indices.push(a,c0,b,b,c0,d0);}
    }
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
    g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    g.setIndex(indices);g.computeVertexNormals();return g;
  },[]);
  return <mesh geometry={geometry} receiveShadow castShadow><meshStandardMaterial vertexColors roughness={1} metalness={0}/></mesh>;
}
function FortStone({position,scale,rotation=0,color='#777365'}:{position:[number,number,number];scale:[number,number,number];rotation?:number;color?:string}){
  return <mesh position={position} scale={scale} rotation={[0,rotation,0]} castShadow receiveShadow><boxGeometry args={[1,1,1]}/><meshStandardMaterial color={color} roughness={.96}/></mesh>;
}
function RaigadScene({night,autoRotate}:{night:boolean;autoRotate:boolean}){
  const spin=useMemo(()=>new THREE.Group(),[]);
  useFrame((_,d)=>{if(autoRotate)spin.rotation.y+=d*.009;});
  const wallRuns=useMemo(()=>Array.from({length:34},(_,i)=>{
    const a=(i/34)*Math.PI*2, b=((i+1)/34)*Math.PI*2;
    const x1=Math.cos(a)*27,z1=Math.sin(a)*20,x2=Math.cos(b)*27,z2=Math.sin(b)*20;
    const dx=x2-x1,dz=z2-z1;
    return {x:(x1+x2)/2,z:(z1+z2)/2,len:Math.sqrt(dx*dx+dz*dz),rot:-Math.atan2(dz,dx)};
  }),[]);
  const path=useMemo(()=>{
    const pts=[
      new THREE.Vector3(-37,2,-37),new THREE.Vector3(-31,3,-29),
      new THREE.Vector3(-25,4,-21),new THREE.Vector3(-20,6,-13),
      new THREE.Vector3(-16,8,-5),new THREE.Vector3(-12,10,5),
      new THREE.Vector3(-8,11,14),new THREE.Vector3(-4,12,19)
    ];
    return new THREE.CatmullRomCurve3(pts);
  },[]);
  const stone='#777164', pale='#9b9078', dark='#49483f';
  return <group>
    <primitive object={spin}>
      <RaigadTerrain night={night}/>
      <mesh rotation={[-Math.PI/2,0,0]} position={[0,1.1,0]}><planeGeometry args={[180,180]}/><meshStandardMaterial color={night?'#172522':'#354b38'} roughness={1}/></mesh>
      {/* Exposed basalt escarpments and broken ridge outcrops. */}
      {Array.from({length:18},(_,i)=>{const a=i*2.399,r=34+(i%4)*4;return <mesh key={i} position={[Math.cos(a)*r,4+(i%3),Math.sin(a)*r]} rotation={[.2*Math.sin(a),a,.25*Math.cos(a)]} scale={[4+(i%3)*2,5+(i%4)*2,3+(i%2)*2]} castShadow><dodecahedronGeometry args={[1,1]}/><meshStandardMaterial color={i%2?'#625e50':'#716b59'} roughness={1}/></mesh>;})}
      {/* Fortified plateau perimeter: broken masonry wall runs, not a perfect circular ring. */}
      {wallRuns.map((w,i)=><group key={i} position={[w.x,11.7,w.z]} rotation={[0,w.rot,0]}>
        <FortStone position={[0,1.1,0]} scale={[w.len+.18,2.2,1.25]} color={i%4===0?'#6f6b5d':stone}/>
        {Array.from({length:Math.max(1,Math.floor(w.len/1.4))},(_,j)=><FortStone key={j} position={[-w.len/2+.55+j*1.4,2.35,0]} scale={[.52,.48,1.35]} color={pale}/>)}
      </group>)}
      {/* Long basalt approach path climbing the steep shoulder to the main gate. */}
      <mesh><tubeGeometry args={[path,100,.48,8,false]}/><meshStandardMaterial color="#9b8a6d" roughness={1}/></mesh>
      {Array.from({length:12},(_,i)=>{const p=path.getPoint((i+1)/14);return <FortStone key={i} position={[p.x,p.y+.15,p.z]} scale={[2.4,.22,1.7]} rotation={-.45} color="#8b806b"/>;})}
      {/* Maha Darwaja: defensive double towers, recessed portal, lintel and upper guard level. */}
      <group position={[-4,11.9,19]}>
        <FortStone position={[-3,2,0]} scale={[3.2,4.2,3.3]} color={stone}/>
        <FortStone position={[3,2,0]} scale={[3.2,4.2,3.3]} color={stone}/>
        <FortStone position={[0,3.8,0]} scale={[4.5,1.1,3.8]} color={pale}/>
        <FortStone position={[0,1.8,1.68]} scale={[2.3,3.3,.18]} color={dark}/>
        <FortStone position={[0,3.55,1.8]} scale={[3.1,.38,.45]} color="#a89a7e"/>
        {[-3.8,-2.6,-1.4,1.4,2.6,3.8].map((x,i)=><FortStone key={i} position={[x,4.35,0]} scale={[.62,.55,1.8]} color={pale}/>)}
        <FortStone position={[-3,4.8,0]} scale={[3.5,.3,3.7]} color="#59564b"/>
        <FortStone position={[3,4.8,0]} scale={[3.5,.3,3.7]} color="#59564b"/>
      </group>
      {/* Rajsadar / public audience court, throne platform faces the Nagarkhana entrance. */}
      <group position={[7,12.05,3]}>
        <FortStone position={[0,.22,0]} scale={[17,.44,11]} color="#8d806a"/>
        <FortStone position={[0,.55,-3.6]} scale={[8,.24,2.5]} color="#b09b78"/>
        <FortStone position={[0,1.05,-3.6]} scale={[3.2,.8,1.8]} color="#c0a77e"/>
        <FortStone position={[0,1.65,-3.6]} scale={[2.2,.28,1.5]} color="#d0b98c"/>
        {/* low colonnade and the Nagarkhana gateway at the audience-court axis */}
        {[-6,-3,0,3,6].map((x,i)=><group key={i} position={[x,.6,4.1]}>
          <mesh position={[0,1.35,0]} castShadow><cylinderGeometry args={[.22,.3,2.7,8]}/><meshStandardMaterial color={pale} roughness={1}/></mesh>
          <FortStone position={[0,2.78,0]} scale={[.9,.22,.9]} color="#b8a27f"/>
        </group>)}
        <FortStone position={[0,2.4,7]} scale={[8,4.8,1.2]} color="#706a5a"/>
        <FortStone position={[0,1.65,7.65]} scale={[2.1,3.2,.15]} color="#39372f"/>
        <FortStone position={[0,4.9,7]} scale={[9,.45,1.7]} color="#a39578"/>
      </group>
      {/* Bazaar: two parallel rows of narrow shop foundations and thresholds. */}
      {Array.from({length:11},(_,i)=><group key={i} position={[-12+i*2.45,12.0,-8]}>
        <FortStone position={[0,.28,0]} scale={[2.05,.56,5.2]} color="#8f826a"/>
        <FortStone position={[0,1.05,-1.7]} scale={[1.8,1.1,1.3]} color="#a08c6c"/>
        <FortStone position={[0,1.05,1.7]} scale={[1.8,1.1,1.3]} color="#a08c6c"/>
      </group>)}
      {/* Royal residence and administrative wada foundations: courtyards, plinths and surviving wall stubs. */}
      {[-1,1].map((side,i)=><group key={i} position={[side*13,12.1,4]}>
        <FortStone position={[0,.35,0]} scale={[8,.7,7]} color="#91816a"/>
        <FortStone position={[0,.85,0]} scale={[6.7,.25,5.7]} color="#b09b7c"/>
        {[-2.7,2.7].map(x=><FortStone key={x} position={[x,1.5,-2.2]} scale={[.5,1.2,.5]} color="#776d5a"/>)}
        <FortStone position={[0,1.45,2.2]} scale={[4.8,1.2,.5]} color="#88775e"/>
      </group>)}
      {/* Jagdishwar temple and Shivaji Maharaj Samadhi precinct. */}
      <group position={[17,12.1,-12]}>
        <FortStone position={[0,.3,0]} scale={[10,.6,9]} color="#8c806b"/>
        <FortStone position={[0,1.15,0]} scale={[5.8,1.7,5.8]} color="#8a806c"/>
        <FortStone position={[0,2.2,0]} scale={[6.4,.28,6.4]} color="#b3a184"/>
        <mesh position={[0,3.2,0]} castShadow><coneGeometry args={[3.1,2.1,8]}/><meshStandardMaterial color="#776b58" roughness={1}/></mesh>
        <FortStone position={[0,4.3,0]} scale={[.8,.4,.8]} color="#c2ad87"/>
        <FortStone position={[-8,.5,0]} scale={[4,.8,4]} color="#8d806b"/>
        <FortStone position={[-8,1.05,0]} scale={[2.1,.3,2.1]} color="#c0ab85"/>
      </group>
      {/* Gangasagar and secondary cisterns: stone retaining walls with visible water surface. */}
      {[[ -17,-17,7,5],[-8,-18,4.5,3.5],[21,5,4,3]] .map(([x,z,w,h],i)=><group key={i} position={[x,11.95,z]}>
        <FortStone position={[0,.3,0]} scale={[w,.6,h]} color="#817b68"/>
        <mesh position={[0,.64,0]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[w-.5,h-.5]}/><meshStandardMaterial color={night?'#244b5a':'#477d83'} roughness={.25} metalness={.12}/></mesh>
      </group>)}
      {/* Hirkani bastion projects over the dramatic western escarpment. */}
      <group position={[-27,9,-1]}>
        <mesh position={[0,.6,0]} castShadow><cylinderGeometry args={[3.4,4.3,2.4,10]}/><meshStandardMaterial color="#716d60" roughness={1}/></mesh>
        <FortStone position={[0,2.05,0]} scale={[6,.35,6]} color="#a2967a"/>
        {Array.from({length:10},(_,i)=>{const a=i*Math.PI/5;return <FortStone key={i} position={[Math.cos(a)*3,2.45,Math.sin(a)*3]} scale={[.7,.65,.8]} color={pale}/>;})}
      </group>
      {/* Water cistern mouths and small vegetation on the lower slopes. */}
      {Array.from({length:48},(_,i)=>{const a=i*2.399,r=35+(i%5)*3;return <group key={i} position={[Math.cos(a)*r,2.8,Math.sin(a)*r]}><mesh position={[0,.55,0]} castShadow><cylinderGeometry args={[.12,.2,1.1,7]}/><meshStandardMaterial color="#514333"/></mesh><mesh position={[0,1.55,0]} scale={[.8,1.1,.8]} castShadow><icosahedronGeometry args={[1,1]}/><meshStandardMaterial color={i%2?'#405d43':'#506c48'} roughness={1}/></mesh></group>;})}
      <Html position={[0,22,0]} center distanceFactor={26}><div className="world-label">RAIGAD · CAPITAL OF SWARAJYA <span>RESEARCH-LED RECONSTRUCTION STUDY</span></div></Html>
    </primitive>
    <ambientLight intensity={night?.25:.68}/>
    <directionalLight position={[-28,42,22]} intensity={night?.8:2.35} castShadow shadow-mapSize={[2048,2048]}/>
    <hemisphereLight args={['#b9c9d5',night?'#111a1c':'#394333',night?.35:.48]}/>
    <pointLight position={[0,20,0]} intensity={night?12:1.2} color={night?'#e3bd83':'#ffd7a2'} distance={65}/>
  </group>;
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
      <div><div className="eyebrow"><Activity size={14}/> AN INTERACTIVE AI TIME MACHINE</div><h1>Walk through<br/><em>lost worlds.</em></h1><p>{fortMode?'Explore the Sahyadri hill forts associated with Chhatrapati Shivaji Maharaj. Begin with Raigad: a rugged basalt plateau, defensive approach, gateways, royal precincts, cisterns and cliff bastions.':'Explore an evidence-informed Nalanda site study. Orbit the environment, inspect architectural layers and move through broad historical periods.'}</p></div>
      <div className="hero-meta"><div><small>ACTIVE EXPERIENCE</small><strong><MapPin size={15}/> {fortMode?fort.name+' Fort · '+fort.district:'Nalanda, Bihar · India'}</strong></div><div><small>TIME PERIOD</small><strong><Clock3 size={15}/> {era.year} CE · approximate</strong></div></div>
    </section>
    <nav className="site-selector"><span>HISTORICAL WORLDS</span><button className={!fortMode?'chosen':''} onClick={()=>setFortMode(false)}>Nalanda</button><button className={fortMode?'chosen':''} onClick={()=>setFortMode(true)}>Shivaji Maharaj’s Forts</button>{fortMode&&<select aria-label="Choose fort" value={fortIndex} onChange={e=>setFortIndex(Number(e.target.value))}>{forts.map((f,i)=><option key={f.name} value={i}>{f.name} Fort</option>)}</select>}</nav>
    <section className="workspace">
      <div className="viewer">
        <div className="viewer-head"><div><span className="live-indicator"/> 3D HISTORICAL ENVIRONMENT <small>INTERACTIVE SITE STUDY</small></div><div className="view-tools"><button className={!cinema?'active':''} onClick={()=>setCinema(false)}><Compass size={15}/> Explore</button><button className={cinema?'active':''} onClick={()=>setCinema(true)}><Camera size={15}/> Cinema</button></div></div>
        <div className="canvas-wrap">
          <Canvas key={resetKey} shadows gl={{antialias:true,powerPreference:"high-performance",toneMapping:THREE.ACESFilmicToneMapping}} camera={{position:fortMode&&fortIndex===0?[62,48,70]:[38,30,43],fov:fortMode&&fortIndex===0?42:38}} dpr={[1,1.6]}>
            <color attach="background" args={[night?'#0a1423':'#182535']}/><fog attach="fog" args={[night?'#0a1423':'#182535',42,105]}/>
            {fortMode?<FortScene fortIndex={fortIndex} night={night} autoRotate={autoRotate}/>:<Site year={era.year} showBuildings={showBuildings} showTrees={showTrees} showGround={showGround} showWater={showWater} night={night} autoRotate={autoRotate}/>}
            <Environment preset={night?'night':'sunset'}/>
            <OrbitControls makeDefault minDistance={12} maxDistance={82} maxPolarAngle={Math.PI/2.04} enableDamping/>
          </Canvas>
          <div className="canvas-hint">DRAG TO ORBIT · SCROLL TO ZOOM · TWO-FINGER PAN</div><div className="canvas-stamp">SITE STUDY <span>SCHEMATIC SCALE</span></div>
          {cinema && <div className="cinema-overlay"><span><Camera size={15}/> CINEMA FRAMING MODE</span><b>Compose your camera angle</b><small>Video rendering is not connected yet.</small></div>}
        </div>
        <div className="viewer-footer"><span><MapPin size={14}/> {fortMode?fort.name+' Fort · schematic reconstruction':'Nalanda Mahavihara · schematic reconstruction'}</span><span>PROCEDURAL 3D · NOT A SURVEY MODEL</span></div>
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
        <div className="confidence"><BookOpen size={16}/><div><b>{fortMode?'Evidence-informed fort study':era.status}</b><small>{fortMode?'Raigad’s named monuments and excavated structure types are documented; this terrain and their relative placement are interpretive pending georeferenced survey plans.':'Documented site typologies; interpretive placement and elevations.'}</small></div></div>
        <p className="description">{fortMode?fort.summary:era.summary}</p>
        <div className="source-note"><b>{fortMode?'Research basis · Maharashtra fort heritage':'Research basis · UNESCO / ASI'}</b><span>{fortMode?'ASI records the Mahadarwaja, Simhasana, Nagarkhana, Jagdishwar temple, Bazarpet, Hathi tank walls, Palki and Meena gateways, Samadhi area and Ashtapradhan Wada. The model is not georeferenced and does not claim exact dimensions.':'Quadrangular viharas, central courtyards, axial site planning, stupas and chaityas are documented. Lost structures and exact phase-by-phase placement are not invented as facts.'}</span></div>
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

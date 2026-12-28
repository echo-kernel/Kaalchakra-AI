import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import * as THREE from 'three';
import RaigadDEMScene from './RaigadDEMScene';

export default function App() {
  const [night, setNight] = useState(false);
  const [autoRotate, setAutoRotate] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [satelliteEnabled, setSatelliteEnabled] = useState(false);

  return (
    <main style={{ minHeight: '100vh', background: '#0b1420', color: '#f4ead8', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <header style={{ padding: '18px 22px', borderBottom: '1px solid #ffffff20', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <div style={{ fontSize: 19, fontWeight: 800, letterSpacing: '.12em' }}>KAALCHAKRA AI</div>
          <div style={{ fontSize: 10, letterSpacing: '.16em', color: '#b9a98e', marginTop: 4 }}>RAIGAD · NATIVE 3D BUILD</div>
        </div>
        <div style={{ fontSize: 11, color: '#e4c99e' }}>RAIGAD FORT · MAHARASHTRA</div>
      </header>
      <section style={{ padding: '20px 22px 12px' }}>
        <div style={{ color: '#d6b47d', fontSize: 10, letterSpacing: '.18em', fontWeight: 700 }}>SAHYADRI · MAHARASHTRA</div>
        <h1 style={{ margin: '7px 0', fontSize: 'clamp(28px, 5vw, 48px)', lineHeight: 1.05 }}>Raigad Fort</h1>
        <p style={{ maxWidth: 850, color: '#b8c0c9', lineHeight: 1.55, margin: 0 }}>
          Native Kaalchakra 3D terrain reconstruction. Explore the elevation surface and fort landmarks.
        </p>
      </section>
      <section style={{ margin: '10px 18px 24px', border: '1px solid #ffffff26', borderRadius: 12, overflow: 'hidden', background: '#111e2c' }}>
        <div style={{ padding: '11px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', borderBottom: '1px solid #ffffff1c' }}>
          <div style={{ fontSize: 11, letterSpacing: '.1em' }}>3D ELEVATION + TERRAIN</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => setAutoRotate(v => !v)} style={buttonStyle}>{autoRotate ? 'Stop rotation' : 'Auto rotate'}</button>
            <button onClick={() => setNight(v => !v)} style={buttonStyle}>{night ? 'Day' : 'Night'}</button>
            <button onClick={() => setSatelliteEnabled(v => !v)} style={buttonStyle}>{satelliteEnabled ? 'Hide satellite' : 'Load satellite'}</button>
            <button onClick={() => setResetKey(v => v + 1)} style={buttonStyle}>Reset view</button>
          </div>
        </div>
        <div style={{ height: 'min(78vh, 820px)', minHeight: 500, position: 'relative' }}>
          <Canvas key={resetKey} shadows gl={{ antialias: true, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping }} camera={{ position: [820, 620, 980], fov: 42, near: 0.1, far: 12000 }} dpr={[1, 1.6]}>
            <color attach="background" args={[night ? '#0a1423' : '#182535']} />
            <fog attach="fog" args={[night ? '#0a1423' : '#182535', 5200, 11500]} />
            <RaigadDEMScene night={night} autoRotate={autoRotate} satelliteEnabled={satelliteEnabled} />
            <Environment preset={night ? 'night' : 'sunset'} />
            <OrbitControls makeDefault target={[0, 240, 0]} minDistance={90} maxDistance={7000} maxPolarAngle={Math.PI / 2.04} enableDamping />
          </Canvas>
          <div style={{ position: 'absolute', bottom: 12, left: 14, fontSize: 10, color: '#e7dfd0', letterSpacing: '.1em', textShadow: '0 1px 4px #000' }}>DRAG TO ORBIT · PINCH / SCROLL TO ZOOM · TWO-FINGER PAN</div>
        </div>
        <div style={{ padding: '10px 14px', borderTop: '1px solid #ffffff1c', color: '#aeb9c5', fontSize: 11 }}>
          Elevation source: Terrarium / SRTM · Terrain crop: approximately 4.06 km × 4.06 km. Satellite tiles are downloaded only after you select “Load satellite”.
        </div>
      </section>
      <footer style={{ padding: '0 22px 24px', color: '#8492a1', fontSize: 11 }}>
        Kaalchakra native scene · other historical scenes remain preserved in the repository.
      </footer>
    </main>
  );
}

const buttonStyle: React.CSSProperties = {
  background: '#26384a', color: '#f4ead8', border: '1px solid #ffffff35',
  borderRadius: 6, padding: '8px 11px', fontSize: 11, cursor: 'pointer'
};
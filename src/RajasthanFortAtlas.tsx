import { useMemo, useState } from 'react';
import { rajasthanForts } from './rajasthanForts';

const ink = '#f4ead8';
const muted = '#b8c0c9';
const gold = '#d6b47d';
const panel: React.CSSProperties = { background: '#111e2c', border: '1px solid #ffffff24', borderRadius: 12 };

export default function RajasthanFortAtlas() {
  const [selectedId, setSelectedId] = useState('chittorgarh');
  const [query, setQuery] = useState('');
  const selected = rajasthanForts.find(f => f.id === selectedId) ?? rajasthanForts[0];
  const filtered = useMemo(() => rajasthanForts.filter(f =>
    (f.name + ' ' + f.district + ' ' + f.terrain).toLowerCase().includes(query.toLowerCase())
  ), [query]);

  return <main style={{ minHeight: '100vh', background: '#0b1420', color: ink, fontFamily: 'Inter, system-ui, sans-serif' }}>
    <header style={{ padding: '18px 22px', borderBottom: '1px solid #ffffff20', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
      <div><div style={{ fontSize: 19, fontWeight: 800, letterSpacing: '.12em' }}>KAALCHAKRA AI</div><div style={{ fontSize: 10, letterSpacing: '.16em', color: '#b9a98e', marginTop: 4 }}>RAJASTHAN · HERITAGE ATLAS</div></div>
      <div style={{ fontSize: 11, color: gold }}>UNESCO SERIAL PROPERTY · 2013</div>
    </header>
    <section style={{ padding: '28px 22px 18px' }}>
      <div style={{ color: gold, fontSize: 10, letterSpacing: '.18em', fontWeight: 700 }}>SIX LANDSCAPES · SIX DEFENSIVE SYSTEMS</div>
      <h1 style={{ margin: '8px 0 10px', fontSize: 'clamp(30px, 5vw, 54px)', lineHeight: 1.02 }}>Hill Forts of Rajasthan</h1>
      <p style={{ maxWidth: 900, color: muted, lineHeight: 1.65, margin: 0 }}>Explore the six forts inscribed together on UNESCO’s World Heritage List: plateau, ridge, forest, river, hill-palace and desert-town fortifications. Each profile separates documented facts from geometry that still requires archaeological survey.</p>
      <div style={{ display: 'flex', gap: 9, flexWrap: 'wrap', marginTop: 18 }}>
        {['6 UNESCO components', '8th–18th century heritage span', 'Source-linked profiles', 'Survey gaps disclosed'].map(v => <span key={v} style={{ border: '1px solid #d6b47d55', borderRadius: 20, padding: '7px 11px', color: '#e7d5b5', fontSize: 11 }}>{v}</span>)}
      </div>
    </section>
    <section style={{ padding: '0 18px 28px', display: 'grid', gridTemplateColumns: 'minmax(240px, 330px) minmax(0, 1fr)', gap: 14, alignItems: 'start' }}>
      <aside style={{ ...panel, padding: 14 }}>
        <label style={{ display: 'block', color: gold, fontSize: 10, letterSpacing: '.12em', marginBottom: 9 }}>FIND A FORT</label>
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search name, district, terrain…" style={{ width: '100%', boxSizing: 'border-box', padding: '11px 12px', borderRadius: 7, border: '1px solid #ffffff30', background: '#0b1420', color: ink, outline: 'none', marginBottom: 10 }} />
        <div style={{ display: 'grid', gap: 7 }}>
          {filtered.map((fort, i) => <button key={fort.id} onClick={() => setSelectedId(fort.id)} style={{ textAlign: 'left', padding: '12px', borderRadius: 8, border: selectedId === fort.id ? '1px solid #d6b47d' : '1px solid #ffffff20', background: selectedId === fort.id ? '#26384a' : '#142232', color: ink, cursor: 'pointer' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'center' }}><strong style={{ fontSize: 13 }}>{String(i + 1).padStart(2, '0')} · {fort.name}</strong><span style={{ color: gold, fontSize: 9 }}>UNESCO</span></div>
            <div style={{ color: muted, fontSize: 11, marginTop: 5 }}>{fort.district} · {fort.terrain}</div>
          </button>)}
          {filtered.length === 0 && <div style={{ color: muted, fontSize: 12, padding: 12 }}>No matching fort.</div>}
        </div>
        <div style={{ color: '#8292a3', fontSize: 10, lineHeight: 1.5, marginTop: 14 }}>Coordinates are the UNESCO component-site reference points, not boundaries or survey control points.</div>
      </aside>
      <article style={{ ...panel, padding: 'clamp(16px, 3vw, 26px)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          <span style={{ color: gold, fontSize: 10, letterSpacing: '.16em' }}>FIELD DOSSIER · {selected.district.toUpperCase()}</span>
          <span style={{ color: '#9eacb9', fontSize: 10 }}>UNESCO PROPERTY COMPONENT</span>
        </div>
        <h2 style={{ fontSize: 'clamp(25px, 4vw, 40px)', margin: '10px 0 5px' }}>{selected.name}</h2>
        <div style={{ color: gold, fontSize: 12 }}>{selected.terrain} · {selected.period}</div>
        <p style={{ color: '#d0d7de', lineHeight: 1.7, fontSize: 14, marginTop: 18 }}>{selected.identity}</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10, marginTop: 18 }}>
          <section style={{ background: '#0b1420', borderRadius: 8, padding: 14 }}><h3 style={{ color: gold, fontSize: 11, letterSpacing: '.12em', margin: '0 0 8px' }}>DEFENSIVE LOGIC</h3><p style={{ color: muted, fontSize: 12, lineHeight: 1.65, margin: 0 }}>{selected.strategicDesign}</p></section>
          <section style={{ background: '#0b1420', borderRadius: 8, padding: 14 }}><h3 style={{ color: gold, fontSize: 11, letterSpacing: '.12em', margin: '0 0 8px' }}>HISTORICAL CONTEXT</h3><p style={{ color: muted, fontSize: 12, lineHeight: 1.65, margin: 0 }}>{selected.historicalContext}</p></section>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 18, marginTop: 22 }}>
          <section><h3 style={{ color: gold, fontSize: 11, letterSpacing: '.12em' }}>ARCHITECTURAL SYSTEMS</h3><ul style={{ color: '#d0d7de', paddingLeft: 18, lineHeight: 1.8, fontSize: 12 }}>{selected.architecture.map(x => <li key={x}>{x}</li>)}</ul></section>
          <section><h3 style={{ color: gold, fontSize: 11, letterSpacing: '.12em' }}>FEATURES TO EXPLORE</h3><ul style={{ color: '#d0d7de', paddingLeft: 18, lineHeight: 1.8, fontSize: 12 }}>{selected.keyPlaces.map(x => <li key={x}>{x}</li>)}</ul></section>
        </div>
        <section style={{ marginTop: 16, borderTop: '1px solid #ffffff20', paddingTop: 15 }}>
          <h3 style={{ color: gold, fontSize: 11, letterSpacing: '.12em', margin: '0 0 8px' }}>EVIDENCE & MODEL LIMITS</h3>
          <p style={{ color: muted, fontSize: 12, lineHeight: 1.65, margin: 0 }}>{selected.evidence}</p>
          <div style={{ color: '#9eacb9', fontSize: 11, marginTop: 10 }}>Reference point: {selected.coordinates[0].toFixed(6)}° N, {selected.coordinates[1].toFixed(6)}° E</div>
          <a href={selected.source} target="_blank" rel="noreferrer" style={{ display: 'inline-block', color: gold, fontSize: 12, marginTop: 12 }}>Open source record ↗</a>
        </section>
      </article>
    </section>
    <footer style={{ padding: '0 22px 24px', color: '#8492a1', fontSize: 10, lineHeight: 1.6 }}>Research basis: UNESCO World Heritage Centre, “Hill Forts of Rajasthan” (inscribed 2013), and Rajasthan Tourism. This atlas is a documented reference interface, not a measured 3D reconstruction. No invented building dimensions or fabricated terrain are presented as archaeological fact.</footer>
    <style>{'@media(max-width:760px){section[style*="grid-template-columns: minmax(240px"]{grid-template-columns:1fr!important}}'}</style>
  </main>;
}

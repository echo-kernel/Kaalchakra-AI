# KAALCHAKRA AI — Historical World Reconstruction

An early web prototype for an India-first historical exploration platform with two modes:
- **Time Explorer:** interactive 3D environments.
- **Time Cinema:** guided camera journeys, with video rendering planned as a later milestone.

## Current prototype
- Responsive React + TypeScript + Vite interface.
- Three.js / React Three Fiber procedural 3D placeholder scene.
- Timeline control for three illustrative Nalanda-era views.
- Evidence-status labels and explicit warnings against treating placeholder geometry as an exact archaeological reconstruction.
- Cinema-mode preview toggle (not yet MP4 export).

## Run locally
Requires Node.js 20+.
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Architecture
- `src/App.tsx`: interface, timeline and scene.
- `src/style.css`: responsive dark interface.
- Future backend: Python + FastAPI.
- Future spatial database: PostgreSQL + PostGIS.
- Future asset pipeline: Blender + glTF/GLB.
- Future video pipeline: camera-path scene rendering + narration + MP4 encoding.

## Historical integrity
This repository currently contains a **procedural visual placeholder**, not a validated reconstruction of Nalanda. Before publishing any historical scene, attach source records, dates, provenance, uncertainty labels and review notes. Keep documented evidence separate from interpretive reconstruction and imaginative fill.

## Roadmap
1. Replace placeholder scene with a measured, source-linked Nalanda site model.
2. Add asset provenance and a historical evidence schema.
3. Add camera-path authoring and actual video export.
4. Add more Indian sites (Hampi, Sanchi, Dholavira, etc.).
5. Expand to world history.

## License
Not yet selected. Review third-party assets and data licenses before public distribution.
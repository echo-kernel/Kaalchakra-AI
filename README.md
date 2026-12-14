# KAALCHAKRA AI — Historical World Engine

An India-first prototype for exploring historical places in interactive 3D and, later, producing guided cinematic journeys.

## Current build: Nalanda site study
- Responsive React + TypeScript + Vite application.
- Interactive Three.js / React Three Fiber environment with orbit, zoom, layer toggles, day/night lighting and auto-rotation.
- Procedural schematic arrangement informed by published descriptions of Nalanda: courtyard viharas, a north–south axis, stupas, chaitya/temple forms and a landscape setting.
- Three broad period labels (600, 800 and 1100 CE); they are interpretive views, not exact year-specific reconstructions.
- Historical-integrity panel and source ledger to distinguish documented typologies from speculative geometry.

## Important accuracy statement
**This is not a measured archaeological reconstruction or a digital twin.** Building positions, dimensions, elevations, roof forms, materials and exact phase-by-phase arrangements in the current 3D scene are schematic. The scene is a procedural study that uses broad site characteristics documented by UNESCO and the Archaeological Survey of India. Do not present its geometry as archaeologically verified.

Read [the Nalanda reconstruction notes](docs/NALANDA_RECONSTRUCTION_NOTES.md) and [the structured evidence ledger](data/nalanda-evidence.json) before reusing the scene.

## Run locally
Requires Node.js 20+.
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

A GitHub Actions workflow runs the TypeScript check and Vite production build on pushes and pull requests. Successful runs upload the `dist/` folder as a workflow artifact.

## Architecture
- `src/App.tsx`: interface, timeline and procedural scene.
- `src/style.css`: responsive dark interface.
- `data/nalanda-evidence.json`: source ledger and claim status.
- `docs/NALANDA_RECONSTRUCTION_NOTES.md`: provenance and reconstruction limitations.
- Planned backend: Python + FastAPI.
- Planned spatial database: PostgreSQL + PostGIS.
- Planned asset pipeline: Blender + glTF/GLB, with provenance metadata.
- Planned video pipeline: camera paths, narration, rendering and MP4 encoding.

## Next technical milestones
1. Digitize and georeference published archaeological plans with scale and uncertainty.
2. Build separate measured-remains and hypothetical-restoration asset layers.
3. Attach source page, date, phase, confidence and license metadata to each 3D asset.
4. Add camera-path authoring, narration and actual MP4 export.
5. Expand to other Indian sites, then global historical environments.

## Sources
- [UNESCO World Heritage Centre — Nalanda Mahavihara](https://whc.unesco.org/en/list/1502)
- [UNESCO nomination dossier — planning and architecture](https://whc.unesco.org/uploads/nominations/1502.pdf)
- [Archaeological Survey of India — Nalanda](https://asi.nic.in/search?searchText=nalanda)
- [ISRO — Atlas of Cultural Heritage Sites of India](https://www.isro.gov.in/media_isro/pdf/Publications/book/Atlasfinal28april_2023spread.pdf)

## License
No project-wide license has been selected. Review third-party assets, data and source-document terms before distribution.

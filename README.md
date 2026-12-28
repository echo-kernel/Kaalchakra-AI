# KAALCHAKRA AI — Historical World Engine

An India-first prototype for exploring historical places in interactive 3D.

## Current build: Raigad Fort terrain study

- Responsive React + TypeScript + Vite application.
- Interactive Three.js / React Three Fiber scene with orbit, zoom, two-finger pan, day/night lighting, auto-rotation and view reset.
- Local elevation raster decoded from the checked-in Terrarium-encoded PNG payload at `public/data/raigad-terrarium.b64`.
- Terrain mesh generated from the elevation samples, with vertex normals and a procedural fallback surface appearance.
- Optional satellite imagery draped over the terrain from Esri World Imagery tiles.
- Landmark study layer for Maha Darwaja, Rajsabha, Nagarkhana Darwaja, Bazaar Peth, Jagdishwar Temple, Shivaji Maharaj Samadhi, water features and Hirkani Buruj.

## Accuracy and provenance

**This is an exploratory terrain and landmark visualization, not a survey-grade digital twin or an archaeologically verified reconstruction.** The terrain is derived from elevation data; landmark anchors are approximate relative placements, not surveyed coordinates. Individual monument forms are illustrative. Satellite imagery is a visual basemap and does not validate the monument geometry or placements.

Keep these distinctions clear when presenting, publishing or extending the scene. Add source citations and confidence metadata before treating any landmark dimensions or placements as verified.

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

The build script runs the TypeScript project build before the Vite production bundle.

## Main files

- `src/App.tsx`: application shell, controls and Three.js canvas.
- `src/RaigadDEMScene.tsx`: elevation decoding, terrain mesh, satellite tile loading and scene lighting.
- `src/RaigadLandmarks.tsx`: illustrative monument and water-feature geometry with approximate relative anchors.
- `public/data/raigad-terrarium.b64`: checked-in elevation image payload.

## Known limitations

- Satellite imagery depends on the external Esri tile service and may fail because of network, availability or browser CORS restrictions. The elevation terrain remains available when imagery fails.
- Landmark positions and geometry are illustrative; they must not be used for navigation, measurement or archaeological claims.
- The current scene does not yet provide a georeferenced monument plan, uncertainty visualization, per-landmark source citations in the UI, or authored camera-path export.
- Performance depends on the device's GPU and browser. The terrain mesh and satellite mosaic are generated client-side.

## Planned technical milestones

1. Georeference published archaeological plans and document scale, coordinate reference system and uncertainty.
2. Separate measured remains from hypothetical restoration assets.
3. Attach source page, date, phase, confidence and license metadata to each asset.
4. Add authored camera paths, narration and MP4 export.
5. Expand to other Indian sites and then global historical environments.

## License

No project-wide license has been selected. Review third-party data, imagery, source documents and asset terms before distribution.

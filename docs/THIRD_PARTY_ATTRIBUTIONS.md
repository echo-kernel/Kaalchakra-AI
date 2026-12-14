# Third-party attribution

## Raigad elevation terrain

The Raigad terrain elevation crop in `public/data/raigad-terrarium.b64` is adapted from the terrain data distributed by:

- Project: [Forts of Swarajya — 3D Artifacts](https://github.com/akashtalole/3D-Artifacts/tree/main/projects/shivaji-forts)
- Project site: https://akashtalole.github.io/3D-Artifacts/projects/shivaji-forts/
- Project source license: MIT.
- Terrain source described by the upstream project: Terrarium elevation tiles, AWS Open Data / Mapzen / Tilezen, based mainly on SRTM.
- Raigad crop metadata: 448 × 448 samples, approximately 9.074858 metres per pixel, zoom 14; summit reference pixel (258, 152); global pixel origin (2952566, 1880806).

The terrain is an elevation-derived surface, not a photogrammetric scan or a high-resolution surveyed DEM. Its source elevation data has approximately 30 m underlying SRTM resolution, sampled onto a roughly 9 m grid.

## Raigad satellite imagery

The Raigad terrain scene requests a matching crop from the ArcGIS World Imagery tile service at runtime:

- Service: https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer
- Tile level: zoom 15, aligned to the elevation crop's global Web-Mercator pixel origin.
- Attribution: **Esri, Maxar, Earthstar Geographics, and the GIS User Community.**
- Imagery is draped over the elevation mesh; it is not used as a source of elevation or as proof of historical building footprints.

The imagery requires an internet connection. If the tile service is unavailable or blocks the browser request, the scene falls back to its elevation-coloured terrain.

## Historical references

- Government of Maharashtra, Raigad District — [Forts in Raigad](https://raigad.gov.in/en/tourist-place/forts-in-raigad/).
- Government of Maharashtra, Raigad District — [Official fort photo gallery](https://raigad.gov.in/en/gallery/forts-in-raigad/).

The official district page identifies the Maha Darwaja, Ganga Sagar Lake, Nagarkhana Darwaja, the throne court and Hirkani Buruj. The gallery includes photographs of the throne place, Nagarkhana Darwaja, Samadhi, Jagdishwar Temple, Maha Darwaja, marketplace ruins and Takmak Tok. These references guide later monument modelling; they do not provide georeferenced archaeological footprints.

## Landmark reconstruction notes\n\nThe individually modelled Raigad monument studies and their evidence/limitations are documented in [RAIGAD_LANDMARK_RECONSTRUCTION.md](./RAIGAD_LANDMARK_RECONSTRUCTION.md). These are architectural studies with approximate relative anchors, not survey-positioned footprints.\n\n## Reconstruction limits

The previous automatically traced perimeter wall has been removed because an elevation threshold is not a reliable substitute for a surveyed fortification plan. No monument footprints are currently claimed to be survey-positioned. Accurate placement and detailed modelling of the Maha Darwaja, Nagarkhana, Raj Sadar, Jagdishwar Temple, Samadhi, Bazaar Peth, tanks and bastions still require measured plans, elevations, archaeological records or field survey.

Please retain this attribution when redistributing adapted source code or terrain data, and follow the imagery service's applicable terms and attribution requirements.

# Third-party attribution

## Raigad elevation terrain

The Raigad terrain elevation crop in `public/data/raigad-terrarium.b64` is derived from the Terrarium-encoded elevation dataset distributed by the MIT-licensed project:

- Project: [Forts of Swarajya — 3D Artifacts](https://github.com/akashtalole/3D-Artifacts/tree/main/projects/shivaji-forts)
- Project site: https://akashtalole.github.io/3D-Artifacts/projects/shivaji-forts/
- License: MIT (project source)
- Terrain source described by the upstream project: Terrarium elevation tiles, AWS Open Data / Mapzen / Tilezen, based mainly on SRTM.
- Raigad crop metadata: 448 × 448 samples, approximately 9.074858 metres per pixel, zoom 14; summit reference pixel (258, 152).

The source project's own documentation says the elevation terrain and fort wall tracing are based on real terrain, while buildings and their placements are indicative rather than surveyed archaeological plans. KAALCHAKRA AI uses the elevation crop to construct its terrain surface and traces an indicative perimeter wall from the elevation contour. This is not a photogrammetric model or a surveyed archaeological reconstruction.

Please retain this attribution when redistributing the terrain data or adapted source code. Review the upstream repository's current license and data notes before using its other assets.

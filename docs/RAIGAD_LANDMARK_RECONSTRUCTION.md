# Raigad landmark reconstruction notes

## Scope

This milestone adds a 3D landmark study layer to the existing elevation-derived terrain and satellite drape. It models the following individually rather than using generic fort-wall geometry:

- Maha Darwaja: paired bastions, arched entrance and stepped approach.
- Rajsabha / Raj Sadar: open rectangular audience court, using the published 220 × 124 ft dimensions from the Maharashtra Government heritage feature.
- Nagarkhana Darwaja: ceremonial entrance represented opposite the throne/court axis.
- Bazaar Peth: two parallel ranges of low shop remains around a central lane.
- Jagdishwar Temple: east-facing mandapa and sanctum massing.
- Chhatrapati Shivaji Maharaj Samadhi: octagonal memorial platform and canopy form.
- Hatti Tank and Ganga Sagar Tank: separate water-feature studies.
- Hirkani Buruj: cliff-edge bastion study.

## Evidence used

1. Government of Maharashtra, Raigad District, [Forts in Raigad](https://raigad.gov.in/en/tourist-place/forts-in-raigad/): identifies Ganga Sagar Lake, Maha Darwaja, throne court, Nagarkhana Darwaja and Hirkani Buruj; notes the acoustic relationship between the throne and entrance.
2. Press Information Bureau, Ministry of Culture, [Progress and Challenges of Conservation, Restoration and Excavation of Raigad Fort](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2086005&lang=2&reg=48): confirms ASI conservation/excavation of Maha Darwaza, Simhasana, Nagarkhana, Jagdishwar temple, Bazaar Peth, Hatti tank walls, Palkhi and Meena Darwaza, Samadhi and Ashtapradhan wada.
3. Press Information Bureau, Ministry of Culture, [History of Raigad Fort](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2068819&lang=2&reg=48): describes the fort's history, Bazaar Peth arrangement, Jagdishwar temple plan and Samadhi.
4. Government of Maharashtra, [Maharashtra Ahead — Raigad heritage feature](https://dgipr.maharashtra.gov.in/sites/default/files/2020-07/MAhead-Mar2020.pdf): describes the Rajsabha as 220 × 124 ft, east-facing; the Bazaar Peth as parallel stone plinth rows; and Jagdishwar temple as east-facing with mandapa and sanctum.

## Critical accuracy statement

The existing DEM is SRTM-derived terrain, not a high-resolution archaeological survey. The imagery is a satellite basemap draped over that terrain. The landmark meshes are evidence-led architectural studies, but their current local scene anchors are **illustrative relative placements**. They are not georeferenced ASI footprints, and the code deliberately labels the layer as approximate. The model does not claim to reproduce lost roofs, exact stone courses, exact historical elevations or the full 1674 appearance. A measured ASI plan, georeferenced survey, or field control points are required before any landmark can be called positionally accurate.

The Hirkani Buruj model is a bastion-form study; its current scene anchor is indicative, not a verified cliff-edge coordinate. Tank shapes and water extents are also illustrative rather than surveyed shorelines.

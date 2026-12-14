# Nalanda reconstruction notes

## Purpose
This project contains an interactive, evidence-informed *visual study* of Nalanda Mahavihara. It is not a measured reconstruction, a digital twin, or an archaeological survey model.

## Documented site characteristics used by the scene
- The archaeological property contains remains of viharas, stupas, chaityas, shrines and associated art.
- The excavated remains demonstrate a change from an earlier stupa-centred grouping to a more formal north–south linear arrangement.
- Viharas are quadrangular residential/educational buildings organized around a central court, with cells and a surrounding verandah.
- The property includes multiple construction phases spanning many centuries.

## What the current 3D scene does
- Uses a north–south axis as a high-level spatial cue.
- Represents quadrangular courtyard monasteries, stupas and temple/chaitya-like forms.
- Uses procedural geometry and approximate relative placement to make the site explorable.
- Offers broad period labels (600, 800 and 1100 CE), not a simulation of verified year-specific building states.

## What the current scene does NOT claim
- Exact building coordinates, dimensions, heights, materials, roof forms or complete site boundaries.
- An exact reconstruction of the libraries, gates, boundary walls or lost upper storeys.
- A precise reconstruction of a single archaeological construction phase.
- Photorealism, photogrammetry, or measured geometry.

## Source ledger

### S1 — UNESCO World Heritage Centre, property description
https://whc.unesco.org/en/list/1502
Supports the existence and significance of viharas, stupas, shrines and art, the broad chronology, and the site's archaeological status.

### S2 — UNESCO nomination dossier, site planning and layout
https://whc.unesco.org/uploads/nominations/1502.pdf
See the section titled "Site Planning and layout" (around dossier page 39). Supports the north–south axis and the documented evolution from stupa-centred clustering to linear alignment. It also explicitly notes that some lost features remain debatable without physical evidence.

### S3 — UNESCO nomination dossier, architecture and construction
https://whc.unesco.org/uploads/nominations/1502.pdf
See the section titled "Architecture and Construction" (around dossier page 47). Supports the broad typologies of stupas, chaityas and viharas and discusses construction phases and forms.

### S4 — Archaeological Survey of India, Nalanda search result / site overview
https://asi.nic.in/search?searchText=nalanda
Supports the excavated complex's broad arrangement, the north–south passage, monasteries and temple groups, and the recurring courtyard/verandah/cell plan.

### S5 — ISRO, Atlas of Cultural Heritage Sites of India (Nalanda entry)
https://www.isro.gov.in/media_isro/pdf/Publications/book/Atlasfinal28pril_2023spread.pdf
Provides a secondary geospatial/heritage overview and describes the general monastery layout and site arrangement.

## Next evidence-to-asset workflow
1. Obtain the relevant published ASI site plan and individual structure plans/elevations.
2. Georeference the plan and record scale, north direction, source page and digitization uncertainty.
3. Model excavated remains separately from hypothetical restored superstructures.
4. Attach provenance, confidence and phase metadata to every GLB asset.
5. Keep speculative roofs, lost floors, doors, finishes, people and daily-life activity in a separately toggleable interpretation layer.
6. Have the reconstruction reviewed by a qualified archaeologist / architectural historian before calling it historically accurate.

## License and attribution
Source links are provided for research provenance. This repository does not redistribute the source documents or claim ownership of third-party archaeological drawings, photographs or models. Check each source's terms before reusing its images or geometry.

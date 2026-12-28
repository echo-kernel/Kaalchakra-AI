export type RajasthanFort = {
  id: string;
  name: string;
  district: string;
  coordinates: [number, number];
  terrain: string;
  period: string;
  identity: string;
  strategicDesign: string;
  architecture: string[];
  keyPlaces: string[];
  historicalContext: string;
  evidence: string;
  source: string;
};

export const rajasthanForts: RajasthanFort[] = [
  {
    id: 'chittorgarh', name: 'Chittorgarh Fort', district: 'Chittorgarh',
    coordinates: [24.883333, 74.646111], terrain: 'Isolated rocky plateau',
    period: '8th–16th centuries (major surviving phases)',
    identity: 'A former Sisodia Mewar capital and the largest, most monumentally varied component of the UNESCO serial property.',
    strategicDesign: 'A long, elevated plateau controls the approaches from the surrounding plain. The historic ascent follows a winding road through a sequence of defensive gates rather than a single exposed entrance.',
    architecture: ['Successive defensive gates and fortified approach', 'Large palace and residential remains', 'Hindu and Jain sacred buildings', 'Memorial structures and water-management works'],
    keyPlaces: ['Vijay Stambha', 'Kirti Stambha', 'Rana Kumbha Palace', 'Padmini Palace', 'Gaumukh reservoir', 'Seven-gate approach including Rampol and Surajpol'],
    historicalContext: 'UNESCO identifies Chittorgarh as a former Sisodia capital associated with three famous sieges. Its surviving remains span several centuries; individual legends should be distinguished from the archaeological record.',
    evidence: 'UNESCO nomination and Rajasthan Tourism describe the plateau, defensive approach and monument group. Exact building footprints and elevations are not modelled here.',
    source: 'https://whc.unesco.org/en/list/247/'
  },
  {
    id: 'kumbhalgarh', name: 'Kumbhalgarh Fort', district: 'Rajsamand',
    coordinates: [25.148889, 73.580278], terrain: 'Aravalli ridges and forested hills',
    period: '15th century core; later additions',
    identity: 'A Mewar refuge-fort whose defensive system follows the contours of the Aravalli range.',
    strategicDesign: 'The enceinte and bastions track the ridgelines, using steep slopes as part of the defensive system. The long perimeter connects gates, watch positions, temple precincts and the palace zone.',
    architecture: ['Extensive curtain wall and rounded bastions', 'Multiple fortified gates', 'Hindu and Jain temple groups', 'Palace complex including the later Badal Mahal'],
    keyPlaces: ['Badal Mahal / Palace of Clouds', 'Neelkanth Mahadev Temple', 'Golerao Jain temples', 'Ram Pol and other gates', 'Long hill-ridge ramparts'],
    historicalContext: 'Built under Rana Kumbha in the 15th century. UNESCO notes that its principal construction has unusual architectural coherence and attributes its design to Mandan, an architect and theorist at Kumbha’s court.',
    evidence: 'Rajasthan Tourism describes the 15th-century foundation and approximately 36 km wall; UNESCO identifies the coherent design and architect Mandan. Wall length is a commonly reported figure, not a surveyed mesh in this project.',
    source: 'https://whc.unesco.org/en/list/247/'
  },
  {
    id: 'ranthambore', name: 'Ranthambore Fort', district: 'Sawai Madhopur',
    coordinates: [26.020278, 76.455000], terrain: 'Forest-covered isolated hill',
    period: 'Early medieval origins; major Chauhan-era history',
    identity: 'A forest hill-fort set within the rugged landscape now protected by Ranthambore National Park.',
    strategicDesign: 'The hill rises above the surrounding forest and plain. Fortification, gateways, temples and reservoirs occupy the summit and upper slopes; the wooded setting forms a major part of its defensive character.',
    architecture: ['Massive defensive walls and gates', 'Palace remains associated with Hammir', 'Temple precincts and cenotaphs', 'Tanks and reservoirs'],
    keyPlaces: ['Hammir Palace remains', 'Ganesh Temple', 'Toran Dwar', 'Mahadeo Chhatri', 'Sametonki Haveli'],
    historicalContext: 'UNESCO recognises Ranthambore as a forest hill-fort and highlights the remains of Hammir’s palace. Rajasthan Tourism associates the fort with the Chauhans and the campaigns of the early 14th century.',
    evidence: 'UNESCO and Rajasthan Tourism provide the forest-fort typology and named features. A precise chronological building-by-building survey is not represented.',
    source: 'https://www.tourism.rajasthan.gov.in/ranthambore-fort.html'
  },
  {
    id: 'gagron', name: 'Gagron Fort', district: 'Jhalawar',
    coordinates: [24.626389, 76.187222], terrain: 'River confluence and hill pass',
    period: 'Medieval fortification; developed over multiple phases',
    identity: 'A distinctive river-protected fort whose setting is central to its defensive logic.',
    strategicDesign: 'The fort occupies a strategic position beside the Ahu and Kali Sindh river system. Water barriers and the nearby hill pass create a defensive and trade-route position unlike the hilltop plateau forts.',
    architecture: ['Fortified perimeter integrated with river edges', 'Gates and defensive walls', 'Palace and residential remains', 'Religious structures within the precinct'],
    keyPlaces: ['River-facing fort walls', 'Main fortified gateways', 'Palace precinct', 'Temple and sacred structures'],
    historicalContext: 'UNESCO singles out Gagron as an exemplar of a river-protected fort and notes its strategic position controlling routes through a hill pass.',
    evidence: 'The river-protected typology and trade-route role are directly supported by UNESCO. The exact historic riverbank line and individual structure geometry require measured survey.',
    source: 'https://whc.unesco.org/en/list/247/'
  },
  {
    id: 'amber', name: 'Amber (Amer) Fort', district: 'Jaipur',
    coordinates: [26.984722, 75.851944], terrain: 'Aravalli hill above Maota Lake',
    period: 'Fort-palace complex; major 16th–17th-century phases',
    identity: 'A Rajput hill fort and palace complex whose later courtly architecture expresses Rajput–Mughal exchange.',
    strategicDesign: 'The fort-palace occupies a ridge above Maota Lake. A sequence of gates and courtyards moves from defensive access to ceremonial, residential and private court spaces.',
    architecture: ['Multi-courtyard palace planning', 'Defensive hill walls and gates', 'Painted and inlaid palace interiors', 'Gardens and water features'],
    keyPlaces: ['Suraj Pol', 'Jaleb Chowk', 'Diwan-i-Aam', 'Ganesh Pol', 'Sheesh Mahal', 'Sukh Niwas', 'Maota Lake and Kesar Kyari'],
    historicalContext: 'UNESCO identifies Amber as a key 17th-century phase in a shared Rajput–Mughal court style, especially the buildings and gardens added under Mirza Raja Jai Singh I.',
    evidence: 'The UNESCO statement supports the court-style interpretation and 17th-century phase. The whole complex contains multiple construction periods; it should not be reduced to one construction date.',
    source: 'https://whc.unesco.org/en/list/247/'
  },
  {
    id: 'jaisalmer', name: 'Jaisalmer Fort', district: 'Jaisalmer',
    coordinates: [26.912500, 70.912500], terrain: 'Trikuta hill in the Thar Desert',
    period: 'Founded in 1156; continuously altered and inhabited',
    identity: 'A living fortified desert town where homes, shops, temples and streets remain inside the historic walls.',
    strategicDesign: 'The fort rises from the desert on Trikuta hill. Its elevated position and encircling defensive walls protect an urban settlement rather than only a royal garrison.',
    architecture: ['Golden-yellow sandstone fortifications', 'Concentric defensive wall system and bastions', 'Dense lanes and historic merchant houses (havelis)', 'Jain temple group and palace precinct'],
    keyPlaces: ['Raj Mahal / palace precinct', 'Jain temples', 'Havelis and residential lanes', 'Fort gates and bastions', 'Living market streets'],
    historicalContext: 'Founded by Rawal Jaisal in 1156 according to Rajasthan Tourism. UNESCO identifies it as a desert hill-fort with an inhabited township and a significant group of Jain temples.',
    evidence: 'UNESCO and Rajasthan Tourism support its desert setting, living urban character and 12th-century foundation. No individual house is reconstructed in this atlas.',
    source: 'https://www.tourism.rajasthan.gov.in/jaisalmer.html'
  }
];

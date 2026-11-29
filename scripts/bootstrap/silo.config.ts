// Silo: Two continuities: the Apple TV series and Howey's books. Wikipedia says the series is "based on the Silo trilogy of novels (Wool, Shift, and Dust)", and Yost sa
// Generated from research (w7/research-silo.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'silo', name: "Silo", short_name: "Silo", order: 145, enabled: true,
  accent: { primary: '#C9A227', secondary: '#2E3B32' }, default_continuity: 'silo-apple-tv', data_dir: 'silo', last_verified: null,
  description: "Hugh Howey's Silo novels (Wool, Shift, Dust and three short stories) about the last humans living in underground silos, and the Apple TV series adapted from them.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "silo-apple-tv",
  "universe": "silo",
  "name": "Silo (Apple TV series)",
  "short_name": "Silo",
  "order": 1,
  "kind": "shared",
  "calendar": {
   "kind": "ordered-only"
  },
  "branches": [
   {
    "id": "main",
    "label": "Main",
    "marker": "dot",
    "description": "",
    "placeable": true,
    "parent": null,
    "diverges_at": null,
    "merges_into": null,
    "is_main": true
   }
  ],
  "grouping_schemes": [],
  "alt_orders": [],
  "description": "Graham Yost's Apple TV series (2023–2027), adapting Wool, Shift and Dust. It gives no calendar years on screen. Wikipedia: \"Silo is an American science fiction dystopian drama television series created by Graham Yost, based on the Silo trilogy of novels (Wool, Shift, and Dust) by author Hugh Howey.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Silo_(TV_series)&oldid=1388481176"
  ],
  "notes": ""
 },
 {
  "id": "silo-howey-books",
  "universe": "silo",
  "name": "Silo (Hugh Howey novels and stories)",
  "short_name": "Silo",
  "order": 2,
  "kind": "shared",
  "calendar": {
   "kind": "gregorian"
  },
  "branches": [
   {
    "id": "main",
    "label": "Main",
    "marker": "dot",
    "description": "",
    "placeable": true,
    "parent": null,
    "diverges_at": null,
    "merges_into": null,
    "is_main": true
   }
  ],
  "grouping_schemes": [],
  "alt_orders": [],
  "description": "Howey's Wool (2011–12), Shift (2013) and Dust (2013), plus three short stories (2014–15). Wikipedia dates them 2049–2345. Wikipedia: \"Silo is a dystopian series of post-apocalyptic science fiction books by American writer Hugh Howey. … Along with Wool, the series consists of Shift, Dust, and three short stories. The series has also been adapted as a graphic novel and a television series on Apple TV+.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Silo_(series)&oldid=1383685220"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "amc-studios",
  "label": "Amc Studios",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "hugh-howey",
  "label": "Hugh Howey",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 }
];
export const PLATFORMS: Platform[] = [
 {
  "id": "apple-tv",
  "label": "apple-tv",
  "kind": "broadcast",
  "note": ""
 },
 {
  "id": "book",
  "label": "book",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["silo-apple-tv","silo-howey-books"];

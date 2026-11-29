// Ice Age: One continuity. The Mammoth Christmas article says the special is "part of the Ice Age franchise" and sets it by reference to films 3 and 4. The Egg-Scapade art
// Generated from research (w7/research-ice-age.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'ice-age', name: "Ice Age", short_name: "Ice Age", order: 158, enabled: true,
  accent: { primary: '#8FD3F4', secondary: '#2C3E50' }, default_continuity: 'ice-age-main', data_dir: 'ice-age', last_verified: null,
  description: "Blue Sky Studios' Ice Age films, the Mammoth Christmas and Egg-Scapade specials, and The Ice Age Adventures of Buck Wild.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "ice-age-main",
  "universe": "ice-age",
  "name": "Ice Age (films and specials)",
  "short_name": "Ice Age",
  "order": 1,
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
  "description": "The five theatrical films, the Mammoth Christmas and Great Egg-Scapade specials, and The Ice Age Adventures of Buck Wild, placed in one timeline by the sources' own anchors. Wikipedia: \"Ice Age: A Mammoth Christmas is \"part of the Ice Age franchise\", and its article dates it \"Eight years after the events of the third film and seven years before the events of the fourth film\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Ice_Age%3A_A_Mammoth_Christmas&oldid=1388483787",
   "https://en.wikipedia.org/w/index.php?title=Ice_Age%3A_The_Great_Egg-Scapade&oldid=1383418622",
   "https://en.wikipedia.org/w/index.php?title=Ice_Age_%28franchise%29&oldid=1387647831"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "blue-sky-studios",
  "label": "Blue Sky Studios",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "20th-century-animation",
  "label": "20th Century Animation",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 }
];
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["ice-age-main"];

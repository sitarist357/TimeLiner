// Rush Hour: Two continuities. The three films form one. The CBS series is "based on the film of the same name" with new leads (Jon Foo as Lee, Justin Hires as Carter, who i
// Generated from research (w7/research-rush-hour.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'rush-hour', name: "Rush Hour", short_name: "Rush Hour", order: 201, enabled: true,
  accent: { primary: '#C1121F', secondary: '#FFB703' }, default_continuity: 'rh-films', data_dir: 'rush-hour', last_verified: null,
  description: "Chan and Tucker's three films (1998, 2001, 2007) and the 2016 CBS series, which is a separate continuity.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "rh-films",
  "universe": "rush-hour",
  "name": "Rush Hour (films)",
  "short_name": "Rush Hour",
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
  "description": "The three New Line Cinema films with Jackie Chan and Chris Tucker. Wikipedia: \"Rush Hour 3 is \"the third installment in the Rush Hour franchise and the sequel to Rush Hour 2 (2001).\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Rush_Hour_3&oldid=1384464252",
   "https://en.wikipedia.org/w/index.php?title=Rush_Hour_(1998_film)&oldid=1387999398"
  ],
  "notes": ""
 },
 {
  "id": "rh-tv",
  "universe": "rush-hour",
  "name": "Rush Hour (2016 TV series)",
  "short_name": "Rush Hour",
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
  "description": "The CBS series, \"based on the film of the same name\" with new leads (Jon Foo and Justin Hires). Separate continuity per the brief. Wikipedia: \"Rush Hour (TV) \"is an American police procedural comedy-drama television series ... that is based on the film of the same name.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Rush_Hour_(American_TV_series)&oldid=1388374767"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "new-line-cinema",
  "label": "New Line Cinema",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "doozer",
  "label": "Doozer",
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
export const SORT_BY_YEAR = ["rh-films","rh-tv"];

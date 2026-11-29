// Taken: Two continuities. The three films form one. The NBC series is an origin story ("based on the Taken film series ... an origin story for Bryan Mills") with a diff
// Generated from research (w7/research-taken.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'taken', name: "Taken", short_name: "Taken", order: 202, enabled: true,
  accent: { primary: '#22223B', secondary: '#8D99AE' }, default_continuity: 'taken-films', data_dir: 'taken', last_verified: null,
  description: "Liam Neeson as Bryan Mills in the three films, and the 2017 NBC prequel series starring Clive Standen.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "taken-films",
  "universe": "taken",
  "name": "Taken (films)",
  "short_name": "Taken",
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
  "description": "The three EuropaCorp films with Liam Neeson as Bryan Mills. Wikipedia: \"Taken 3 is \"the third and final film in the Taken trilogy, following Taken (2008) and Taken 2 (2012).\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Taken_3&oldid=1387423346",
   "https://en.wikipedia.org/w/index.php?title=Taken_(film)&oldid=1382913587"
  ],
  "notes": ""
 },
 {
  "id": "taken-tv",
  "universe": "taken",
  "name": "Taken (2017 TV series)",
  "short_name": "Taken",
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
  "description": "The NBC prequel series, \"an origin story for Bryan Mills\" played by Clive Standen. Separate continuity per the brief. Wikipedia: \"Taken (TV) \"is an action-thriller television series based on the Taken film series. It is an origin story for Bryan Mills (Clive Standen), the character played by Liam Neeson in the trilogy.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Taken_(2017_TV_series)&oldid=1387255004"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "europacorp",
  "label": "Europacorp",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "alexander-cary",
  "label": "Alexander Cary",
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
export const SORT_BY_YEAR = ["taken-films","taken-tv"];

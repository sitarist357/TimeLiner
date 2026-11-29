// Ozark: One continuity: a single four-season series. No source gives in-universe years for the seasons, so all four are undated.
// Generated from research (w7/research-ozark.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'ozark', name: "Ozark", short_name: "Ozark", order: 271, enabled: true,
  accent: { primary: '#0F3B4A', secondary: '#1B1B1B' }, default_continuity: 'ozark-main', data_dir: 'ozark', last_verified: null,
  description: "Netflix crime drama about Marty and Wendy Byrde laundering money for a Mexican cartel at the Lake of the Ozarks; four seasons 2017-2022.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "ozark-main",
  "universe": "ozark",
  "name": "Ozark",
  "short_name": "Ozark",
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
  "description": "The four Netflix seasons about the Byrde family. Wikipedia: \"The series stars Jason Bateman and Laura Linney as Marty and Wendy Byrde, a married couple who moves their family to the Lake of the Ozarks to continue their work laundering money for a Mexican drug cartel.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Ozark_(TV_series)&oldid=1388521837"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "mrc-television",
  "label": "Mrc Television",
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
export const SORT_BY_YEAR = ["ozark-main"];

// House: One continuity: a single series with no canon spin-offs. Wikipedia lists foreign remakes (Dr. Richter, Hekimoğlu) under 'related'; they are separate productions
// Generated from research (w7/research-house.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'house', name: "House", short_name: "House", order: 150, enabled: true,
  accent: { primary: '#1F4E79', secondary: '#C8102E' }, default_continuity: 'house-main', data_dir: 'house', last_verified: null,
  description: "David Shore's Fox medical drama (2004–2012): Dr. Gregory House and his diagnostics team at Princeton-Plainsboro Teaching Hospital, over eight seasons.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "house-main",
  "universe": "house",
  "name": "House",
  "short_name": "House",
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
  "description": "The Fox series, eight seasons at Princeton-Plainsboro Teaching Hospital in New Jersey. Wikipedia: \"House (also known as House, M.D. and Dr. House in some international markets) is an American medical drama television series created by David Shore for Fox. It aired for eight seasons from November 16, 2004 to May 21, 2012.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=House_(TV_series)&oldid=1388471010"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "heel",
  "label": "Heel",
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
export const SORT_BY_YEAR = ["house-main"];

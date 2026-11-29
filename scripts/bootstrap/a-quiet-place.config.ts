// A Quiet Place: One continuity. The film series article lists the films together and Part III is described as the trilogy finale of the same family. The 2024 Day One is a prequ
// Generated from research (w7/research-a-quiet-place.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'a-quiet-place', name: "A Quiet Place", short_name: "A Quiet Place", order: 210, enabled: true,
  accent: { primary: '#2E4A3F', secondary: '#C8B560' }, default_continuity: 'aqp-main', data_dir: 'a-quiet-place', last_verified: null,
  description: "Blind sound-hunting aliens and the Abbott family: two films, a prequel (Day One) and a scheduled third film.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "aqp-main",
  "universe": "a-quiet-place",
  "name": "A Quiet Place (film series)",
  "short_name": "A Quiet Place",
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
  "description": "The four films, one family and one story world, including the prequel Day One. Wikipedia: \"Part III: \"serving as the third and final film in a trilogy that began with A Quiet Place (2018)\". Day One is a prequel per the film series article.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=A_Quiet_Place_(film_series)&oldid=1388608101",
   "https://en.wikipedia.org/w/index.php?title=A_Quiet_Place&oldid=1386533928",
   "https://en.wikipedia.org/w/index.php?title=A_Quiet_Place_Part_II&oldid=1388684740",
   "https://en.wikipedia.org/w/index.php?title=A_Quiet_Place_Part_III&oldid=1381666826",
   "https://en.wikipedia.org/w/index.php?title=A_Quiet_Place%3A_Day_One&oldid=1385074153"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "platinum-dunes",
  "label": "Platinum Dunes",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "studio-not-stated",
  "label": "Studio Not Stated",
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
export const SORT_BY_YEAR = ["aqp-main"];

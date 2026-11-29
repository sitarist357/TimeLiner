// Pacific Rim: One continuity. The Black article: "Set in the same universe as the original film". No source says the anime is separate.
// Generated from research (w7/research-pacific-rim.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'pacific-rim', name: "Pacific Rim", short_name: "Pacific Rim", order: 213, enabled: true,
  accent: { primary: '#1C4E80', secondary: '#E4572E' }, default_continuity: 'pacific-rim-main', data_dir: 'pacific-rim', last_verified: null,
  description: "Giant mecha (Jaegers) versus Kaiju from a Pacific Rim portal: two films and a Netflix anime set in the same world.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "pacific-rim-main",
  "universe": "pacific-rim",
  "name": "Pacific Rim (films and Netflix anime)",
  "short_name": "Pacific Rim",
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
  "description": "The 2013 film, Uprising, and The Black: one world per the sources. Wikipedia: \"The Black article: \"Set in the same universe as the original film, a race of monsters called Kaiju arise from the Pacific Rim and overrun the continent of Australia.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Pacific_Rim_(franchise)&oldid=1372967649",
   "https://en.wikipedia.org/w/index.php?title=Pacific_Rim_(film)&oldid=1388430214",
   "https://en.wikipedia.org/w/index.php?title=Pacific_Rim_Uprising&oldid=1387415383",
   "https://en.wikipedia.org/w/index.php?title=Pacific_Rim%3A_The_Black&oldid=1387242759"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "legendary-pictures",
  "label": "Legendary Pictures",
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
 },
 {
  "id": "polygon-pictures",
  "label": "Polygon Pictures",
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
export const SORT_BY_YEAR = ["pacific-rim-main"];

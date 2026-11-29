// National Treasure: One continuity. The franchise article says the TV series 'is also being treated as canon' and the Edge of History lead calls it 'a continuation of the National 
// Generated from research (w7/research-national-treasure.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'national-treasure', name: "National Treasure", short_name: "National Treasure", order: 206, enabled: true,
  accent: { primary: '#7A4B2A', secondary: '#D4AF37' }, default_continuity: 'nt-main', data_dir: 'national-treasure', last_verified: null,
  description: "Ben Gates and the hunt for the Templar treasure: the 2004 and 2007 films and the Disney+ series Edge of History.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "nt-main",
  "universe": "national-treasure",
  "name": "National Treasure (films and series)",
  "short_name": "National Treasure",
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
  "description": "Two films and the Disney+ series Edge of History, which the franchise article says is 'being treated as canon'. Wikipedia: \"the TV series National Treasure: Edge of History is also being treated as canon\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=National_Treasure_(franchise)&oldid=1386419931"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "walt-disney-pictures",
  "label": "Walt Disney Pictures",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "jerry-bruckheimer-television",
  "label": "Jerry Bruckheimer Television",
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
export const SORT_BY_YEAR = ["nt-main"];

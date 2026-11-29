// Heroes: One continuity, as requested: Wikipedia calls Heroes Reborn "a continuation of the NBC superhero drama series Heroes". Years are stated only for seasons 1 (2006
// Generated from research (w7/research-heroes.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'heroes', name: "Heroes", short_name: "Heroes", order: 256, enabled: true,
  accent: { primary: '#E8B923', secondary: '#1E2A3A' }, default_continuity: 'heroes-main', data_dir: 'heroes', last_verified: null,
  description: "NBC's Heroes, in which ordinary people discover superpowers, and its 2015 continuation Heroes Reborn.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "heroes-main",
  "universe": "heroes",
  "name": "Heroes",
  "short_name": "Heroes",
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
  "description": "The NBC series Heroes (four seasons) and its continuation Heroes Reborn. Wikipedia: \"Wikipedia: Heroes Reborn \"premiered on September 24, 2015, as a continuation of the NBC superhero drama series Heroes.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Heroes_Reborn_(miniseries)&oldid=1387219433",
   "https://en.wikipedia.org/w/index.php?title=Heroes_(American_TV_series)&oldid=1388435290"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "tailwind-productions",
  "label": "Tailwind Productions",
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
export const SORT_BY_YEAR = ["heroes-main"];

// Night at the Museum: One continuity. Wikipedia calls Kahmunrah Rises Again 'the fully animated spin-off to Night at the Museum: Secret of the Tomb (2014)' and 'the fourth installmen
// Generated from research (w7/research-night-at-the-museum.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'night-at-the-museum', name: "Night at the Museum", short_name: "Night at the Museum", order: 208, enabled: true,
  accent: { primary: '#B8860B', secondary: '#2F4F4F' }, default_continuity: 'night-main', data_dir: 'night-at-the-museum', last_verified: null,
  description: "Larry Daley and the museum tablet that brings exhibits to life: three live-action films (2006-2014) and the 2022 animated spin-off Kahmunrah Rises Again.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "night-main",
  "universe": "night-at-the-museum",
  "name": "Night at the Museum (films and animated spin-off)",
  "short_name": "Night at the Museum",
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
  "description": "Three live-action films and the animated Kahmunrah Rises Again (a spin-off of Secret of the Tomb, 'the fourth installment overall'). Wikipedia: \"The fully animated spin-off to Night at the Museum: Secret of the Tomb (2014), it is the first animated film in the Night at the Museum film series and the fourth installment overall\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Night_at_the_Museum:_Kahmunrah_Rises_Again&oldid=1371818052",
   "https://en.wikipedia.org/w/index.php?title=Night_at_the_Museum_(franchise)&oldid=1385728591"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "21-laps-entertainment",
  "label": "21 Laps Entertainment",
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
export const SORT_BY_YEAR = ["night-main"];

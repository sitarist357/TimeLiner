// Friends: One continuity: Wikipedia calls Joey "a spin-off sequel to Friends" that "roughly picks up where Friends left off". Friends: The Reunion is "a 2021 reunion spec
// Generated from research (w7/research-friends.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'friends', name: "Friends", short_name: "Friends", order: 177, enabled: true,
  accent: { primary: '#E5413B', secondary: '#F5C531' }, default_continuity: 'friends-main', data_dir: 'friends', last_verified: null,
  description: "The NBC sitcom about six friends in Manhattan (1994-2004) and its spin-off Joey; the 2021 reunion is a non-fiction special and not a unit.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "friends-main",
  "universe": "friends",
  "name": "Friends and Joey",
  "short_name": "Friends and Joey",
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
  "description": "The NBC sitcom Friends and its spin-off sequel Joey. Wikipedia: \"[Joey] It is a spin-off sequel to Friends, with Matt LeBlanc reprising his role as Joey Tribbiani. … The series roughly picks up where Friends left off, with Joey at the beginning of the show making a move from New York to Los Angeles.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Joey_%28TV_series%29&oldid=1387907668",
   "https://en.wikipedia.org/w/index.php?title=Friends&oldid=1387967495"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "bright",
  "label": "Bright",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "bright-san-productions",
  "label": "Bright San Productions",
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
export const SORT_BY_YEAR = ["friends-main"];

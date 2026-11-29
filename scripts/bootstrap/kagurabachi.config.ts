// Kagurabachi: Manga and anime are separate continuities (project rule). No source gives calendar years: the Kagurabachi Wiki timeline counts only relative years ("Over 18 yea
// Generated from research (w7/research-kagurabachi.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'kagurabachi', name: "Kagurabachi", short_name: "Kagurabachi", order: 117, enabled: true,
  accent: { primary: '#B23A26', secondary: '#1C1C22' }, default_continuity: 'kagurabachi-manga', data_dir: 'kagurabachi', last_verified: null,
  description: "Takeru Hokazono's dark-fantasy manga about Chihiro Rokuhira hunting the Enchanted Blades stolen from his murdered swordsmith father, and its upcoming TV anime.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "kagurabachi-manga",
  "universe": "kagurabachi",
  "name": "Kagurabachi (manga)",
  "short_name": "Kagurabachi",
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
  "description": "Takeru Hokazono's ongoing manga in Weekly Shōnen Jump. No calendar years: ordered only. Wikipedia: \"It has been serialized in Shueisha's shōnen manga magazine Weekly Shōnen Jump since September 2023\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Kagurabachi&oldid=1387512945"
  ],
  "notes": ""
 },
 {
  "id": "kagurabachi-anime",
  "universe": "kagurabachi",
  "name": "Kagurabachi (anime)",
  "short_name": "Kagurabachi",
  "order": 2,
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
  "description": "The Cypic TV anime, set to premiere in April 2027. Ordered only. Wikipedia: \"An anime television series adaptation produced by Cypic is set to premiere in April 2027.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Kagurabachi&oldid=1387512945"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "shueisha",
  "label": "Shueisha",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "cypic",
  "label": "Cypic",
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
export const SORT_BY_YEAR = ["kagurabachi-manga","kagurabachi-anime"];

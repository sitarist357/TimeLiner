// Akane-banashi: Manga and anime are separate continuities (project rule: anime and manga are never merged). No source gives calendar years (the setting is present-day Japan wit
// Generated from research (w7/research-akane-banashi.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'akane-banashi', name: "Akane-banashi", short_name: "Akane-banashi", order: 116, enabled: true,
  accent: { primary: '#E0457B', secondary: '#2B2A4C' }, default_continuity: 'akane-banashi-manga', data_dir: 'akane-banashi', last_verified: null,
  description: "Yuki Suenaga and Takamasa Moue's manga about Akane Osaki's climb through the ranks of rakugo storytelling to vindicate her expelled father, and its TV anime.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "akane-banashi-manga",
  "universe": "akane-banashi",
  "name": "Akane-banashi (manga)",
  "short_name": "Akane-banashi",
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
  "description": "Yuki Suenaga and Takamasa Moue's ongoing rakugo manga in Weekly Shōnen Jump. No calendar years: ordered only. Wikipedia: \"Akane-banashi has been serialized in Shueisha's shōnen manga magazine Weekly Shōnen Jump since February 2022\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Akane-banashi&oldid=1387370088"
  ],
  "notes": ""
 },
 {
  "id": "akane-banashi-anime",
  "universe": "akane-banashi",
  "name": "Akane-banashi (anime)",
  "short_name": "Akane-banashi",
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
  "description": "The Zexcs TV anime (season 1 in 2026, season 2 from January 2027). Ordered only. Wikipedia: \"An anime television series adaptation produced by Zexcs aired from April to June 2026. A second season is set to premiere in January 2027.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Akane-banashi&oldid=1387370088"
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
  "id": "zexcs",
  "label": "Zexcs",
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
export const SORT_BY_YEAR = ["akane-banashi-manga","akane-banashi-anime"];

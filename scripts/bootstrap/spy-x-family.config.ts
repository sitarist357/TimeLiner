// Spy × Family: Anime and manga are separate continuities (project rule). The film Code: White is "an original story supervised by Tatsuya Endo" (Spy x Family Wiki) made by the
// Generated from research (w7/research-spy-x-family.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'spy-x-family', name: "Spy × Family", short_name: "Spy × Family", order: 114, enabled: true,
  accent: { primary: '#C8463D', secondary: '#2F3E55' }, default_continuity: 'spy-x-family-anime', data_dir: 'spy-x-family', last_verified: null,
  description: "Tatsuya Endo's spy-comedy manga about a fake family of a spy, an assassin and a telepath, its anime and the film Code: White.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "spy-x-family-anime",
  "universe": "spy-x-family",
  "name": "Spy × Family (anime)",
  "short_name": "Spy × Family",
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
  "description": "The Wit Studio / CloverWorks TV anime (3 seasons, a fourth announced for 2027) and the original-story film Code: White. No calendar years: ordered only. Wikipedia: \"In December 2022, a second season and a theatrical film were announced at the Jump Festa '23 event.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=List_of_Spy_%C3%97_Family_episodes&oldid=1385396892"
  ],
  "notes": ""
 },
 {
  "id": "spy-x-family-manga",
  "universe": "spy-x-family",
  "name": "Spy × Family (manga)",
  "short_name": "Spy × Family",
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
  "description": "Tatsuya Endo's ongoing web manga on Shōnen Jump+. Ordered only. Wikipedia: \"Spy × Family is a Japanese web manga series written and illustrated by Tatsuya Endo.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Spy_%C3%97_Family&oldid=1387647737"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "wit-studio",
  "label": "Wit Studio",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "tatsuya-endo",
  "label": "Tatsuya Endo",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 }
];
export const PLATFORMS: Platform[] = [
 {
  "id": "sho-nen-jump",
  "label": "Shōnen Jump+",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["spy-x-family-anime","spy-x-family-manga"];

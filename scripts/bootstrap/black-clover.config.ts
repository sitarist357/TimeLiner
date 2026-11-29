// Black Clover: Anime and manga are separate continuities (house rule), each ordered only: neither Wikipedia nor the Black Clover Wiki (story arcs, list of events, Clover Kingd
// Generated from research (w7/research-black-clover.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'black-clover', name: "Black Clover", short_name: "Black Clover", order: 228, enabled: true,
  accent: { primary: '#1B1B1B', secondary: '#C0392B' }, default_continuity: 'black-clover-anime', data_dir: 'black-clover', last_verified: null,
  description: "Yūki Tabata's fantasy manga about Asta, born without magic, and Yuno, who both aim to be Wizard King; its Studio Pierrot anime and the film Sword of the Wizard King.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "black-clover-anime",
  "universe": "black-clover",
  "name": "Black Clover (anime)",
  "short_name": "Black Clover",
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
  "description": "The Studio Pierrot TV anime (170 episodes in the first run, a second season airing from October 2026) and the film Sword of the Wizard King. Ordered only: no calendar. Wikipedia: \"Black Clover is a Japanese anime television series based on the manga series Black Clover by Yūki Tabata. [Black Clover: Sword of the Wizard King] The events of the animated movie take place during the 6-month gap right before the Heart Kingdom Joint Struggle Arc.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=List_of_Black_Clover_episodes&oldid=1387284357",
   "https://en.wikipedia.org/w/index.php?title=Black_Clover:_Sword_of_the_Wizard_King&oldid=1377625728"
  ],
  "notes": ""
 },
 {
  "id": "black-clover-manga",
  "universe": "black-clover",
  "name": "Black Clover (manga)",
  "short_name": "Black Clover",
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
  "description": "Yūki Tabata's manga (392 chapters, 38 volumes, 2015-2026). Ordered only. Wikipedia: \"Infobox: first = February 16, 2015, last = May 1, 2026, volumes = 38.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Black_Clover&oldid=1388028119"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "studio-pierrot",
  "label": "Studio Pierrot",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "yu-ki-tabata",
  "label": "Yu Ki Tabata",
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
export const SORT_BY_YEAR = ["black-clover-anime","black-clover-manga"];

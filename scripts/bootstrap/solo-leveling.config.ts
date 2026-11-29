// Solo Leveling: Novel, webtoon and anime are kept as separate continuities (book vs comic vs screen adaptations). Ragnarok joins each side as a sequel: Wikipedia says "The stor
// Generated from research (w7/research-solo-leveling.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'solo-leveling', name: "Solo Leveling", short_name: "Solo Leveling", order: 134, enabled: true,
  accent: { primary: '#191970', secondary: '#7D2AC0' }, default_continuity: 'sl-webtoon', data_dir: 'solo-leveling', last_verified: null,
  description: "Chugong's KakaoPage web novel about E-rank hunter Sung Jin-woo, Redice Studio's webtoon, the sequel Solo Leveling: Ragnarok (novel and webtoon), A-1 Pictures' anime with the ReAwakening compilation film, and Netmarble's game Solo Leveling: Arise.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "sl-novel",
  "universe": "solo-leveling",
  "name": "Solo Leveling (web novels)",
  "short_name": "Solo Leveling",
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
  "description": "Chugong's KakaoPage web novel (2016-2018, with its side stories) and Daul's sequel web novel Solo Leveling: Ragnarok (2023-2025). Wikipedia: \"[Ragnarok] The story is set after the events of Solo Leveling; the side story acts as a prelude. … The web novel is written by Daul, who replaced Chugong, the writer of the original Solo Leveling web novel. Chugong revealed his support of Daul and the sequel\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Solo_Leveling&oldid=1388487258",
   "https://sololeveling.fandom.com/wiki/Solo_Leveling:_Ragnarok?oldid=49033"
  ],
  "notes": ""
 },
 {
  "id": "sl-webtoon",
  "universe": "solo-leveling",
  "name": "Solo Leveling (webtoons)",
  "short_name": "Solo Leveling",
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
  "description": "The Redice Studio KakaoPage webtoon (two seasons, 2018-2021, plus the 2023 side story) and the Solo Leveling: Ragnarok webtoon (2024-). Wikipedia: \"[Ragnarok webtoon] It is the sequel series of the Solo Leveling webtoon and an adaptation of the web novel of the same name written by Daul. … The webtoon version of Ragnarok appears to take place in a different universe than the novel version of Ragnarok.\"",
  "source_urls": [
   "https://sololeveling.fandom.com/wiki/Solo_Leveling:_Ragnarok_(webtoon)?oldid=49026",
   "https://en.wikipedia.org/w/index.php?title=Solo_Leveling&oldid=1388487258"
  ],
  "notes": ""
 },
 {
  "id": "sl-anime",
  "universe": "solo-leveling",
  "name": "Solo Leveling (anime)",
  "short_name": "Solo Leveling",
  "order": 3,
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
  "description": "A-1 Pictures' TV anime (2024, 2025) and the compilation film Solo Leveling: ReAwakening (2024). Wikipedia: \"The second season takes place directly after the events of the first season … A compilation film of the first season, titled Solo Leveling: ReAwakening, was screened along with the first two episodes of the second season in Japan from November 29 to December 12, 2024.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Solo_Leveling_season_2&oldid=1361222047",
   "https://en.wikipedia.org/w/index.php?title=Solo_Leveling&oldid=1388487258"
  ],
  "notes": ""
 },
 {
  "id": "sl-arise",
  "universe": "solo-leveling",
  "name": "Solo Leveling: Arise (game)",
  "short_name": "Solo Leveling: Arise",
  "order": 4,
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
  "description": "Netmarble's 2024 action RPG, which retells the webtoon's story for the player. Wikipedia: \"It is based on the webtoon series of the same name … As players progress through the game, they will relive key moments from the original story\"",
  "source_urls": [
   "https://sololeveling.fandom.com/wiki/Solo_Leveling:_ARISE?oldid=48951",
   "https://en.wikipedia.org/w/index.php?title=Solo_Leveling&oldid=1388487258"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "chugong",
  "label": "Chugong",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "daul",
  "label": "Daul",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "redice-studio",
  "label": "Redice Studio",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "a-1-pictures",
  "label": "A 1 Pictures",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "netmarble-neo",
  "label": "Netmarble Neo",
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
  "id": "kakaopage",
  "label": "kakaopage",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["sl-novel","sl-webtoon","sl-anime","sl-arise"];

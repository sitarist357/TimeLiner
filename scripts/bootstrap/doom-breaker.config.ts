// Doom Breaker: One continuity: the webtoon. The user asked for a web novel and the webtoon, but no Doom Breaker web novel exists in any source checked: the WEBTOON Wiki calls 
// Generated from research (w7/research-doom-breaker.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'doom-breaker', name: "Doom Breaker", short_name: "Doom Breaker", order: 126, enabled: true,
  accent: { primary: '#7A0E0E', secondary: '#D4A017' }, default_continuity: 'doom-breaker-webtoon', data_dir: 'doom-breaker', last_verified: null,
  description: "Blue-Deep's Naver webtoon (투신전생기) about Zephyr, the last human, sent ten years back in time to fight the demon god Tartarus again: seasons 1–2 and a third season announced for December 2026.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "doom-breaker-webtoon",
  "universe": "doom-breaker",
  "name": "Doom Breaker (webtoon)",
  "short_name": "Doom Breaker",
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
  "description": "Blue-Deep's (청담) Naver webtoon, in seasons (2021–). Invented fantasy world, no calendar: ordered only. Wikipedia: \"Doom Breaker (투신전생기, 鬪神傳生記, Tusinjeonsaeng-gi) is an action Webtoon Original created by Blue-Deep … The original Korean Webtoon premiered on Naver.\"",
  "source_urls": [
   "https://webtoon.fandom.com/wiki/Doom_Breaker?oldid=43839"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "blue-deep",
  "label": "Blue Deep",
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
export const SORT_BY_YEAR = ["doom-breaker-webtoon"];

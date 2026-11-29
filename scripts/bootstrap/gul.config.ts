// GUL: One title, one continuity. The Webtoon Wiki describes it as "an Action Webtoon Original created by Atenmaru and NicolieDC". No adaptations or spin-offs were fou
// Generated from research (w7/research-gul.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'gul', name: "GUL", short_name: "GUL", order: 130, enabled: true,
  accent: { primary: '#5B8C2A', secondary: '#2E1F3B' }, default_continuity: 'gul-webtoon', data_dir: 'gul', last_verified: null,
  description: "WEBTOON Original action fantasy by Atenmaru and NicolieDC: Gul, an orc who is best at running away, is sent on a mission after meeting the dark elf Wran.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "gul-webtoon",
  "universe": "gul",
  "name": "GUL (webtoon)",
  "short_name": "GUL",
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
  "description": "The WEBTOON Original GUL by Atenmaru and NicolieDC: one continuity, three seasons. Wikipedia: \"GUL is an Action Webtoon Original created by Atenmaru and NicolieDC; it updates every Friday.\"",
  "source_urls": [
   "https://webtoon.fandom.com/wiki/Gul?oldid=34761",
   "https://www.webtoons.com/en/action/gul/list?title_no=2617"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "atenmaru",
  "label": "Atenmaru",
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
export const SORT_BY_YEAR = ["gul-webtoon"];

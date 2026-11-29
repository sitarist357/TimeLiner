// Leviathan: One title, one continuity. The Toomics run and the Naver run are the same work (Naver re-posted the earlier chapters on 2024-05-15 and continued it), so they ar
// Generated from research (w7/research-leviathan.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'leviathan', name: "Leviathan", short_name: "Leviathan", order: 128, enabled: true,
  accent: { primary: '#0E5A73', secondary: '#0A1A2A' }, default_continuity: 'leviathan-webtoon', data_dir: 'leviathan', last_verified: null,
  description: "Lee Gyuntak and Noh Miyoung's post-apocalyptic webtoon (심해수): after seventy years of rain drown the Earth, survivors live on the sea among mutated sea creatures called leviathans.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "leviathan-webtoon",
  "universe": "leviathan",
  "name": "Leviathan (webtoon)",
  "short_name": "Leviathan",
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
  "description": "Lee Gyuntak and Noh Miyoung's post-apocalyptic webtoon 심해수 (Leviathan). Wikipedia: \"2018년 | 이경탁/노미영 | 심해수 | 투믹스\"",
  "source_urls": [
   "https://ko.wikipedia.org/w/index.php?title=SF_%EC%96%B4%EC%9B%8C%EB%93%9C&oldid=42890300",
   "https://comic.naver.com/webtoon/list?titleId=824204"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "lee-gyuntak",
  "label": "Lee Gyuntak",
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
export const SORT_BY_YEAR = ["leviathan-webtoon"];

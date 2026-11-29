// A Man's Man: The webtoon 'A Man's Man' is 상남자 (Sangnamja) on Naver Webtoon; the WEBTOON Wiki says "The Webtoon is based on a web novel by the same name created by Lucas", an
// Generated from research (w7/research-a-mans-man.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'a-mans-man', name: "A Man's Man", short_name: "A Man's Man", order: 127, enabled: true,
  accent: { primary: '#1C2541', secondary: '#C9A227' }, default_continuity: 'amm-webtoon', data_dir: 'a-mans-man', last_verified: null,
  description: "Kim Taegung's Naver Series web novel 상남자 (2019–2021) about Han Yuhyeon, a CEO who wakes up 20 years younger as a new employee, and its Naver webtoon adaptation (2020–).", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "amm-novel",
  "universe": "a-mans-man",
  "name": "A Man's Man (web novel)",
  "short_name": "A Man's Man",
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
  "description": "Kim Taegung's 874-chapter web novel 상남자 on Naver Series (2019–2021). Ordered only. Wikipedia: \"상남자 [독점] — 874 화 완결, #NOVEL, #현판 … 글 김태궁 출판사 마이더스스토리\"",
  "source_urls": [
   "https://series.naver.com/novel/detail.series?productNo=4166689"
  ],
  "notes": ""
 },
 {
  "id": "amm-webtoon",
  "universe": "a-mans-man",
  "name": "A Man's Man (webtoon)",
  "short_name": "A Man's Man",
  "order": 2,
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
  "description": "The Naver webtoon adaptation 상남자 (2020–), in seasons. Wikipedia: \"A Man's Man (상남자, 上男子, Sangnamja) is a drama Webtoon Original art by Dogado and original work by Lucas … The Webtoon is based on a web novel by the same name created by Lucas.\"",
  "source_urls": [
   "https://webtoon.fandom.com/wiki/A_Man%27s_Man?oldid=38909"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "kim-taegung",
  "label": "Kim Taegung",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "haneulso",
  "label": "Haneulso",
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
  "id": "naver-series",
  "label": "naver-series",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["amm-novel","amm-webtoon"];

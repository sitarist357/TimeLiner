// Reborn Rich: Three continuities. The drama is separate because its ending differs: The Star (Dec 2022) says the finale "departed drastically from the conclusion of the origi
// Generated from research (w7/research-reborn-rich.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'reborn-rich', name: "Reborn Rich", short_name: "Reborn Rich", order: 142, enabled: true,
  accent: { primary: '#1F2A44', secondary: '#C8A55A' }, default_continuity: 'reborn-rich-drama', data_dir: 'reborn-rich', last_verified: null,
  description: "San-gyeong's web novel The Youngest Son of a Chaebol Family (재벌집 막내아들): a Soonyang Group fixer, murdered by his employers, wakes in 1987 as the chairman's youngest grandson. With its prequel, the Naver webtoon, the 2022 JTBC drama Reborn Rich and the drama's shared-world follow-up Reborn Rookie (2026).", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "reborn-rich-novel",
  "universe": "reborn-rich",
  "name": "Reborn Rich (web novel)",
  "short_name": "Reborn Rich",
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
  "description": "San-gyeong's web novel 재벌집 막내아들 (2017-2018) and its later prequel 재벌의 탄생 (2025-2026). In the novel Yoon Hyun-woo ends up owning Soonyang Group. Wikipedia: \"[The Star] … whether Yoon would succeed in his mission and become chairman of the group, as the character did in the Web novel.\"",
  "source_urls": [
   "https://www.thestar.com.my/lifestyle/entertainment/2022/12/28/south-korean-viewers-split-over-surprise-ending-of-hit-k-drama-039reborn-rich039",
   "https://series.naver.com/novel/detail.series?productNo=4340987"
  ],
  "notes": ""
 },
 {
  "id": "reborn-rich-webtoon",
  "universe": "reborn-rich",
  "name": "Reborn Rich (webtoon)",
  "short_name": "Reborn Rich",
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
  "description": "The Naver Webtoon adaptation of the novel (2022-, still running). Kept apart from the novel as an adaptation, like manga vs anime elsewhere; no source says it differs. Wikipedia: \"[Naver Webtoon synopsis] [화제의 드라마 원작 웹툰!] 13년 동안의 수고를 배신으로 돌려받다니! 머슴처럼 살다 버려진 순양그룹의 실장, 윤현우. … 순양그룹 진 회장의 손주 진도준으로 깨어난다!\"",
  "source_urls": [
   "https://comic.naver.com/webtoon/list?titleId=800770"
  ],
  "notes": ""
 },
 {
  "id": "reborn-rich-drama",
  "universe": "reborn-rich",
  "name": "Reborn Rich (JTBC drama world)",
  "short_name": "Reborn Rich",
  "order": 3,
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
  "description": "The 2022 JTBC drama, whose ending differs from the novel (the events turn out to be Yoon Hyun-woo's dream), and the 2026 JTBC drama Reborn Rookie, which Korean Wikipedia says shares its world. Wikipedia: \"[The Star] the finale … departed drastically from the conclusion of the original Web novel of the same title by author San Kyung. … [ko.wikipedia, 신입사원 강회장] 《재벌집 막내아들》과 세계관을 공유한다. 예를 들어서 주인공 황준현의 이적 직전 소속팀이 순양FC였다.\"",
  "source_urls": [
   "https://www.thestar.com.my/lifestyle/entertainment/2022/12/28/south-korean-viewers-split-over-surprise-ending-of-hit-k-drama-039reborn-rich039",
   "https://ko.wikipedia.org/w/index.php?title=%EC%8B%A0%EC%9E%85%EC%82%AC%EC%9B%90_%EA%B0%95%ED%9A%8C%EC%9E%A5&oldid=42106499"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "san-gyeong",
  "label": "San Gyeong",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "jp",
  "label": "Jp",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "sll",
  "label": "Sll",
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
  "id": "jtbc",
  "label": "jtbc",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["reborn-rich-novel","reborn-rich-webtoon","reborn-rich-drama"];

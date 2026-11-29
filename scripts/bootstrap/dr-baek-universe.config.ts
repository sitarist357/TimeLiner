// Dr. Baek universe (Trauma Center): Identified as Hansanleega's (한산이가, Lee Nak-jun) works: Korean Wikipedia lists 중증외상센터 : 골든 아워, 중증외상센터 : 외과의사 백강혁 ("골든 아워의 백강혁의 어린 시절부터의 과거 이야기"), 검은 머리 영국 의사, A.
// Generated from research (w7/research-dr-baek-universe.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'dr-baek-universe', name: "Dr. Baek universe (Trauma Center)", short_name: "Dr. Baek", order: 141, enabled: true,
  accent: { primary: '#0F2434', secondary: '#D7263D' }, default_continuity: 'trauma-center-webtoons', data_dir: 'dr-baek-universe', last_verified: null,
  description: "Medical web novels by Hansanleega (Lee Nak-jun) on Naver: Trauma Center: Golden Hour, its prequel (webtoon title Trauma Center: Dr. Baek), A.I. Doctor, which crosses over with Baek Kang-hyuk, the Netflix drama The Trauma Code, and the author's separate Dr. Kim of London and Doctor, Go to Joseon.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "trauma-center-novels",
  "universe": "dr-baek-universe",
  "name": "Trauma Center web novels (Baek Kang-hyuk)",
  "short_name": "Trauma Center web novels",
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
  "description": "Hansanleega's Naver Series novels sharing Baek Kang-hyuk: the prequel Trauma Center: Surgeon Baek Kang-hyuk, Trauma Center: Golden Hour, and A.I. Doctor, which crosses over with him. Wikipedia: \"[Naver Series] * [중증외상센터 : 골든아워] 프리퀄 … 초감각을 지닌 백강혁, 사상 최고의 외상 외과 의사를 목표로 사정없이 달린다. [Naver Webtoon, A.I. Doctor episode titles] 230화 : 대(對)강혁 작전 회의 (2026-04-16); 245화 : 전설의 백강혁 (2026-07-30). [Naver Series synopsis of the A.I. Doctor novel] 칼잡이 주인공은 솔직히 너무 많잖아요? 백강혁 말곤 누가 누군지도 모르겠어. [MangaUpdates] related: Spin-Off - Trauma Center: Golden Hour; Spin-Off - Trauma Center: Dr. Baek\"",
  "source_urls": [
   "https://series.naver.com/novel/detail.series?productNo=11868371",
   "https://series.naver.com/novel/detail.series?productNo=5074526",
   "https://comic.naver.com/webtoon/list?titleId=765804",
   "https://www.mangaupdates.com/series.html?id=4777926552"
  ],
  "notes": ""
 },
 {
  "id": "trauma-center-webtoons",
  "universe": "dr-baek-universe",
  "name": "Trauma Center webtoons (Baek Kang-hyuk)",
  "short_name": "Trauma Center webtoons",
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
  "description": "The Naver Webtoon adaptations: Trauma Center: Golden Hour, the prequel Trauma Center: Dr. Baek, and A.I. Doctor (Baek Kang-hyuk appears from season 4). Wikipedia: \"[MangaUpdates, Trauma Center: Dr. Baek] Uncover the gripping prequel to Trauma Center: Golden Hour and follow the emotional journey of Dr. Ganghyeok Baek. [Naver Webtoon, A.I. Doctor episode titles] 230화 : 대(對)강혁 작전 회의 (2026-04-16); 245화 : 전설의 백강혁 (2026-07-30). [Naver Series synopsis of the A.I. Doctor novel] 칼잡이 주인공은 솔직히 너무 많잖아요? 백강혁 말곤 누가 누군지도 모르겠어. [MangaUpdates] related: Spin-Off - Trauma Cent\"",
  "source_urls": [
   "https://www.mangaupdates.com/series.html?id=63136970845",
   "https://comic.naver.com/webtoon/list?titleId=835736",
   "https://comic.naver.com/webtoon/list?titleId=765804",
   "https://www.mangaupdates.com/series.html?id=4777926552"
  ],
  "notes": ""
 },
 {
  "id": "trauma-code-drama",
  "universe": "dr-baek-universe",
  "name": "The Trauma Code (Netflix drama)",
  "short_name": "The Trauma Code",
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
  "description": "The Netflix series The Trauma Code: Heroes on Call, an adaptation with its own cast of events; kept apart from the novels and webtoons (screen vs page). Wikipedia: \"It is based on the web novel Trauma Center: Golden Hour by Hansanleega and Hongbichira, which was serialized into a Naver Webtoon in 2019.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Trauma_Code:_Heroes_on_Call&oldid=1383801535"
  ],
  "notes": ""
 },
 {
  "id": "dr-kim-of-london-novel",
  "universe": "dr-baek-universe",
  "name": "Dr. Kim of London (web novel)",
  "short_name": "Dr. Kim of London",
  "order": 4,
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
  "description": "Hansanleega's novel 검은 머리 영국 의사: a modern surgeon reborn in 19th-century England. No source links it to Baek Kang-hyuk's world. Wikipedia: \"전도유망한 외과 교수였던 내가 19세기 런던 팔다리 절단 마스터 리스턴 박사의 제자가 됐다.\"",
  "source_urls": [
   "https://series.naver.com/novel/detail.series?productNo=8968928"
  ],
  "notes": ""
 },
 {
  "id": "dr-kim-of-london-webtoon",
  "universe": "dr-baek-universe",
  "name": "Dr. Kim of London (webtoon)",
  "short_name": "Dr. Kim of London",
  "order": 5,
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
  "description": "The Naver Webtoon adaptation (English: Dr. Kim of London on WEBTOON). Wikipedia: \"전도유망한 외과 교수 '성주혁'은 과거의 기억을 모두 가진 채, 19세기 영국의 시골 마을 업턴에서 '김태평'이란 소년으로 다시 태어난다.\"",
  "source_urls": [
   "https://comic.naver.com/webtoon/list?titleId=835435"
  ],
  "notes": ""
 },
 {
  "id": "doctor-go-to-joseon",
  "universe": "dr-baek-universe",
  "name": "Doctor, Go to Joseon (webtoon)",
  "short_name": "Doctor, Go to Joseon",
  "order": 6,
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
  "description": "Webtoon in which a surgeon named Baek Kang-hyuk is sent to Joseon just before the Imjin War. No source says it is the Golden Hour character's own world, so it stands alone. Wikipedia: \"대한민국 최고의 천재 외과 의사, 백강혁. 의문의 그림을 만지고 난 후 조선에 떨어졌다. 그것도 하필이면... 임진왜란 발발 직전으로!\"",
  "source_urls": [
   "https://comic.naver.com/webtoon/list?titleId=830016"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "hansanleega",
  "label": "Hansanleega",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "hongbichira",
  "label": "Hongbichira",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "zaino",
  "label": "Zaino",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "studio-n",
  "label": "Studio N",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "lee-yoo-soo",
  "label": "Lee Yoo Soo",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "buffering",
  "label": "Buffering",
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
export const SORT_BY_YEAR = ["trauma-center-novels","trauma-center-webtoons","trauma-code-drama","dr-kim-of-london-novel","dr-kim-of-london-webtoon","doctor-go-to-joseon"];

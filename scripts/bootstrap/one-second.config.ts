// 1 Second: The webtoon and the EBS1 animated series are separate continuities (adaptation, not shared canon): Wikipedia describes the animation only as an adaptation, and 
// Generated from research (w7/research-one-second.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'one-second', name: "1 Second", short_name: "1 Second", order: 131, enabled: true,
  accent: { primary: '#E2452B', secondary: '#1F3A5F' }, default_continuity: 'one-second-webtoon', data_dir: 'one-second', last_verified: null,
  description: "Sini and Kwang Woon's Naver webtoon about Hosu, a firefighter who glimpses the future under extreme stress, with its EBS1 animated adaptation.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "one-second-webtoon",
  "universe": "one-second",
  "name": "1 Second (webtoon)",
  "short_name": "1 Second",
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
  "description": "Sini and Kwang Woon's Naver Webtoon, three seasons (2019-2026). Wikipedia: \"It was serialized via Naver Corporation's webtoon platform, Naver Webtoon, from March 2019 to October 2026\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=1_Second_(manhwa)&oldid=1386246900"
  ],
  "notes": ""
 },
 {
  "id": "one-second-anime",
  "universe": "one-second",
  "name": "1 Second (animated series)",
  "short_name": "1 Second",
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
  "description": "EBS1 animated adaptation (2024-2025). An adaptation, kept separate from the webtoon. Wikipedia: \"A South Korean animated series produced by Durifix, EBS, and Studio N was released.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=1_Second_(manhwa)&oldid=1386246900",
   "https://ko.wikipedia.org/w/index.php?title=1%EC%B4%88_(%EC%9B%B9%ED%88%B0)&oldid=42163983"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "sini",
  "label": "Sini",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "duruflix",
  "label": "Duruflix",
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
  "id": "ebs1",
  "label": "ebs1",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["one-second-webtoon","one-second-anime"];

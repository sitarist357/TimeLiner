// Return of the Mount Hua Sect: Novel and webtoon are kept as separate continuities (book vs comic adaptation): Wikipedia says "A webtoon adaptation of Return of the Blossoming Blade was first
// Generated from research (w7/research-return-of-the-mount-hua-sect.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'return-of-the-mount-hua-sect', name: "Return of the Mount Hua Sect", short_name: "Mount Hua Sect", order: 278, enabled: true,
  accent: { primary: '#2E7D5B', secondary: '#C2185B' }, default_continuity: 'hua-webtoon', data_dir: 'return-of-the-mount-hua-sect', last_verified: null,
  description: "Biga's martial-arts web novel on Naver Series and its Studio Lico webtoon on Naver Webtoon, in which the Plum Blossom Sword Saint Cheongmyeong is reborn a century later to restore the Mount Hua Sect.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "hua-novel",
  "universe": "return-of-the-mount-hua-sect",
  "name": "Return of the Mount Hua Sect (web novel)",
  "short_name": "Return of the Mount Hua Sect",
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
  "description": "Biga's web novel on Naver Series. Wikipedia: \"[Wikipedia] Return of the Blossoming Blade is a South Korean web novel written by Biga. It was serialized in Webtoon's digital comic and fiction platform Naver beginning on April 25, 2019.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Return_of_the_Blossoming_Blade&oldid=1363626680",
   "https://ko.wikipedia.org/w/index.php?title=%ED%99%94%EC%82%B0%EA%B7%80%ED%99%98&oldid=42810906"
  ],
  "notes": ""
 },
 {
  "id": "hua-webtoon",
  "universe": "return-of-the-mount-hua-sect",
  "name": "Return of the Mount Hua Sect (webtoon)",
  "short_name": "Return of the Mount Hua Sect",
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
  "description": "The Studio Lico webtoon adaptation on Naver Webtoon. Wikipedia: \"[Wikipedia] A webtoon adaptation of Return of the Blossoming Blade was first serialized in Webtoon on March 23, 2021, with the first season ended on August 16, 2022, followed by its second season, which was released on June 23, 2023.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Return_of_the_Blossoming_Blade&oldid=1363626680",
   "https://comic.naver.com/webtoon/list?titleId=769209"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "biga",
  "label": "Biga",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "studio-lico",
  "label": "Studio Lico",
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
export const SORT_BY_YEAR = ["hua-novel","hua-webtoon"];

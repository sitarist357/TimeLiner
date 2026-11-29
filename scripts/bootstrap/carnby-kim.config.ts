// Carnby Kim and Hwang Young-chan: No source says Sweet Home and Bastard share a world; Wikipedia only says "The webtoon is the second collaborative work by Kim and Hwang, the first being Bastard
// Generated from research (w7/research-carnby-kim.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'carnby-kim', name: "Carnby Kim and Hwang Young-chan", short_name: "Carnby Kim", order: 222, enabled: true,
  accent: { primary: '#8B1E1E', secondary: '#1A1A1A' }, default_continuity: 'ck-sweet-home-webtoon', data_dir: 'carnby-kim', last_verified: null,
  description: "Sweet Home (webtoon and Netflix series) and Bastard, the two webtoons by writer Kim Carnby and artist Hwang Young-chan.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "ck-sweet-home-webtoon",
  "universe": "carnby-kim",
  "name": "Sweet Home (webtoon)",
  "short_name": "Sweet Home",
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
  "description": "The Naver webtoon by Kim Carnby and Hwang Young-chan. Wikipedia: \"[Wikipedia] \"The webtoon is the second collaborative work by Kim and Hwang, the first being Bastard (2014-2016).\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Sweet_Home_(webtoon)&oldid=1384916497"
  ],
  "notes": ""
 },
 {
  "id": "ck-sweet-home-netflix",
  "universe": "carnby-kim",
  "name": "Sweet Home (Netflix series)",
  "short_name": "Sweet Home",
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
  "description": "The three-season Netflix series, kept apart from the webtoon. Wikipedia: \"[Wikipedia] \"It is based on the Naver webtoon of the same name by Kim Carnby and Hwang Young-chan.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Sweet_Home_(TV_series)&oldid=1386789175"
  ],
  "notes": ""
 },
 {
  "id": "ck-bastard-webtoon",
  "universe": "carnby-kim",
  "name": "Bastard (webtoon)",
  "short_name": "Bastard",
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
  "description": "The earlier thriller webtoon by the same pair. Wikipedia: \"[Wikipedia, Sweet Home] \"The first work by Kim and Hwang is Bastard (2014-16), a thriller story about son who lives with his father, a serial killer.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Sweet_Home_(webtoon)&oldid=1384916497",
   "https://ko.wikipedia.org/w/index.php?title=%ED%9B%84%EB%A0%88%EC%9E%90%EC%8B%9D_(%EC%9B%B9%ED%88%B0)&oldid=41129770"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "kim-carnby",
  "label": "Kim Carnby",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "studio-dragon",
  "label": "Studio Dragon",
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
export const SORT_BY_YEAR = ["ck-sweet-home-webtoon","ck-sweet-home-netflix","ck-bastard-webtoon"];

// The God of High School: Webtoon, anime and the spin-off light novel are kept as separate continuities (comic vs screen vs book adaptations); Wikipedia calls the novel "A spin-off light
// Generated from research (w7/research-the-god-of-high-school.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'the-god-of-high-school', name: "The God of High School", short_name: "God of High School", order: 292, enabled: true,
  accent: { primary: '#D62828', secondary: '#1B4F9C' }, default_continuity: 'goh-webtoon', data_dir: 'the-god-of-high-school', last_verified: null,
  description: "Park Yongje's martial-arts webtoon on Naver Webtoon (2011-2022), the spin-off light novel Eclipse and MAPPA's 2020 TV anime.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "goh-webtoon",
  "universe": "the-god-of-high-school",
  "name": "The God of High School (webtoon)",
  "short_name": "The God of High School",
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
  "description": "Park Yongje's webtoon on Naver Webtoon (2011-2022). Wikipedia: \"[Wikipedia] The God of High School is a South Korean manhwa released as a webtoon written and illustrated by Yongje Park. It has been serialized in Naver Corporation's webtoon platform Naver Webtoon from April 2011 to December 2022\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_God_of_High_School&oldid=1384918772",
   "https://comic.naver.com/webtoon/list?titleId=318995"
  ],
  "notes": ""
 },
 {
  "id": "goh-anime",
  "universe": "the-god-of-high-school",
  "name": "The God of High School (MAPPA anime)",
  "short_name": "The God of High School",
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
  "description": "The 2020 TV anime adaptation. Wikipedia: \"[Wikipedia] An anime television series adaptation produced by MAPPA aired from July to September 2020.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_God_of_High_School&oldid=1384918772"
  ],
  "notes": ""
 },
 {
  "id": "goh-novel",
  "universe": "the-god-of-high-school",
  "name": "The God of High School: Eclipse (light novel)",
  "short_name": "The God of High School: Eclipse",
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
  "description": "The Naver Novel spin-off light novel. Wikipedia: \"[Wikipedia] A spin-off light novel of the webtoon, The God of High School:Eclipse, which was written by Bloody and illustrated by Park Yongje, was launched on Naver's web novel platform Naver Novel, and ran from April 2, 2015, to July 28, 2016.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_God_of_High_School&oldid=1384918772"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "park-yongje",
  "label": "Park Yongje",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "mappa",
  "label": "Mappa",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "bloody",
  "label": "Bloody",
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
  "id": "naver-novel",
  "label": "naver-novel",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["goh-webtoon","goh-anime","goh-novel"];

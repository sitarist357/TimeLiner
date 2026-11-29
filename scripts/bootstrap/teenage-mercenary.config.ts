// Teenage Mercenary: Webtoon and anime are separate continuities (project rule: adaptations are never merged). No web novel exists: the webtoon is an original, credited to writer YC
// Generated from research (w7/research-teenage-mercenary.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'teenage-mercenary', name: "Teenage Mercenary", short_name: "Teenage Mercenary", order: 125, enabled: true,
  accent: { primary: '#2F3B2F', secondary: '#C8102E' }, default_continuity: 'tm-webtoon', data_dir: 'teenage-mercenary', last_verified: null,
  description: "YC and Rakhyeon's Naver webtoon about Ijin Yu, a former child mercenary who returns to Korea to finish high school, and its J.C.Staff anime announced for 2027.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "tm-webtoon",
  "universe": "teenage-mercenary",
  "name": "Teenage Mercenary (webtoon)",
  "short_name": "Teenage Mercenary",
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
  "description": "YC and Rakhyeon's Naver webtoon (2020–). No calendar years: ordered only. Wikipedia: \"Teenage Mercenary … is a South Korean manhwa released as a webtoon written by YC and illustrated by Rakyeon. It has been serialized on Naver Corporation's webtoon platform Naver Webtoon since November 2020.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Teenage_Mercenary&oldid=1379338534"
  ],
  "notes": ""
 },
 {
  "id": "tm-anime",
  "universe": "teenage-mercenary",
  "name": "Teenage Mercenary (anime)",
  "short_name": "Teenage Mercenary",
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
  "description": "J.C.Staff TV anime announced for 2027. Ordered only. Wikipedia: \"An anime television series adaptation produced by J.C.Staff is set to premiere in 2027.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Teenage_Mercenary&oldid=1379338534"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "yc",
  "label": "Yc",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "jcstaff",
  "label": "Jcstaff",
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
  "id": "crunchyroll",
  "label": "crunchyroll",
  "kind": "streaming",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["tm-webtoon","tm-anime"];

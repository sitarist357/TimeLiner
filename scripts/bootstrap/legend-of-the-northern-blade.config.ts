// Legend of the Northern Blade: Two continuities, novel and webtoon (adaptation, linked with `adapts`, never merged). Sources are thin: there is no English or Korean Wikipedia article, Namu Wi
// Generated from research (w7/research-legend-of-the-northern-blade.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'legend-of-the-northern-blade', name: "Legend of the Northern Blade", short_name: "Northern Blade", order: 139, enabled: true,
  accent: { primary: '#6C3FA0', secondary: '#2C3E50' }, default_continuity: 'northern-blade-webtoon', data_dir: 'legend-of-the-northern-blade', last_verified: null,
  description: "Woo-Gak's murim web novel 북검전기 (Legend of the Northern Blade), about Jin Mu-Won, son of the betrayed leader of the Northern Heavenly Sect, and Hae-Min's KakaoPage webtoon.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "northern-blade-novel",
  "universe": "legend-of-the-northern-blade",
  "name": "Legend of the Northern Blade (web novel)",
  "short_name": "Legend of the Northern Blade",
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
  "description": "Woo-Gak's KakaoPage web novel (2014). Wikipedia: \"It is completed and is published on the Korean site, Kakao Page. It debuted on November 10th, 2014.\"",
  "source_urls": [
   "https://legend-of-the-northern-blade.fandom.com/wiki/Template:N?oldid=2653"
  ],
  "notes": ""
 },
 {
  "id": "northern-blade-webtoon",
  "universe": "legend-of-the-northern-blade",
  "name": "Legend of the Northern Blade (webtoon)",
  "short_name": "Legend of the Northern Blade",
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
  "description": "Hae-Min's KakaoPage webtoon adaptation (2019–), in English on Tappytoon. Wikipedia: \"Legend Of The Northern Blade (북검전기) is an ongoing Korean Webtoon adaptation of a Korean web-novel series of the same name.\"",
  "source_urls": [
   "https://legend-of-the-northern-blade.fandom.com/wiki/Template:W?oldid=2655"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "woo-gak",
  "label": "Woo Gak",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "hae-min",
  "label": "Hae Min",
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
export const SORT_BY_YEAR = ["northern-blade-novel","northern-blade-webtoon"];

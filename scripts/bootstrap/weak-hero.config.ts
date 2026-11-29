// Weak Hero: The webtoon and the TV series are separate continuities: Wikipedia says the series "is based on the Naver webtoon Weak Hero by Seopass and Kim Jin-seok (Razen)"
// Generated from research (w7/research-weak-hero.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'weak-hero', name: "Weak Hero", short_name: "Weak Hero", order: 302, enabled: true,
  accent: { primary: '#1F3A5F', secondary: '#E0A30B' }, default_continuity: 'wh-webtoon', data_dir: 'weak-hero', last_verified: null,
  description: "Seopass and Kim Jin-seok's Naver webtoon about the physically weak but brilliant Yeon Si-eun, and the live-action series Weak Hero Class 1 (Wavve, 2022) and Class 2 (Netflix, 2025).", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "wh-webtoon",
  "universe": "weak-hero",
  "name": "Weak Hero (webtoon)",
  "short_name": "Weak Hero",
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
  "description": "Seopass and Kim Jin-seok (Razen)'s webtoon on Naver Webtoon (2018-2023). Wikipedia: \"[Wikipedia] It is based on the Naver webtoon Weak Hero by Seopass and Kim Jin-seok (Razen), which was published in 2018.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Weak_Hero&oldid=1386579673",
   "https://comic.naver.com/webtoon/list?titleId=710751"
  ],
  "notes": ""
 },
 {
  "id": "wh-series",
  "universe": "weak-hero",
  "name": "Weak Hero (Class 1 and Class 2 TV series)",
  "short_name": "Weak Hero",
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
  "description": "The live-action series Weak Hero Class 1 (Wavve) and Class 2 (Netflix). Wikipedia: \"[Wikipedia] The first season was released on Wavve on November 18, 2022. The second season was released on Netflix on April 25, 2025 as a Netflix Original.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Weak_Hero&oldid=1386579673"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "seopass",
  "label": "Seopass",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "playlist-studio",
  "label": "Playlist Studio",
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
  "id": "wavve",
  "label": "wavve",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["wh-webtoon","wh-series"];

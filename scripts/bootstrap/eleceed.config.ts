// Eleceed: The webtoon and the anime are separate continuities (comic vs screen adaptation); Wikipedia says "An anime television series adaptation produced by Dandelion An
// Generated from research (w7/research-eleceed.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'eleceed', name: "Eleceed", short_name: "Eleceed", order: 243, enabled: true,
  accent: { primary: '#F2B01E', secondary: '#1E6FD9' }, default_continuity: 'eleceed-webtoon', data_dir: 'eleceed', last_verified: null,
  description: "Jeho Son and Zhena's Naver webtoon about the speedster Jiwoo Seo and Kayden, a top Awakener trapped in a cat's body, and the announced Dandelion Animation Studio anime for April 2027.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "eleceed-webtoon",
  "universe": "eleceed",
  "name": "Eleceed (webtoon)",
  "short_name": "Eleceed",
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
  "description": "Jeho Son and Zhena's webtoon on Naver Webtoon. Wikipedia: \"[Wikipedia] Eleceed is a South Korean manhwa released as a webtoon written by Jeho Son and illustrated by Zhena. It has been serialized on Naver Corporation's webtoon platform Naver Webtoon since October 2018.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Eleceed&oldid=1384914158",
   "https://comic.naver.com/webtoon/list?titleId=717481"
  ],
  "notes": ""
 },
 {
  "id": "eleceed-anime",
  "universe": "eleceed",
  "name": "Eleceed (anime)",
  "short_name": "Eleceed",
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
  "description": "The announced Dandelion Animation Studio TV anime. Wikipedia: \"[Wikipedia] An anime television series adaptation produced by Dandelion Animation Studio is set to premiere in April 2027.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Eleceed&oldid=1384914158"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "jeho-son",
  "label": "Jeho Son",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "dandelion-animation-studio",
  "label": "Dandelion Animation Studio",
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
export const SORT_BY_YEAR = ["eleceed-webtoon","eleceed-anime"];

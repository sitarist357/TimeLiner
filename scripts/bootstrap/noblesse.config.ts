// Noblesse: The webtoon is one continuity; the ONA and the TV anime form a second because Wikipedia says "The Noblesse anime series takes place directly after the events of
// Generated from research (w7/research-noblesse.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'noblesse', name: "Noblesse", short_name: "Noblesse", order: 270, enabled: true,
  accent: { primary: '#7B1E3A', secondary: '#1B1F3B' }, default_continuity: 'nob-webtoon', data_dir: 'noblesse', last_verified: null,
  description: "Son Je-ho and Lee Kwangsu's Noblesse webtoon (2007-2019) and its animated adaptations: the 2015 Studio Animal animation, the 2016 ONA Noblesse: Awakening and the 2020 Production I.G TV anime.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "nob-webtoon",
  "universe": "noblesse",
  "name": "Noblesse (webtoon)",
  "short_name": "Noblesse",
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
  "description": "Son Je-ho and Lee Kwangsu's webtoon on Naver Webtoon (2007-2019). Wikipedia: \"[Wikipedia] Noblesse was first posted on Naver Corporation's webtoon platform, Naver Webtoon, in December 2007 and concluded in January 2019.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Noblesse_(manhwa)&oldid=1381253705",
   "https://comic.naver.com/webtoon/list?titleId=25455"
  ],
  "notes": ""
 },
 {
  "id": "nob-anime",
  "universe": "noblesse",
  "name": "Noblesse (Production I.G anime and ONA)",
  "short_name": "Noblesse",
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
  "description": "The 2016 ONA Noblesse: Awakening and the 2020 TV anime, which continues it. Wikipedia: \"[Wikipedia] The Noblesse anime series takes place directly after the events of the Noblesse: Awakening ONA, and begins from the second volume of the manhwa.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Noblesse_(manhwa)&oldid=1381253705"
  ],
  "notes": ""
 },
 {
  "id": "nob-2015-animation",
  "universe": "noblesse",
  "name": "Noblesse (2015 Studio Animal animation)",
  "short_name": "Noblesse",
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
  "description": "Studio Animal's 2015 Korean animated adaptation, separate from the Production I.G anime. Wikipedia: \"[Wikipedia] The first animated version of Noblesse … was produced by Studio Animal, a South Korean animation studio, and the animation was first released as a DVD by Woongjin Thinkbig Funnism on December 4, 2015\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Noblesse_(manhwa)&oldid=1381253705"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "son-je-ho",
  "label": "Son Je Ho",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "production-ig",
  "label": "Production Ig",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "studio-animal",
  "label": "Studio Animal",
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
export const SORT_BY_YEAR = ["nob-webtoon","nob-anime","nob-2015-animation"];

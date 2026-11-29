// The Fable: The three manga series are one continuity: "A sequel series, titled The Fable: The Second Contact … A third series, titled The Fable: The Third Secret". The liv
// Generated from research (w7/research-the-fable.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'the-fable', name: "The Fable", short_name: "The Fable", order: 120, enabled: true,
  accent: { primary: '#1f1f1f', secondary: '#c8a03c' }, default_continuity: 'fable-manga', data_dir: 'the-fable', last_verified: null,
  description: "Katsuhisa Minami's manga about a legendary hitman ordered to live a year as an ordinary man in Osaka without killing anyone, its two sequel series, the live-action films and the anime.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "fable-manga",
  "universe": "the-fable",
  "name": "The Fable (manga)",
  "short_name": "The Fable",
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
  "description": "Katsuhisa Minami's manga in three series: The Fable (2014-2019), The Second Contact (2021-2023) and The Third Secret (2025-). Wikipedia: \"[Wikipedia] A sequel series, titled The Fable: The Second Contact, ran in Weekly Young Magazine from July 2021 to July 2023. A third series, titled The Fable: The Third Secret, began serialization in March 2025.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Fable&oldid=1388264149"
  ],
  "notes": ""
 },
 {
  "id": "fable-zafaburu",
  "universe": "the-fable",
  "name": "The Fable (hiragana spin-off)",
  "short_name": "The Fable",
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
  "description": "The hiragana-titled spin-off published on Comic Days (2018-2019). Wikipedia: \"[Wikipedia] A spin-off, also titled The Fable, but written in hiragana (ざ・ふぁぶる) instead of katakana, was published on Comic Days online platform from March 6, 2018, to February 26, 2019.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Fable&oldid=1388264149"
  ],
  "notes": ""
 },
 {
  "id": "fable-films",
  "universe": "the-fable",
  "name": "The Fable (live-action films)",
  "short_name": "The Fable",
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
  "description": "The two Kan Eguchi films starring Junichi Okada (2019, 2021). Wikipedia: \"[Wikipedia] A live-action film adaptation directed by Kan Eguchi premiered in Japan on June 21, 2019. … A sequel film, titled The Fable: The Killer Who Doesn't Kill … premiered on June 18 of that same year.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Fable&oldid=1388264149",
   "https://en.wikipedia.org/w/index.php?title=The_Fable:_The_Killer_Who_Doesn%27t_Kill&oldid=1376812506"
  ],
  "notes": ""
 },
 {
  "id": "fable-anime",
  "universe": "the-fable",
  "name": "The Fable (anime)",
  "short_name": "The Fable",
  "order": 4,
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
  "description": "The Tezuka Productions TV anime (2024-). Wikipedia: \"[Wikipedia] An anime television series adaptation produced by Tezuka Productions aired from April to September 2024. A second season is set to premiere in January 2027.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Fable&oldid=1388264149"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "katsuhisa-minami",
  "label": "Katsuhisa Minami",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "geek-pictures",
  "label": "Geek Pictures",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "shogakukan",
  "label": "Shogakukan",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "tezuka-productions",
  "label": "Tezuka Productions",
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
  "id": "comic-days",
  "label": "comic-days",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["fable-manga","fable-zafaburu","fable-films","fable-anime"];

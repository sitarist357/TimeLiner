// Fairy Tail: Anime and manga are separate continuities (house rule). 100 Years Quest stays in the continuity of its own medium: its anime is the "sequel series" of the TV an
// Generated from research (w7/research-fairy-tail.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'fairy-tail', name: "Fairy Tail", short_name: "Fairy Tail", order: 244, enabled: true,
  accent: { primary: '#E8452C', secondary: '#1E5FA8' }, default_continuity: 'fairy-tail-anime', data_dir: 'fairy-tail', last_verified: null,
  description: "Hiro Mashima's guild-fantasy manga about Natsu Dragneel and Lucy Heartfilia of the Fairy Tail guild, its three-season anime, the sequel 100 Years Quest (manga and anime) and two films.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "fairy-tail-anime",
  "universe": "fairy-tail",
  "name": "Fairy Tail (anime)",
  "short_name": "Fairy Tail",
  "order": 1,
  "kind": "shared",
  "calendar": {
   "kind": "era",
   "before_label": "Pre-X",
   "after_label": "X",
   "has_year_zero": false,
   "label_position": "before",
   "pad": 0,
   "note": "In-world years are written with an \"X\" prefix (X784, X791). The Fairy Tail Wiki Timeline gives every dated event this way (\"July 4, X784\", \"October 15, X784\", \"X791\"). The calendar's epoch is not explained by any source, and the Timeline page itself warns \"most of this is theoretical, based upon actual dates given in the series\". Years are stored as the number after the X."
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
  "description": "The 2009-2019 TV anime in three seasons, its 2024 sequel 100 Years Quest, and the two original-story films. In-world years use the \"X\" calendar. Wikipedia: \"Wikipedia: \"A sequel series, titled Fairy Tail: 100 Years Quest, aired from July 2024 to January 2025.\" Fairy Tail Wiki (100 Years Quest): \"the sequel to the main series\".\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Fairy_Tail_(TV_series)&oldid=1383174103",
   "https://fairytail.fandom.com/wiki/Fairy_Tail:_100_Years_Quest?oldid=1076553"
  ],
  "notes": ""
 },
 {
  "id": "fairy-tail-manga",
  "universe": "fairy-tail",
  "name": "Fairy Tail (manga)",
  "short_name": "Fairy Tail",
  "order": 2,
  "kind": "shared",
  "calendar": {
   "kind": "era",
   "before_label": "Pre-X",
   "after_label": "X",
   "has_year_zero": false,
   "label_position": "before",
   "pad": 0,
   "note": "In-world years are written with an \"X\" prefix (X784, X791). The Fairy Tail Wiki Timeline gives every dated event this way (\"July 4, X784\", \"October 15, X784\", \"X791\"). The calendar's epoch is not explained by any source, and the Timeline page itself warns \"most of this is theoretical, based upon actual dates given in the series\". Years are stored as the number after the X."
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
  "description": "Hiro Mashima's 545-chapter manga (2006-2017) and its sequel 100 Years Quest (2018-). In-world years use the \"X\" calendar. Wikipedia: \"Wikipedia: \"[100 Years Quest] is a sequel to Mashima's previous series, Fairy Tail.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Fairy_Tail:_100_Years_Quest&oldid=1370247082",
   "https://en.wikipedia.org/w/index.php?title=List_of_Fairy_Tail_volumes&oldid=1382877593"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "a-1-pictures",
  "label": "A 1 Pictures",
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
 },
 {
  "id": "hiro-mashima",
  "label": "Hiro Mashima",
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
  "id": "magazine-pocket",
  "label": "Magazine Pocket",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["fairy-tail-anime","fairy-tail-manga"];

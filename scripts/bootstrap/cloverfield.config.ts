// Cloverfield: One continuity, following the franchise article: "all set in a shared fictional universe referred to as the 'Cloververse'". The same article also says the films
// Generated from research (w7/research-cloverfield.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'cloverfield', name: "Cloverfield", short_name: "Cloverfield", order: 214, enabled: true,
  accent: { primary: '#2B2B2B', secondary: '#C9A227' }, default_continuity: 'cloververse', data_dir: 'cloverfield', last_verified: null,
  description: "The monster-and-multiverse franchise from Bad Robot: Cloverfield (2008), 10 Cloverfield Lane (2016) and The Cloverfield Paradox (2018).", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "cloververse",
  "universe": "cloverfield",
  "name": "Cloververse (three films)",
  "short_name": "Cloververse",
  "order": 1,
  "kind": "shared",
  "calendar": {
   "kind": "gregorian"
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
  "description": "The three films linked by the Cloverfield story thread: the 2008 film, 10 Cloverfield Lane and The Cloverfield Paradox. Wikipedia: \"Franchise article: \"all set in a shared fictional universe referred to as the 'Cloververse'\" and \"All three installments are standalone in nature, though they connect through the Cloverfield story thread.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Cloverfield_(franchise)&oldid=1388607906",
   "https://en.wikipedia.org/w/index.php?title=Cloverfield&oldid=1387212379",
   "https://en.wikipedia.org/w/index.php?title=10_Cloverfield_Lane&oldid=1387052169",
   "https://en.wikipedia.org/w/index.php?title=The_Cloverfield_Paradox&oldid=1386784334"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "paramount-pictures",
  "label": "Paramount Pictures",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "bad-robot",
  "label": "Bad Robot",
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
export const SORT_BY_YEAR = ["cloververse"];

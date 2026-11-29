// The Purge: One continuity. Franchise article: "In the fictional timeline of the franchise, the first season takes place in 2027, and the second season between 2036 and 203
// Generated from research (w7/research-the-purge.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'the-purge', name: "The Purge", short_name: "The Purge", order: 209, enabled: true,
  accent: { primary: '#B3121C', secondary: '#111111' }, default_continuity: 'purge-main', data_dir: 'the-purge', last_verified: null,
  description: "Annual 12-hour purge nights in an America run by the New Founding Fathers: five films (2013-2021) and a USA Network series (2018-2019).", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "purge-main",
  "universe": "the-purge",
  "name": "The Purge (films and TV series)",
  "short_name": "The Purge",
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
  "description": "The five films and the USA Network series, one fictional timeline (annual purge nights, March 21-22). Wikipedia: \"Franchise article: \"In the fictional timeline of the franchise, the first season takes place in 2027, and the second season between 2036 and 2037, thus the series is set between the events of the films Anarchy and Election Year.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Purge&oldid=1387346655",
   "https://en.wikipedia.org/w/index.php?title=The_Purge_(TV_series)&oldid=1387245385"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "studio-not-stated",
  "label": "Studio Not Stated",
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
export const SORT_BY_YEAR = ["purge-main"];

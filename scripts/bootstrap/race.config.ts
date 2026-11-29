// Race: Franchise article: "The third film Race 3 was a standalone sequel, having no connection to the storylines of Race and Race 2." Race 2 article: "A sequel to the 
// Generated from research (w7/research-race.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'race', name: "Race", short_name: "Race", order: 275, enabled: true,
  accent: { primary: '#B91C1C', secondary: '#1F2937' }, default_continuity: 'race-main', data_dir: 'race', last_verified: null,
  description: "The Abbas-Mustan neo-noir film series (Race, Race 2) and the standalone Race 3, produced by Tips Industries.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "race-main",
  "universe": "race",
  "name": "Race (2008) and Race 2 (2013)",
  "short_name": "Race",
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
  "description": "The first two films, which the sources treat as one story line. Race 2 is a direct sequel to Race. Wikipedia: \"[Race 2] \"A sequel to the 2008 film, Race and the second installment of the Race film series.\" [Race (film series)] \"The third film Race 3 was a standalone sequel, having no connection to the storylines of Race and Race 2.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Race_(2008_film)&oldid=1388114461",
   "https://en.wikipedia.org/w/index.php?title=Race_2&oldid=1383242751",
   "https://en.wikipedia.org/w/index.php?title=Race_(film_series)&oldid=1388664763"
  ],
  "notes": ""
 },
 {
  "id": "race-3",
  "universe": "race",
  "name": "Race 3 (2018, standalone)",
  "short_name": "Race 3",
  "order": 2,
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
  "description": "Race 3 is a standalone sequel per the franchise article; kept apart from the first two films. Wikipedia: \"[Race (film series)] \"The third film Race 3 was a standalone sequel, having no connection to the storylines of Race and Race 2.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Race_(film_series)&oldid=1388664763",
   "https://en.wikipedia.org/w/index.php?title=Race_3&oldid=1388053230"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "tips-industries",
  "label": "Tips Industries",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "salman-khan-films",
  "label": "Salman Khan Films",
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
export const SORT_BY_YEAR = ["race-main","race-3"];

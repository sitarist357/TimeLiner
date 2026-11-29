// Men in Black: Two continuities. (1) mib-films: the four films share one timeline, with stated years 1997, 2002 and 2012 and an inferred 2019. (2) mib-animated: "The show is s
// Generated from research (w7/research-men-in-black.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'men-in-black', name: "Men in Black", short_name: "Men in Black", order: 164, enabled: true,
  accent: { primary: '#1B2A41', secondary: '#D4AF37' }, default_continuity: 'mib-films', data_dir: 'men-in-black', last_verified: null,
  description: "The Men in Black films (1997, 2002, 2012, 2019) and the animated series Men in Black: The Series.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "mib-films",
  "universe": "men-in-black",
  "name": "Men in Black (films)",
  "short_name": "Men in Black",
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
  "description": "The four theatrical films. Wikipedia: \"In 1997, MIB agents K and D disrupt a border patrol operation\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Men_in_Black_%281997_film%29&oldid=1380771034",
   "https://en.wikipedia.org/w/index.php?title=Men_in_Black_II&oldid=1387324338",
   "https://en.wikipedia.org/w/index.php?title=Men_in_Black_3&oldid=1388478372",
   "https://en.wikipedia.org/w/index.php?title=Men_in_Black%3A_International&oldid=1385911701"
  ],
  "notes": ""
 },
 {
  "id": "mib-animated",
  "universe": "men-in-black",
  "name": "Men in Black: The Series",
  "short_name": "Men in Black: The Series",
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
  "description": "Animated series in an alternate timeline. Wikipedia: \"The show is set after the first Men in Black film in an alternate timeline.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Men_in_Black%3A_The_Series&oldid=1387236001"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "amblin-entertainment",
  "label": "Amblin Entertainment",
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
export const SORT_BY_YEAR = ["mib-films","mib-animated"];

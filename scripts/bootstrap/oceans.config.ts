// Ocean's: Ocean's 11 (1960) is separate: the franchise article says the 2001 film was a remake of the 1960 film, and remakes are not merged. Ocean's Eleven, Twelve, Thirt
// Generated from research (w7/research-oceans.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'oceans', name: "Ocean's", short_name: "Ocean's", order: 205, enabled: true,
  accent: { primary: '#C9A227', secondary: '#0B3D2E' }, default_continuity: 'oceans-2001', data_dir: 'oceans', last_verified: null,
  description: "Danny Ocean's casino heists: the 1960 Rat Pack film, the 2001-2007 Soderbergh trilogy and the 2018 all-female Ocean's 8.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "oceans-2001",
  "universe": "oceans",
  "name": "Ocean's films (2001-2018)",
  "short_name": "Ocean's films",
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
  "description": "Soderbergh's remake trilogy and the all-female Ocean's 8 spin-off, in one continuity. Wikipedia: \"a remake trilogy directed by Steven Soderbergh was released from 2001 to 2007\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Ocean%27s_(franchise)&oldid=1383311149"
  ],
  "notes": ""
 },
 {
  "id": "oceans-1960",
  "universe": "oceans",
  "name": "Ocean's 11 (1960)",
  "short_name": "Ocean's 11",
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
  "description": "The original Rat Pack film, its own continuity (the 2001 film is a remake). Wikipedia: \"After the 1960 film, a remake trilogy directed by Steven Soderbergh was released\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Ocean%27s_(franchise)&oldid=1383311149"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "warner-bros-pictures",
  "label": "Warner Bros. Pictures",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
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
export const SORT_BY_YEAR = ["oceans-2001","oceans-1960"];

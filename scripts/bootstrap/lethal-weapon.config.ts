// Lethal Weapon: Two continuities. The four films form one. The 2016 Fox series is "based on the Lethal Weapon film franchise" with a different cast (Clayne Crawford and Damon W
// Generated from research (w7/research-lethal-weapon.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'lethal-weapon', name: "Lethal Weapon", short_name: "Lethal Weapon", order: 200, enabled: true,
  accent: { primary: '#2B2D42', secondary: '#EF233C' }, default_continuity: 'lw-films', data_dir: 'lethal-weapon', last_verified: null,
  description: "Riggs and Murtaugh in the four films (1987 to 1998), and the 2016 Fox series, which is a separate continuity.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "lw-films",
  "universe": "lethal-weapon",
  "name": "Lethal Weapon (films)",
  "short_name": "Lethal Weapon",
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
  "description": "The four Warner Bros. films, Richard Donner's Mel Gibson and Danny Glover series. Wikipedia: \"The franchise \"consists of a series of four films released between 1987 and 1998 and a television series\".\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Lethal_Weapon_(film)&oldid=1388137913",
   "https://en.wikipedia.org/w/index.php?title=Lethal_Weapon_4&oldid=1388427990"
  ],
  "notes": ""
 },
 {
  "id": "lw-tv",
  "universe": "lethal-weapon",
  "name": "Lethal Weapon (2016 TV series)",
  "short_name": "Lethal Weapon",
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
  "description": "The Fox TV series, \"based on the Lethal Weapon film franchise\" with new characters and cast; a separate continuity from the films. Wikipedia: \"\"Lethal Weapon ... is an American buddy cop action comedy-drama television series developed by Matt Miller and based on the Lethal Weapon film franchise created by Shane Black.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Lethal_Weapon_(TV_series)&oldid=1387999159"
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
  "id": "warner-bros-television",
  "label": "Warner Bros. Television",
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
export const SORT_BY_YEAR = ["lw-films","lw-tv"];

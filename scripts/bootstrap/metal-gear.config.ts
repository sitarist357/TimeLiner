// Metal Gear: The main canon follows the Kojima Productions statement quoted in the Portable Ops article: "The official Metal Gear Solid storyline starts with Metal Gear 1, M
// Generated from research (w7/research-metal-gear.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'metal-gear', name: "Metal Gear", short_name: "Metal Gear", order: 91, enabled: true,
  accent: { primary: '#9DB36B', secondary: '#C9A227' }, default_continuity: 'metal-gear-main', data_dir: 'metal-gear', last_verified: null,
  description: "Hideo Kojima's stealth-action saga for Konami, from the 1964 Snake Eater mission to Raiden in 2018, plus the remakes and non-canon spin-offs.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "metal-gear-main",
  "universe": "metal-gear",
  "name": "Metal Gear saga (canon)",
  "short_name": "Metal Gear saga",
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
  "description": "The canonical Metal Gear saga: the MSX2 Metal Gear and Metal Gear 2, the Metal Gear Solid games, Peace Walker, MGSV and Rising. Portable Ops is included with a note on its disputed canon status. Wikipedia: \"(24:55): The official Metal Gear Solid storyline starts with Metal Gear 1, Metal Gear 2, [...] then we have Metal Gear Solid 1, 2, 3, 4, and then we also have Peace Walker. And those are the main games that comprise the official canon story. And PO is also in there, but it's not considered a main chapter. It happened, but the main ones will, [_] have the official canon [_] of these games. And then\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Metal_Gear_Solid%3A_Portable_Ops&oldid=1387027807",
   "https://en.wikipedia.org/w/index.php?title=Metal_Gear&oldid=1388352551"
  ],
  "notes": ""
 },
 {
  "id": "metal-gear-delta",
  "universe": "metal-gear",
  "name": "Metal Gear Solid Delta (remake)",
  "short_name": "Metal Gear Solid Delta",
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
  "description": "The 2025 remake of Snake Eater. It retells the 1964 story, so it is kept apart from the original saga. Wikipedia: \"It is a remake of the 2004 game Metal Gear Solid 3: Snake Eater, the fifth main entry in the Metal Gear franchise and the first chronologically.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Metal_Gear_Solid_Delta%3A_Snake_Eater&oldid=1384401574"
  ],
  "notes": ""
 },
 {
  "id": "metal-gear-twin-snakes",
  "universe": "metal-gear",
  "name": "The Twin Snakes (remake)",
  "short_name": "The Twin Snakes",
  "order": 3,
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
  "description": "The 2004 GameCube remake of Metal Gear Solid. Wikipedia: \"It is a remake of 1998's Metal Gear Solid.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Metal_Gear_Solid%3A_The_Twin_Snakes&oldid=1373717395"
  ],
  "notes": ""
 },
 {
  "id": "metal-gear-snakes-revenge",
  "universe": "metal-gear",
  "name": "Snake's Revenge (non-canon)",
  "short_name": "Snake's Revenge",
  "order": 4,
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
  "description": "Konami's 1990 NES sequel, made without Kojima and outside the canon. Wikipedia: \"It is not part of the series' canon, although it did ultimately lead to the creation of the actual canonical sequel.\"",
  "source_urls": [
   "https://metalgear.fandom.com/wiki/Snake%27s_Revenge?oldid=302200",
   "https://en.wikipedia.org/w/index.php?title=Metal_Gear&oldid=1388352551"
  ],
  "notes": ""
 },
 {
  "id": "metal-gear-ghost-babel",
  "universe": "metal-gear",
  "name": "Ghost Babel (non-canon)",
  "short_name": "Ghost Babel",
  "order": 5,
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
  "description": "The Game Boy Color alternate sequel to the MSX2 games, released in the West as Metal Gear Solid. Wikipedia: \"Ghost Babel is a non-canon game that serves as an alternate sequel to the events of the original Metal Gear. … [Wikipedia:] takes place in an alternative continuity set three years after the events of the MSX2 game Metal Gear 2: Solid Snake.\"",
  "source_urls": [
   "https://metalgear.fandom.com/wiki/Metal_Gear:_Ghost_Babel?oldid=304164",
   "https://en.wikipedia.org/w/index.php?title=Metal_Gear%3A_Ghost_Babel&oldid=1386864145"
  ],
  "notes": ""
 },
 {
  "id": "metal-gear-acid",
  "universe": "metal-gear",
  "name": "Metal Gear Acid series (alternate continuity)",
  "short_name": "Metal Gear Acid series",
  "order": 6,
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
  "description": "The two PSP card-battle games, set in their own continuity. Wikipedia: \"Like its predecessor, it follows an alternate continuity separate from the mainline Metal Gear series.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Metal_Gear_Acid_2&oldid=1379079223",
   "https://metalgear.fandom.com/wiki/Metal_Gear_Acid_2?oldid=303715"
  ],
  "notes": ""
 },
 {
  "id": "metal-gear-survive",
  "universe": "metal-gear",
  "name": "Metal Gear Survive (non-canon)",
  "short_name": "Metal Gear Survive",
  "order": 7,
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
  "description": "The 2018 survival spin-off, which Konami called an \"apocryphal\" parallel story. Wikipedia: \"the producer for the game confirmed that Survive wasn't canon to Metal Gear Solid V's story, calling Survive's story \"apocryphal\", and compared it to the Jamais Vu and Déjà Vu missions from Ground Zeroes.\"",
  "source_urls": [
   "https://metalgear.fandom.com/wiki/Metal_Gear_Survive?oldid=303918"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "konami-computer-entertainment-japan",
  "label": "Konami Computer Entertainment Japan",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "kojima-productions",
  "label": "Kojima Productions",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "konami",
  "label": "Konami",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "platinumgames",
  "label": "Platinumgames",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "konami-digital-entertainment",
  "label": "Konami Digital Entertainment",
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
  "id": "msx2",
  "label": "MSX2",
  "kind": "broadcast",
  "note": ""
 },
 {
  "id": "nes",
  "label": "NES",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["metal-gear-main","metal-gear-delta","metal-gear-twin-snakes","metal-gear-snakes-revenge","metal-gear-ghost-babel","metal-gear-acid","metal-gear-survive"];

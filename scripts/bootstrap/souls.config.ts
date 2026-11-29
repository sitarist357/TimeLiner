// Souls: Wikipedia's Dark Souls article says "Other FromSoftware games, including Demon's Souls, Bloodborne, Sekiro: Shadows Die Twice, and Elden Ring, share several rel
// Generated from research (w7/research-souls.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'souls', name: "Souls", short_name: "Souls", order: 283, enabled: true,
  accent: { primary: '#8C7A55', secondary: '#17171A' }, default_continuity: 'souls-dark', data_dir: 'souls', last_verified: null,
  description: "FromSoftware's Souls games, each world its own continuity: Demon's Souls, the Dark Souls trilogy, Bloodborne, Sekiro, Elden Ring with Shadow of the Erdtree, and Elden Ring Nightreign.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "souls-demons",
  "universe": "souls",
  "name": "Demon's Souls",
  "short_name": "Demon's Souls",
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
  "description": "The world of Demon's Souls, kept apart from the Dark Souls games. Wikipedia: \"[Wikipedia, Dark Souls] the Dark Souls trilogy are considered spiritual successors to Demon's Souls, through their common use of beings' souls as a currency (however they notably do not canonically connect).\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Dark_Souls&oldid=1384320773"
  ],
  "notes": ""
 },
 {
  "id": "souls-dark",
  "universe": "souls",
  "name": "Dark Souls (Lordran, Drangleic, Lothric)",
  "short_name": "Dark Souls",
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
  "description": "Dark Souls, Dark Souls II and Dark Souls III with their expansions. Wikipedia: \"[Wikipedia, Dark Souls] Set within the haunted lands of Lordran, Drangleic, and Lothric, respective to each entry ... [Dark Souls II] Although set in the same universe as the previous game, there is quite little direct story connection to Dark Souls.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Dark_Souls&oldid=1384320773"
  ],
  "notes": ""
 },
 {
  "id": "souls-bloodborne",
  "universe": "souls",
  "name": "Bloodborne",
  "short_name": "Bloodborne",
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
  "description": "The city of Yharnam and the Hunter's Nightmare. Wikipedia: \"[Wikipedia, Dark Souls] Other FromSoftware games, including Demon's Souls, Bloodborne, Sekiro: Shadows Die Twice, and Elden Ring, share several related gameplay and story concepts [Bloodborne] the decrepit Gothic, Victorian-era inspired city of Yharnam\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Dark_Souls&oldid=1384320773",
   "https://en.wikipedia.org/w/index.php?title=Bloodborne&oldid=1387378889"
  ],
  "notes": ""
 },
 {
  "id": "souls-sekiro",
  "universe": "souls",
  "name": "Sekiro: Shadows Die Twice",
  "short_name": "Sekiro: Shadows Die Twice",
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
  "description": "The conflict for Ashina's fate. Wikipedia: \"[Wikipedia, Sekiro] ... rescue his lord, and becomes embroiled into a conflict for Ashina's fate.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Sekiro:_Shadows_Die_Twice&oldid=1388066097"
  ],
  "notes": ""
 },
 {
  "id": "souls-elden",
  "universe": "souls",
  "name": "Elden Ring (Lands Between)",
  "short_name": "Elden Ring",
  "order": 5,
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
  "description": "Elden Ring and Shadow of the Erdtree. Wikipedia: \"[Wikipedia, Elden Ring] Elden Ring takes place in the Lands Between, a fictional landmass ruled over by several demigods. A downloadable content (DLC) expansion, Shadow of the Erdtree, was released in June 2024.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Elden_Ring&oldid=1387459812"
  ],
  "notes": ""
 },
 {
  "id": "souls-nightreign",
  "universe": "souls",
  "name": "Elden Ring Nightreign (alternative timeline)",
  "short_name": "Elden Ring Nightreign",
  "order": 6,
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
  "description": "The multiplayer spin-off set in an alternative timeline of the Lands Between. Wikipedia: \"[Wikipedia, Nightreign] Elden Ring Nightreign takes place in an alternative timeline of the Lands Between.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Elden_Ring_Nightreign&oldid=1376453983"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "fromsoftware",
  "label": "Fromsoftware",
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
export const SORT_BY_YEAR = ["souls-demons","souls-dark","souls-bloodborne","souls-sekiro","souls-elden","souls-nightreign"];

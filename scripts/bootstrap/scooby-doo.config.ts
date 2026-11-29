// Scooby-Doo: The franchise article says: "Scooby-Doo is an American media franchise created in 1969 ... through their animated series, Scooby-Doo, Where Are You!". It also s
// Generated from research (w7/research-scooby-doo.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'scooby-doo', name: "Scooby-Doo", short_name: "Scooby-Doo", order: 281, enabled: true,
  accent: { primary: '#3E7BC4', secondary: '#E8A33A' }, default_continuity: 'sd-where-are-you', data_dir: 'scooby-doo', last_verified: null,
  description: "Hanna-Barbera's Scooby-Doo franchise: ten notable series from 1969 to 2018 and the 2002 and 2004 live-action films. Each series is its own continuity.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "sd-where-are-you",
  "universe": "scooby-doo",
  "name": "Scooby-Doo, Where Are You! (1969–1978)",
  "short_name": "Scooby-Doo, Where Are You!",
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
  "description": "The original Hanna-Barbera series, including its 1978 'Scooby's All-Stars' season. Wikipedia: \"Scooby-Doo is an American media franchise created in 1969 by writers Joe Ruby and Ken Spears through their animated series, Scooby-Doo, Where Are You!, for Hanna-Barbera.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Scooby-Doo&oldid=1388607533",
   "https://en.wikipedia.org/w/index.php?title=Scooby-Doo,_Where_Are_You!&oldid=1388653506"
  ],
  "notes": ""
 },
 {
  "id": "sd-new-movies",
  "universe": "scooby-doo",
  "name": "The New Scooby-Doo Movies (1972–1973)",
  "short_name": "The New Scooby-Doo Movies",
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
  "description": "Hanna-Barbera series for CBS; its own continuity per series. Wikipedia: \"The New Scooby-Doo Movies is an American animated mystery comedy television series produced by Hanna-Barbera for CBS.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_New_Scooby-Doo_Movies&oldid=1387240255"
  ],
  "notes": ""
 },
 {
  "id": "sd-dynomutt",
  "universe": "scooby-doo",
  "name": "The Scooby-Doo/Dynomutt Hour (1976)",
  "short_name": "The Scooby-Doo/Dynomutt Hour",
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
  "description": "One series, its own continuity. Wikipedia: \"The Scooby-Doo/Dynomutt Hour: first_aired 1976-09-11, last_aired 1976-12-18 (infobox).\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Scooby-Doo%2FDynomutt_Hour&oldid=1387248738"
  ],
  "notes": ""
 },
 {
  "id": "sd-scrappy",
  "universe": "scooby-doo",
  "name": "Scooby-Doo and Scrappy-Doo (1979–1980)",
  "short_name": "Scooby-Doo and Scrappy-Doo",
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
  "description": "One series, its own continuity. Wikipedia: \"Scooby-Doo and Scrappy-Doo (1979 TV series): first_aired 1979-09-22, last_aired 1980-01-12 (infobox).\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Scooby-Doo_and_Scrappy-Doo_(1979_TV_series)&oldid=1387248728"
  ],
  "notes": ""
 },
 {
  "id": "sd-pup",
  "universe": "scooby-doo",
  "name": "A Pup Named Scooby-Doo (1988–1991)",
  "short_name": "A Pup Named Scooby-Doo",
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
  "description": "One series, its own continuity. Wikipedia: \"A Pup Named Scooby-Doo: first_aired 1988-09-10, last_aired 1991-08-17 (infobox).\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=A_Pup_Named_Scooby-Doo&oldid=1387245365"
  ],
  "notes": ""
 },
 {
  "id": "sd-whats-new",
  "universe": "scooby-doo",
  "name": "What's New, Scooby-Doo? (2002–2006)",
  "short_name": "What's New, Scooby-Doo?",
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
  "description": "Warner Bros. reboot, its own continuity. Wikipedia: \"Two Scooby-Doo reboots aired as part of Kids' WB on The WB and its successor The CW from 2002 to 2008. Further reboots originally aired on Cartoon Network from 2010 to 2016.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Scooby-Doo&oldid=1388607533",
   "https://en.wikipedia.org/w/index.php?title=What's_New,_Scooby-Doo%3F&oldid=1387260868"
  ],
  "notes": ""
 },
 {
  "id": "sd-get-a-clue",
  "universe": "scooby-doo",
  "name": "Shaggy & Scooby-Doo Get a Clue! (2006–2008)",
  "short_name": "Shaggy & Scooby-Doo Get a Clue!",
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
  "description": "Warner Bros. reboot, its own continuity. Wikipedia: \"Two Scooby-Doo reboots aired as part of Kids' WB on The WB and its successor The CW from 2002 to 2008. Further reboots originally aired on Cartoon Network from 2010 to 2016.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Scooby-Doo&oldid=1388607533",
   "https://en.wikipedia.org/w/index.php?title=Shaggy_%26_Scooby-Doo_Get_a_Clue!&oldid=1387249526"
  ],
  "notes": ""
 },
 {
  "id": "sd-mystery-inc",
  "universe": "scooby-doo",
  "name": "Scooby-Doo! Mystery Incorporated (2010–2013)",
  "short_name": "Scooby-Doo! Mystery Incorporated",
  "order": 8,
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
  "description": "Cartoon Network reboot, its own continuity. Wikipedia: \"Further reboots originally aired on Cartoon Network from 2010 to 2016.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Scooby-Doo&oldid=1388607533",
   "https://en.wikipedia.org/w/index.php?title=Scooby-Doo!_Mystery_Incorporated&oldid=1387248757"
  ],
  "notes": ""
 },
 {
  "id": "sd-be-cool",
  "universe": "scooby-doo",
  "name": "Be Cool, Scooby-Doo! (2015–2018)",
  "short_name": "Be Cool, Scooby-Doo!",
  "order": 9,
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
  "description": "Reboot, its own continuity. Wikipedia: \"Be Cool, Scooby-Doo! was announced in March 2014, along with other reboots of Warner Bros. classics.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Be_Cool,_Scooby-Doo!&oldid=1388587993"
  ],
  "notes": ""
 },
 {
  "id": "sd-13-ghosts",
  "universe": "scooby-doo",
  "name": "The 13 Ghosts of Scooby-Doo (1985)",
  "short_name": "The 13 Ghosts of Scooby-Doo",
  "order": 10,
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
  "description": "One series, its own continuity. Wikipedia: \"The 13 Ghosts of Scooby-Doo: first_aired 1985-09-07, last_aired 1985-12-07 (infobox).\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_13_Ghosts_of_Scooby-Doo&oldid=1387185658"
  ],
  "notes": ""
 },
 {
  "id": "sd-live-action",
  "universe": "scooby-doo",
  "name": "Live-action films (2002, 2004)",
  "short_name": "Live-action films",
  "order": 11,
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
  "description": "The 2002 film and its 2004 sequel share one continuity. Wikipedia: \"Scooby-Doo was released in the United States on June 14, 2002 by Warner Bros. Pictures. Scooby-Doo 2: Monsters Unleashed was released in the United States on March 26, 2004.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Scooby-Doo_(film)&oldid=1386889726",
   "https://en.wikipedia.org/w/index.php?title=Scooby-Doo_2:_Monsters_Unleashed&oldid=1386802658"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "hanna-barbera-productions",
  "label": "Hanna Barbera Productions",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "warner-bros-animation",
  "label": "Warner Bros. Animation",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "warner-bros-pictures",
  "label": "Warner Bros. Pictures",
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
export const SORT_BY_YEAR = ["sd-where-are-you","sd-new-movies","sd-dynomutt","sd-scrappy","sd-pup","sd-whats-new","sd-get-a-clue","sd-mystery-inc","sd-be-cool","sd-13-ghosts","sd-live-action"];

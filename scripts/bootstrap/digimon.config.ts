// Digimon: Wikipedia (Digimon) lists the anime as separate series with their own casts, and the Adventure 02, tri., Last Evolution Kizuna and The Beginning stories as the 
// Generated from research (w7/research-digimon.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'digimon', name: "Digimon", short_name: "Digimon", order: 242, enabled: true,
  accent: { primary: '#F7941D', secondary: '#1B6AC9' }, default_continuity: 'digimon-adventure', data_dir: 'digimon', last_verified: null,
  description: "Toei Animation's Digimon anime: the Adventure story, Tamers, Frontier, Data Squad, Fusion, App Monsters, the 2020 Adventure reboot, Ghost Game and Beatbreak.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "digimon-adventure",
  "universe": "digimon",
  "name": "Digimon Adventure / 02 / tri. / Last Evolution Kizuna / 02 The Beginning",
  "short_name": "Digimon Adventure / 02 / tri. / Last Evolution Kizuna / 02 The Beginning",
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
  "description": "The original DigiDestined story: Adventure (1999), Adventure 02 (2002), the tri. films (2005), Last Evolution Kizuna (2010) and 02 The Beginning (2012), with the early short films. Wikipedia: \"The film series is set six years after Digimon Adventure and takes place in 2005.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Digimon_Adventure_tri.&oldid=1380985492",
   "https://en.wikipedia.org/w/index.php?title=Digimon_Adventure_02&oldid=1386999990",
   "https://en.wikipedia.org/w/index.php?title=Digimon_Adventure:_Last_Evolution_Kizuna&oldid=1385898793",
   "https://en.wikipedia.org/w/index.php?title=Digimon_Adventure_02:_The_Beginning&oldid=1385898784"
  ],
  "notes": ""
 },
 {
  "id": "digimon-tamers",
  "universe": "digimon",
  "name": "Digimon Tamers",
  "short_name": "Digimon Tamers",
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
  "description": "The 2001 series (51 episodes) and its two films. Wikipedia: \"Digimon Tamers is the third animated series based on the Digimon franchise, first broadcast in 2001.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Digimon_Tamers&oldid=1387517351"
  ],
  "notes": ""
 },
 {
  "id": "digimon-frontier",
  "universe": "digimon",
  "name": "Digimon Frontier",
  "short_name": "Digimon Frontier",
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
  "description": "The 2002 series (50 episodes) and its film. Wikipedia: \"Toei Animation announced the production of a fourth Digimon series in February 2002\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Digimon_Frontier&oldid=1387003813"
  ],
  "notes": ""
 },
 {
  "id": "digimon-data-squad",
  "universe": "digimon",
  "name": "Digimon Data Squad",
  "short_name": "Digimon Data Squad",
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
  "description": "The 2006 series (48 episodes; Savers in Japan) and its two films. Wikipedia: \"Digimon Data Squad ... was the first Digimon program to be produced in three years, following 2002's Digimon Frontier.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Digimon_Data_Squad&oldid=1382141009"
  ],
  "notes": ""
 },
 {
  "id": "digimon-fusion",
  "universe": "digimon",
  "name": "Digimon Fusion",
  "short_name": "Digimon Fusion",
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
  "description": "The 2010-12 series (79 episodes in 3 seasons; Xros Wars in Japan). Wikipedia: \"Digimon Fusion season 1, 2 and 3 (Wikipedia).\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Digimon_Fusion&oldid=1375623133"
  ],
  "notes": ""
 },
 {
  "id": "digimon-universe-app-monsters",
  "universe": "digimon",
  "name": "Digimon Universe: App Monsters",
  "short_name": "Digimon Universe: App Monsters",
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
  "description": "The 2016-17 series (52 episodes), set in 2045. Wikipedia: \"Category:Television series set in 2045\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Digimon_Universe:_App_Monsters&oldid=1380579257"
  ],
  "notes": ""
 },
 {
  "id": "digimon-adventure-2020",
  "universe": "digimon",
  "name": "Digimon Adventure (2020 reboot)",
  "short_name": "Digimon Adventure",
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
  "description": "The 2020-21 reboot of the 1999 series (67 episodes). Wikipedia: \"In 2020, the series was rebooted and released under the same title\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Digimon_Adventure_%281999_TV_series%29&oldid=1386096263"
  ],
  "notes": ""
 },
 {
  "id": "digimon-ghost-game",
  "universe": "digimon",
  "name": "Digimon Ghost Game",
  "short_name": "Digimon Ghost Game",
  "order": 8,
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
  "description": "The 2021-23 series (67 episodes plus 1 special). Wikipedia: \"The series premiered on Fuji TV on October 3, 2021, set to start after Adventure: in the same timeslot.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Digimon_Ghost_Game&oldid=1377463727"
  ],
  "notes": ""
 },
 {
  "id": "digimon-beatbreak",
  "universe": "digimon",
  "name": "Digimon Beatbreak",
  "short_name": "Digimon Beatbreak",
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
  "description": "The 2025-26 series (49 episodes), set in 2050. Wikipedia: \"Category:Television series set in 2050\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Digimon_Beatbreak&oldid=1386960169"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "toei-animation",
  "label": "Toei Animation",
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
export const SORT_BY_YEAR = ["digimon-adventure","digimon-tamers","digimon-frontier","digimon-data-squad","digimon-fusion","digimon-universe-app-monsters","digimon-adventure-2020","digimon-ghost-game","digimon-beatbreak"];

// Sailor Moon: Four continuities, as the sources split them. (1) The manga (1991-97). (2) The 1992 anime and its three films: "it is the first anime adaptation of the manga". 
// Generated from research (w7/research-sailor-moon.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'sailor-moon', name: "Sailor Moon", short_name: "Sailor Moon", order: 280, enabled: true,
  accent: { primary: '#F46FA1', secondary: '#3B4FB8' }, default_continuity: 'sm-anime-1992', data_dir: 'sailor-moon', last_verified: null,
  description: "Naoko Takeuchi's magical-girl manga about Usagi Tsukino and the Sailor Guardians, its 1992 and Crystal anime adaptations with films, and the live-action series.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "sm-manga",
  "universe": "sailor-moon",
  "name": "Sailor Moon (manga)",
  "short_name": "Sailor Moon",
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
  "description": "Naoko Takeuchi's manga, serialized in Nakayoshi 1991-97 (60 acts, 18 volumes). Wikipedia: \"[Wikipedia, Sailor Moon] ... the 60 individual chapters (later reorganized into 52) and several side stories were compiled into 18 tankōbon volumes. Set in Tokyo in the 1990s, the series follows the adventures of a schoolgirl named Usagi Tsukino ...\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Sailor_Moon&oldid=1386607052",
   "https://en.wikipedia.org/w/index.php?title=List_of_Sailor_Moon_chapters&oldid=1382649751"
  ],
  "notes": ""
 },
 {
  "id": "sm-anime-1992",
  "universe": "sailor-moon",
  "name": "Sailor Moon (1992 anime)",
  "short_name": "Sailor Moon",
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
  "description": "Toei's 200-episode anime in five seasons (1992-97) and its three films. Wikipedia: \"[Wikipedia, Sailor Moon (TV series)] ... it is the first anime adaptation of the manga. Set in the 1990s, the series follows the adventures of Usagi Tsukino ... Sailor Moon aired on TV Asahi from March 7, 1992 to February 8, 1997.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Sailor_Moon_(TV_series)&oldid=1388669380",
   "https://en.wikipedia.org/w/index.php?title=List_of_Sailor_Moon_episodes&oldid=1372953414"
  ],
  "notes": ""
 },
 {
  "id": "sm-crystal",
  "universe": "sailor-moon",
  "name": "Sailor Moon Crystal, Eternal and Cosmos",
  "short_name": "Sailor Moon Crystal, Eternal and Cosmos",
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
  "description": "The 2014 reboot anime and the two-part films that continue it. Wikipedia: \"[Wikipedia, Sailor Moon Crystal] ... a second anime adaptation of the manga following the first anime series; It serves as a reboot by closely following the original source material. Set in Tokyo in the 2010s ... [Sailor Moon Eternal] ... Eternal is a direct continuation and a \"fourth season\" for the Sailor Moon Crystal anime series. [Sailor Moon Cosmos] Months after defeating the Dead Moon Circus\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Sailor_Moon_Crystal&oldid=1387852616",
   "https://en.wikipedia.org/w/index.php?title=Sailor_Moon_Eternal&oldid=1387861856",
   "https://en.wikipedia.org/w/index.php?title=Sailor_Moon_Cosmos&oldid=1387856452"
  ],
  "notes": ""
 },
 {
  "id": "sm-pgsm",
  "universe": "sailor-moon",
  "name": "Pretty Guardian Sailor Moon (live action)",
  "short_name": "Pretty Guardian Sailor Moon",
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
  "description": "Toei's 2003-04 live-action series, a retelling of the first story arc. Wikipedia: \"[Wikipedia, Pretty Guardian Sailor Moon (2003 TV series)] The series was a retelling of the first Sailor Moon story arc, albeit with considerable plot divergences.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Pretty_Guardian_Sailor_Moon_(2003_TV_series)&oldid=1386625003"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "naoko-takeuchi",
  "label": "Naoko Takeuchi",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "toei-animation",
  "label": "Toei Animation",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "toei-company",
  "label": "Toei Company",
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
  "id": "nakayoshi",
  "label": "Nakayoshi",
  "kind": "broadcast",
  "note": ""
 },
 {
  "id": "niconico",
  "label": "niconico",
  "kind": "broadcast",
  "note": ""
 },
 {
  "id": "cbc-jnn",
  "label": "cbc-jnn",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["sm-manga","sm-anime-1992","sm-crystal","sm-pgsm"];

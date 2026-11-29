// Chainsaw Man: The manga and the MAPPA anime are separate continuities (project rule: adaptations are not merged); the anime season and the Reze Arc film share one because the
// Generated from research (w7/research-chainsaw-man.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'chainsaw-man', name: "Chainsaw Man", short_name: "Chainsaw Man", order: 188, enabled: true,
  accent: { primary: '#E4252A', secondary: '#1B1B1B' }, default_continuity: 'csm-manga', data_dir: 'chainsaw-man', last_verified: null,
  description: "Tatsuki Fujimoto's devil-hunting manga in two parts, MAPPA's anime season 1 and the Reze Arc film, set in an alternate 1997.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "csm-manga",
  "universe": "chainsaw-man",
  "name": "Chainsaw Man (manga)",
  "short_name": "Chainsaw Man",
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
  "description": "Tatsuki Fujimoto's manga, Part 1 (Public Safety Saga) and Part 2 (Academy Saga), set in an alternate 1997-1999. Wikipedia: \"Chainsaw Man Wiki (Timeline): \"The events of Chainsaw Man take place from 1997 to 1999. Its fictional history resembles real history, but diverges due to the presence of Devils.\" Wikipedia: \"The series is set in the late 1990s, in an alternative timeline where the Soviet Union still exists.\"\"",
  "source_urls": [
   "https://chainsaw-man.fandom.com/wiki/Timeline?oldid=44821",
   "https://en.wikipedia.org/w/index.php?title=Chainsaw_Man&oldid=1387793676"
  ],
  "notes": ""
 },
 {
  "id": "csm-anime",
  "universe": "chainsaw-man",
  "name": "Chainsaw Man (anime)",
  "short_name": "Chainsaw Man",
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
  "description": "MAPPA's season 1 and the Reze Arc film, adapting the manga's Part 1 in the same alternate 1997. Wikipedia: \"Wikipedia: the season \"adapts the first 38 chapters of the manga in 12 episodes\"; the film is \"a direct sequel to the first season of the anime television series and adapts events covered by the original manga's fifth and sixth volumes\".\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=List_of_Chainsaw_Man_episodes&oldid=1373259584",
   "https://en.wikipedia.org/w/index.php?title=Chainsaw_Man_%E2%80%93_The_Movie%3A_Reze_Arc&oldid=1388690641"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "tatsuki-fujimoto",
  "label": "Tatsuki Fujimoto",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "mappa",
  "label": "Mappa",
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
export const SORT_BY_YEAR = ["csm-manga","csm-anime"];

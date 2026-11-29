// The Maze Runner: The films and the novels are kept apart as adaptations: The Scorch Trials film is 'based on James Dashner's 2010 novel The Scorch Trials' (its article). The bri
// Generated from research (w7/research-the-maze-runner.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'the-maze-runner', name: "The Maze Runner", short_name: "Maze Runner", order: 294, enabled: true,
  accent: { primary: '#2E7D32', secondary: '#1B1B1B' }, default_continuity: 'maze-runner-films', data_dir: 'the-maze-runner', last_verified: null,
  description: "James Dashner's dystopian Maze Runner: three 20th Century Fox films and the novels, with two prequels (The Kill Order and The Fever Code).", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "maze-runner-films",
  "universe": "the-maze-runner",
  "name": "The Maze Runner films (2014-2018)",
  "short_name": "The Maze Runner films",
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
  "description": "The three 20th Century Fox films: The Maze Runner (2014), The Scorch Trials (2015) and The Death Cure (2018). They adapt the novels, and are kept apart from them. Wikipedia: \"[Maze Runner: The Scorch Trials] Maze Runner: The Scorch Trials ... is a 2015 American science fiction film based on James Dashner's 2010 novel The Scorch Trials, the second novel in The Maze Runner (novel series).\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Maze_Runner_(film)&oldid=1388485083",
   "https://en.wikipedia.org/w/index.php?title=Maze_Runner:_The_Scorch_Trials&oldid=1387490806",
   "https://en.wikipedia.org/w/index.php?title=Maze_Runner:_The_Death_Cure&oldid=1388105100"
  ],
  "notes": ""
 },
 {
  "id": "maze-runner-novels",
  "universe": "the-maze-runner",
  "name": "James Dashner's Maze Runner novels (2009-2016)",
  "short_name": "James Dashner's Maze Runner novels",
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
  "description": "The Maze Runner, The Scorch Trials, The Death Cure, and the two prequels The Kill Order and The Fever Code. Kept as one continuity, separate from the films. Wikipedia: \"[The Kill Order] The story takes place 13 years before the events of the first book. [The Fever Code] It is the second prequel book in The Maze Runner (novel series)\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Maze_Runner&oldid=1384344265",
   "https://en.wikipedia.org/w/index.php?title=The_Kill_Order&oldid=1384390482",
   "https://en.wikipedia.org/w/index.php?title=The_Fever_Code&oldid=1384403784"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "gotham-group",
  "label": "Gotham Group",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "james-dashner",
  "label": "James Dashner",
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
export const SORT_BY_YEAR = ["maze-runner-films","maze-runner-novels"];

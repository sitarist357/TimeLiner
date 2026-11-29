// Back to the Future: Three continuities. (1) bttf-films: the three films share one timeline, with stated years 1985, 2015 and 1885. (2) bttf-animated: "creator Bob Gale has stated t
// Generated from research (w7/research-back-to-the-future.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'back-to-the-future', name: "Back to the Future", short_name: "Back to the Future", order: 163, enabled: true,
  accent: { primary: '#F2A900', secondary: '#1D2B53' }, default_continuity: 'bttf-films', data_dir: 'back-to-the-future', last_verified: null,
  description: "The Back to the Future film trilogy (1985, 1989, 1990), the Back to the Future animated series (1991-92) and the stage musical.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "bttf-films",
  "universe": "back-to-the-future",
  "name": "Back to the Future (films)",
  "short_name": "Back to the Future",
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
  "description": "The three films, in story order. Wikipedia: \"Set in 1985, it follows Marty McFly (Fox), a teenager accidentally sent back to 1955 (film 1); the film follows Marty McFly and Doc Brown \"as they travel from 1985 to 2015\" (film 2); Doc was \"sent 70 years into the past to 1885\" (film 3).\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Back_to_the_Future&oldid=1388645042",
   "https://en.wikipedia.org/w/index.php?title=Back_to_the_Future_Part_II&oldid=1388626945",
   "https://en.wikipedia.org/w/index.php?title=Back_to_the_Future_Part_III&oldid=1387766408"
  ],
  "notes": ""
 },
 {
  "id": "bttf-animated",
  "universe": "back-to-the-future",
  "name": "Back to the Future (animated series)",
  "short_name": "Back to the Future",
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
  "description": "Animated series in its own alternate timeline. Wikipedia: \"creator Bob Gale has stated that the animated series takes place in its own alternate timeline\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Back_to_the_Future_%28TV_series%29&oldid=1388699957"
  ],
  "notes": ""
 },
 {
  "id": "bttf-musical",
  "universe": "back-to-the-future",
  "name": "Back to the Future: The Musical",
  "short_name": "Back to the Future: The Musical",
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
  "description": "Stage musical adapted from the first film. Wikipedia: \"It is adapted from the 1985 film Back to the Future\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Back_to_the_Future%3A_The_Musical&oldid=1386031240"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "universal-pictures",
  "label": "Universal Pictures",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "universal-animation",
  "label": "Universal Animation",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "bob-gale",
  "label": "Bob Gale",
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
  "id": "theatre",
  "label": "Theatre (stage production)",
  "kind": "venue",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["bttf-films","bttf-animated","bttf-musical"];

// Just a Goblin: Blood System joins this universe because the Just a Goblin Wiki says it is "set in the same world as Just a Goblin". It is a separate continuity only because th
// Generated from research (w7/research-just-a-goblin.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'just-a-goblin', name: "Just a Goblin", short_name: "Just a Goblin", order: 132, enabled: true,
  accent: { primary: '#3FA34D', secondary: '#B5292E' }, default_continuity: 'just-a-goblin', data_dir: 'just-a-goblin', last_verified: null,
  description: "WEBTOON Original fantasy by Brandon Chen, JKSManga and Inuupen: the goblin inventor Nog levels up and sets out to learn why adventurers hunt goblins. Includes the spin-off Blood System.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "just-a-goblin",
  "universe": "just-a-goblin",
  "name": "Just a Goblin",
  "short_name": "Just a Goblin",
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
  "description": "The main WEBTOON Original series following the goblin inventor Nog. Wikipedia: \"Just a Goblin is an ongoing action fantasy Webtoon Original series written by Brandon Chen and JKSManga, and illustrated by Inuupen.\"",
  "source_urls": [
   "https://justagoblin.fandom.com/wiki/Just_a_Goblin?oldid=3037"
  ],
  "notes": ""
 },
 {
  "id": "blood-system",
  "universe": "just-a-goblin",
  "name": "Blood System",
  "short_name": "Blood System",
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
  "description": "Spin-off set in the same world as Just a Goblin, at an unknown point in its timeline. Wikipedia: \"Blood System is an ongoing action fantasy Webtoon Original spin-off series … set in the same world as Just a Goblin. Although the story of Blood System takes place in the same world as Just a Goblin, where in the timeline is currently not known.\"",
  "source_urls": [
   "https://justagoblin.fandom.com/wiki/Blood_System?oldid=2987"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "brandon-chen",
  "label": "Brandon Chen",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "jksmanga",
  "label": "Jksmanga",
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
export const SORT_BY_YEAR = ["just-a-goblin","blood-system"];

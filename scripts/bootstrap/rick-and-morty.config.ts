// Rick and Morty: The anime is its own continuity, as asked; Wikipedia lists it as a separate series (num_seasons 1) based on Rick and Morty. The show's adventures "take place ac
// Generated from research (w7/research-rick-and-morty.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'rick-and-morty', name: "Rick and Morty", short_name: "Rick and Morty", order: 182, enabled: true,
  accent: { primary: '#97CE4C', secondary: '#00B5CC' }, default_continuity: 'rm-main', data_dir: 'rick-and-morty', last_verified: null,
  description: "Adult Swim's multiverse sitcom (9 seasons) and the separate anime series. No source gives an in-universe year.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "rm-main",
  "universe": "rick-and-morty",
  "name": "Rick and Morty (TV series)",
  "short_name": "Rick and Morty",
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
  "description": "The Adult Swim series, seasons 1 to 9. Wikipedia: \"interdimensional adventures that take place across an infinite number of realities, often traveling to other planets and dimensions through portals and on Rick's flying saucer\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Rick_and_Morty&oldid=1387246937",
   "https://en.wikipedia.org/w/index.php?title=List_of_Rick_and_Morty_episodes&oldid=1386205971"
  ],
  "notes": ""
 },
 {
  "id": "rm-anime",
  "universe": "rick-and-morty",
  "name": "Rick and Morty: The Anime",
  "short_name": "Rick and Morty: The Anime",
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
  "description": "The Japanese-produced anime series, kept apart from the main show. Wikipedia: \"Rick and Morty: The Anime ... Based on Rick and Morty by Justin Roiland and Dan Harmon (infobox)\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Rick_and_Morty:_The_Anime&oldid=1388564830"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "williams-street",
  "label": "Williams Street",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "sola-entertainment",
  "label": "Sola Entertainment",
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
export const SORT_BY_YEAR = ["rm-main","rm-anime"];

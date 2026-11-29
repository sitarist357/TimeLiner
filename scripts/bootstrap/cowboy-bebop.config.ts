// Cowboy Bebop: Two continuities. (1) The 1998 anime and the 2001 film are one: Wikipedia says the film is "Set between episodes 22 and 23 of the original series", and the seri
// Generated from research (w7/research-cowboy-bebop.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'cowboy-bebop', name: "Cowboy Bebop", short_name: "Bebop", order: 234, enabled: true,
  accent: { primary: '#1F3B73', secondary: '#E8923A' }, default_continuity: 'bebop-anime', data_dir: 'cowboy-bebop', last_verified: null,
  description: "Shinichirō Watanabe's space-western anime about bounty hunters aboard the Bebop: the 1998 series, the 2001 film, and Netflix's 2021 live-action series.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "bebop-anime",
  "universe": "cowboy-bebop",
  "name": "Cowboy Bebop (anime and film)",
  "short_name": "Cowboy Bebop",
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
  "description": "The 1998 anime series and Cowboy Bebop: The Movie, which is set inside the series. Wikipedia: \"[Wikipedia, Cowboy Bebop] The series, which ran for twenty-six episodes (dubbed \"sessions\"), is set in the year 2071 ... [Wikipedia, Cowboy Bebop: The Movie] Set between episodes 22 and 23 of the original series, the plot centers on a mysterious terrorist ...\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Cowboy_Bebop&oldid=1382858966",
   "https://en.wikipedia.org/w/index.php?title=Cowboy_Bebop:_The_Movie&oldid=1387365643"
  ],
  "notes": ""
 },
 {
  "id": "bebop-netflix",
  "universe": "cowboy-bebop",
  "name": "Cowboy Bebop (2021 live action)",
  "short_name": "Cowboy Bebop",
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
  "description": "Netflix's live-action adaptation, a separate telling of the story that was cancelled after one season. Wikipedia: \"[Wikipedia, Cowboy Bebop (2021 TV series)] a live action series based on the 1998 Japanese anime television series Cowboy Bebop and the 2001 anime film Cowboy Bebop: The Movie ... Shinichirō Watanabe, the original series' director, publicly criticized the show for being disloyal to the source material.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Cowboy_Bebop_(2021_TV_series)&oldid=1387201067"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "sunrise",
  "label": "Sunrise",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "bones",
  "label": "Bones",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "tomorrow-studios",
  "label": "Tomorrow Studios",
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
export const SORT_BY_YEAR = ["bebop-anime","bebop-netflix"];

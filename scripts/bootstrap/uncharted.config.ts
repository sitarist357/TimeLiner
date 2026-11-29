// Uncharted: The games form one continuity with the two official tie-in comics: Golden Abyss "is a prequel to the series", Eye of Indra "is a prequel to Uncharted: Drake's F
// Generated from research (w7/research-uncharted.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'uncharted', name: "Uncharted", short_name: "Uncharted", order: 105, enabled: true,
  accent: { primary: '#C9A227', secondary: '#7A4B2A' }, default_continuity: 'uncharted-main', data_dir: 'uncharted', last_verified: null,
  description: "Naughty Dog's treasure-hunting adventures with Nathan Drake and Chloe Frazer, plus the Vita spin-offs, tie-in comics and novel, and the 2022 film.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "uncharted-main",
  "universe": "uncharted",
  "name": "Uncharted (games)",
  "short_name": "Uncharted",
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
  "description": "The Naughty Dog games, the Bend Studio prequel Golden Abyss, the Eye of Indra motion comic and the DC Comics miniseries. Wikipedia: \"[Golden Abyss] Golden Abyss is a prequel to the series, taking place before the events of Uncharted: Drake's Fortune. … [Uncharted] It is a prequel to Uncharted: Drake's Fortune. … [Uncharted Wiki, Timeline] The PlayStation Blog says that it takes place between Uncharted 1 and Uncharted 2.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Uncharted%3A_Golden_Abyss&oldid=1373764575",
   "https://en.wikipedia.org/w/index.php?title=Uncharted&oldid=1386322715",
   "https://uncharted.fandom.com/wiki/Timeline?oldid=127435"
  ],
  "notes": ""
 },
 {
  "id": "uncharted-film",
  "universe": "uncharted",
  "name": "Uncharted (2022 film)",
  "short_name": "Uncharted",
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
  "description": "The Sony Pictures live-action film, a loose prequel-style origin story; separate from the games. Wikipedia: \"Ruben Fleischer directed a film adaptation of the games … [Uncharted Wiki] The story is a prequel to the games, showing us details\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Uncharted&oldid=1386322715",
   "https://uncharted.fandom.com/wiki/Uncharted_%28film%29?oldid=126154"
  ],
  "notes": ""
 },
 {
  "id": "uncharted-fourth-labyrinth",
  "universe": "uncharted",
  "name": "Uncharted: The Fourth Labyrinth (novel)",
  "short_name": "Uncharted: The Fourth Labyrinth",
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
  "description": "Christopher Golden's tie-in novel, which the publisher said stands outside the game continuity. Wikipedia: \"[Uncharted Wiki] It's a standalone adventure, intended to not impact the continuity of the game stories. It's not necessarily a prequel or a sequel.\"",
  "source_urls": [
   "https://uncharted.fandom.com/wiki/Uncharted:_The_Fourth_Labyrinth?oldid=127399"
  ],
  "notes": ""
 },
 {
  "id": "uncharted-fight-for-fortune",
  "universe": "uncharted",
  "name": "Uncharted: Fight for Fortune (card game)",
  "short_name": "Uncharted: Fight for Fortune",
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
  "description": "A collectible card game using the series' characters, with no story placement. Wikipedia: \"Fight for Fortune was conceived and proposed in early 2012 by Bend Studio … supported by two downloadable content packs featuring cards themed after the second and third Uncharted games\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Uncharted%3A_Fight_for_Fortune&oldid=1373979716"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "bend-studio",
  "label": "Bend Studio",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "naughty-dog",
  "label": "Naughty Dog",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "joshua-williamson",
  "label": "Joshua Williamson",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "christopher-golden",
  "label": "Christopher Golden",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "columbia-pictures",
  "label": "Columbia Pictures",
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
  "id": "playstation-store",
  "label": "PlayStation Store",
  "kind": "game-platform",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["uncharted-main","uncharted-film","uncharted-fourth-labyrinth","uncharted-fight-for-fortune"];

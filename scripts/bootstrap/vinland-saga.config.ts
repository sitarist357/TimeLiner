// Vinland Saga: Anime and manga are separate continuities (house rule), both on the Gregorian calendar because the story is set in real history: Wikipedia says "Vinland Saga is
// Generated from research (w7/research-vinland-saga.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'vinland-saga', name: "Vinland Saga", short_name: "Vinland Saga", order: 300, enabled: true,
  accent: { primary: '#3A5A78', secondary: '#B08D57' }, default_continuity: 'vinland-saga-anime', data_dir: 'vinland-saga', last_verified: null,
  description: "Makoto Yukimura's historical epic about the Viking Thorfinn, from the Danish invasion of England in 1013 to the voyage to Vinland, and its two-season anime.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "vinland-saga-anime",
  "universe": "vinland-saga",
  "name": "Vinland Saga (anime)",
  "short_name": "Vinland Saga",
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
  "description": "The two TV seasons (2019, 2023) adapting the War and Slave arcs. Gregorian years. Wikipedia: \"[Vinland Saga Wiki, Timeline] \"A timeline of all events from the Vinland Saga manga. Though Vinland Saga is based on historical events, it makes several changes to many historical facts\". Wikipedia: \"Vinland Saga is initially set mostly in England in 1013 AD\".\"",
  "source_urls": [
   "https://vinlandsaga.fandom.com/wiki/Timeline?oldid=18290",
   "https://en.wikipedia.org/w/index.php?title=Vinland_Saga_(manga)&oldid=1386583483"
  ],
  "notes": ""
 },
 {
  "id": "vinland-saga-manga",
  "universe": "vinland-saga",
  "name": "Vinland Saga (manga)",
  "short_name": "Vinland Saga",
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
  "description": "Makoto Yukimura's manga (2005-2025, 220 chapters). Gregorian years. Wikipedia: \"Wikipedia: \"Vinland Saga is initially set mostly in England in 1013 AD, which has been mostly conquered by the Danish King Sweyn Forkbeard.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Vinland_Saga_(manga)&oldid=1386583483"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "wit-studio",
  "label": "Wit Studio",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "makoto-yukimura",
  "label": "Makoto Yukimura",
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
  "id": "monthly-afternoon",
  "label": "Monthly Afternoon",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["vinland-saga-anime","vinland-saga-manga"];

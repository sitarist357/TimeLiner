// Kantara: Kantara: Chapter 1 article: "Set in pre-colonial coastal Karnataka, the prequel blends regional folklore and divinity into a narrative that explores man's relat
// Generated from research (w7/research-kantara.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'kantara', name: "Kantara", short_name: "Kantara", order: 258, enabled: true,
  accent: { primary: '#A16207', secondary: '#14532D' }, default_continuity: 'kantara-main', data_dir: 'kantara', last_verified: null,
  description: "The Rishab Shetty Kannada folklore films: Kantara (2022) and its prequel Kantara: Chapter 1 (2025).", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "kantara-main",
  "universe": "kantara",
  "name": "Kantara (2022) and Kantara: Chapter 1 (2025)",
  "short_name": "Kantara",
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
  "description": "The 2022 film and its prequel. Chapter 1 is the prequel, so the two share one story world. Wikipedia: \"[Kantara: Chapter 1] \"Set in pre-colonial coastal Karnataka, the prequel blends regional folklore and divinity\" and \"Following the success of Kantara (2022), in February 2023, Rishab Shetty confirmed that a prequel would be made.\" [Kantara (2022 film)] \"A prequel, titled Kantara: Chapter 1, was released on 2 October 2025.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Kantara_(2022_film)&oldid=1387702314",
   "https://en.wikipedia.org/w/index.php?title=Kantara%3A_Chapter_1&oldid=1388525639"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "hombale-films",
  "label": "Hombale Films",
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
export const SORT_BY_YEAR = ["kantara-main"];

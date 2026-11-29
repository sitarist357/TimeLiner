// 24: One continuity: every season is a day in one world, and Legacy was called "an expansion of the 24 universe," rather than a reboot (24 Wiki, Legacy). Years are d
// Generated from research (w7/research-24.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: '24', name: "24", short_name: "24", order: 217, enabled: true,
  accent: { primary: '#1B5FAA', secondary: '#111111' }, default_continuity: '24-main', data_dir: '24', last_verified: null,
  description: "Jack Bauer's days at CTU, told in real time: eight seasons, a prequel film, the Live Another Day event series and the spin-off Legacy.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "24-main",
  "universe": "24",
  "name": "24 (series, Redemption, Live Another Day and Legacy)",
  "short_name": "24",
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
  "description": "All Fox 24 productions, each following a single day; Legacy is set in the same world with a new lead. Wikipedia: \"24 Wiki (Timeline): \"The timeline of 24 has never been pinned down. The creative team behind 24 has resisted placing any season in any specific year; moreover, the few date references given tend to conflict with each other, as well as with real life.\" Each season is stated to take place a certain number of years or months after the previous one. 24 Wiki (Legacy): the producers \"called the series '\"",
  "source_urls": [
   "https://24.fandom.com/wiki/Timeline?oldid=356870",
   "https://24.fandom.com/wiki/24:_Legacy?oldid=357237"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "imagine-television",
  "label": "Imagine Television",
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
export const SORT_BY_YEAR = ["24-main"];

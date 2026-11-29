// StarCraft: One continuity: Wikipedia calls Wings of Liberty "the official sequel to StarCraft" and says its story "continues from four years after the conclusion of Brood 
// Generated from research (w7/research-starcraft.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'starcraft', name: "StarCraft", short_name: "StarCraft", order: 285, enabled: true,
  accent: { primary: '#2A6FDB', secondary: '#6B2D8C' }, default_continuity: 'sc-main', data_dir: 'starcraft', last_verified: null,
  description: "Blizzard's science-fiction real-time strategy series in the Koprulu Sector: StarCraft and Brood War, then the StarCraft II campaigns and Nova Covert Ops, on a calendar of years in the 25th and 26th centuries.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "sc-main",
  "universe": "starcraft",
  "name": "StarCraft",
  "short_name": "StarCraft",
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
  "description": "StarCraft and Brood War (2499-2500) and the StarCraft II campaigns (2504 onward), in the Koprulu Sector. Wikipedia: \"[Wikipedia, StarCraft (series)] The series, set in the beginning of the 26th century … Centuries before the beginning of StarCraft in 2499 … [StarCraft Wiki, Timeline] It is important to note that relatively few absolute dates have been given throughout the StarCraft series, events often being portrayed as being relative to other events as opposed to having a definite point of occurrence.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=StarCraft_(series)&oldid=1385532002",
   "https://starcraft.fandom.com/wiki/Timeline?oldid=405617"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "blizzard-entertainment",
  "label": "Blizzard Entertainment",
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
export const SORT_BY_YEAR = ["sc-main"];

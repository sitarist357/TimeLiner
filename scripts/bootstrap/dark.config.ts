// Dark: Single continuity: Wikipedia treats the parallel world as part of the show's one story ("a parallel world tethered to the first"). Each season is one unit spann
// Generated from research (w7/research-dark.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'dark', name: "Dark", short_name: "Dark", order: 236, enabled: true,
  accent: { primary: '#27505A', secondary: '#0E1417' }, default_continuity: 'dark-main', data_dir: 'dark', last_verified: null,
  description: "The German time-travel mystery set in Winden, jumping between 1888, 1921, 1953, 1986, 2019 and 2052 across three seasons.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "dark-main",
  "universe": "dark",
  "name": "Dark",
  "short_name": "Dark",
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
  "description": "The Netflix series including its parallel world tethered to the first, all in one continuity as the show presents it. Wikipedia: \"The third season follows the four families across time in the wake of the apocalypse in 2020. It introduces a parallel world tethered to the first.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Dark_(TV_series)&oldid=1386789048"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "wiedemann-berg-television",
  "label": "Wiedemann Berg Television",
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
export const SORT_BY_YEAR = ["dark-main"];

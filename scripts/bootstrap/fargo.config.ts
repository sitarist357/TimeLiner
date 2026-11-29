// Fargo: One continuity with the film: Wikipedia (series) says the seasons "all share the same continuity as the film and feature minor overlaps"; the film article says 
// Generated from research (w7/research-fargo.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'fargo', name: "Fargo", short_name: "Fargo", order: 218, enabled: true,
  accent: { primary: '#C8102E', secondary: '#EDEDED' }, default_continuity: 'fargo-main', data_dir: 'fargo', last_verified: null,
  description: "The Coen brothers' 1996 crime film and the FX anthology series, whose self-contained seasons span 1950 to 2019 in the American Midwest.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "fargo-main",
  "universe": "fargo",
  "name": "Fargo (film and anthology series)",
  "short_name": "Fargo",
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
  "description": "The 1996 film and all five seasons of the FX anthology, in one shared world with minor overlaps. Wikipedia: \"Wikipedia (Fargo TV series): \"Fargo is an anthology series consisting of self-contained seasons, although they all share the same continuity as the film and feature minor overlaps.\" Wikipedia (Fargo 1996): \"Existing in the same fictional continuity as the film, each season features a different story, cast, and timespan.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Fargo_(TV_series)&oldid=1387209818",
   "https://en.wikipedia.org/w/index.php?title=Fargo_(1996_film)&oldid=1388358247"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "working-title-films",
  "label": "Working Title Films",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "fx-productions",
  "label": "Fx Productions",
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
export const SORT_BY_YEAR = ["fargo-main"];

// True Detective: Judgement call: one continuity. Wikipedia calls each season "self-contained", but the fan wiki keeps one Timeline page "of the universe of True Detective" and W
// Generated from research (w7/research-true-detective.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'true-detective', name: "True Detective", short_name: "True Detective", order: 219, enabled: true,
  accent: { primary: '#8C6B2F', secondary: '#14110C' }, default_continuity: 'td-main', data_dir: 'true-detective', last_verified: null,
  description: "HBO's crime anthology: a new pair of detectives and a new place each season, from Louisiana in 1995 to Alaska's polar night.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "td-main",
  "universe": "true-detective",
  "name": "True Detective (anthology)",
  "short_name": "True Detective",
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
  "description": "All four seasons as one anthology world: separate stories, with Night Country explicitly tying back to season 1. Wikipedia: \"Wikipedia: \"each season of the series is structured as a self-contained narrative, employing new cast ensembles\"; Wikipedia (season 4): Pizzolatto \"described its connections to earlier seasons as 'so stupid'\" (the cast includes a Travis Cohle); True Detective Wiki Timeline: \"This page chronicles the timeline of the universe of True Detective\".\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=True_Detective&oldid=1387966365",
   "https://en.wikipedia.org/w/index.php?title=True_Detective_season_4&oldid=1388640281",
   "https://truedetective.fandom.com/wiki/Timeline?oldid=8270"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "hbo-entertainment",
  "label": "HBO",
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
export const SORT_BY_YEAR = ["td-main"];

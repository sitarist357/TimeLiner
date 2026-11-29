// Chernobyl: One continuity: a single five-episode miniseries with no sequels or spin-offs.
// Generated from research (w7/research-chernobyl.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'chernobyl', name: "Chernobyl", short_name: "Chernobyl", order: 152, enabled: true,
  accent: { primary: '#4B5D3A', secondary: '#C9A227' }, default_continuity: 'chernobyl-main', data_dir: 'chernobyl', last_verified: null,
  description: "Craig Mazin's 2019 HBO and Sky miniseries on the April 1986 Chernobyl nuclear disaster, the cleanup and the trial that followed.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "chernobyl-main",
  "universe": "chernobyl",
  "name": "Chernobyl (HBO miniseries)",
  "short_name": "Chernobyl",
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
  "description": "The 2019 HBO / Sky miniseries about the 1986 disaster and its aftermath. Wikipedia: \"Chernobyl is a 2019 historical drama television miniseries that revolves around the Chernobyl disaster of 1986 and the cleanup efforts that followed.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Chernobyl_(miniseries)&oldid=1387198696"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "hbo",
  "label": "Hbo",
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
export const SORT_BY_YEAR = ["chernobyl-main"];

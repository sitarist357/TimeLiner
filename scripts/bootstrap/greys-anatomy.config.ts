// Grey's Anatomy: One continuity. Wikipedia calls Private Practice and Station 19 spin-offs of Grey's Anatomy, the shows share characters and crossover episodes (e.g. "The Grey's
// Generated from research (w7/research-greys-anatomy.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'greys-anatomy', name: "Grey's Anatomy", short_name: "Grey's Anatomy", order: 151, enabled: true,
  accent: { primary: '#2A9D8F', secondary: '#1D3557' }, default_continuity: 'greys-main', data_dir: 'greys-anatomy', last_verified: null,
  description: "Shonda Rhimes's ABC medical drama at Seattle Grace / Grey Sloan Memorial (2005–present), with its spin-offs Private Practice (Los Angeles) and Station 19 (Seattle Fire), in one shared timeline.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "greys-main",
  "universe": "greys-anatomy",
  "name": "Grey's Anatomy (with Private Practice and Station 19)",
  "short_name": "Grey's Anatomy",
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
  "description": "Grey's Anatomy and its two spin-offs, which share characters and crossover episodes in one timeline. Wikipedia: \"[Wikipedia] Grey's Anatomy has two spin-off series: Private Practice (2007–2013) and Station 19 (2018–2024) … [Grey's Anatomy Universe Wiki, Timeline] This page contains timelines from Grey's Anatomy, Private Practice, and Station 19.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Grey%27s_Anatomy&oldid=1388424506",
   "https://greysanatomy.fandom.com/wiki/Timeline?oldid=443751"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "shondaland",
  "label": "Shondaland",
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
export const SORT_BY_YEAR = ["greys-main"];

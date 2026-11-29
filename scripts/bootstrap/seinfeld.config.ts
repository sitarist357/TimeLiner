// Seinfeld: One continuity, one series. No in-universe years are stated by the sources, so all nine seasons are undated and ordered by season.
// Generated from research (w7/research-seinfeld.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'seinfeld', name: "Seinfeld", short_name: "Seinfeld", order: 179, enabled: true,
  accent: { primary: '#C8102E', secondary: '#F2C75C' }, default_continuity: 'seinfeld-main', data_dir: 'seinfeld', last_verified: null,
  description: "The NBC sitcom about Jerry, George, Elaine and Kramer in Manhattan (1989-1998).", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "seinfeld-main",
  "universe": "seinfeld",
  "name": "Seinfeld",
  "short_name": "Seinfeld",
  "order": 1,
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
  "description": "The NBC sitcom, nine seasons. Wikipedia: \"Seinfeld is set mostly in and around the titular character's apartment in Manhattan's Upper West Side in New York City.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Seinfeld&oldid=1388114787"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "west",
  "label": "West",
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
export const SORT_BY_YEAR = ["seinfeld-main"];

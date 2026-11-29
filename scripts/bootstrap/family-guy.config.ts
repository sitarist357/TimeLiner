// Family Guy: One continuity, as asked: Wikipedia calls The Cleveland Show "A spin-off of Family Guy" and says Cleveland returned to Quahog "to rejoin the Family Guy cast" in
// Generated from research (w7/research-family-guy.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'family-guy', name: "Family Guy", short_name: "Family Guy", order: 185, enabled: true,
  accent: { primary: '#4A90D9', secondary: '#F5A623' }, default_continuity: 'fg-main', data_dir: 'family-guy', last_verified: null,
  description: "Seth MacFarlane's Quahog sitcom (25 seasons), the Stewie Griffin special and spin-off The Cleveland Show. No stated years.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "fg-main",
  "universe": "family-guy",
  "name": "Family Guy (series, special and The Cleveland Show)",
  "short_name": "Family Guy",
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
  "description": "Family Guy, its straight-to-DVD special and the spin-off The Cleveland Show, one continuity. Wikipedia: \"A spin-off of Family Guy, and the second television series in the franchise ... Cleveland would be moving back to Quahog with the rest of the Brown-Tubbs family to rejoin the Family Guy cast during the show's 12th season.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Cleveland_Show&oldid=1388453636",
   "https://en.wikipedia.org/w/index.php?title=Family_Guy&oldid=1388270734",
   "https://en.wikipedia.org/w/index.php?title=Stewie_Griffin:_The_Untold_Story&oldid=1387951064"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "fuzzy-door-productions",
  "label": "Fuzzy Door Productions",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "fox-television-animation",
  "label": "Fox Television Animation",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "persons-unknown-productions",
  "label": "Persons Unknown Productions",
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
export const SORT_BY_YEAR = ["fg-main"];

// Underworld: One continuity. The film series article: "Underworld: Endless War ... takes place during different periods of history to highlight new events within the Underwo
// Generated from research (w7/research-underworld.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'underworld', name: "Underworld", short_name: "Underworld", order: 212, enabled: true,
  accent: { primary: '#2B2D42', secondary: '#8D99AE' }, default_continuity: 'underworld-main', data_dir: 'underworld', last_verified: null,
  description: "Vampires and Lycans at war for centuries: five live-action films (2003-2016) and an animated anthology (2011).", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "underworld-main",
  "universe": "underworld",
  "name": "Underworld (film series, incl. Endless War)",
  "short_name": "Underworld",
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
  "description": "The five live-action films and the animated anthology Endless War, one mythology. Wikipedia: \"Endless War article: \"takes place during different periods of history to highlight new events within the Underworld mythology\".\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Underworld_(film_series)&oldid=1387315796",
   "https://en.wikipedia.org/w/index.php?title=Underworld_(2003_film)&oldid=1387288863",
   "https://en.wikipedia.org/w/index.php?title=Underworld%3A_Endless_War&oldid=1371321414"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "screen-gems",
  "label": "Screen Gems",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "studio-not-stated",
  "label": "Studio Not Stated",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 }
];
export const PLATFORMS: Platform[] = [
 {
  "id": "blu-ray",
  "label": "Blu-ray",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["underworld-main"];

// Firefly: The series and the film are one story: Serenity is "a continuation of Whedon's short-lived 2002 Fox television series Firefly, taking place after the events of 
// Generated from research (w7/research-firefly.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'firefly', name: "Firefly", short_name: "Firefly", order: 247, enabled: true,
  accent: { primary: '#C8782A', secondary: '#2B1B12' }, default_continuity: 'firefly-main', data_dir: 'firefly', last_verified: null,
  description: "Joss Whedon's space Western about the crew of the Serenity in the year 2517, and the film that finishes the story.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "firefly-main",
  "universe": "firefly",
  "name": "Firefly",
  "short_name": "Firefly",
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
  "description": "The 2002 series and its continuation, the film Serenity. Wikipedia: \"Wikipedia: Serenity \"is a continuation of Whedon's short-lived 2002 Fox television series Firefly, taking place after the events of the final episode\".\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Serenity_(2005_film)&oldid=1359094278",
   "https://en.wikipedia.org/w/index.php?title=Firefly_(TV_series)&oldid=1387840652"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "mutant-enemy-productions",
  "label": "Mutant Enemy Productions",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "universal-pictures",
  "label": "Universal Pictures",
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
export const SORT_BY_YEAR = ["firefly-main"];

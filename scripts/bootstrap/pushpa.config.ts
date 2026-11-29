// Pushpa: One continuity: Pushpa 2 is a direct sequel and the series article calls the two films installments of one story. Pushpa 3: The Rampage is announced with title 
// Generated from research (w7/research-pushpa.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'pushpa', name: "Pushpa", short_name: "Pushpa", order: 274, enabled: true,
  accent: { primary: '#B8860B', secondary: '#2B2B2B' }, default_continuity: 'pushpa-main', data_dir: 'pushpa', last_verified: null,
  description: "Sukumar's Telugu action drama series around the red sandalwood smuggler Pushpa Raj (Allu Arjun). Two dated films; the third is TBA.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "pushpa-main",
  "universe": "pushpa",
  "name": "Pushpa film series",
  "short_name": "Pushpa film series",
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
  "description": "Pushpa: The Rise and its sequel Pushpa 2: The Rule, one continuous story. Wikipedia: \"Pushpa 2: The Rule ... A sequel to Pushpa: The Rise (2021), it is the second installment in the Pushpa film series.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Pushpa_2:_The_Rule&oldid=1388474956",
   "https://en.wikipedia.org/w/index.php?title=Pushpa_(film_series)&oldid=1387449550"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "mythri-movie-makers",
  "label": "Mythri Movie Makers",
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
export const SORT_BY_YEAR = ["pushpa-main"];

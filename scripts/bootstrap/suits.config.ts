// Suits: One continuity: Wikipedia calls Pearson "a spin-off of the show Suits" (with a Suits episode as its backdoor pilot) and Suits LA "the second spin-off of Suits, 
// Generated from research (w7/research-suits.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'suits', name: "Suits", short_name: "Suits", order: 180, enabled: true,
  accent: { primary: '#1C2B3A', secondary: '#B08D57' }, default_continuity: 'suits-main', data_dir: 'suits', last_verified: null,
  description: "The USA Network legal drama about Harvey Specter and Mike Ross, plus the spin-offs Pearson and Suits LA.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "suits-main",
  "universe": "suits",
  "name": "Suits, Pearson and Suits LA",
  "short_name": "Suits, Pearson and Suits LA",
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
  "description": "The USA Network legal drama and its two spin-offs. Wikipedia: \"[Pearson] It is a spin-off of the show Suits and stars Gina Torres, who reprises her role of Jessica Pearson. [Suits LA] It is the second spin-off of Suits, following 2019's Pearson … Gabriel Macht as Harvey Specter, an old friend of Ted's who helped send Pellegrini to prison.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Pearson_%28TV_series%29&oldid=1387243389",
   "https://en.wikipedia.org/w/index.php?title=Suits_LA&oldid=1387253970",
   "https://en.wikipedia.org/w/index.php?title=Suits_%28American_TV_series%29&oldid=1387253965"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "universal-content-productions",
  "label": "Universal Content Productions",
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
export const SORT_BY_YEAR = ["suits-main"];

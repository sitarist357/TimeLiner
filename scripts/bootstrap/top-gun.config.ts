// Top Gun: One continuity: the sources call Maverick the sequel to the 1986 film, and it continues Maverick's story ("More than 30 years after graduating from the Top Gun 
// Generated from research (w7/research-top-gun.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'top-gun', name: "Top Gun", short_name: "Top Gun", order: 198, enabled: true,
  accent: { primary: '#0B2545', secondary: '#D4AF37' }, default_continuity: 'tg-main', data_dir: 'top-gun', last_verified: null,
  description: "The Tony Scott film (1986) and its sequel Top Gun: Maverick (2022), in one continuity.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "tg-main",
  "universe": "top-gun",
  "name": "Top Gun (1986 film and Top Gun: Maverick)",
  "short_name": "Top Gun",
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
  "description": "The two films, one history: Maverick is the sequel to the 1986 film and follows the same character. Wikipedia: \"Top Gun: Maverick is \"the sequel to the 1986 film Top Gun, with Tom Cruise reprising his starring role as the naval aviator Pete 'Maverick' Mitchell.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Top_Gun:_Maverick&oldid=1388561425",
   "https://en.wikipedia.org/w/index.php?title=Top_Gun&oldid=1388668900"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "paramount-pictures",
  "label": "Paramount Pictures",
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
export const SORT_BY_YEAR = ["tg-main"];

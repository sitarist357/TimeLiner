// Subnautica: One continuity: Below Zero is set "Two years after the events of the original game" on the same planet, and Subnautica 2 "is a sequel to Subnautica (2018) and t
// Generated from research (w7/research-subnautica.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'subnautica', name: "Subnautica", short_name: "Subnautica", order: 103, enabled: true,
  accent: { primary: '#1BA3C6', secondary: '#F2A33A' }, default_continuity: 'subnautica-main', data_dir: 'subnautica', last_verified: null,
  description: "Unknown Worlds' underwater survival games: stranded on the alien ocean planet 4546B, and later on the ocean moon Proteus.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "subnautica-main",
  "universe": "subnautica",
  "name": "Subnautica",
  "short_name": "Subnautica",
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
  "description": "The Subnautica games: Ryley Robinson on planet 4546B, Robin Ayou's return two years later, and the Cicada colonists on the ocean moon Proteus. Wikipedia: \"[Subnautica: Below Zero] Two years after the events of the original game, the Alterra corporation that originally crashed the Aurora on planet 4546B had built several bases on the planet … [Subnautica 2] It is a sequel to Subnautica (2018) and the third game in the series after Subnautica: Below Zero\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Subnautica%3A_Below_Zero&oldid=1381496935",
   "https://en.wikipedia.org/w/index.php?title=Subnautica_2&oldid=1388690343"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "unknown-worlds-entertainment",
  "label": "Unknown Worlds Entertainment",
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
export const SORT_BY_YEAR = ["subnautica-main"];

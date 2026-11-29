// Dabangg: One continuity: the films share Chulbul Pandey. Dabangg 2 and 3 are sequels or related films. The Dabangg 3 article says it is a prequel; the Dabangg 2 article 
// Generated from research (w7/research-dabangg.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'dabangg', name: "Dabangg", short_name: "Dabangg", order: 235, enabled: true,
  accent: { primary: '#C62828', secondary: '#F9A825' }, default_continuity: 'dabangg-main', data_dir: 'dabangg', last_verified: null,
  description: "Hindi action comedy series around the corrupt cop Chulbul Pandey (Salman Khan). Three dated films.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "dabangg-main",
  "universe": "dabangg",
  "name": "Dabangg film series",
  "short_name": "Dabangg film series",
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
  "description": "Dabangg (2010), Dabangg 2 (2012) and Dabangg 3 (2019), with Chulbul Pandey (Salman Khan) throughout. Wikipedia: \"Dabangg 3 ... is a prequel to Dabangg (2010) and Dabangg 2 (2012).\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Dabangg_(film_series)&oldid=1387992878",
   "https://en.wikipedia.org/w/index.php?title=Dabangg_3&oldid=1388008454"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "arbaaz-khan-productions",
  "label": "Arbaaz Khan Productions",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "salman-khan-films",
  "label": "Salman Khan Films",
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
export const SORT_BY_YEAR = ["dabangg-main"];

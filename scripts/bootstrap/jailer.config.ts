// Jailer: Jailer 2 article: "A sequel to Jailer (2023)", and the sequel's plot picks up three months after the events of Jailer. One continuity.
// Generated from research (w7/research-jailer.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'jailer', name: "Jailer", short_name: "Jailer", order: 257, enabled: true,
  accent: { primary: '#1E3A8A', secondary: '#F59E0B' }, default_continuity: 'jailer-main', data_dir: 'jailer', last_verified: null,
  description: "Nelson Dilipkumar's Tamil action comedy: Jailer (2023) and its sequel Jailer 2 (2026), starring Rajinikanth.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "jailer-main",
  "universe": "jailer",
  "name": "Jailer (2023) and Jailer 2 (2026)",
  "short_name": "Jailer",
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
  "description": "The 2023 film and its sequel. Jailer 2 continues Muthuvel Pandian's story. Wikipedia: \"[Jailer 2] \"A sequel to Jailer (2023), the film stars Rajinikanth, Ramya Krishnan, Yogi Babu, Mirnaa and Rithvik reprising their roles from the predecessor.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Jailer_(2023_Tamil_film)&oldid=1388006347",
   "https://en.wikipedia.org/w/index.php?title=Jailer_2&oldid=1388006355"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "sun-pictures",
  "label": "Sun Pictures",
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
export const SORT_BY_YEAR = ["jailer-main"];

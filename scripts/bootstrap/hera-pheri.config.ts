// Hera Pheri: One continuity: Phir Hera Pheri is a sequel to the same characters ("Phir Hera Pheri tells the story of what happens after they become rich"). Hera Pheri 3 is T
// Generated from research (w7/research-hera-pheri.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'hera-pheri', name: "Hera Pheri", short_name: "Hera Pheri", order: 255, enabled: true,
  accent: { primary: '#E07A1F', secondary: '#1E3A5F' }, default_continuity: 'hera-pheri-main', data_dir: 'hera-pheri', last_verified: null,
  description: "Priyadarshan and Neeraj Vora's Hindi comedy series around Raju, Shyam and Baburao. Two dated films; the third is TBA.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "hera-pheri-main",
  "universe": "hera-pheri",
  "name": "Hera Pheri film series",
  "short_name": "Hera Pheri film series",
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
  "description": "Hera Pheri (2000) and its sequel Phir Hera Pheri (2006), the same trio Raju, Shyam and Baburao. Wikipedia: \"Phir Hera Pheri (2006) ... The film serves as the sequel to Hera Pheri (2000) and the second installment of the Hera Pheri franchise.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Phir_Hera_Pheri&oldid=1383917197",
   "https://en.wikipedia.org/w/index.php?title=Hera_Pheri_(film_series)&oldid=1361120545"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "eros",
  "label": "Eros",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "a-g-nadiadwala",
  "label": "A G Nadiadwala",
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
export const SORT_BY_YEAR = ["hera-pheri-main"];

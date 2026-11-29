// Munna Bhai: One continuity: Lage Raho Munna Bhai is "a sequel to Munna Bhai M.B.B.S. (2003)" (lead).
// Generated from research (w7/research-munna-bhai.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'munna-bhai', name: "Munna Bhai", short_name: "Munna Bhai", order: 267, enabled: true,
  accent: { primary: '#2E7D32', secondary: '#F9A825' }, default_continuity: 'munna-bhai-main', data_dir: 'munna-bhai', last_verified: null,
  description: "Rajkumar Hirani's Hindi comedy series around the gangster-turned-doctor Munna Bhai (Sanjay Dutt).", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "munna-bhai-main",
  "universe": "munna-bhai",
  "name": "Munna Bhai film series",
  "short_name": "Munna Bhai film series",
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
  "description": "Munna Bhai M.B.B.S. (2003) and its sequel Lage Raho Munna Bhai (2006). Wikipedia: \"A sequel to Munna Bhai M.B.B.S. (2003), the film is the second ...\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Lage_Raho_Munna_Bhai&oldid=1388598090",
   "https://en.wikipedia.org/w/index.php?title=Munna_Bhai_(film_series)&oldid=1388599197"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "vinod-chopra-films",
  "label": "Vinod Chopra Films",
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
export const SORT_BY_YEAR = ["munna-bhai-main"];

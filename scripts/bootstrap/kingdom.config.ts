// Kingdom: One continuity: Ashin of the North is described as a "sidequel to the second season" of the same series and explains "the origin of the resurrection plant that 
// Generated from research (w7/research-kingdom.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'kingdom', name: "Kingdom", short_name: "Kingdom", order: 261, enabled: true,
  accent: { primary: '#B30922', secondary: '#111111' }, default_continuity: 'kingdom-main', data_dir: 'kingdom', last_verified: null,
  description: "Netflix's Joseon-era zombie thriller: two seasons set in 1601 and the special Ashin of the North.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "kingdom-main",
  "universe": "kingdom",
  "name": "Kingdom (Netflix series)",
  "short_name": "Kingdom",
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
  "description": "The two seasons and the special Ashin of the North. Wikipedia: \"Wikipedia: Ashin of the North \"acts as a sidequel to the second season of Kingdom\" and is \"a special feature-length episode of the series\"; the series is \"Set in 1601, three years after the end of the Imjin War\".\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Kingdom_(South_Korean_TV_series)&oldid=1386789145"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "astory",
  "label": "Astory",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "studio-dragon",
  "label": "Studio Dragon",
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
export const SORT_BY_YEAR = ["kingdom-main"];

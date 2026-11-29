// Diablo: One continuity: the Diablo Wiki builds a single timeline of "the Diablo series" and Wikipedia states the order directly ("Diablo II takes place after the end of
// Generated from research (w7/research-diablo.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'diablo', name: "Diablo", short_name: "Diablo", order: 241, enabled: true,
  accent: { primary: '#B01E1E', secondary: '#1A1A1A' }, default_continuity: 'diablo-main', data_dir: 'diablo', last_verified: null,
  description: "Blizzard's action role-playing series set in the world of Sanctuary, from the Darkening of Tristram (1258 AK) through Diablo II, Diablo III (1285 AK) and Diablo IV (1336 AK), with expansions and Diablo Immortal.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "diablo-main",
  "universe": "diablo",
  "name": "Diablo (Sanctuary)",
  "short_name": "Diablo",
  "order": 1,
  "kind": "shared",
  "calendar": {
   "kind": "era",
   "before_label": "BAK",
   "after_label": "AK",
   "has_year_zero": true,
   "label_position": "after",
   "pad": 0,
   "note": "Diablo Wiki, Timeline: \"Absolute dates are based on the numbering system of the Anno Kehjistani.\" Its year 0 heading is \"First-year of the Anno Kehjistani. Dates move upwards from this point.\" The wiki writes earlier years as negative numbers (e.g. \"c. -2100\"); BAK and AK are labels chosen here for the two directions."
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
  "description": "Diablo I-IV with expansions and Diablo Immortal, on the Diablo Wiki's Anno Kehjistani numbering. Wikipedia: \"[Diablo Wiki, Timeline] The following is a timeline of the Diablo series. Absolute dates are based on the numbering system of the Anno Kehjistani.\"",
  "source_urls": [
   "https://diablo.fandom.com/wiki/Timeline?oldid=273091"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "blizzard-north",
  "label": "Blizzard North",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "blizzard-entertainment",
  "label": "Blizzard Entertainment",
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
export const SORT_BY_YEAR = ["diablo-main"];

// Lore Olympus: Single work, single continuity. No in-universe year is given. The print volumes collect the same chapters, so they are a note on the title rather than units.
// Generated from research (w7/research-lore-olympus.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'lore-olympus', name: "Lore Olympus", short_name: "Lore Olympus", order: 263, enabled: true,
  accent: { primary: '#C2185B', secondary: '#2A0A1F' }, default_continuity: 'lore-olympus-main', data_dir: 'lore-olympus', last_verified: null,
  description: "Rachel Smythe's modern retelling of Hades and Persephone, on WEBTOON from 2017 to 2024, with print volumes from Del Rey.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "lore-olympus-main",
  "universe": "lore-olympus",
  "name": "Lore Olympus (webcomic)",
  "short_name": "Lore Olympus",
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
  "description": "The WEBTOON series by Rachel Smythe. Wikipedia: \"Wikipedia: \"a modern retelling of the relationship between the Greek goddess and god Persephone and Hades\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Lore_Olympus&oldid=1385698854"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "rachel-smythe",
  "label": "Rachel Smythe",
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
export const SORT_BY_YEAR = ["lore-olympus-main"];

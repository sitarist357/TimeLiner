// unOrdinary: Single work, single continuity. Wikipedia gives no in-universe dates, so placement is by release.
// Generated from research (w7/research-unordinary.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'unordinary', name: "unOrdinary", short_name: "unOrdinary", order: 298, enabled: true,
  accent: { primary: '#7C4DFF', secondary: '#1A1033' }, default_continuity: 'unordinary-main', data_dir: 'unordinary', last_verified: null,
  description: "uru-chan's superhero webcomic about a powerless student at Wellston Private High School, on WEBTOON since 2016.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "unordinary-main",
  "universe": "unordinary",
  "name": "unOrdinary",
  "short_name": "unOrdinary",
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
  "description": "The WEBTOON series by uru-chan (Chelsey Han). Wikipedia: \"Wikipedia: \"unOrdinary is an American manga-inspired superhero webcomic written and illustrated by ... Chelsey Han, better known as 'uru-chan'\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=UnOrdinary&oldid=1387491344"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "chelsey-han",
  "label": "Chelsey Han",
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
export const SORT_BY_YEAR = ["unordinary-main"];

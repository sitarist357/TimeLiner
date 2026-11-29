// Ordeal: One title, one continuity; the Ordeal Wiki keeps a single "timeline of the Ordeal Universe" across all three seasons. No adaptations found.
// Generated from research (w7/research-ordeal.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'ordeal', name: "Ordeal", short_name: "Ordeal", order: 129, enabled: true,
  accent: { primary: '#F2A007', secondary: '#7A1E12' }, default_continuity: 'ordeal-webtoon', data_dir: 'ordeal', last_verified: null,
  description: "Brent Bristol's WEBTOON Original: Che, a human in a world of superpowered \"Kimyos\", inherits the sun-fire Talent Ilios after his mentor's murder.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "ordeal-webtoon",
  "universe": "ordeal",
  "name": "Ordeal (webtoon)",
  "short_name": "Ordeal",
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
  "description": "The WEBTOON Original Ordeal by Brent Bristol: one continuity, three seasons, set on present-day Earth (Trinidad, Greenland, Japan). Wikipedia: \"Ordeal is an Action Webtoon Original created by Brent Bristol … This page consists of a timeline of the Ordeal Universe.\"",
  "source_urls": [
   "https://webtoon.fandom.com/wiki/Ordeal?oldid=40475",
   "https://ordealwebtoon.fandom.com/wiki/Ordeal_Timeline?oldid=4604"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "brent-bristol",
  "label": "Brent Bristol",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 }
];
export const PLATFORMS: Platform[] = [
 {
  "id": "webtoon",
  "label": "webtoon",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["ordeal-webtoon"];

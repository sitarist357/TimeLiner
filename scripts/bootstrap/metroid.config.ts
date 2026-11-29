// Metroid: One continuity. The Metroid article treats the series as a single story ("The first three Metroid Prime games take place between Metroid and Metroid II"), and e
// Generated from research (w7/research-metroid.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'metroid', name: "Metroid", short_name: "Metroid", order: 264, enabled: true,
  accent: { primary: '#D8521A', secondary: '#2F7F4F' }, default_continuity: 'metroid-main', data_dir: 'metroid', last_verified: null,
  description: "Nintendo's Samus Aran series, ordered by the story with the Prime trilogy between Metroid and Metroid II and Other M and Prime 4 leading into Fusion and Dread.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "metroid-main",
  "universe": "metroid",
  "name": "Metroid (one continuity)",
  "short_name": "Metroid",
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
  "description": "All the Metroid games share one story, ordered from the first mission on Zebes to Dread and Ravenous. Wikipedia: \"The first three Metroid Prime games take place between Metroid and Metroid II.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Metroid&oldid=1387432171"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "nintendo-r-d1",
  "label": "Nintendo R D1",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "retro-studios",
  "label": "Retro Studios",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "nintendo-software-technology",
  "label": "Nintendo Software Technology",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "next-level-games",
  "label": "Next Level Games",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "mercurysteam",
  "label": "Mercurysteam",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "team-ninja",
  "label": "Team Ninja",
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
export const SORT_BY_YEAR = ["metroid-main"];

// Chief of War: One continuity: a single nine-episode season with no sequels or spin-offs.
// Generated from research (w7/research-chief-of-war.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'chief-of-war', name: "Chief of War", short_name: "Chief of War", order: 153, enabled: true,
  accent: { primary: '#8B2E16', secondary: '#D9A441' }, default_continuity: 'chief-of-war-main', data_dir: 'chief-of-war', last_verified: null,
  description: "Jason Momoa and Thomas Paʻa Sibbett's Apple TV+ historical drama (2025) about the war chief Kaʻiana and the wars to unify the Hawaiian Islands at the end of the 18th century.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "chief-of-war-main",
  "universe": "chief-of-war",
  "name": "Chief of War",
  "short_name": "Chief of War",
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
  "description": "The Apple TV+ series about Kaʻiana and the unification of the Hawaiian Islands. Wikipedia: \"Based on true events, the story begins at the end of the 18th century when the four major kingdoms of the Hawaiian Islands (Hawaiʻi, Maui, Oʻahu, and Kauaʻi) are in a state of war.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Chief_of_War&oldid=1387638896"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "on-the-roam",
  "label": "On The Roam",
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
export const SORT_BY_YEAR = ["chief-of-war-main"];

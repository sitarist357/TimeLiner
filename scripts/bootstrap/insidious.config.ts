// Insidious: One continuity. The franchise article says The Last Key is "chronologically taking place between the third and first installments", so the films are ordered wit
// Generated from research (w7/research-insidious.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'insidious', name: "Insidious", short_name: "Insidious", order: 165, enabled: true,
  accent: { primary: '#1F2A44', secondary: '#8A9BB8' }, default_continuity: 'insidious-main', data_dir: 'insidious', last_verified: null,
  description: "The Insidious films 1-5: the Lambert family and Elise Rainier, with the prequels Chapter 3 and The Last Key and the 2023 sequel The Red Door.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "insidious-main",
  "universe": "insidious",
  "name": "Insidious (films 1-5)",
  "short_name": "Insidious",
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
  "description": "One continuity: all five films share the Lambert and Rainier story, and the franchise article gives their order. Out of the Further (2026) is outside the brief. Wikipedia: \"Insidious: The Last Key is the fourth film in the series while chronologically taking place between the third and first installments.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Insidious_%28film_series%29&oldid=1387260001"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "blumhouse-productions",
  "label": "Blumhouse Productions",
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
export const SORT_BY_YEAR = ["insidious-main"];

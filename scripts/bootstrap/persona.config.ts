// Persona: One continuity inside the Persona universe. Wikipedia's Persona (franchise) article says "the Persona games share a continuity, with elements from previous game
// Generated from research (w7/research-persona.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'persona', name: "Persona", short_name: "Persona", order: 273, enabled: true,
  accent: { primary: '#E60012', secondary: '#1A1A1A' }, default_continuity: 'persona-main', data_dir: 'persona', last_verified: null,
  description: "Atlus's school-life RPG series set in modern Japan: Persona 1 (1996), the Persona 2 duology (1999), Persona 3 (2009), 4 (2011) and 5 (2016), with Tactica.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "persona-main",
  "universe": "persona",
  "name": "Persona (one continuity)",
  "short_name": "Persona",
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
  "description": "The Persona games, linked by shared elements, from Mikage-cho in 1996 through the Persona 2 duology (1999) to Persona 3, 4 and 5. Wikipedia: \"Although they are typically stand-alone games that only share thematic elements, the Persona games share a continuity, with elements from previous games turning up in later ones.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Persona_(franchise)&oldid=1384341927"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "atlus",
  "label": "Atlus",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "p-studio",
  "label": "P Studio",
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
export const SORT_BY_YEAR = ["persona-main"];

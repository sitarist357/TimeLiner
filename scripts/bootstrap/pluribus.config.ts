// Pluribus: One continuity: a single original series with no tie-ins. The show dates events only by a countdown from the Joining (Pluribus Wiki: "Dates and times in Pluribu
// Generated from research (w7/research-pluribus.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'pluribus', name: "Pluribus", short_name: "Pluribus", order: 146, enabled: true,
  accent: { primary: '#F2D21B', secondary: '#1C2A4A' }, default_continuity: 'pluribus-main', data_dir: 'pluribus', last_verified: null,
  description: "Vince Gilligan's Apple TV series about Carol Sturka, one of thirteen people left immune after an alien virus joins the rest of humanity into a happy hive mind.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "pluribus-main",
  "universe": "pluribus",
  "name": "Pluribus",
  "short_name": "Pluribus",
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
  "description": "Vince Gilligan's Apple TV series (2025–). On screen, time is given only as a countdown from the Joining. Wikipedia: \"Pluribus follows Albuquerque author Carol Sturka, who is one of only 13 people in the world immune to the effects of the \"Joining\", an event in which an extraterrestrial virus transformed the rest of humanity into a peaceful and content hive mind known as the \"Others\".\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Pluribus_(TV_series)&oldid=1387244244"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "high-bridge-productions",
  "label": "High Bridge Productions",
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
export const SORT_BY_YEAR = ["pluribus-main"];

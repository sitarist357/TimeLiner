// Frozen: One continuity. No source says a short or sequel is separate. Once Upon a Snowman is "Set during the events of the film Frozen (2013)", and Frozen II is set "Th
// Generated from research (w7/research-frozen.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'frozen', name: "Frozen", short_name: "Frozen", order: 162, enabled: true,
  accent: { primary: '#7DD3FC', secondary: '#1E3A5F' }, default_continuity: 'frozen-main', data_dir: 'frozen', last_verified: null,
  description: "Disney films Frozen (2013) and Frozen II (2019), the scheduled Frozen III (2027), and the shorts Frozen Fever, Olaf's Frozen Adventure and Once Upon a Snowman.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "frozen-main",
  "universe": "frozen",
  "name": "Frozen (films and shorts)",
  "short_name": "Frozen",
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
  "description": "Frozen, Frozen II, the announced Frozen III, and the shorts in one Disney timeline. Wikipedia: \"Set during the events of the film Frozen (2013), the short follows Olaf's early adventures ... before he meets Anna, Kristoff, and Sven.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Once_Upon_a_Snowman&oldid=1376394080",
   "https://en.wikipedia.org/w/index.php?title=Frozen_II&oldid=1387152000"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "walt-disney-animation-studios",
  "label": "Walt Disney Animation Studios",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "walt-disney-pictures",
  "label": "Walt Disney Pictures",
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
export const SORT_BY_YEAR = ["frozen-main"];

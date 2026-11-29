// Kingdom Hearts: One continuity. Wikipedia presents the numbered games and spin-offs as a single story arc (Kingdom Hearts III "serves as a conclusion of the 'Dark Seeker Saga' 
// Generated from research (w7/research-kingdom-hearts.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'kingdom-hearts', name: "Kingdom Hearts", short_name: "Kingdom Hearts", order: 260, enabled: true,
  accent: { primary: '#1B3C8C', secondary: '#E8B923' }, default_continuity: 'kh-main', data_dir: 'kingdom-hearts', last_verified: null,
  description: "Square Enix and Disney's action RPG series, from Daybreak Town before the Keyblade War through Sora's story to the upcoming Kingdom Hearts IV.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "kh-main",
  "universe": "kingdom-hearts",
  "name": "Kingdom Hearts (one continuity)",
  "short_name": "Kingdom Hearts",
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
  "description": "All the numbered and spin-off games form one story, ordered here from Daybreak Town before the Keyblade War to the Lost Master arc. Wikipedia: \"Kingdom Hearts χ is a prequel to the Kingdom Hearts series as a whole, taking place centuries prior.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Kingdom_Hearts&oldid=1386315209",
   "https://en.wikipedia.org/w/index.php?title=Kingdom_Hearts_%CF%87&oldid=1381683474"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "square-enix",
  "label": "Square Enix",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "jupiter",
  "label": "Jupiter",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "hand",
  "label": "Hand",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "indieszero",
  "label": "Indieszero",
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
  "id": "web-browser",
  "label": "Web browser",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["kh-main"];

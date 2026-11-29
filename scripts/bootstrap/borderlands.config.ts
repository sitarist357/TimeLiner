// Borderlands: The games share one continuity: The Pre-Sequel is "set after 2009's Borderlands and before 2012's Borderlands 2", Tales "occurs after the events of Borderlands 
// Generated from research (w7/research-borderlands.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'borderlands', name: "Borderlands", short_name: "Borderlands", order: 231, enabled: true,
  accent: { primary: '#F7B500', secondary: '#1B1B1B' }, default_continuity: 'bl-games', data_dir: 'borderlands', last_verified: null,
  description: "Gearbox's Borderlands games, the Tales spin-offs, and the 2024 film.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "bl-games",
  "universe": "borderlands",
  "name": "Borderlands (games)",
  "short_name": "Borderlands",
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
  "description": "The Borderlands games and the Tales spin-offs. Wikipedia: \"[Wikipedia] Spin-off games include the episodic graphic adventure games Tales from the Borderlands (2014–2015) and New Tales from the Borderlands (2022). [Borderlands Wiki, Setting Timeline] All dates are relative to Borderlands 4.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Borderlands_(series)&oldid=1384992436",
   "https://borderlands.fandom.com/wiki/Borderlands_Setting_Timeline?oldid=552952"
  ],
  "notes": ""
 },
 {
  "id": "bl-film",
  "universe": "borderlands",
  "name": "Borderlands (2024 film)",
  "short_name": "Borderlands",
  "order": 2,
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
  "description": "The Lionsgate film adaptation, kept apart from the games. Wikipedia: \"[Wikipedia] Borderlands is a 2024 American science fiction action comedy film directed and co-written by Eli Roth, based on the video game series.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Borderlands_(film)&oldid=1383502556"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "gearbox-software",
  "label": "Gearbox Software",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "2k-australia",
  "label": "2k Australia",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "telltale-games",
  "label": "Telltale Games",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "gearbox-studio-que-bec",
  "label": "Gearbox Studio Que Bec",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "lionsgate",
  "label": "Lionsgate",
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
export const SORT_BY_YEAR = ["bl-games","bl-film"];

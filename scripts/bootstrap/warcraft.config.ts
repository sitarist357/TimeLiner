// Warcraft: The games share one history and one calendar: Wikipedia says World of Warcraft "takes place within the fictional planet Azeroth, approximately four years after 
// Generated from research (w7/research-warcraft.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'warcraft', name: "Warcraft", short_name: "Warcraft", order: 301, enabled: true,
  accent: { primary: '#C79C28', secondary: '#1B3A6B' }, default_continuity: 'wc-games', data_dir: 'warcraft', last_verified: null,
  description: "Blizzard's Warcraft real-time strategy games and World of Warcraft with its expansions, on a calendar counted from the opening of the Dark Portal, plus the 2016 film as its own story. Hearthstone is only a note.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "wc-games",
  "universe": "warcraft",
  "name": "Warcraft (games)",
  "short_name": "Warcraft",
  "order": 1,
  "kind": "shared",
  "calendar": {
   "kind": "era",
   "before_label": "BDP",
   "after_label": "ADP",
   "has_year_zero": true,
   "label_position": "after",
   "pad": 0,
   "note": "Years counted from the opening of the Dark Portal. Warcraft Wiki, Timeline: \"Numbering in this timeline is based on the opening of the Dark Portal, as this is the method used by the official sources.\" Its year 0 is the Dark Portal opening (\"0 (Year 592 by the King's calendar)\"). BDP (before) and ADP (after) are labels chosen here for the two directions; the wiki itself writes years before the portal as negative numbers."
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
  "description": "Warcraft I-III with expansions and World of Warcraft with every expansion to date, on the Warcraft Wiki's Dark Portal numbering. Hearthstone is a note only. Wikipedia: \"[Warcraft Wiki, Timeline] \"Numbering in this timeline is based on the opening of the Dark Portal, as this is the method used by the official sources.\" … \"All dates are considered to be spans of time from one to the next since many events are only given vague ordering and estimated dates.\"\"",
  "source_urls": [
   "https://warcraft.wiki.gg/index.php?title=Timeline&oldid=6991263"
  ],
  "notes": ""
 },
 {
  "id": "wc-film",
  "universe": "warcraft",
  "name": "Warcraft (2016 film)",
  "short_name": "Warcraft",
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
  "description": "The 2016 film, kept apart from the games. Wikipedia: \"[Wikipedia] Warcraft … is a 2016 American action fantasy film based on the video game series of the same name.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Warcraft_(film)&oldid=1387672160"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "blizzard-entertainment",
  "label": "Blizzard Entertainment",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "legendary-pictures",
  "label": "Legendary Pictures",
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
export const SORT_BY_YEAR = ["wc-games","wc-film"];

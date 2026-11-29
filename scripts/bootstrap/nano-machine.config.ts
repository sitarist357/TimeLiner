// Nano Machine: Novel and webtoon are separate continuities (adaptation, not shared ordering), joined by an `adapts` link. No in-universe dates exist anywhere, so order within 
// Generated from research (w7/research-nano-machine.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'nano-machine', name: "Nano Machine", short_name: "Nano Machine", order: 268, enabled: true,
  accent: { primary: '#00B8D4', secondary: '#101820' }, default_continuity: 'nm-webtoon', data_dir: 'nano-machine', last_verified: null,
  description: "Hanjung Wolya's martial-arts web novel (Munpia, 2017-2018) and its Naver Webtoon adaptation (2020-).", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "nm-novel",
  "universe": "nano-machine",
  "name": "Nano Machine (web novel)",
  "short_name": "Nano Machine",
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
  "description": "The Hanjung Wolya web novel. Wikipedia: \"EverybodyWiki (read via a web-search excerpt): Nano Machine (Hangul: 나노 마신) is a South Korean web-novel written by Hanjung Wolya. It was first published on June 26, 2017, on the platform Munpia, and ended on May 16, 2018.\"",
  "source_urls": [
   "https://en.everybodywiki.com/Nano_Machine_(Web_novel)"
  ],
  "notes": ""
 },
 {
  "id": "nm-webtoon",
  "universe": "nano-machine",
  "name": "Nano Machine (webtoon)",
  "short_name": "Nano Machine",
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
  "description": "The Naver Webtoon adaptation, kept as its own continuity. Wikipedia: \"MangaUpdates lists the webtoon as adapted from \"Nano Machine (Novel)\". Novel and webtoon are separate adaptations, so each has its own order.\"",
  "source_urls": [
   "https://www.mangaupdates.com/series/01w7hvo/nano-machine"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "hanjung-wolya",
  "label": "Hanjung Wolya",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "ggbg",
  "label": "Ggbg",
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
export const SORT_BY_YEAR = ["nm-novel","nm-webtoon"];

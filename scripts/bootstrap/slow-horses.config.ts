// Slow Horses: Two continuities: the television series and the books it is "based on" (Wikipedia: "The first six series have adapted the novels Slow Horses, Dead Lions, Real T
// Generated from research (w7/research-slow-horses.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'slow-horses', name: "Slow Horses", short_name: "Slow Horses", order: 154, enabled: true,
  accent: { primary: '#3F4A3C', secondary: '#B5883E' }, default_continuity: 'slow-horses-tv', data_dir: 'slow-horses', last_verified: null,
  description: "Will Smith's Apple TV+ spy thriller (2022–present) about the MI5 rejects of Slough House under Jackson Lamb, and Mick Herron's Slough House novels and novellas it adapts.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "slow-horses-tv",
  "universe": "slow-horses",
  "name": "Slow Horses (TV series)",
  "short_name": "Slow Horses",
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
  "description": "The Apple TV+ series, each series adapting one or more Slough House novels. Wikipedia: \"Slow Horses is a British spy thriller television series based on the Slough House novels by Mick Herron, and adapted for television by the English comedian and writer Will Smith.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Slow_Horses&oldid=1387390842"
  ],
  "notes": ""
 },
 {
  "id": "slough-house-books",
  "universe": "slow-horses",
  "name": "Slough House (novels and novellas)",
  "short_name": "Slough House",
  "order": 2,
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
  "description": "Mick Herron's Slough House novels and spin-off novellas. Wikipedia: \"The Slough House series comprises nine novels and five novellas … Herron has written five spinoff novellas/short stories; The List (2015), The Marylebone Drop (2018), The Catch (2020), The Last Dead Letter (2020) and Standing by the Wall (2022).\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Slough_House_(novel_series)&oldid=1385890877"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "see-saw-films",
  "label": "See Saw Films",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "mick-herron",
  "label": "Mick Herron",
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
export const SORT_BY_YEAR = ["slow-horses-tv","slough-house-books"];

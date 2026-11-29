// Haikyu!!: Manga and anime are separate continuities (adaptations are not merged); the Final films are in the anime continuity because Wikipedia calls the first "a direct 
// Generated from research (w7/research-haikyu.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'haikyu', name: "Haikyu!!", short_name: "Haikyu!!", order: 253, enabled: true,
  accent: { primary: '#F37021', secondary: '#1B1B1B' }, default_continuity: 'haikyu-manga', data_dir: 'haikyu', last_verified: null,
  description: "Haruichi Furudate's volleyball manga, Production I.G's four anime seasons and the two Haikyu!! Final films.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "haikyu-manga",
  "universe": "haikyu",
  "name": "Haikyu!! (manga)",
  "short_name": "Haikyu!!",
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
  "description": "Haruichi Furudate's volleyball manga, 402 chapters in 45 volumes (2012-2020). Wikipedia: \"Haikyuu Wiki (Timeline): \"An official timeline of Haikyū!! was released in the 6-7th issue of Weekly Shōnen Jump's 2020 series. ... It confirms that majority of the series took place during 2012 - 2013 and Hinata being born in 1996.\"\"",
  "source_urls": [
   "https://haikyuu.fandom.com/wiki/Timeline?oldid=155145",
   "https://en.wikipedia.org/w/index.php?title=Haikyu!!&oldid=1387614994"
  ],
  "notes": ""
 },
 {
  "id": "haikyu-anime",
  "universe": "haikyu",
  "name": "Haikyu!! (anime)",
  "short_name": "Haikyu!!",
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
  "description": "Production I.G's four TV seasons and the two Haikyu!! Final films, which are direct sequels to the TV series. Wikipedia: \"Wikipedia (Dumpster Battle): \"it is a direct sequel to the anime television series.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Haikyu!!_The_Dumpster_Battle&oldid=1375703713",
   "https://en.wikipedia.org/w/index.php?title=Haikyu!!&oldid=1387614994"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "haruichi-furudate",
  "label": "Haruichi Furudate",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "production-ig",
  "label": "Production Ig",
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
export const SORT_BY_YEAR = ["haikyu-manga","haikyu-anime"];

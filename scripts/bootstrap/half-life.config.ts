// Half-Life: One continuity: "Also set in the same universe as Half-Life is the Portal series" (Wikipedia, Half-Life (series)); the expansions are "set in the same location 
// Generated from research (w7/research-half-life.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'half-life', name: "Half-Life", short_name: "Half-Life", order: 254, enabled: true,
  accent: { primary: '#F26B1D', secondary: '#1A1A1A' }, default_continuity: 'hl-main', data_dir: 'half-life', last_verified: null,
  description: "Valve's Half-Life series (the Black Mesa incident of \"200-\" and the Combine occupation about twenty years later) and the Portal games set in the same universe.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "hl-main",
  "universe": "half-life",
  "name": "Half-Life and Portal",
  "short_name": "Half-Life and Portal",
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
  "description": "Half-Life, its three expansions, Half-Life 2 with Episodes One and Two, Alyx, and the Portal games. Wikipedia: \"[Wikipedia, Half-Life (series)] Also set in the same universe as Half-Life is the Portal series; the first game was released in 2007 followed by a sequel in 2011. [Portal] Portal takes place in the Half-Life universe. [Blue Shift] Blue Shift is set in the same location and time frame as that of Half-Life. [Decay] Decay is set in the same location and timeframe as Half-Life.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Half-Life_(series)&oldid=1386388391",
   "https://en.wikipedia.org/w/index.php?title=Portal_(video_game)&oldid=1386319381",
   "https://en.wikipedia.org/w/index.php?title=Half-Life:_Blue_Shift&oldid=1379071112",
   "https://en.wikipedia.org/w/index.php?title=Half-Life:_Decay&oldid=1319105343"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "valve",
  "label": "Valve",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "gearbox-software",
  "label": "Gearbox Software",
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
export const SORT_BY_YEAR = ["hl-main"];

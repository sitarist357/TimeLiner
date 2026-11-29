// Gravity Falls: One series, one continuity. Wikipedia: "The series premiered on June 15, 2012, and ran for two seasons until February 15, 2016." The Journal books are a note on
// Generated from research (w7/research-gravity-falls.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'gravity-falls', name: "Gravity Falls", short_name: "Gravity Falls", order: 252, enabled: true,
  accent: { primary: '#2E6B4F', secondary: '#E8C547' }, default_continuity: 'gf-main', data_dir: 'gravity-falls', last_verified: null,
  description: "Alex Hirsch's Disney Channel and Disney XD mystery series set in Gravity Falls, Oregon (2012–2016).", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "gf-main",
  "universe": "gravity-falls",
  "name": "Gravity Falls (series)",
  "short_name": "Gravity Falls",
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
  "description": "The two-season Disney animated series (2012–2016), one continuity. Wikipedia: \"The series premiered on June 15, 2012, and ran for two seasons until February 15, 2016.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Gravity_Falls&oldid=1388653527",
   "https://en.wikipedia.org/w/index.php?title=List_of_Gravity_Falls_episodes&oldid=1386644500"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "disney-television-animation",
  "label": "Disney Television Animation",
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
export const SORT_BY_YEAR = ["gf-main"];

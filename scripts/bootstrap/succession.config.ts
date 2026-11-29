// Succession: One continuity: a single four-season series. No official in-universe years exist in the sources; the Succession Wiki "Episode Timeline" page is a self-declared 
// Generated from research (w7/research-succession.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'succession', name: "Succession", short_name: "Succession", order: 288, enabled: true,
  accent: { primary: '#1F2A44', secondary: '#B08D57' }, default_continuity: 'succession-main', data_dir: 'succession', last_verified: null,
  description: "HBO's satirical drama about the Roy family and media empire Waystar RoyCo, four seasons 2018-2023.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "succession-main",
  "universe": "succession",
  "name": "Succession",
  "short_name": "Succession",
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
  "description": "The four HBO seasons about the Roy family and Waystar RoyCo. Wikipedia: \"Succession … aired for four seasons on HBO from June 3, 2018, to May 28, 2023. The series centers on the Roy family, the owners of global media and entertainment conglomerate Waystar RoyCo\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Succession_(TV_series)&oldid=1387690174"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "hyper-object-industries",
  "label": "Hyper Object Industries",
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
export const SORT_BY_YEAR = ["succession-main"];

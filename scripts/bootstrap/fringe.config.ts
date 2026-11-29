// Fringe: A single series. The parallel universe and the timeline rewritten at the end of season 3 belong to the same show, so there is one continuity. The Fringe Wiki sa
// Generated from research (w7/research-fringe.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'fringe', name: "Fringe", short_name: "Fringe", order: 248, enabled: true,
  accent: { primary: '#1B6CA8', secondary: '#0B1D2E' }, default_continuity: 'fringe-main', data_dir: 'fringe', last_verified: null,
  description: "The Fox series about the FBI's Fringe Division and a war between parallel universes, ending in the Observer-ruled future of 2036.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "fringe-main",
  "universe": "fringe",
  "name": "Fringe",
  "short_name": "Fringe",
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
  "description": "The Fox series Fringe, including its parallel universe and the timeline rewritten in season 4. Wikipedia: \"One show: \"Fringe is an American science fiction television series created by J. J. Abrams, Alex Kurtzman, and Roberto Orci… five seasons comprising 100 episodes.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Fringe_(TV_series)&oldid=1388423681",
   "https://fringe.fandom.com/wiki/Original_Timeline?oldid=45555"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "bad-robot",
  "label": "Bad Robot",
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
export const SORT_BY_YEAR = ["fringe-main"];

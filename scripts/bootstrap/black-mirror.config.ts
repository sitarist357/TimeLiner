// Black Mirror: Judgement call: kept as an anthology with no shared timeline. Wikipedia: "each episode is standalone and can be watched in any order, although some episodes may
// Generated from research (w7/research-black-mirror.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'black-mirror', name: "Black Mirror", short_name: "Black Mirror", order: 229, enabled: true,
  accent: { primary: '#0B0B0F', secondary: '#3A3F4A' }, default_continuity: 'bm-anthology', data_dir: 'black-mirror', last_verified: null,
  description: "Charlie Brooker's anthology of standalone speculative-fiction episodes, plus the interactive film Bandersnatch (1984).", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "bm-anthology",
  "universe": "black-mirror",
  "name": "Black Mirror (series and special)",
  "short_name": "Black Mirror",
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
  "description": "The seven series and the 2014 special White Christmas. Standalone episodes, so there is no in-universe order: units are listed in release order only. Wikipedia: \"As Black Mirror is an anthology series, each episode is standalone and can be watched in any order, although some episodes may contain references and easter eggs to previous episodes. … Some writers believe that Black Mirror episodes are set in a shared universe, due to the abundance of Easter eggs … However, he described the Easter eggs in 2018 as \"an extra bit of texture for fans\" and not a cons\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Black_Mirror&oldid=1387999188"
  ],
  "notes": ""
 },
 {
  "id": "bm-bandersnatch",
  "universe": "black-mirror",
  "name": "Black Mirror: Bandersnatch (interactive film)",
  "short_name": "Black Mirror: Bandersnatch",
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
  "description": "The 2018 interactive film, set in 1984. Kept apart from the anthology because the sources do not establish a shared timeline. Wikipedia: \"Set in 1984, the film follows Stefan, portrayed by Fionn Whitehead, a young programmer who begins to question reality\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Black_Mirror&oldid=1387999188"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "zeppotron",
  "label": "Zeppotron",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "house-of-tomorrow",
  "label": "House Of Tomorrow",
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
export const SORT_BY_YEAR = ["bm-anthology","bm-bandersnatch"];

// Child's Play (Chucky): Two continuities. The TV series is a "direct sequel to Cult of Chucky (2017)" (TV article), so it stays with the films. The 2019 remake is a separate continuity
// Generated from research (w7/research-childs-play.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'childs-play', name: "Child's Play (Chucky)", short_name: "Chucky", order: 167, enabled: true,
  accent: { primary: '#B22222', secondary: '#2E2E2E' }, default_continuity: 'chucky-main', data_dir: 'childs-play', last_verified: null,
  description: "The Chucky films and TV series (1988-2017, plus the TV series) and the 2019 remake.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "chucky-main",
  "universe": "childs-play",
  "name": "Child's Play (original series: films and TV)",
  "short_name": "Child's Play",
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
  "description": "Films 1988-2017 and the Chucky TV series, which the TV article calls a direct sequel to Cult of Chucky. Wikipedia: \"The show is a direct sequel to Cult of Chucky (2017)\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Chucky_%28TV_series%29&oldid=1387199168",
   "https://en.wikipedia.org/w/index.php?title=Cult_of_Chucky&oldid=1381252696"
  ],
  "notes": ""
 },
 {
  "id": "chucky-2019",
  "universe": "childs-play",
  "name": "Child's Play (2019 remake)",
  "short_name": "Child's Play",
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
  "description": "Separate: a remake with a different creative team. Wikipedia: \"By 2018, Metro-Goldwyn-Mayer announced a remake with a different creative team than the original film series.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Child's_Play_%282019_film%29&oldid=1385152093"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "studio-not-stated",
  "label": "Studio Not Stated",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 }
];
export const PLATFORMS: Platform[] = [
 {
  "id": "vod",
  "label": "VOD",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["chucky-main","chucky-2019"];

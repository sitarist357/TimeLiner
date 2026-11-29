// Adventure Time: Adventure Time and Distant Lands share one continuity: the lead calls Distant Lands a spin-off and places it in the same Land of Ooo with the same cast (judgeme
// Generated from research (w7/research-adventure-time.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'adventure-time', name: "Adventure Time", short_name: "Adventure Time", order: 223, enabled: true,
  accent: { primary: '#2AB7CA', secondary: '#F7A8C8' }, default_continuity: 'at-main', data_dir: 'adventure-time', last_verified: null,
  description: "Pendleton Ward's Cartoon Network series (2010–2018), its HBO Max specials Distant Lands, and the alternate-universe spin-off Fionna and Cake.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "at-main",
  "universe": "adventure-time",
  "name": "Adventure Time (series and Distant Lands)",
  "short_name": "Adventure Time",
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
  "description": "The ten-season Cartoon Network series and its HBO Max specials, which share the Land of Ooo cast. Wikipedia: \"Adventure Time: Distant Lands is an American animated anthology television limited series ... It is a spin-off of the Cartoon Network series Adventure Time (2010–2018).\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Adventure_Time&oldid=1388668699",
   "https://en.wikipedia.org/w/index.php?title=Adventure_Time:_Distant_Lands&oldid=1387186934"
  ],
  "notes": ""
 },
 {
  "id": "at-fionna",
  "universe": "adventure-time",
  "name": "Adventure Time: Fionna and Cake",
  "short_name": "Adventure Time: Fionna and Cake",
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
  "description": "Alternate-universe spin-off; the sources describe Fionna and Cake as alternate-universe versions of Finn and Jake. Wikipedia: \"The series follows the eponymous Fionna and Cake the Cat, alternate-universe versions of Finn the Human and Jake the Dog.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Adventure_Time:_Fionna_and_Cake&oldid=1387186937"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "frederator-studios",
  "label": "Frederator Studios",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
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
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["at-main","at-fionna"];

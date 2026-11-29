// Paranormal Activity: One continuity. The franchise article gives an in-universe year for each film in one timeline (PA2 "beginning two months before the events of the first film").
// Generated from research (w7/research-paranormal-activity.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'paranormal-activity', name: "Paranormal Activity", short_name: "Paranormal", order: 169, enabled: true,
  accent: { primary: '#2F4F4F', secondary: '#A9B8B8' }, default_continuity: 'pa-main', data_dir: 'paranormal-activity', last_verified: null,
  description: "The Paranormal Activity films (2007 to 2021) with their in-universe years.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "pa-main",
  "universe": "paranormal-activity",
  "name": "Paranormal Activity (films 2007-2021)",
  "short_name": "Paranormal Activity",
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
  "description": "One continuity for the seven films, with the years the franchise article gives for each. Wikipedia: \"Set in August to October 2006, beginning two months before the events of the first film\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Paranormal_Activity_%28franchise%29&oldid=1385111996"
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
  "id": "paramount",
  "label": "Paramount+",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["pa-main"];

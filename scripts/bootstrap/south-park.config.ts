// South Park: One continuity: the film and Paramount+ specials are part of the series' output (the specials are in Wikipedia's episode list) and nothing fetched says they are
// Generated from research (w7/research-south-park.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'south-park', name: "South Park", short_name: "South Park", order: 184, enabled: true,
  accent: { primary: '#FF9E1B', secondary: '#2D7DD2' }, default_continuity: 'sp-main', data_dir: 'south-park', last_verified: null,
  description: "Parker and Stone's Colorado sitcom: 29 seasons, the 1999 film and seven Paramount+ specials. No stated in-universe years.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "sp-main",
  "universe": "south-park",
  "name": "South Park (series, film and specials)",
  "short_name": "South Park",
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
  "description": "The Comedy Central series, the 1999 film and the Paramount+ specials. Wikipedia: \"Paramount+ advertises the projects as \"exclusive events\", and they are generally accepted to be television specials.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=South_Park&oldid=1388108744",
   "https://en.wikipedia.org/w/index.php?title=List_of_South_Park_episodes&oldid=1388305980",
   "https://en.wikipedia.org/w/index.php?title=South_Park:_Bigger,_Longer_&_Uncut&oldid=1388200324"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "comedy-central",
  "label": "Comedy Central",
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
  "id": "comedy-central",
  "label": "comedy-central",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["sp-main"];

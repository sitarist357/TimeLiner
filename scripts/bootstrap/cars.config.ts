// Cars: One continuity. The Cars Toons article says the shorts are "canonical to the films" and sets each sub-series between films. The franchise article calls Planes a
// Generated from research (w7/research-cars.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'cars', name: "Cars", short_name: "Cars", order: 156, enabled: true,
  accent: { primary: '#D7262E', secondary: '#1B1B1B' }, default_continuity: 'cars-main', data_dir: 'cars', last_verified: null,
  description: "Pixar's Cars films, the Planes spin-off films, Cars Toons shorts and the Cars on the Road Disney+ series.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "cars-main",
  "universe": "cars",
  "name": "Cars (films, Planes, Cars Toons and Cars on the Road)",
  "short_name": "Cars",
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
  "description": "The Cars films, the Planes spin-off films (same world, per the franchise article) and the Cars Toons and Cars on the Road series, all in one Cars world timeline. Wikipedia: \"Cars Toons \"is an American animated short series based on the Cars franchise. It features Lightning McQueen, Mater, and their friends in comedic antics and adventures canonical to the films.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Cars_Toons&oldid=1386391645",
   "https://en.wikipedia.org/w/index.php?title=Cars_%28franchise%29&oldid=1388574514"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "pixar-animation-studios",
  "label": "Pixar Animation Studios",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "disneytoon-studios",
  "label": "Disneytoon Studios",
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
export const PLATFORMS: Platform[] = [
 {
  "id": "disney",
  "label": "Disney+",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["cars-main"];

// Westworld: Two continuities. (1) The 1970s–80s works. Futureworld "is a sequel to the 1973 Michael Crichton film Westworld", set "In 1985, two years after the Westworld tr
// Generated from research (w7/research-westworld.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'westworld', name: "Westworld", short_name: "Westworld", order: 147, enabled: true,
  accent: { primary: '#8B5A2B', secondary: '#1E1E1E' }, default_continuity: 'westworld-hbo', data_dir: 'westworld', last_verified: null,
  description: "Michael Crichton's 1973 film about a theme park of androids, its sequels Futureworld and Beyond Westworld, and the HBO series that reimagined it.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "westworld-classic",
  "universe": "westworld",
  "name": "Westworld (1973 film, Futureworld and Beyond Westworld)",
  "short_name": "Westworld",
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
  "description": "Michael Crichton's 1973 film, its 1976 sequel Futureworld, and the 1980 CBS series Beyond Westworld, which follows the film but ignores Futureworld. Wikipedia: \"Westworld was followed by a sequel, Futureworld (1976), and a short-lived television series, Beyond Westworld (1980). … [Beyond Westworld] Although the DVD box cover mentions that it follows the film's events, it ignored the 1976 film sequel Futureworld.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Westworld_(film)&oldid=1359505739",
   "https://en.wikipedia.org/w/index.php?title=Beyond_Westworld&oldid=1377061177"
  ],
  "notes": ""
 },
 {
  "id": "westworld-hbo",
  "universe": "westworld",
  "name": "Westworld (HBO series)",
  "short_name": "Westworld",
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
  "description": "Jonathan Nolan and Lisa Joy's HBO series (2016–2022): a new story based on the film, set from about 2052 to 2083. Wikipedia: \"It is based upon the 1973 film written and directed by Michael Crichton and loosely upon its 1976 sequel, Futureworld. … Later in the series, the hosts move outside the theme park into the real world, in the mid-21st century\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Westworld_(TV_series)&oldid=1387520142"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "metro-goldwyn-mayer",
  "label": "Metro Goldwyn Mayer",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "the-aubrey-company",
  "label": "The Aubrey Company",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "lou-shaw-productions",
  "label": "Lou Shaw Productions",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "hbo-entertainment",
  "label": "HBO",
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
export const SORT_BY_YEAR = ["westworld-classic","westworld-hbo"];

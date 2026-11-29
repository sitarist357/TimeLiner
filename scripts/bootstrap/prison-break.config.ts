// Prison Break: One continuity: Wikipedia calls the film "part of the Prison Break franchise" and the original conclusion before season 5. The retcon of the fake-death year (20
// Generated from research (w7/research-prison-break.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'prison-break', name: "Prison Break", short_name: "Prison Break", order: 216, enabled: true,
  accent: { primary: '#B5121B', secondary: '#2B2B2B' }, default_continuity: 'pb-main', data_dir: 'prison-break', last_verified: null,
  description: "Michael Scofield breaks into prison to free his brother Lincoln: five seasons of the Fox series and the 2009 film The Final Break.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "pb-main",
  "universe": "prison-break",
  "name": "Prison Break (series and The Final Break)",
  "short_name": "Prison Break",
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
  "description": "The five seasons of the Fox series and the 2009 television film. Wikipedia: \"Wikipedia (The Final Break): \"a television film that is part of the Prison Break franchise ... It serves as the initial conclusion to the series before the release of its fifth season.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Prison_Break:_The_Final_Break&oldid=1369158765",
   "https://en.wikipedia.org/w/index.php?title=Prison_Break&oldid=1388433490"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "original-film",
  "label": "Original Film",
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
  "id": "dvd",
  "label": "DVD",
  "kind": "home-media",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["pb-main"];

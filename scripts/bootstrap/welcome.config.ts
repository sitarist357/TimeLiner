// Welcome: Welcome (2007 film): "The film is the first instalment of the Welcome series and spawned a sequel, Welcome Back (2015). A third, unrelated instalment in the ser
// Generated from research (w7/research-welcome.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'welcome', name: "Welcome", short_name: "Welcome", order: 303, enabled: true,
  accent: { primary: '#D97706', secondary: '#7C2D12' }, default_continuity: 'welcome-main', data_dir: 'welcome', last_verified: null,
  description: "The Anees Bazmee comedy series: Welcome (2007) and Welcome Back (2015), plus the standalone Welcome to the Jungle (2026).", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "welcome-main",
  "universe": "welcome",
  "name": "Welcome (2007) and Welcome Back (2015)",
  "short_name": "Welcome",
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
  "description": "The first film and its sequel, as the series article presents them. Wikipedia: \"[Welcome (film series)] \"The first film Welcome was released on 21 December 2007 and its sequel, Welcome Back, was released on 4 September 2015.\" [Welcome (2007 film)] \"The film is the first instalment of the Welcome series and spawned a sequel, Welcome Back (2015).\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Welcome_(film_series)&oldid=1381275326",
   "https://en.wikipedia.org/w/index.php?title=Welcome_(2007_film)&oldid=1385994004",
   "https://en.wikipedia.org/w/index.php?title=Welcome_Back_(film)&oldid=1383906645"
  ],
  "notes": ""
 },
 {
  "id": "welcome-to-the-jungle",
  "universe": "welcome",
  "name": "Welcome to the Jungle (2026, standalone)",
  "short_name": "Welcome to the Jungle",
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
  "description": "Kept apart: the 2007 article calls the 2026 film unrelated and the series article calls it standalone. Wikipedia: \"[Welcome (film series)] \"A third, standalone film, titled Welcome to the Jungle was released on 26 June 2026.\" [Welcome (2007 film)] \"A third, unrelated instalment in the series, titled Welcome to the Jungle, released in 2026.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Welcome_(film_series)&oldid=1381275326",
   "https://en.wikipedia.org/w/index.php?title=Welcome_(2007_film)&oldid=1385994004",
   "https://en.wikipedia.org/w/index.php?title=Welcome_to_the_Jungle_(2026_film)&oldid=1388657037"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "base-industries-group",
  "label": "Base Industries Group",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "star-studio18",
  "label": "Star Studio18",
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
export const SORT_BY_YEAR = ["welcome-main","welcome-to-the-jungle"];

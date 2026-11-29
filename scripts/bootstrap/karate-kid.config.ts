// The Karate Kid: The original line is one continuity: the franchise article says the 1994 Next Karate Kid is 'a standalone sequel with a new protagonist', and the Cobra Kai arti
// Generated from research (w7/research-karate-kid.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'karate-kid', name: "The Karate Kid", short_name: "Karate Kid", order: 259, enabled: true,
  accent: { primary: '#D62828', secondary: '#1D3557' }, default_continuity: 'karate-kid-original', data_dir: 'karate-kid', last_verified: null,
  description: "The Karate Kid franchise: the 1984 film and its sequels, the Cobra Kai series, the 2010 remake and Karate Kid: Legends (2025).", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "karate-kid-original",
  "universe": "karate-kid",
  "name": "The Karate Kid, original line (1984-present)",
  "short_name": "The Karate Kid, original line",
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
  "description": "The Karate Kid (1984), Part II (1986), Part III (1989), The Next Karate Kid (1994) and the Cobra Kai series (2018-2025), which the sources call a sequel to the first three films. Wikipedia: \"[The Karate Kid (franchise)] In 1994, a standalone sequel with a new protagonist, The Next Karate Kid, was released. [Cobra Kai] It serves as a sequel to the first three The Karate Kid films created by Robert Mark Kamen.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Karate_Kid_(franchise)&oldid=1381895331",
   "https://en.wikipedia.org/w/index.php?title=Cobra_Kai&oldid=1388270613"
  ],
  "notes": ""
 },
 {
  "id": "karate-kid-2010",
  "universe": "karate-kid",
  "name": "The Karate Kid (2010 remake)",
  "short_name": "The Karate Kid",
  "order": 2,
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
  "description": "The 2010 remake, set in Beijing with kung fu. Kept as its own continuity until Karate Kid: Legends retconned it into the original universe. Wikipedia: \"The film serves as a remake of the 1984 film of the same name following a similar narrative but with the setting moved to China, and the martial art changed (despite the film's title) from karate to kung fu.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Karate_Kid_(2010_film)&oldid=1388437297"
  ],
  "notes": ""
 },
 {
  "id": "karate-kid-legends",
  "universe": "karate-kid",
  "name": "Karate Kid: Legends (2025)",
  "short_name": "Karate Kid: Legends",
  "order": 3,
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
  "description": "The 2025 film with Jackie Chan and Ralph Macchio. The sources say it retcons the 2010 film into the original universe, so it bridges the two lines. It is kept as its own continuity and linked to both. Wikipedia: \"The announcement of the sixth film, Karate Kid: Legends (2025), with Chan and original star Ralph Macchio reprising their roles, retconned the film as a standalone sequel, placing it in the same fictional universe of the original films. [Karate Kid: Legends] serving as a follow-up to The Karate Kid (2010) and the television series Cobra Kai (2018–2025).\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Karate_Kid_(2010_film)&oldid=1388437297",
   "https://en.wikipedia.org/w/index.php?title=Karate_Kid:_Legends&oldid=1385949018",
   "https://en.wikipedia.org/w/index.php?title=The_Karate_Kid_(franchise)&oldid=1381895331"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "delphi-ii-productions",
  "label": "Delphi Ii Productions",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "delphi-v-productions",
  "label": "Delphi V Productions",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "columbia-pictures",
  "label": "Columbia Pictures",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "sony-pictures-television",
  "label": "Sony Pictures Television",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "sony-pictures-releasing",
  "label": "Sony Pictures Releasing",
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
  "id": "youtube-premium",
  "label": "YouTube Premium",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["karate-kid-original","karate-kid-2010","karate-kid-legends"];

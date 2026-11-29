// Super Mario: Four continuities, none merged: the games, the 1993 live-action film, the Illumination films (The Super Mario Bros. Movie and its sequel The Super Mario Galaxy 
// Generated from research (w7/research-super-mario.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'super-mario', name: "Super Mario", short_name: "Super Mario", order: 289, enabled: true,
  accent: { primary: '#E60012', secondary: '#049CD8' }, default_continuity: 'mario-games', data_dir: 'super-mario', last_verified: null,
  description: "Nintendo's main-series Super Mario platformers from Super Mario Bros. to Wonder, plus the 1993 film, the 2023 Illumination film with its sequel, and the 1989 Super Show!, each in its own story.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "mario-games",
  "universe": "super-mario",
  "name": "Super Mario games (main series)",
  "short_name": "Super Mario games",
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
  "description": "The main-series Super Mario platformers, ordered by release. Wikipedia: \"[Wikipedia, Mario (franchise)] Mario … Super Mario Bros. … Super Mario Odyssey … Super Mario Bros. Wonder\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Super_Mario_Bros.&oldid=1387097818"
  ],
  "notes": ""
 },
 {
  "id": "mario-1993-film",
  "universe": "super-mario",
  "name": "Super Mario Bros. (1993 film)",
  "short_name": "Super Mario Bros.",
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
  "description": "The 1993 live-action film. Wikipedia: \"[Wikipedia] Super Mario Bros. (also known as Super Mario Bros.: The Movie) is a 1993 science fantasy adventure film based on the Mario video game series by Nintendo.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Super_Mario_Bros._(film)&oldid=1387933026"
  ],
  "notes": ""
 },
 {
  "id": "mario-illumination",
  "universe": "super-mario",
  "name": "The Super Mario Bros. Movie (Illumination)",
  "short_name": "The Super Mario Bros. Movie",
  "order": 3,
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
  "description": "The 2023 animated film and its 2026 sequel. Wikipedia: \"[Wikipedia] The Super Mario Bros. Movie is a 2023 American animated adventure comedy film based on Nintendo's Mario video game franchise. [Mario (franchise)] On April 1, 2026, a sequel to the film, The Super Mario Galaxy Movie, was released.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Super_Mario_Bros._Movie&oldid=1387424781",
   "https://en.wikipedia.org/w/index.php?title=The_Super_Mario_Galaxy_Movie&oldid=1388509090"
  ],
  "notes": ""
 },
 {
  "id": "mario-super-show",
  "universe": "super-mario",
  "name": "The Super Mario Bros. Super Show!",
  "short_name": "The Super Mario Bros. Super Show!",
  "order": 4,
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
  "description": "The 1989 live-action and animated TV series. Wikipedia: \"[Wikipedia] The Super Mario Bros. Super Show! is an American live-action/animated television series that aired from September 4 to December 1, 1989, in syndication.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Super_Mario_Bros._Super_Show!&oldid=1387254227"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "nintendo-r-d4",
  "label": "Nintendo R D4",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "nintendo-ead",
  "label": "Nintendo Ead",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "nintendo-ead-tokyo",
  "label": "Nintendo Ead Tokyo",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "nintendo-epd",
  "label": "Nintendo Epd",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "hollywood-pictures",
  "label": "Hollywood Pictures",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "illumination",
  "label": "Illumination",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "dic-entertainment",
  "label": "Dic Entertainment",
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
  "id": "super-nes",
  "label": "Super NES",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["mario-games","mario-1993-film","mario-illumination","mario-super-show"];

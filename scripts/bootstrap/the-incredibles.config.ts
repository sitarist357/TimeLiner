// The Incredibles: The films and the shorts that show off-screen moments from them (Jack-Jack Attack, Auntie Edna) and the in-universe cartoon Mr. Incredible and Pals form one con
// Generated from research (w7/research-the-incredibles.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'the-incredibles', name: "The Incredibles", short_name: "Incredibles", order: 102, enabled: true,
  accent: { primary: '#D7262E', secondary: '#F2A900' }, default_continuity: 'incredibles-films', data_dir: 'the-incredibles', last_verified: null,
  description: "Pixar's superhero family in a retro-futuristic 1960s: the films, the home-video shorts and the video games.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "incredibles-films",
  "universe": "the-incredibles",
  "name": "The Incredibles (Pixar films and shorts)",
  "short_name": "The Incredibles",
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
  "description": "The Pixar films and the home-video shorts that show events around them. Wikipedia: \"Set in a retro-futuristic version of the 1960s … [franchise] In a similar manner to Jack-Jack Attack, the short follows Edna during the events of Incredibles 2. … Chronological order of the The Incredibles franchise history: # Mr. Incredible and Pals (2005) # The Incredibles (2004) # Jack-Jack Attack (2005) # Incredibles 2 (2018) # Auntie Edna (2018)\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Incredibles&oldid=1388605706",
   "https://en.wikipedia.org/w/index.php?title=The_Incredibles_%28franchise%29&oldid=1387133744"
  ],
  "notes": ""
 },
 {
  "id": "incredibles-thq-games",
  "universe": "the-incredibles",
  "name": "The Incredibles (THQ video games)",
  "short_name": "The Incredibles",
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
  "description": "The 2004 THQ/Heavy Iron game of the first film and its 2005 sequel, Rise of the Underminer, which Incredibles 2 later made non-canon. Wikipedia: \"Following the release of Incredibles 2 (2018), the events of this video game became non-canon. … Rise of the Underminer serves as an alternative sequel to the first game and film\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Incredibles%3A_Rise_of_the_Underminer&oldid=1387960294",
   "https://en.wikipedia.org/w/index.php?title=The_Incredibles_%28video_game%29&oldid=1388100954"
  ],
  "notes": ""
 },
 {
  "id": "incredibles-lego",
  "universe": "the-incredibles",
  "name": "Lego The Incredibles",
  "short_name": "Lego The Incredibles",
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
  "description": "The 2018 Lego game, which retells both films with changes. Wikipedia: \"The game's story closely follows the plot of both of the franchise's films, though with numerous humorous deviations. … There are also several major changes to both films' storylines\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Lego_The_Incredibles&oldid=1382730214"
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
  "id": "heavy-iron-studios",
  "label": "Heavy Iron Studios",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "tt-fusion",
  "label": "Tt Fusion",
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
  "id": "home-video",
  "label": "home video",
  "kind": "home-media",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["incredibles-films","incredibles-thq-games","incredibles-lego"];

// Like a Dragon (Yakuza): Main series: Wikipedia's "Fictional chronology in Yakuza/Like a Dragon" template puts Yakuza 0 (1988-1989) through Pirate Yakuza in Hawaii (2024-2025) on one ch
// Generated from research (w7/research-like-a-dragon.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'like-a-dragon', name: "Like a Dragon (Yakuza)", short_name: "Like a Dragon", order: 262, enabled: true,
  accent: { primary: '#C8102E', secondary: '#111111' }, default_continuity: 'lad-main', data_dir: 'like-a-dragon', last_verified: null,
  description: "Sega's Yakuza / Like a Dragon crime-drama series from Kiryu's 1988 beginnings to the Hawaii games, with the Judgment spin-offs, period spin-offs, the 2007 film and the 2024 Prime Video series.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "lad-main",
  "universe": "like-a-dragon",
  "name": "Yakuza / Like a Dragon (main series)",
  "short_name": "Yakuza / Like a Dragon",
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
  "description": "The mainline Yakuza / Like a Dragon story from Yakuza 0 (1988) to Pirate Yakuza in Hawaii, with the Kiwami remakes next to their originals. Wikipedia: \"[Wikipedia, Yakuza/Like a Dragon chronology template] 1988-1989 - Yakuza 0 | 2005 - Yakuza (Kiwami) | 2006 - Yakuza 2 (Kiwami 2) | 2007-2009 - Yakuza 3 (Kiwami 3 & Dark Ties) | 2010 - Yakuza 4 | 2012 - Yakuza 5 | 2016-2017 - Yakuza 6: The Song of Life | 2019 - Yakuza: Like a Dragon | 2019-2020 - Like a Dragon Gaiden | 2023-2024 - Like a Dragon: Infinite Wealth | 2024-2025 - Like a Dragon: Pirate Y\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Template:Yakuza%2FLike_a_Dragon_chronology&oldid=1382561421",
   "https://en.wikipedia.org/w/index.php?title=Yakuza_(franchise)&oldid=1386323690"
  ],
  "notes": ""
 },
 {
  "id": "lad-judgment",
  "universe": "like-a-dragon",
  "name": "Judgment series",
  "short_name": "Judgment series",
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
  "description": "The Judgment spin-off series (Takayuki Yagami). Wikipedia: \"Hosokawa and Nagoshi refrained from calling Judgment a spin-off from Yakuza, despite its development by the same team, because of its different narrative. [Wikipedia chronology template] 2018 - Judgment | 2021-2022 - Lost Judgment.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Judgment_(video_game)&oldid=1384811511",
   "https://en.wikipedia.org/w/index.php?title=Template:Yakuza%2FLike_a_Dragon_chronology&oldid=1382561421"
  ],
  "notes": ""
 },
 {
  "id": "lad-ishin",
  "universe": "like-a-dragon",
  "name": "Like a Dragon: Ishin!",
  "short_name": "Like a Dragon: Ishin!",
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
  "description": "The Bakumatsu-era spin-off. Wikipedia: \"[Wikipedia chronology template] 1866-1869 - Like a Dragon: Ishin! [Ishin! article] Set in the chaotic Bakumatsu (1853-1867) phase of the Late Edo period\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Template:Yakuza%2FLike_a_Dragon_chronology&oldid=1382561421",
   "https://en.wikipedia.org/w/index.php?title=Like_a_Dragon:_Ishin!&oldid=1378978922"
  ],
  "notes": ""
 },
 {
  "id": "lad-kenzan",
  "universe": "like-a-dragon",
  "name": "Ryu ga Gotoku Kenzan!",
  "short_name": "Ryu ga Gotoku Kenzan!",
  "order": 4,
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
  "description": "The Miyamoto Musashi jidaigeki spin-off (Japan only). Wikipedia: \"[Wikipedia chronology template] 1600-1615 - Ryu ga Gotoku Kenzan! [Kenzan! article] a dramatic telling of the life of the historical figure Miyamoto Musashi\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Template:Yakuza%2FLike_a_Dragon_chronology&oldid=1382561421",
   "https://en.wikipedia.org/w/index.php?title=Ry%C5%AB_ga_Gotoku_Kenzan!&oldid=1387096096"
  ],
  "notes": ""
 },
 {
  "id": "lad-dead-souls",
  "universe": "like-a-dragon",
  "name": "Yakuza: Dead Souls (non-canon)",
  "short_name": "Yakuza: Dead Souls",
  "order": 5,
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
  "description": "The zombie spin-off, a non-canonical side story. Wikipedia: \"Dead Souls is a non-canonical side story set during April 2011, one year after the events of Yakuza 4.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Yakuza:_Dead_Souls&oldid=1378978797",
   "https://en.wikipedia.org/w/index.php?title=Template:Yakuza%2FLike_a_Dragon_chronology&oldid=1382561421"
  ],
  "notes": ""
 },
 {
  "id": "lad-film-2007",
  "universe": "like-a-dragon",
  "name": "Like a Dragon (2007 film)",
  "short_name": "Like a Dragon",
  "order": 6,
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
  "description": "Takashi Miike's film, which broadly adapts the first game. Wikipedia: \"Like a Dragon broadly adapts the plot of the first game in the series, following several different storylines that unfolds in a hot summer night in Kamurocho\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Like_a_Dragon_(film)&oldid=1383770907"
  ],
  "notes": ""
 },
 {
  "id": "lad-tv-2024",
  "universe": "like-a-dragon",
  "name": "Like a Dragon: Yakuza (Prime Video series)",
  "short_name": "Like a Dragon: Yakuza",
  "order": 7,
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
  "description": "The 2024 live-action series, a loose adaptation with an original plot. Wikipedia: \"the story is a loose adaptation and follows an original plot, though some major plot-points are retained. [The series borrows] the characters and setting of the original 2005 Yakuza game as well as its 2016 remake Yakuza Kiwami\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Like_a_Dragon:_Yakuza&oldid=1387230913"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "ryu-ga-gotoku-studio",
  "label": "Ryu Ga Gotoku Studio",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "new-entertainment-r-d-dept",
  "label": "New Entertainment R D Dept",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "sega-cs1-r-d",
  "label": "Sega Cs1 R D",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "artport",
  "label": "Artport",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "amazon-mgm-studios",
  "label": "Amazon Mgm Studios",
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
export const SORT_BY_YEAR = ["lad-main","lad-judgment","lad-ishin","lad-kenzan","lad-dead-souls","lad-film-2007","lad-tv-2024"];

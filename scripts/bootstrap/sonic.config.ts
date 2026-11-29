// Sonic the Hedgehog: Eight continuities, none merged. The games and the film series are separate adaptations of the same franchise, so the films (and Knuckles, which Wikipedia place
// Generated from research (w7/research-sonic.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'sonic', name: "Sonic the Hedgehog", short_name: "Sonic", order: 282, enabled: true,
  accent: { primary: '#0055C8', secondary: '#E8B800' }, default_continuity: 'sonic-games', data_dir: 'sonic', last_verified: null,
  description: "Sega's Sonic the Hedgehog: the mainline games, the Paramount films and Knuckles, and each animated series (SatAM, Adventures, Underground, Sonic X, Boom, Prime) as its own story.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "sonic-games",
  "universe": "sonic",
  "name": "Sonic games (mainline)",
  "short_name": "Sonic games",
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
  "description": "The story-relevant mainline Sonic the Hedgehog games, ordered by release. Wikipedia: \"[Wikipedia, Sonic the Hedgehog (franchise)] The main Sonic the Hedgehog games are platformers mostly developed by Sonic Team; other games, developed by various studios, include spin-offs in the racing, fighting, party, and sports genres.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Sonic_the_Hedgehog_(franchise)&oldid=1388186470"
  ],
  "notes": ""
 },
 {
  "id": "sonic-films",
  "universe": "sonic",
  "name": "Sonic films (Paramount) and Knuckles",
  "short_name": "Sonic films (Paramount) and Knuckles",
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
  "description": "The live-action/CGI film series and the Paramount+ series Knuckles set between films 2 and 3. Wikipedia: \"[Wikipedia] Sonic the Hedgehog 3 … is the third in the Sonic film series … [Knuckles] takes place between the events of the films Sonic the Hedgehog 2 (2022) and Sonic the Hedgehog 3 (2024)\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Sonic_the_Hedgehog_3_(film)&oldid=1381363732",
   "https://en.wikipedia.org/w/index.php?title=Knuckles_(TV_series)&oldid=1387228506"
  ],
  "notes": ""
 },
 {
  "id": "sonic-satam",
  "universe": "sonic",
  "name": "Sonic the Hedgehog (SatAM)",
  "short_name": "Sonic the Hedgehog",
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
  "description": "The 1993-94 ABC animated series. Wikipedia: \"[Wikipedia] Sonic the Hedgehog is an animated television series based on Sega's Sonic the Hedgehog video game franchise.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Sonic_the_Hedgehog_(TV_series)&oldid=1387251562"
  ],
  "notes": ""
 },
 {
  "id": "sonic-adventures",
  "universe": "sonic",
  "name": "Adventures of Sonic the Hedgehog",
  "short_name": "Adventures of Sonic the Hedgehog",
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
  "description": "The 1993 syndicated animated series. Wikipedia: \"[Wikipedia] The series aired a total of sixty-five episodes from September 6 to December 3 in 1993. It was syndicated by Bohbot Entertainment in the United States.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Adventures_of_Sonic_the_Hedgehog&oldid=1387187140"
  ],
  "notes": ""
 },
 {
  "id": "sonic-underground",
  "universe": "sonic",
  "name": "Sonic Underground",
  "short_name": "Sonic Underground",
  "order": 5,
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
  "description": "The 1999 animated series about Sonic, Sonia and Manic. Wikipedia: \"[Wikipedia] It follows a main plot separate from all other Sonic the Hedgehog media, where Sonic is a prince and has two siblings, Sonia and Manic\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Sonic_Underground&oldid=1387507124"
  ],
  "notes": ""
 },
 {
  "id": "sonic-x",
  "universe": "sonic",
  "name": "Sonic X",
  "short_name": "Sonic X",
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
  "description": "The 2003-2005 anime series. Wikipedia: \"[Wikipedia] Sonic X is a Japanese anime television series based on Sega's Sonic the Hedgehog video game franchise. … Following a battle between Sonic the Hedgehog and Doctor Ivo \"Eggman\" Robotnik, a freak accident involving the seven Chaos Emeralds causes them to create \"Chaos Control\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Sonic_X&oldid=1387241845"
  ],
  "notes": ""
 },
 {
  "id": "sonic-boom",
  "universe": "sonic",
  "name": "Sonic Boom",
  "short_name": "Sonic Boom",
  "order": 7,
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
  "description": "The Sonic Boom TV series and its two 2014 games. Wikipedia: \"[Wikipedia, Sonic Boom (TV series)] It is a part of the Sonic Boom spin-off franchise, which also consists of three video games … [Sonic Boom: Shattered Crystal] They remain a separate continuity from the main series\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Sonic_Boom_(TV_series)&oldid=1387251547",
   "https://en.wikipedia.org/w/index.php?title=Sonic_Boom:_Shattered_Crystal&oldid=1383787148"
  ],
  "notes": ""
 },
 {
  "id": "sonic-prime",
  "universe": "sonic",
  "name": "Sonic Prime",
  "short_name": "Sonic Prime",
  "order": 8,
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
  "description": "The 2022-2024 Netflix series. Wikipedia: \"[Wikipedia] Sonic Prime is an animated television series based on the Sonic the Hedgehog video game series … It is the sixth animated television series based on the franchise since the last mainline series Sonic X (2003-2006), following the spin-off series Sonic Boom.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Sonic_Prime&oldid=1387251558"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "sonic-team",
  "label": "Sonic Team",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "sega-technical-institute",
  "label": "Sega Technical Institute",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "sonic-team-usa",
  "label": "Sonic Team Usa",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "sega-studio-usa",
  "label": "Sega Studio Usa",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "christian-whitehead",
  "label": "Christian Whitehead",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "paramount-pictures",
  "label": "Paramount Pictures",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "paramount-television",
  "label": "Paramount Television",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "dic-productions",
  "label": "Dic Productions",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "dic-animation-city",
  "label": "Dic Animation City",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "tms-entertainment",
  "label": "Tms Entertainment",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "sega-of-america",
  "label": "Sega Of America",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "big-red-button-entertainment",
  "label": "Big Red Button Entertainment",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "sanzaru-games",
  "label": "Sanzaru Games",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "wildbrain-studios",
  "label": "Wildbrain Studios",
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
  "id": "genesis",
  "label": "Genesis",
  "kind": "broadcast",
  "note": ""
 },
 {
  "id": "sega-cd",
  "label": "Sega CD",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["sonic-games","sonic-films","sonic-satam","sonic-adventures","sonic-underground","sonic-x","sonic-boom","sonic-prime"];

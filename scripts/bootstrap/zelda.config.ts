// The Legend of Zelda: One continuity for the official timeline, because Nintendo presents every mainline game as one shared history. Wikipedia: "On December 21, 2011, to celebrate th
// Generated from research (w7/research-zelda.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'zelda', name: "The Legend of Zelda", short_name: "Zelda", order: 101, enabled: true,
  accent: { primary: '#1F7A3A', secondary: '#C9A227' }, default_continuity: 'zelda-main', data_dir: 'zelda', last_verified: null,
  description: "Nintendo's action-adventure series in the order of its official timeline (Hyrule Historia and the Encyclopedia), with the Downfall, Child and Adult branches after Ocarina of Time, plus the Hyrule Warriors spin-offs, the CD-i games, the 1989 cartoon and the live-action film.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "zelda-main",
  "universe": "zelda",
  "name": "The Legend of Zelda (official timeline)",
  "short_name": "The Legend of Zelda",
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
  "description": "Nintendo's official chronology from Hyrule Historia (2011), revised by the Encyclopedia and later announcements: Skyward Sword to Ocarina of Time, then three branches (Downfall, Child and Adult), then the distant Breath of the Wild era. Wikipedia: \"On December 21, 2011, to celebrate the 25th anniversary of the series, The Legend of Zelda: Hyrule Historia art book was published by Shogakukan, which contained an official timeline of the fictional chronology of the series up to that point. … This timeline subsequently posits that following Ocarina of Time, it splits into three alternate routes: in one, Link is defeated by Ganon, leading into th\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Legend_of_Zelda&oldid=1387627867",
   "https://zeldawiki.wiki/wiki/Zelda_Timeline?oldid=1372463"
  ],
  "notes": ""
 },
 {
  "id": "zelda-hyrule-warriors",
  "universe": "zelda",
  "name": "Hyrule Warriors",
  "short_name": "Hyrule Warriors",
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
  "description": "The 2014 Koei Tecmo crossover, set in a separate dimension outside the timeline. Wikipedia: \"Aonuma described the game's placement within the Zelda chronology as \"not in the universe but connected to the timeline\" and that \"there is a link between the two, but it exists as a separate dimension, so it doesn't exist as part of the main canon\".\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Hyrule_Warriors&oldid=1386314434",
   "https://zeldawiki.wiki/wiki/Hyrule_Warriors?oldid=1406258"
  ],
  "notes": ""
 },
 {
  "id": "zelda-age-of-calamity",
  "universe": "zelda",
  "name": "Hyrule Warriors: Age of Calamity",
  "short_name": "Hyrule Warriors: Age of Calamity",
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
  "description": "An alternate timeline of the Great Calamity, 100 years before Breath of the Wild. Wikipedia: \"In 2020, Nintendo released Hyrule Warriors: Age of Calamity, a follow-up to the 2014 spin-off game Hyrule Warriors, set 100 years before Breath of the Wild, but with the events of Age of Calamity diverging from the backstory established in Breath of the Wild, ostensibly creating an alternate timeline separate from it. … It takes place in the world of Breath of the Wild in an alternate history of t\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Legend_of_Zelda&oldid=1387627867",
   "https://zeldawiki.wiki/wiki/Hyrule_Warriors:_Age_of_Calamity?oldid=1406267"
  ],
  "notes": ""
 },
 {
  "id": "zelda-cadence-of-hyrule",
  "universe": "zelda",
  "name": "Cadence of Hyrule",
  "short_name": "Cadence of Hyrule",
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
  "description": "A non-canon crossover with Crypt of the NecroDancer. Wikipedia: \"Oliver Trujillo notes that while Cadence of Hyrule is not canon, it contains hints and themes that revolve around a certain, albeit undefined, place in the chronology of the series.\"",
  "source_urls": [
   "https://zeldawiki.wiki/wiki/Cadence_of_Hyrule:_Crypt_of_the_NecroDancer_Featuring_The_Legend_of_Zelda?oldid=1406281"
  ],
  "notes": ""
 },
 {
  "id": "zelda-cdi",
  "universe": "zelda",
  "name": "CD-i games",
  "short_name": "CD-i games",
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
  "description": "The three Philips CD-i games (1993 to 1996), made under licence and not part of the canon. Wikipedia: \"Both games are based on Nintendo's The Legend of Zelda franchise, but are not acknowledged as official, canonical entries and are the first two games of three Zelda games released for the CD-i. … The games were not acknowledged in the official The Legend of Zelda: Hyrule Historia guidebook; Eiji Aonuma, who has served as a series director since Ocarina of Time, has remarked that the games do not \"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Link%3A_The_Faces_of_Evil_and_Zelda%3A_The_Wand_of_Gamelon&oldid=1387451485"
  ],
  "notes": ""
 },
 {
  "id": "zelda-tingle",
  "universe": "zelda",
  "name": "Tingle spin-offs",
  "short_name": "Tingle spin-offs",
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
  "description": "Freshly-Picked Tingle's Rosy Rupeeland, a non-canon spin-off starring Tingle. Wikipedia: \"[Zelda Wiki canon order] Freshly-Picked Tingle's Rosy Rupeeland FPTRR 2006-09-02 non-canon\"",
  "source_urls": [
   "https://zeldawiki.wiki/wiki/Guidelines:Main?oldid=1344910"
  ],
  "notes": ""
 },
 {
  "id": "zelda-animated-1989",
  "universe": "zelda",
  "name": "The Legend of Zelda (1989 animated series)",
  "short_name": "The Legend of Zelda",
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
  "description": "The DiC cartoon that aired as the Friday segment of The Super Mario Bros. Super Show! Wikipedia: \"[Zelda Wiki canon order] The Legend of Zelda (TV Series) TLoZ (TV Series) 1989-09-08 non-canon\"",
  "source_urls": [
   "https://zeldawiki.wiki/wiki/Guidelines:Main?oldid=1344910",
   "https://en.wikipedia.org/w/index.php?title=The_Super_Mario_Bros._Super_Show%21&oldid=1387254227"
  ],
  "notes": ""
 },
 {
  "id": "zelda-film",
  "universe": "zelda",
  "name": "The Legend of Zelda (live-action film)",
  "short_name": "The Legend of Zelda",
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
  "description": "The Wes Ball live-action film for Sony Pictures and Nintendo, due April 30, 2027. Wikipedia: \"The Legend of Zelda is an upcoming fantasy adventure film based on the video game series of the same name by Nintendo.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Legend_of_Zelda_%28film%29&oldid=1387857568"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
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
  "id": "capcom",
  "label": "Capcom",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "flagship",
  "label": "Flagship",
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
  "id": "aaa-games-studio",
  "label": "Aaa Games Studio",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "omega-force",
  "label": "Omega Force",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "brace-yourself-games",
  "label": "Brace Yourself Games",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "animation-magic",
  "label": "Animation Magic",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "viridis-corporation",
  "label": "Viridis Corporation",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "vanpool",
  "label": "Vanpool",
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
  "id": "columbia-pictures",
  "label": "Columbia Pictures",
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
  "id": "super-nintendo-entertainment-system",
  "label": "Super Nintendo Entertainment System",
  "kind": "game-platform",
  "note": ""
 },
 {
  "id": "nintendo-switch",
  "label": "Nintendo Switch",
  "kind": "game-platform",
  "note": ""
 },
 {
  "id": "famicom-disk-system",
  "label": "Famicom Disk System",
  "kind": "broadcast",
  "note": ""
 },
 {
  "id": "nintendo-switch-2",
  "label": "Nintendo Switch 2",
  "kind": "game-platform",
  "note": ""
 },
 {
  "id": "philips-cd-i",
  "label": "Philips CD-i",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["zelda-main","zelda-hyrule-warriors","zelda-age-of-calamity","zelda-cadence-of-hyrule","zelda-cdi","zelda-tingle","zelda-animated-1989","zelda-film"];

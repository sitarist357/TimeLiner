// Attack on Titan: Manga and anime are separate continuities (the anime adapts the manga, and the AoT Wiki keeps separate manga and anime timelines and "(Anime)" character pages).
// Generated from research (w7/research-attack-on-titan.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'attack-on-titan', name: "Attack on Titan", short_name: "AoT", order: 119, enabled: true,
  accent: { primary: '#7a2e1f', secondary: '#3f5a3a' }, default_continuity: 'aot-anime', data_dir: 'attack-on-titan', last_verified: null,
  description: "Hajime Isayama's manga about the walled island of Paradis and the Titans, its four-season anime, OADs and finale film, the Before the Fall, No Regrets and Lost Girls spin-offs, the Junior High parody and the 2015 live-action films.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "aot-manga",
  "universe": "attack-on-titan",
  "name": "Attack on Titan (manga)",
  "short_name": "Attack on Titan",
  "order": 1,
  "kind": "shared",
  "calendar": {
   "kind": "era",
   "before_label": "B1",
   "after_label": "Year",
   "has_year_zero": false,
   "label_position": "before",
   "pad": 0,
   "note": "Years of the in-world calendar used by the Attack on Titan Wiki and Wikipedia (\"In the year 845, the first wall, Wall Maria, is breached\"). Shown as \"Year 845\", as in the wiki's own headings (\"Year 845: The Fall of Wall Maria\"). The wiki marks prehistoric years with \"B1\" (\"Prehistoric events are followed by \"B1\", indicating that they predate Year 1 of the given calendar system\"); no unit here falls before Year 1. The calendar's epoch is not explained by any source."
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
  "description": "Hajime Isayama's manga (2009-2021), the original story. Wikipedia: \"[Wikipedia] In the year 845, the first wall, Wall Maria, is breached by two new types of Titans … [AoT Wiki, Timeline] A timeline of all events from the Attack on Titan manga.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Attack_on_Titan&oldid=1387746817",
   "https://attackontitan.fandom.com/wiki/Timeline?oldid=351099"
  ],
  "notes": ""
 },
 {
  "id": "aot-anime",
  "universe": "attack-on-titan",
  "name": "Attack on Titan (anime)",
  "short_name": "Attack on Titan",
  "order": 2,
  "kind": "shared",
  "calendar": {
   "kind": "era",
   "before_label": "B1",
   "after_label": "Year",
   "has_year_zero": false,
   "label_position": "before",
   "pad": 0,
   "note": "Years of the in-world calendar used by the Attack on Titan Wiki and Wikipedia (\"In the year 845, the first wall, Wall Maria, is breached\"). Shown as \"Year 845\", as in the wiki's own headings (\"Year 845: The Fall of Wall Maria\"). The wiki marks prehistoric years with \"B1\" (\"Prehistoric events are followed by \"B1\", indicating that they predate Year 1 of the given calendar system\"); no unit here falls before Year 1. The calendar's epoch is not explained by any source."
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
  "description": "The Wit Studio / MAPPA TV anime (four seasons, 94 episodes), its eight OADs (including the No Regrets and Lost Girls OADs) and the finale compilation film The Last Attack. Kept apart from the manga (an adaptation), as the AoT Wiki does: it keeps a separate anime timeline and \"(Anime)\" pages. Wikipedia: \"[AoT Wiki, Timeline/Anime] A timeline of all events from the Attack on Titan anime. … 844: Nicholas Lovof tasks Levi, Furlan Church, and Isabel Magnolia … {{ref|o = 4}} … 848: During a wilderness training exercise, Christa is nearly captured by bandits … {{ref|o = 3}} … Annie distracts herself … by searching for Carly Stratmann [Lost Girls OAD]. [Wikipedia, TV series] num_episodes = 94 + 3 OADs (D\"",
  "source_urls": [
   "https://attackontitan.fandom.com/wiki/Timeline/Anime?oldid=351275",
   "https://en.wikipedia.org/w/index.php?title=Attack_on_Titan_(TV_series)&oldid=1387746986"
  ],
  "notes": ""
 },
 {
  "id": "aot-btf-novels",
  "universe": "attack-on-titan",
  "name": "Attack on Titan: Before the Fall (light novels)",
  "short_name": "Attack on Titan: Before the Fall",
  "order": 3,
  "kind": "shared",
  "calendar": {
   "kind": "era",
   "before_label": "B1",
   "after_label": "Year",
   "has_year_zero": false,
   "label_position": "before",
   "pad": 0,
   "note": "Years of the in-world calendar used by the Attack on Titan Wiki and Wikipedia (\"In the year 845, the first wall, Wall Maria, is breached\"). Shown as \"Year 845\", as in the wiki's own headings (\"Year 845: The Fall of Wall Maria\"). The wiki marks prehistoric years with \"B1\" (\"Prehistoric events are followed by \"B1\", indicating that they predate Year 1 of the given calendar system\"); no unit here falls before Year 1. The calendar's epoch is not explained by any source."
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
  "description": "Ryō Suzukaze's three prequel light novels (2011-2012), set about 70 years before the main story. Wikipedia: \"[Wikipedia] The series is set 70 years before the events of Attack on Titan … The series is a prequel to Hajime Isayama's Attack on Titan manga series. [AoT Wiki, Timeline/Spinoffs] A timeline of all events from the Attack on Titan spinoffs intended to take place in the main storyline.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Attack_on_Titan:_Before_the_Fall&oldid=1372072695",
   "https://attackontitan.fandom.com/wiki/Timeline/Spinoffs?oldid=322901"
  ],
  "notes": ""
 },
 {
  "id": "aot-btf-manga",
  "universe": "attack-on-titan",
  "name": "Attack on Titan: Before the Fall (manga)",
  "short_name": "Attack on Titan: Before the Fall",
  "order": 4,
  "kind": "shared",
  "calendar": {
   "kind": "era",
   "before_label": "B1",
   "after_label": "Year",
   "has_year_zero": false,
   "label_position": "before",
   "pad": 0,
   "note": "Years of the in-world calendar used by the Attack on Titan Wiki and Wikipedia (\"In the year 845, the first wall, Wall Maria, is breached\"). Shown as \"Year 845\", as in the wiki's own headings (\"Year 845: The Fall of Wall Maria\"). The wiki marks prehistoric years with \"B1\" (\"Prehistoric events are followed by \"B1\", indicating that they predate Year 1 of the given calendar system\"); no unit here falls before Year 1. The calendar's epoch is not explained by any source."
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
  "description": "Satoshi Shiki's manga adaptation of the Before the Fall novels (2013-2019), following Kuklo, the \"Titan's Son\". Wikipedia: \"[Wikipedia] A manga adaptation by Satoshi Shiki was serialized between 2013 and 2019.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Attack_on_Titan:_Before_the_Fall&oldid=1372072695",
   "https://attackontitan.fandom.com/wiki/Timeline/Spinoffs?oldid=322901"
  ],
  "notes": ""
 },
 {
  "id": "aot-no-regrets-manga",
  "universe": "attack-on-titan",
  "name": "Attack on Titan: No Regrets (manga)",
  "short_name": "Attack on Titan: No Regrets",
  "order": 5,
  "kind": "shared",
  "calendar": {
   "kind": "era",
   "before_label": "B1",
   "after_label": "Year",
   "has_year_zero": false,
   "label_position": "before",
   "pad": 0,
   "note": "Years of the in-world calendar used by the Attack on Titan Wiki and Wikipedia (\"In the year 845, the first wall, Wall Maria, is breached\"). Shown as \"Year 845\", as in the wiki's own headings (\"Year 845: The Fall of Wall Maria\"). The wiki marks prehistoric years with \"B1\" (\"Prehistoric events are followed by \"B1\", indicating that they predate Year 1 of the given calendar system\"); no unit here falls before Year 1. The calendar's epoch is not explained by any source."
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
  "description": "Gun Snark and Hikaru Suruga's prequel manga about Levi's past (2013-2014), based on the Nitroplus visual novel. Wikipedia: \"[Wikipedia] The series is a prequel spin-off of Hajime Isayama's popular Attack on Titan manga. The story follows the character of Levi Ackerman before he joins the Survey Corps.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Attack_on_Titan:_No_Regrets&oldid=1379435274",
   "https://attackontitan.fandom.com/wiki/Timeline/Spinoffs?oldid=322901"
  ],
  "notes": ""
 },
 {
  "id": "aot-lost-girls-novel",
  "universe": "attack-on-titan",
  "name": "Attack on Titan: Lost Girls (novel)",
  "short_name": "Attack on Titan: Lost Girls",
  "order": 6,
  "kind": "shared",
  "calendar": {
   "kind": "era",
   "before_label": "B1",
   "after_label": "Year",
   "has_year_zero": false,
   "label_position": "before",
   "pad": 0,
   "note": "Years of the in-world calendar used by the Attack on Titan Wiki and Wikipedia (\"In the year 845, the first wall, Wall Maria, is breached\"). Shown as \"Year 845\", as in the wiki's own headings (\"Year 845: The Fall of Wall Maria\"). The wiki marks prehistoric years with \"B1\" (\"Prehistoric events are followed by \"B1\", indicating that they predate Year 1 of the given calendar system\"); no unit here falls before Year 1. The calendar's epoch is not explained by any source."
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
  "description": "Hiroshi Seko's 2014 novel of three short stories about Mikasa and Annie. Wikipedia: \"[Wikipedia] The book is a spin-off of the manga series Attack on Titan … It consists of three short stories, titled \"Lost in the cruel world\", \"Wall Sina, Goodbye\", and \"Lost Girls\".\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Attack_on_Titan:_Lost_Girls&oldid=1374149925",
   "https://attackontitan.fandom.com/wiki/Timeline/Spinoffs?oldid=322901"
  ],
  "notes": ""
 },
 {
  "id": "aot-lost-girls-manga",
  "universe": "attack-on-titan",
  "name": "Attack on Titan: Lost Girls (manga)",
  "short_name": "Attack on Titan: Lost Girls",
  "order": 7,
  "kind": "shared",
  "calendar": {
   "kind": "era",
   "before_label": "B1",
   "after_label": "Year",
   "has_year_zero": false,
   "label_position": "before",
   "pad": 0,
   "note": "Years of the in-world calendar used by the Attack on Titan Wiki and Wikipedia (\"In the year 845, the first wall, Wall Maria, is breached\"). Shown as \"Year 845\", as in the wiki's own headings (\"Year 845: The Fall of Wall Maria\"). The wiki marks prehistoric years with \"B1\" (\"Prehistoric events are followed by \"B1\", indicating that they predate Year 1 of the given calendar system\"); no unit here falls before Year 1. The calendar's epoch is not explained by any source."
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
  "description": "Ryōsuke Fuji's manga adaptation of Lost Girls (2015-2016). Wikipedia: \"[Wikipedia] A manga adaptation by Ryōsuke Fuji began serialization in Kodansha's magazine Bessatsu Shōnen Magazine on August 9, 2015.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Attack_on_Titan:_Lost_Girls&oldid=1374149925"
  ],
  "notes": ""
 },
 {
  "id": "aot-junior-high-manga",
  "universe": "attack-on-titan",
  "name": "Attack on Titan: Junior High (manga)",
  "short_name": "Attack on Titan: Junior High",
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
  "description": "Saki Nakagawa's chibi parody manga set in a junior high school (non-canon). Wikipedia: \"[Wikipedia] The series is a parody of Hajime Isayama's manga series Attack on Titan. … featuring younger, chibi versions of the characters as they attend the \"Class 1-04\" at the Attack Junior High School.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Attack_on_Titan:_Junior_High&oldid=1376451831"
  ],
  "notes": ""
 },
 {
  "id": "aot-junior-high-anime",
  "universe": "attack-on-titan",
  "name": "Attack on Titan: Junior High (anime)",
  "short_name": "Attack on Titan: Junior High",
  "order": 9,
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
  "description": "The 2015 Production I.G anime of the parody manga (non-canon). Wikipedia: \"[Wikipedia] The manga has been adapted into an anime television series which began airing in October 2015.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Attack_on_Titan:_Junior_High&oldid=1376451831"
  ],
  "notes": ""
 },
 {
  "id": "aot-live-action",
  "universe": "attack-on-titan",
  "name": "Attack on Titan (2015 live-action)",
  "short_name": "Attack on Titan",
  "order": 10,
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
  "description": "Shinji Higuchi's two-part 2015 film and its prequel web miniseries Counter Rockets. A separate story with its own characters (Shikishima, Souda) and its own Titan origin. Wikipedia: \"[Wikipedia, film] The film received mixed to somewhat negative reviews from critics, who … criticized the script and deviations from the source material. … Shikishima … reveals the origins of the Titans as a military experiment gone wrong. [Counter Rockets] It serves as a prequel to the 2015 live-action Attack on Titan film.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Attack_on_Titan_(film)&oldid=1387402797",
   "https://en.wikipedia.org/w/index.php?title=Attack_on_Titan:_Counter_Rockets&oldid=1373469903"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "hajime-isayama",
  "label": "Hajime Isayama",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "wit-studio",
  "label": "Wit Studio",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "mappa",
  "label": "Mappa",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "ryo-suzukaze",
  "label": "Ryo Suzukaze",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "gun-snark",
  "label": "Gun Snark",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "hiroshi-seko",
  "label": "Hiroshi Seko",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "ryo-suke-fuji",
  "label": "Ryo Suke Fuji",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "saki-nakagawa",
  "label": "Saki Nakagawa",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "production-ig",
  "label": "Production Ig",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "toho",
  "label": "Toho",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "toho-pictures",
  "label": "Toho Pictures",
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
  "id": "print-paperback",
  "label": "Print: paperback first edition",
  "kind": "print",
  "note": ""
 },
 {
  "id": "dtv",
  "label": "dtv",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["aot-manga","aot-anime","aot-btf-novels","aot-btf-manga","aot-no-regrets-manga","aot-lost-girls-novel","aot-lost-girls-manga","aot-junior-high-manga","aot-junior-high-anime","aot-live-action"];

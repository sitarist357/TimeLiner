// JoJo's Bizarre Adventure: Parts 7–9 are their own continuity because Wikipedia (Steel Ball Run) says it is "set in a separate continuity from all the prior arcs. The new continuity that 
// Generated from research (w7/research-jojo.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'jojo', name: "JoJo's Bizarre Adventure", short_name: "JoJo", order: 144, enabled: true,
  accent: { primary: '#6B2C91', secondary: '#E8B923' }, default_continuity: 'jojo-manga-original', data_dir: 'jojo', last_verified: null,
  description: "Hirohiko Araki's multi-generational saga of the Joestar family: the manga Parts 1–6 (1880s–2011), the rebooted Steel Ball Run universe (Parts 7–9), David Production's TV anime, the A.P.P.P. OVA and film, the 2017 live-action film and the Thus Spoke Rohan Kishibe spin-offs.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "jojo-manga-original",
  "universe": "jojo",
  "name": "JoJo's Bizarre Adventure manga (original universe, Parts 1–6)",
  "short_name": "JoJo's Bizarre Adventure manga",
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
  "description": "Hirohiko Araki's manga Parts 1–6 (Phantom Blood to Stone Ocean, 1880s–2011) and the Rohan Kishibe spin-off one-shots set after Part 4. Wikipedia: \"[Wikipedia, Steel Ball Run] Steel Ball Run was officially announced to be the seventh arc of JoJo's Bizarre Adventure, albeit set in a separate continuity from all the prior arcs. [Diamond Is Unbreakable] In 1997, Araki published the Weekly Shōnen Jump one-shot Thus Spoke Rohan Kishibe ~Episode 16.. Confessional~, starring Rohan after the events of Part 4.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Steel_Ball_Run&oldid=1388057810",
   "https://en.wikipedia.org/w/index.php?title=Diamond_Is_Unbreakable&oldid=1384847938"
  ],
  "notes": ""
 },
 {
  "id": "jojo-manga-sbr",
  "universe": "jojo",
  "name": "JoJo's Bizarre Adventure manga (Steel Ball Run universe, Parts 7–9)",
  "short_name": "JoJo's Bizarre Adventure manga",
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
  "description": "Steel Ball Run, JoJolion and The JoJoLands: a rebooted universe that shares only character names and a few Stands with Parts 1–6. Wikipedia: \"[Steel Ball Run] set in a separate continuity from all the prior arcs. The new continuity that began in Steel Ball Run also serves as the setting for the following arcs of the series, JoJolion and The JoJoLands. … The universe in which Steel Ball Run and succeeding parts take place is not related to the first six parts in any way beyond references to the names of some of its characters and a scant\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Steel_Ball_Run&oldid=1388057810",
   "https://en.wikipedia.org/w/index.php?title=The_JoJoLands&oldid=1387937701",
   "https://en.wikipedia.org/w/index.php?title=JoJolion&oldid=1380684380"
  ],
  "notes": ""
 },
 {
  "id": "jojo-anime-original",
  "universe": "jojo",
  "name": "JoJo's Bizarre Adventure TV anime (Parts 1–6)",
  "short_name": "JoJo's Bizarre Adventure TV anime",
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
  "description": "David Production's TV anime seasons 1–5 (Phantom Blood to Stone Ocean) and the Thus Spoke Rohan Kishibe OVAs. Wikipedia: \"JoJo's Bizarre Adventure is an anime television series based on the manga series … The series focuses on the bizarre adventures of the Joestar family across multiple generations, from the end of the 19th century to modern times, even through a separate continuity beyond the sixth\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=List_of_JoJo's_Bizarre_Adventure_episodes&oldid=1388313260",
   "https://en.wikipedia.org/w/index.php?title=JoJo's_Bizarre_Adventure_(TV_series)&oldid=1388263067"
  ],
  "notes": ""
 },
 {
  "id": "jojo-anime-sbr",
  "universe": "jojo",
  "name": "Steel Ball Run anime (Steel Ball Run universe)",
  "short_name": "Steel Ball Run anime",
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
  "description": "David Production's Steel Ball Run (Netflix, 2026–), listed by Wikipedia as season 6 of the TV anime but set in the rebooted universe. Wikipedia: \"In September 1890, … The universe in which Steel Ball Run and succeeding parts take place is not related to the first six parts in any way beyond references to the names of some of its characters and a scant few recycled Stands.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Steel_Ball_Run:_JoJo's_Bizarre_Adventure&oldid=1388518340",
   "https://en.wikipedia.org/w/index.php?title=List_of_JoJo's_Bizarre_Adventure_episodes&oldid=1388313260"
  ],
  "notes": ""
 },
 {
  "id": "jojo-ova-appp",
  "universe": "jojo",
  "name": "JoJo's Bizarre Adventure OVA (1993–2002)",
  "short_name": "JoJo's Bizarre Adventure OVA",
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
  "description": "A.P.P.P.'s 13-episode OVA adaptation of Stardust Crusaders. Wikipedia: \"A 13-episode original video animation adaptation of Part 3, Stardust Crusaders, was produced by A.P.P.P.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=JoJo's_Bizarre_Adventure&oldid=1382026619",
   "https://en.wikipedia.org/w/index.php?title=JoJo's_Bizarre_Adventure_(OVA)&oldid=1387086387"
  ],
  "notes": ""
 },
 {
  "id": "jojo-phantom-blood-2007",
  "universe": "jojo",
  "name": "JoJo's Bizarre Adventure: Phantom Blood (2007 film)",
  "short_name": "JoJo's Bizarre Adventure: Phantom Blood",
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
  "description": "A.P.P.P.'s 2007 animated film of Part 1, never released on home video. Wikipedia: \"A.P.P.P. also produced JoJo's Bizarre Adventure: Phantom Blood, a feature film adaptation of the manga's first arc; it was released theatrically in Japan on February 17, 2007.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=JoJo's_Bizarre_Adventure&oldid=1382026619",
   "https://en.wikipedia.org/w/index.php?title=Phantom_Blood&oldid=1387508009"
  ],
  "notes": ""
 },
 {
  "id": "jojo-live-action-2017",
  "universe": "jojo",
  "name": "Diamond Is Unbreakable live-action film (2017)",
  "short_name": "Diamond Is Unbreakable live-action film",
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
  "description": "Takashi Miike's 2017 live-action film of Part 4 (Toho / Warner Bros.). Wikipedia: \"In 2016, it was announced that Toho and Warner Bros. were partnering to produce a live-action film based on Diamond Is Unbreakable. The film was directed by Takashi Miike, stars Kento Yamazaki as Josuke, and was released in Japan on August 4, 2017.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=JoJo's_Bizarre_Adventure&oldid=1382026619",
   "https://en.wikipedia.org/w/index.php?title=JoJo's_Bizarre_Adventure:_Diamond_Is_Unbreakable_%E2%80%93_Chapter_1&oldid=1378470526"
  ],
  "notes": ""
 },
 {
  "id": "jojo-rohan-live-action",
  "universe": "jojo",
  "name": "Thus Spoke Rohan Kishibe (NHK live action)",
  "short_name": "Thus Spoke Rohan Kishibe",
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
  "description": "NHK's live-action series (2020–) starring Issey Takahashi, its specials and its two films. Wikipedia: \"On January 4, 2023, it was announced that the series would receive a live-action film on May 26. The film was titled Rohan at the Louvre … The cast and staff from the series returned for the film. … On January 6, 2025, the series's second live-action film, Thus Spoke Kishibe Rohan: At a Confessional, was announced.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Thus_Spoke_Rohan_Kishibe&oldid=1387352157"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "hirohiko-araki",
  "label": "Hirohiko Araki",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "david-production",
  "label": "David Production",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "appp",
  "label": "Appp",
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
  "id": "nhk-enterprises",
  "label": "Nhk Enterprises",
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
  "id": "ultra-jump",
  "label": "Ultra Jump",
  "kind": "broadcast",
  "note": ""
 },
 {
  "id": "nhk",
  "label": "nhk",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["jojo-manga-original","jojo-manga-sbr","jojo-anime-original","jojo-anime-sbr","jojo-ova-appp","jojo-phantom-blood-2007","jojo-live-action-2017","jojo-rohan-live-action"];

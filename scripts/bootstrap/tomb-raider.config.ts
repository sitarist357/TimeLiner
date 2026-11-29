// Tomb Raider: Wikipedia: "The circumstances of her first adventures, along with the drive behind her adventures, differ depending on the continuity. In the original continuit
// Generated from research (w7/research-tomb-raider.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'tomb-raider', name: "Tomb Raider", short_name: "Tomb Raider", order: 296, enabled: true,
  accent: { primary: '#C8A24A', secondary: '#1E2A24' }, default_continuity: 'tr-survivor', data_dir: 'tomb-raider', last_verified: null,
  description: "Lara Croft's adventures: the Core Design games, the Legend trilogy, the Survivor trilogy with the Netflix series, the Lara Croft subseries, the films and the announced new games, each kept in its own continuity.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "tr-original",
  "universe": "tomb-raider",
  "name": "Tomb Raider (original Core Design games)",
  "short_name": "Tomb Raider",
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
  "description": "The six Core Design games, Tomb Raider (1996) to The Angel of Darkness. Wikipedia: \"[Wikipedia] In the original continuities, she is on a plane that crashes in the Himalayas ... The Angel of Darkness was set an unspecified time after The Last Revelation, with Lara revealed to have survived. [Tomb Raider Wiki] Original Timeline: Lara Croft is born 1968; Tomb Raider 1996 ... The Angel of Darkness 2003.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Tomb_Raider&oldid=1388281294",
   "https://tombraider.fandom.com/wiki/Original_Timeline?oldid=90235"
  ],
  "notes": ""
 },
 {
  "id": "tr-legend",
  "universe": "tomb-raider",
  "name": "Tomb Raider (Legend trilogy)",
  "short_name": "Tomb Raider",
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
  "description": "The first reboot, developed by Crystal Dynamics: Legend, Anniversary (a remake of the 1996 game) and Underworld. Wikipedia: \"[Wikipedia] The next entry and first reboot of the franchise, Tomb Raider: Legend ... In the Legend continuity, her mother Amelia was involved in the crash ... Her father is referred to as Lord Henshingly Croft in the original games and Lord Richard Croft in the Legend continuity.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Tomb_Raider&oldid=1388281294",
   "https://tombraider.fandom.com/wiki/Legend_Timeline?oldid=88970"
  ],
  "notes": ""
 },
 {
  "id": "tr-survivor",
  "universe": "tomb-raider",
  "name": "Tomb Raider (Survivor trilogy and The Legend of Lara Croft)",
  "short_name": "Tomb Raider",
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
  "description": "The second reboot (2013, Rise, Shadow) and the Netflix animated series that follows it. Wikipedia: \"[Wikipedia] The second reboot of the series, titled Tomb Raider, was released worldwide in 2013 ... [The Legend of Lara Croft] The series is set in the same continuity as the Survivor trilogy that started in 2013, and takes place after the events of the 2018 game Shadow of the Tomb Raider.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Tomb_Raider&oldid=1388281294",
   "https://en.wikipedia.org/w/index.php?title=Tomb_Raider:_The_Legend_of_Lara_Croft&oldid=1387257199"
  ],
  "notes": ""
 },
 {
  "id": "tr-lara-croft",
  "universe": "tomb-raider",
  "name": "Lara Croft (isometric subseries)",
  "short_name": "Lara Croft",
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
  "description": "Lara Croft and the Guardian of Light and Temple of Osiris, which Wikipedia says exist in their own continuity. Wikipedia: \"[Wikipedia] From 2010 to 2015, a subseries simply titled Lara Croft was in development at Crystal Dynamics ... existing in its own continuity. ... The Lara Croft subseries take place within their own separate continuity.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Tomb_Raider&oldid=1388281294"
  ],
  "notes": ""
 },
 {
  "id": "tr-film-jolie",
  "universe": "tomb-raider",
  "name": "Lara Croft films (Angelina Jolie, 2001 and 2003)",
  "short_name": "Lara Croft films",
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
  "description": "The two Angelina Jolie films, a separate film continuity. Wikipedia: \"[Wikipedia] There were initially two film adaptations made in the early 2000s that starred Angelina Jolie as Lara Croft in Lara Croft: Tomb Raider in 2001 and its sequel, The Cradle of Life, in 2003.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Tomb_Raider&oldid=1388281294"
  ],
  "notes": ""
 },
 {
  "id": "tr-film-2018",
  "universe": "tomb-raider",
  "name": "Tomb Raider (2018 film)",
  "short_name": "Tomb Raider",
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
  "description": "The Alicia Vikander film, a reboot of the film series. Wikipedia: \"[Wikipedia] A reboot starring Alicia Vikander as Lara Croft was released in 2018 ... A sequel of the 2018 film was in development with Vikander returning as Croft but it was later canceled.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Tomb_Raider&oldid=1388281294"
  ],
  "notes": ""
 },
 {
  "id": "tr-new",
  "universe": "tomb-raider",
  "name": "Tomb Raider (announced new games: Legacy of Atlantis and Catalyst)",
  "short_name": "Tomb Raider",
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
  "description": "Two announced games whose relation to the earlier continuities is not stated by the sources. Wikipedia: \"[Wikipedia] On December 11, 2025 ... two new separate entries were announced: Tomb Raider: Legacy of Atlantis and Tomb Raider: Catalyst ... Legacy of Atlantis is a remake of the original 1996 game ... Catalyst is set 'years after the events of Underworld' and treats the Survivor trilogy as Croft's origin story.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Tomb_Raider&oldid=1388281294"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "core-design",
  "label": "Core Design",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "crystal-dynamics",
  "label": "Crystal Dynamics",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "eidos-montreal",
  "label": "Eidos Montreal",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "legendary-television",
  "label": "Legendary Television",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "mutual-film-company",
  "label": "Mutual Film Company",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "metro-goldwyn-mayer",
  "label": "Metro Goldwyn Mayer",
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
export const SORT_BY_YEAR = ["tr-original","tr-legend","tr-survivor","tr-lara-croft","tr-film-jolie","tr-film-2018","tr-new"];

// One-Punch Man: Three continuities. ONE's webcomic and Murata's remake are kept apart because the remake adds and changes material: the One-Punch Man Wiki's Story Arcs table li
// Generated from research (w7/research-one-punch-man.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'one-punch-man', name: "One-Punch Man", short_name: "One-Punch Man", order: 143, enabled: true,
  accent: { primary: '#F2C200', secondary: '#C8102E' }, default_continuity: 'opm-manga', data_dir: 'one-punch-man', last_verified: null,
  description: "ONE's superhero parody about Saitama, the hero who wins every fight with one punch: the original webcomic, Yusuke Murata's manga remake, and the anime with its OAD and OVAs.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "opm-webcomic",
  "universe": "one-punch-man",
  "name": "One-Punch Man (ONE's webcomic)",
  "short_name": "One-Punch Man",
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
  "description": "ONE's original self-published webcomic (2009–), the source the remake follows; it runs ahead of the remake and differs from it in many chapters. Wikipedia: \"[Wikipedia] One-Punch Man is a Japanese manga series created by One, originally released as a webcomic in early 2009. … A digital manga remake, illustrated by Yusuke Murata, began publication on Shueisha's Tonari no Young Jump website in June 2012. [One-Punch Man Wiki, Story Arcs] Murata has stated … that ONE still does all of the storyboard and the editor work for chapters that were not in the or\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=One-Punch_Man&oldid=1388343451",
   "https://onepunchman.fandom.com/wiki/Story_Arcs?oldid=245180"
  ],
  "notes": ""
 },
 {
  "id": "opm-manga",
  "universe": "one-punch-man",
  "name": "One-Punch Man (Murata's manga remake)",
  "short_name": "One-Punch Man",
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
  "description": "Yusuke Murata's redrawn and expanded remake, serialised on Tonari no Young Jump since June 2012. Wikipedia: \"A digital manga remake, illustrated by Yusuke Murata, began publication on Shueisha's Tonari no Young Jump website in June 2012.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=One-Punch_Man&oldid=1388343451",
   "https://onepunchman.fandom.com/wiki/Story_Arcs?oldid=245180"
  ],
  "notes": ""
 },
 {
  "id": "opm-anime",
  "universe": "one-punch-man",
  "name": "One-Punch Man (anime)",
  "short_name": "One-Punch Man",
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
  "description": "The TV anime (Madhouse season 1, J.C.Staff seasons 2–3) with its OAD and OVAs. Wikipedia: \"One-Punch Man is a Japanese anime television series based on the webcomic of the same name written by One and its subsequent manga remake illustrated by Yusuke Murata.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=List_of_One-Punch_Man_episodes&oldid=1379605505"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "one",
  "label": "One",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "yusuke-murata",
  "label": "Yusuke Murata",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "madhouse",
  "label": "Madhouse",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "jcstaff",
  "label": "Jcstaff",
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
  "id": "tonari-no-young-jump",
  "label": "Tonari no Young Jump",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["opm-webcomic","opm-manga","opm-anime"];

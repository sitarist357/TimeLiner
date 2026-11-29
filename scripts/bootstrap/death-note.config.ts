// Death Note: Each adaptation is kept apart because it changes the story: the anime moves the start from 2003 to 2006 (Death Note Wiki: "The story begins in the year 2006 ins
// Generated from research (w7/research-death-note.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'death-note', name: "Death Note", short_name: "Death Note", order: 187, enabled: true,
  accent: { primary: '#B3002D', secondary: '#121212' }, default_continuity: 'dn-manga', data_dir: 'death-note', last_verified: null,
  description: "Light Yagami, L and the Death Note: the manga with its two one-shots, the 2006 anime, the Japanese live-action films, the 2015 TV drama and the 2017 Netflix film.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "dn-manga",
  "universe": "death-note",
  "name": "Death Note (manga)",
  "short_name": "Death Note",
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
  "description": "Ohba and Obata's manga and its two one-shot sequels (C-Kira, 2008, and the 2020 Special One-Shot, a-Kira). Years are Gregorian and stated by the Death Note Wiki's manga timeline. Wikipedia: \"Death Note Wiki (Manga Timeline): \"This timeline follows the events canon to the manga and not the anime or films.\" Wikipedia: the one-shots \"C-Kira\" and \"a-Kira\" are \"sequels\" to the manga.\"",
  "source_urls": [
   "https://deathnote.fandom.com/wiki/Manga_Timeline?oldid=73222",
   "https://en.wikipedia.org/w/index.php?title=Death_Note&oldid=1388045434"
  ],
  "notes": ""
 },
 {
  "id": "dn-anime",
  "universe": "death-note",
  "name": "Death Note (anime)",
  "short_name": "Death Note",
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
  "description": "The 2006 Madhouse anime. Its story starts in 2006 rather than the manga's 2003, so it is its own continuity. Wikipedia: \"Death Note Wiki (Death Note (anime), Manga-to-anime differences): \"The story begins in the year 2006 instead of 2003.\"\"",
  "source_urls": [
   "https://deathnote.fandom.com/wiki/Death_Note_%28anime%29?oldid=71845"
  ],
  "notes": ""
 },
 {
  "id": "dn-films-jp",
  "universe": "death-note",
  "name": "Death Note (Japanese live-action films)",
  "short_name": "Death Note",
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
  "description": "The 2006 films Death Note and The Last Name, the spin-off L: Change the World (set during The Last Name), the miniseries New Generation and the 2016 sequel Light Up the New World. No source gives calendar years: ordered only. Wikipedia: \"Wikipedia: Light Up the New World \"is a sequel to Death Note 2: The Last Name (2006), but features an original story and takes place after the Death Note: New Generation miniseries\"; L: Change the World \"is set during the events of Death Note 2: The Last Name\".\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Death_Note%3A_Light_Up_the_New_World&oldid=1374154561",
   "https://en.wikipedia.org/w/index.php?title=L%3A_Change_the_World&oldid=1376453009"
  ],
  "notes": ""
 },
 {
  "id": "dn-tv-drama",
  "universe": "death-note",
  "name": "Death Note (2015 Japanese TV drama)",
  "short_name": "Death Note",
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
  "description": "The 2015 Nippon TV drama, a separate retelling. Ordered only. Wikipedia: \"Wikipedia: \"a Japanese television drama series based on the manga series Death Note\" (11 episodes, July 5 to September 13, 2015).\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Death_Note_%282015_TV_series%29&oldid=1374340929"
  ],
  "notes": ""
 },
 {
  "id": "dn-netflix",
  "universe": "death-note",
  "name": "Death Note (2017 Netflix film)",
  "short_name": "Death Note",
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
  "description": "The American Netflix film, a loose adaptation set in Seattle. Ordered only. Wikipedia: \"Wikipedia: \"Death Note is a 2017 American supernatural crime thriller film ... loosely based on the manga of the same name\".\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Death_Note_%282017_film%29&oldid=1386298602"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "tsugumi-ohba",
  "label": "Tsugumi Ohba",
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
  "id": "nikkatsu",
  "label": "Nikkatsu",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "nippon-television",
  "label": "Nippon Television",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "hulu-japan",
  "label": "Hulu Japan",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "vertigo-entertainment",
  "label": "Vertigo Entertainment",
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
  "id": "jump-square",
  "label": "Jump Square",
  "kind": "broadcast",
  "note": ""
 },
 {
  "id": "nippon-television",
  "label": "Nippon Television",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["dn-manga","dn-anime","dn-films-jp","dn-tv-drama","dn-netflix"];

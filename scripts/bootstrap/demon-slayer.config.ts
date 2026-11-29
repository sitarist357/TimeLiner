// Demon Slayer: Kimetsu no Yaiba: Anime and manga are separate continuities. The films go with the anime: Mugen Train "is a direct sequel to the first season of the anime television series", and
// Generated from research (w7/research-demon-slayer.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'demon-slayer', name: "Demon Slayer: Kimetsu no Yaiba", short_name: "Demon Slayer", order: 122, enabled: true,
  accent: { primary: '#0E7C66', secondary: '#B91C1C' }, default_continuity: 'ds-anime', data_dir: 'demon-slayer', last_verified: null,
  description: "Koyoharu Gotouge's Taishō-era manga about Tanjiro Kamado and the Demon Slayer Corps, and Ufotable's anime: five TV arcs, Mugen Train and the Infinity Castle film trilogy.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "ds-anime",
  "universe": "demon-slayer",
  "name": "Demon Slayer anime (TV series and films)",
  "short_name": "Demon Slayer anime",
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
  "description": "Ufotable's TV series and the theatrical films Mugen Train and the Infinity Castle trilogy. Kept apart from the manga. Set in Taishō-era Japan (1912–1926). Wikipedia: \"Its anime television series adaptation, produced by Ufotable, aired a 26-episode first season from April to September 2019, with a sequel film, Demon Slayer: Kimetsu no Yaiba – The Movie: Mugen Train, released in October 2020 … A film trilogy sequel adapting the \"Infinity Castle\" story arc premiered in theaters in July 2025.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Demon_Slayer%3A_Kimetsu_no_Yaiba&oldid=1387643871"
  ],
  "notes": ""
 },
 {
  "id": "ds-manga",
  "universe": "demon-slayer",
  "name": "Demon Slayer manga",
  "short_name": "Demon Slayer manga",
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
  "description": "Koyoharu Gotouge's manga (2016–2020, 205 chapters in 23 volumes). Set in the Taishō era; the last chapter is a modern-day epilogue. Wikipedia: \"[Kimetsu no Yaiba Wiki] Kimetsu no Yaiba is set in the Taisho era, Japan. … [Chapter 205] It depicts the reincarnation of many characters and their descendants, living in modern-day Japan.\"",
  "source_urls": [
   "https://kimetsu-no-yaiba.fandom.com/wiki/Kimetsu_no_Yaiba_(Manga)?oldid=197991",
   "https://kimetsu-no-yaiba.fandom.com/wiki/Chapter_205?oldid=197989"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "ufotable",
  "label": "Ufotable",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "koyoharu-gotouge",
  "label": "Koyoharu Gotouge",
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
export const SORT_BY_YEAR = ["ds-anime","ds-manga"];

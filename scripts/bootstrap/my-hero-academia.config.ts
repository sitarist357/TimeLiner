// My Hero Academia: Anime and manga are separate continuities (project rule: never merge anime and manga). Vigilantes shares each side's continuity because Wikipedia calls it "both
// Generated from research (w7/research-my-hero-academia.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'my-hero-academia', name: "My Hero Academia", short_name: "My Hero Academia", order: 113, enabled: true,
  accent: { primary: '#1E8C4E', secondary: '#E8B828' }, default_continuity: 'mha-anime', data_dir: 'my-hero-academia', last_verified: null,
  description: "Kōhei Horikoshi's superhero-school manga (2014-2024) and Bones' anime (2016-2025) with its bonus special, four original-story films and the prequel spin-off Vigilantes (manga and anime).", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "mha-anime",
  "universe": "my-hero-academia",
  "name": "My Hero Academia (anime)",
  "short_name": "My Hero Academia",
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
  "description": "The Bones TV anime (8 seasons, 170 episodes), the bonus special \"More\", the four theatrical films (original stories, placed where Wikipedia and the MHA Wiki put them) and the Vigilantes anime, which is a prequel set five years earlier. No calendar years: ordered only. Wikipedia: \"[Vigilantes] It is both a spin-off and a prequel to Kōhei Horikoshi's manga series My Hero Academia. … My Hero Academia: Vigilantes takes place five years before the events of the main series. [Two Heroes] the film's timeline was revealed to be taking place after the Final Exam story arc … It would also tie into the twentieth episode of the television series' third season.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=My_Hero_Academia:_Vigilantes&oldid=1387477476",
   "https://en.wikipedia.org/w/index.php?title=My_Hero_Academia:_Two_Heroes&oldid=1384860432",
   "https://en.wikipedia.org/w/index.php?title=My_Hero_Academia_(TV_series)&oldid=1388628159"
  ],
  "notes": ""
 },
 {
  "id": "mha-manga",
  "universe": "my-hero-academia",
  "name": "My Hero Academia (manga)",
  "short_name": "My Hero Academia",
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
  "description": "Kōhei Horikoshi's manga (chapters 1-431, 42 volumes) and the prequel spin-off manga Vigilantes. Kept apart from the anime (separate continuities by project rule). Ordered only. Wikipedia: \"The second spin-off manga, My Hero Academia: Vigilantes, is a prequel to the main series written by Hideyuki Furuhashi and illustrated by Betten Court, which ran from August 20, 2016, to May 28, 2022.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=My_Hero_Academia&oldid=1387347793"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "bones",
  "label": "Bones",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "bones-film",
  "label": "Bones Film",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "ko-hei-horikoshi",
  "label": "Ko Hei Horikoshi",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "hideyuki-furuhashi",
  "label": "Hideyuki Furuhashi",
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
  "id": "tv-japan",
  "label": "tv-japan",
  "kind": "broadcast",
  "note": ""
 },
 {
  "id": "jump-giga",
  "label": "Jump Giga",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["mha-anime","mha-manga"];

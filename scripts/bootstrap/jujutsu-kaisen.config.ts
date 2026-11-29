// Jujutsu Kaisen: Anime and manga are separate continuities (as for Naruto and One Piece). The film Jujutsu Kaisen 0 goes with the anime: Wikipedia says the staff "decided to exp
// Generated from research (w7/research-jujutsu-kaisen.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'jujutsu-kaisen', name: "Jujutsu Kaisen", short_name: "Jujutsu Kaisen", order: 121, enabled: true,
  accent: { primary: '#5B2A86', secondary: '#1F2937' }, default_continuity: 'jjk-anime', data_dir: 'jujutsu-kaisen', last_verified: null,
  description: "Gege Akutami's dark-fantasy manga about Yuji Itadori and the sorcerers of Jujutsu High: the prologue Jujutsu Kaisen 0, the main series, the 2086 sequel Modulo, and MAPPA's anime series and film.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "jjk-anime",
  "universe": "jujutsu-kaisen",
  "name": "Jujutsu Kaisen anime (TV series and film)",
  "short_name": "Jujutsu Kaisen anime",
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
  "description": "The MAPPA TV series and the prequel film Jujutsu Kaisen 0. Kept apart from the manga (anime and manga are separate continuities in TimeLiner, and the film adds scenes not in the manga). Set in 2017–2018, with a 2006–2007 flashback arc in season 2. Wikipedia: \"[TV series] a television series adaptation produced by MAPPA … A prequel film, Jujutsu Kaisen 0, premiered in Japanese theaters on December 24, 2021. [Film] The staff decided to expand the narrative from that of the original manga by adding new scenes focused on Yuta's mentor Satoru Gojo and the antagonist Suguru Geto.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Jujutsu_Kaisen&oldid=1387793665",
   "https://en.wikipedia.org/w/index.php?title=Jujutsu_Kaisen_0_(film)&oldid=1385807207"
  ],
  "notes": ""
 },
 {
  "id": "jjk-manga",
  "universe": "jujutsu-kaisen",
  "name": "Jujutsu Kaisen manga (Jujutsu Kaisen 0, Jujutsu Kaisen, Modulo)",
  "short_name": "Jujutsu Kaisen manga",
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
  "description": "Gege Akutami's manga: the prologue Jujutsu Kaisen 0 (2017), the main series (2018–2024) and the spin-off sequel Jujutsu Kaisen Modulo, set in 2086. Wikipedia: \"Jujutsu Kaisen is a sequel to Akutami's previous work, Tokyo Metropolitan Curse Technical School, which was retroactively titled Jujutsu Kaisen 0 … A short-term spin-off sequel manga series … titled Jujutsu Kaisen Modulo, ran in Weekly Shōnen Jump from September 2025 to March 2026.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Jujutsu_Kaisen&oldid=1387793665",
   "https://en.wikipedia.org/w/index.php?title=Jujutsu_Kaisen_Modulo&oldid=1387761188"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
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
  "id": "gege-akutami",
  "label": "Gege Akutami",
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
export const SORT_BY_YEAR = ["jjk-anime","jjk-manga"];

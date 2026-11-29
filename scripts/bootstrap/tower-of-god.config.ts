// Tower of God: Webtoon and anime are separate continuities (screen adaptation of the comic). The spin-off shares the webtoon's continuity because the Tower of God Wiki calls i
// Generated from research (w7/research-tower-of-god.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'tower-of-god', name: "Tower of God", short_name: "Tower of God", order: 133, enabled: true,
  accent: { primary: '#8B0000', secondary: '#2F1487' }, default_continuity: 'tog-webtoon', data_dir: 'tower-of-god', last_verified: null,
  description: "S.I.U.'s Naver webtoon about Twenty-Fifth Bam climbing the Tower (three seasons, 2010-2025), its 2025 spin-off Tower of God: Urek Mazino, and the Crunchyroll anime (2020, 2024).", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "tog-webtoon",
  "universe": "tower-of-god",
  "name": "Tower of God (webtoon)",
  "short_name": "Tower of God",
  "order": 1,
  "kind": "shared",
  "calendar": {
   "kind": "era",
   "before_label": "BB",
   "after_label": "AB",
   "has_year_zero": true,
   "label_position": "after",
   "pad": 0,
   "note": "Years counted from Bam's entry into the Tower (year 0). This reckoning is the Tower of God Wiki's own convention, not an in-story calendar: \"The reference timeline is 0, when Baam entered the Tower. The time before this will be notated with BB (before Baam) and after will be AB (after Baam).\" (Tower of God Wiki, Timeline). The offsets it uses come from the story."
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
  "description": "S.I.U.'s Naver webtoon in three seasons (Parts I-III) and the 2025 spin-off webtoon Tower of God: Urek Mazino, which tells Urek's earlier climb. Wikipedia: \"[series] Tower of God has been running weekly on Naver since 2010 and is currently comprised of three seasons, Part I, Part II and Part III. … Tower of God gained its first spin-off in 2025, after the conclusion of the third season. It tells the journey of Urek Mazino before and during his climb of the Tower.\"",
  "source_urls": [
   "https://towerofgod.fandom.com/wiki/Tower_of_God_(series)?oldid=179445",
   "https://towerofgod.fandom.com/wiki/Urek_Mazino_(spin-off)?oldid=182550",
   "https://en.wikipedia.org/w/index.php?title=Tower_of_God&oldid=1378030268"
  ],
  "notes": ""
 },
 {
  "id": "tog-anime",
  "universe": "tower-of-god",
  "name": "Tower of God (anime)",
  "short_name": "Tower of God",
  "order": 2,
  "kind": "shared",
  "calendar": {
   "kind": "era",
   "before_label": "BB",
   "after_label": "AB",
   "has_year_zero": true,
   "label_position": "after",
   "pad": 0,
   "note": "Years counted from Bam's entry into the Tower (year 0). This reckoning is the Tower of God Wiki's own convention, not an in-story calendar: \"The reference timeline is 0, when Baam entered the Tower. The time before this will be notated with BB (before Baam) and after will be AB (after Baam).\" (Tower of God Wiki, Timeline). The offsets it uses come from the story."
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
  "description": "The Crunchyroll co-produced TV anime: season 1 (Telecom Animation Film, 2020) adapting Part I, and season 2 (The Answer Studio, 2024) in two cours, Return of the Prince and Workshop Battle. Wikipedia: \"Tower of God got adapted into an anime series that ran from April 1, 2020 to June 24, 2020. Its first season contains 13 episodes and adapted Tower of God: Part 1. The second season ran from July 7th, 2024 to December 29th, 2024 and contains 26 episodes, adapting Tower of God: Part 2 - The Prince of Zahard and Tower of God: Part 2 - The Workshop Battle.\"",
  "source_urls": [
   "https://towerofgod.fandom.com/wiki/Tower_of_God_(series)?oldid=179445",
   "https://en.wikipedia.org/w/index.php?title=List_of_Tower_of_God_episodes&oldid=1373944665"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "siu",
  "label": "Siu",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "telecom-animation-film",
  "label": "Telecom Animation Film",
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
export const SORT_BY_YEAR = ["tog-webtoon","tog-anime"];

// Frieren: Beyond Journey's End: Two continuities: the manga and the anime adaptation are kept apart (project rule). The manga continuity also holds the announced Betsutan mini-series, which Wi
// Generated from research (w7/research-frieren.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'frieren', name: "Frieren: Beyond Journey's End", short_name: "Frieren", order: 189, enabled: true,
  accent: { primary: '#8FB8DE', secondary: '#D9A441' }, default_continuity: 'frieren-manga', data_dir: 'frieren', last_verified: null,
  description: "Kanehito Yamada and Tsukasa Abe's fantasy manga about the elf mage Frieren, who outlives her hero party and travels to understand them, and Madhouse's anime adaptation.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "frieren-manga",
  "universe": "frieren",
  "name": "Frieren (manga)",
  "short_name": "Frieren",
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
  "description": "Kanehito Yamada and Tsukasa Abe's manga in Weekly Shonen Sunday (since 2020), with the upcoming Betsutan mini-series set inside its first chapters. Wikipedia: \"[Wikipedia] Frieren: Beyond Journey's End debuted in Shogakukan's shonen manga magazine Weekly Shonen Sunday on April 28, 2020. … [Frieren Wiki, Timeline] \"Most events in the Era of Peace are marked in reference to how long they occurred after Himmel’s death.\" \"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Frieren&oldid=1388631295",
   "https://frieren.fandom.com/wiki/Timeline?oldid=41011"
  ],
  "notes": ""
 },
 {
  "id": "frieren-anime",
  "universe": "frieren",
  "name": "Frieren: Beyond Journey's End (anime)",
  "short_name": "Frieren: Beyond Journey's End",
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
  "description": "The Madhouse TV anime (season 1 in 2023-24, season 2 in 2026, season 3 announced), kept apart from the manga as an adaptation. Wikipedia: \"[Wikipedia, List of Frieren episodes] Frieren: Beyond Journey's End is an anime television series based on the manga series Frieren: Beyond Journey's End by Kanehito Yamada and Tsukasa Abe. It is produced by Madhouse and directed by Keiichirō Saitō.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=List_of_Frieren_episodes&oldid=1387445524",
   "https://en.wikipedia.org/w/index.php?title=Frieren&oldid=1388631295"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "kanehito-yamada",
  "label": "Kanehito Yamada",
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
 }
];
export const PLATFORMS: Platform[] = [
 {
  "id": "weekly-sho-nen-sunday",
  "label": "Weekly Shōnen Sunday",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["frieren-manga","frieren-anime"];

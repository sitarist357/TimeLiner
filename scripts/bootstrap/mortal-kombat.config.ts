// Mortal Kombat: The Wikipedia franchise article lists separate chronologies: "Original continuity", "Crossover continuity", "Reboot continuity", "Second reboot continuity", "Sh
// Generated from research (w7/research-mortal-kombat.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'mortal-kombat', name: "Mortal Kombat", short_name: "Mortal Kombat", order: 266, enabled: true,
  accent: { primary: '#C8102E', secondary: '#1A1A1A' }, default_continuity: 'mk-original', data_dir: 'mortal-kombat', last_verified: null,
  description: "Midway and NetherRealm's fighting-game series, with its three game timelines (original, 2011 reboot, New Era), spin-offs, the live-action films and the Legends animated films.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "mk-original",
  "universe": "mortal-kombat",
  "name": "Mortal Kombat (original game timeline)",
  "short_name": "Mortal Kombat",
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
  "description": "The original games from Mythologies: Sub-Zero and Special Forces through Mortal Kombat 1-4, Deadly Alliance, Deception and Armageddon. Wikipedia: \"[Mortal Kombat story chronology, Original continuity, in order] Special Forces | Mythologies: Sub-Zero | Mortal Kombat | Mortal Kombat II | Mortal Kombat 3 | Mortal Kombat 4 | Deadly Alliance | Deception | Armageddon.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Mortal_Kombat&oldid=1388499002"
  ],
  "notes": ""
 },
 {
  "id": "mk-reboot-2011",
  "universe": "mortal-kombat",
  "name": "Mortal Kombat (2011 reboot timeline)",
  "short_name": "Mortal Kombat",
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
  "description": "The 2011 soft reboot: Mortal Kombat (2011), Mortal Kombat X, Mortal Kombat 11 and its Aftermath expansion. Wikipedia: \"In the 2011 Mortal Kombat soft reboot, the battle of Armageddon culminated in only two survivors: Shao Kahn and Raiden. ... His attempts to alter history mean that events play out differently to the original series. [Reboot continuity] Mortal Kombat (2011) | Mortal Kombat X | Mortal Kombat 11.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Mortal_Kombat&oldid=1388499002"
  ],
  "notes": ""
 },
 {
  "id": "mk-new-era",
  "universe": "mortal-kombat",
  "name": "Mortal Kombat (New Era, Mortal Kombat 1)",
  "short_name": "Mortal Kombat",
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
  "description": "The second reboot: Liu Kang's New Era timeline in Mortal Kombat 1 and its Khaos Reigns expansion. Wikipedia: \"Mortal Kombat 1, the second reboot on the series' timeline, sees Lord Liu Kang has created his New Era and strives to maintain peace between all the realms. [table] Second reboot continuity: Mortal Kombat 1.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Mortal_Kombat&oldid=1388499002",
   "https://en.wikipedia.org/w/index.php?title=Mortal_Kombat_1&oldid=1388096746"
  ],
  "notes": ""
 },
 {
  "id": "mk-vs-dc",
  "universe": "mortal-kombat",
  "name": "Mortal Kombat vs. DC Universe (crossover)",
  "short_name": "Mortal Kombat vs. DC Universe",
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
  "description": "The crossover game, which has its own continuity. Wikipedia: \"The crossover Mortal Kombat vs. DC Universe does not share continuity with the other games. ... Eighth main game. A non-canonical crossover set in an alternate timeline between Mortal Kombat II and Mortal Kombat 3.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Mortal_Kombat&oldid=1388499002"
  ],
  "notes": ""
 },
 {
  "id": "mk-shaolin-monks",
  "universe": "mortal-kombat",
  "name": "Mortal Kombat: Shaolin Monks",
  "short_name": "Mortal Kombat: Shaolin Monks",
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
  "description": "The Liu Kang and Kung Lao action-adventure retelling of Mortal Kombat II. Wikipedia: \"[table] Shaolin Monks continuity. ... Third of four spin-off games. An action-adventure beat 'em up video game starring Liu Kang and Kung Lao, set in an alternate timeline between Mortal Kombat and Mortal Kombat II.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Mortal_Kombat&oldid=1388499002",
   "https://en.wikipedia.org/w/index.php?title=Mortal_Kombat:_Shaolin_Monks&oldid=1386179455"
  ],
  "notes": ""
 },
 {
  "id": "mk-onslaught",
  "universe": "mortal-kombat",
  "name": "Mortal Kombat: Onslaught (mobile)",
  "short_name": "Mortal Kombat: Onslaught",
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
  "description": "The 2023 mobile RPG, shut down in 2024. Wikipedia: \"[table] Onslaught continuity. ... Set in an alternate timeline between Mortal Kombat X and Mortal Kombat 11. Shut down and rendered inaccessible in October 2024.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Mortal_Kombat&oldid=1388499002",
   "https://en.wikipedia.org/w/index.php?title=Mortal_Kombat:_Onslaught&oldid=1372448793"
  ],
  "notes": ""
 },
 {
  "id": "mk-films-1990s",
  "universe": "mortal-kombat",
  "name": "Mortal Kombat (1995 and 1997 films)",
  "short_name": "Mortal Kombat",
  "order": 7,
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
  "description": "The 1995 film and its direct sequel Annihilation. Wikipedia: \"[Annihilation] It is the second installment in the Mortal Kombat film series and a sequel to the 1995 film. [2021 film] The film serves as a reboot and is the third installment in the Mortal Kombat film series.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Mortal_Kombat_Annihilation&oldid=1387421010",
   "https://en.wikipedia.org/w/index.php?title=Mortal_Kombat_(2021_film)&oldid=1388431033"
  ],
  "notes": ""
 },
 {
  "id": "mk-films-2021",
  "universe": "mortal-kombat",
  "name": "Mortal Kombat (2021 reboot film and sequel)",
  "short_name": "Mortal Kombat",
  "order": 8,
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
  "description": "The 2021 reboot film and its 2026 sequel. Wikipedia: \"[2021] The film serves as a reboot and is the third installment in the Mortal Kombat film series. [2026] It is the sequel to Mortal Kombat (2021) and is the fourth installment in the Mortal Kombat film series.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Mortal_Kombat_(2021_film)&oldid=1388431033",
   "https://en.wikipedia.org/w/index.php?title=Mortal_Kombat_II_(film)&oldid=1387492214"
  ],
  "notes": ""
 },
 {
  "id": "mk-legends",
  "universe": "mortal-kombat",
  "name": "Mortal Kombat Legends (animated films)",
  "short_name": "Mortal Kombat Legends",
  "order": 9,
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
  "description": "The Warner Bros. Animation adult animated film series. Wikipedia: \"[Battle of the Realms] a direct sequel to Mortal Kombat Legends: Scorpion's Revenge (2020). [Snow Blind] a standalone sequel to Mortal Kombat Legends: Battle of the Realms (2021). A prequel, Mortal Kombat Legends: Cage Match, was released in 2023.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Mortal_Kombat_Legends:_Battle_of_the_Realms&oldid=1354705451",
   "https://en.wikipedia.org/w/index.php?title=Mortal_Kombat_Legends:_Snow_Blind&oldid=1354705567"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "midway",
  "label": "Midway",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "netherrealm-studios",
  "label": "Netherrealm Studios",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "midway-studios-los-angeles",
  "label": "Midway Studios Los Angeles",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "threshold-entertainment",
  "label": "Threshold Entertainment",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "new-line-cinema",
  "label": "New Line Cinema",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "warner-bros-animation",
  "label": "Warner Bros. Animation",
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
export const SORT_BY_YEAR = ["mk-original","mk-reboot-2011","mk-new-era","mk-vs-dc","mk-shaolin-monks","mk-onslaught","mk-films-1990s","mk-films-2021","mk-legends"];

// Devil May Cry: Main games: one timeline, ordered 3, 1, 2, 4, 5 (Wikipedia: "Although the series' timeline had placed Devil May Cry 4 before Devil May Cry 2, it was retconned w
// Generated from research (w7/research-devil-may-cry.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'devil-may-cry', name: "Devil May Cry", short_name: "Devil May Cry", order: 239, enabled: true,
  accent: { primary: '#D7263D', secondary: '#1A1A1A' }, default_continuity: 'dmc-main', data_dir: 'devil-may-cry', last_verified: null,
  description: "Capcom's stylish action series about demon hunter Dante, with DmC: Devil May Cry as a separate reboot and the 2025 Netflix animated series.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "dmc-main",
  "universe": "devil-may-cry",
  "name": "Devil May Cry (main game timeline)",
  "short_name": "Devil May Cry",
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
  "description": "The mainline games in story order: 3, 1, 2, 4, 5. Wikipedia: \"[Wikipedia, franchise] Although the series' timeline had placed Devil May Cry 4 before Devil May Cry 2, it was retconned with the release of Devil May Cry 5. [Devil May Cry 3] The game is a prequel to the original Devil May Cry, featuring a younger Dante. [Devil May Cry 2] In terms of chronological order, the game's events are set after Devil May Cry and Devil May Cry: The Animated Series and prio\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Devil_May_Cry&oldid=1384906761",
   "https://en.wikipedia.org/w/index.php?title=Devil_May_Cry_3:_Dante's_Awakening&oldid=1380429731",
   "https://en.wikipedia.org/w/index.php?title=Devil_May_Cry_2&oldid=1369077217",
   "https://devilmaycry.fandom.com/wiki/Devil_May_Cry_4?oldid=137774"
  ],
  "notes": ""
 },
 {
  "id": "dmc-reboot",
  "universe": "devil-may-cry",
  "name": "DmC: Devil May Cry (reboot)",
  "short_name": "DmC: Devil May Cry",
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
  "description": "Ninja Theory's 2013 reboot, set in an alternate universe. Wikipedia: \"DmC: Devil May Cry, developed by Ninja Theory, is not part of the timeline and takes place in an alternate universe from the main series. [DmC article] The game's story takes place in a separate continuity from previous Devil May Cry games.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Devil_May_Cry&oldid=1384906761",
   "https://en.wikipedia.org/w/index.php?title=DmC:_Devil_May_Cry&oldid=1387463849"
  ],
  "notes": ""
 },
 {
  "id": "dmc-netflix",
  "universe": "devil-may-cry",
  "name": "Devil May Cry (Netflix animated series)",
  "short_name": "Devil May Cry",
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
  "description": "Adi Shankar's 2025 Netflix series, placed in an alternate timeline to the games. Wikipedia: \"[Devil May Cry Wiki, Netflix series] The events of the series were deliberately placed in an alternate timeline to the original games, as showrunner Adi Shankar admitted he wanted to focus more on \"the essence of the characters than the essence of the original games.\"\"",
  "source_urls": [
   "https://devilmaycry.fandom.com/wiki/Devil_May_Cry_(Netflix)?oldid=137914",
   "https://en.wikipedia.org/w/index.php?title=Devil_May_Cry_(TV_series)&oldid=1387203799"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "capcom-production-studio-1",
  "label": "Capcom Production Studio 1",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "capcom-production-studio-4",
  "label": "Capcom Production Studio 4",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "capcom",
  "label": "Capcom",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "ninja-theory",
  "label": "Ninja Theory",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "studio-mir",
  "label": "Studio Mir",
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
export const SORT_BY_YEAR = ["dmc-main","dmc-reboot","dmc-netflix"];

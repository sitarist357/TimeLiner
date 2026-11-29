// The Elder Scrolls: One continuity: UESP's Lore:History lists the games, expansions, ESO and the Keyes novels in a single table of in-world dates (Tamriel's own era calendar, 1E-4E
// Generated from research (w7/research-the-elder-scrolls.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'the-elder-scrolls', name: "The Elder Scrolls", short_name: "Elder Scrolls", order: 195, enabled: true,
  accent: { primary: '#C9A227', secondary: '#2B2D31' }, default_continuity: 'tes-main', data_dir: 'the-elder-scrolls', last_verified: null,
  description: "Bethesda's Tamriel RPG series from Arena (3E 389) to Skyrim (4E 201) and The Elder Scrolls Online (2E 582), with its expansions, spin-offs and Greg Keyes' novels.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "tes-main",
  "universe": "the-elder-scrolls",
  "name": "The Elder Scrolls (games and novels)",
  "short_name": "The Elder Scrolls",
  "order": 1,
  "kind": "shared",
  "calendar": {
   "kind": "ages",
   "ages": [
    {
     "label": "1E",
     "name": "First Era",
     "length": 2920
    },
    {
     "label": "2E",
     "name": "Second Era",
     "length": 896
    },
    {
     "label": "3E",
     "name": "Third Era",
     "length": 433
    },
    {
     "label": "4E",
     "name": "Fourth Era",
     "length": null
    }
   ],
   "note": "Years count within each era (\"3E 433\"). UESP, Lore:History: First Era \"1E 0 - 1E 2920\", Second \"2E 1 - 2E 896\", Third \"3E 0 - 3E 433\", Fourth \"4E 1 - Ongoing\". UESP, Lore:Calendar: \"The First and Third Eras are numbered from year zero, while the Second and Fourth begin with year one.\" So the lengths are 2921 (years 0-2920), 896 and 434 (years 0-433). The Merethic Era is counted backwards and is not used. In this file each unit's `year` is the year inside its era and `era` is the era label. In TimeLiner each era is counted from year 1 (1E 1–2920, 3E 1–433): no title is set in a year 0."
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
  "description": "The games, the ESO Chapters and the Keyes novels, dated on the Tamrielic era calendar. Wikipedia: \"UESP, Lore:History, \"Events\": \"All entries in The Elder Scrolls series depict an Event in the world's history, preceded by Prophecy ... The following is a list of each entry's in-world date\" - the table lists games and the two novels together, with era dates (3E 427 Morrowind, 3E 433 Oblivion, 4E 201 Skyrim).\"",
  "source_urls": [
   "https://en.uesp.net/w/index.php?title=Lore:History&oldid=3606407",
   "https://en.uesp.net/w/index.php?title=Lore:Calendar&oldid=3660506",
   "https://en.wikipedia.org/w/index.php?title=The_Elder_Scrolls&oldid=1387360094"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "bethesda-softworks",
  "label": "Bethesda Softworks",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "bethesda-game-studios",
  "label": "Bethesda Game Studios",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "virtuos",
  "label": "Virtuos",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "dire-wolf-digital",
  "label": "Dire Wolf Digital",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "zenimax-online-studios",
  "label": "Zenimax Online Studios",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "greg-keyes",
  "label": "Greg Keyes",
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
export const SORT_BY_YEAR = ["tes-main"];

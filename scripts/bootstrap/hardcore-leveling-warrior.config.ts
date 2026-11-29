// Hardcore Leveling Warrior: X Ash shares the main continuity because the Hardcore Leveling Warrior Wiki says: "It is a prequel series to the Hardcore Leveling Warrior webtoon created by Ki
// Generated from research (w7/research-hardcore-leveling-warrior.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'hardcore-leveling-warrior', name: "Hardcore Leveling Warrior", short_name: "HLW", order: 124, enabled: true,
  accent: { primary: '#1E6FD9', secondary: '#F2B705' }, default_continuity: 'hlw-main', data_dir: 'hardcore-leveling-warrior', last_verified: null,
  description: "Kim Sehoon's Naver webtoon about Gong Won-ho, the top-ranked player of the dream game Lucid Adventure, knocked back to level 1: seasons 1–3 (2016–), the prequel X Ash (2021–) and the 2020 World of Tanks brand webtoon Hardcore Leveling Tank.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "hlw-main",
  "universe": "hardcore-leveling-warrior",
  "name": "Hardcore Leveling Warrior (Lucid Adventure)",
  "short_name": "Hardcore Leveling Warrior",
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
  "description": "Kim Sehoon's Naver webtoon in three seasons (2016–) and its prequel X Ash (2021–), all set in the world of the dream-accessed game Lucid Adventure. No calendar years in any source: ordered only. Wikipedia: \"It is a prequel series to the Hardcore Leveling Warrior webtoon created by Kim Sehoon. It is set in the world of Lucid Adventure, about a 1000 years in Lucid Adventure's lore before the players from the Harcore Leveling Warrior webtoon first logged in to Lucid Adventure.\"",
  "source_urls": [
   "https://hardcorelevelingwarrior.fandom.com/wiki/X_Ash?oldid=72333",
   "https://hardcorelevelingwarrior.fandom.com/wiki/Hardcore_Leveling_Warrior_(Webtoon)?oldid=77107"
  ],
  "notes": ""
 },
 {
  "id": "hlw-tank",
  "universe": "hardcore-leveling-warrior",
  "name": "Hardcore Leveling Tank – World of Tanks",
  "short_name": "Hardcore Leveling Tank – World of Tanks",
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
  "description": "Kim Sehoon's 8-chapter World of Tanks brand webtoon (2020): an alternative story with the Hardcore Leveling Warrior cast that branches off the main story during the Combat Tournament. Ordered only. Wikipedia: \"The story takes place in a separate universe from the main story, and splits off around Episode 50 diverting from there.\"",
  "source_urls": [
   "https://hardcorelevelingwarrior.fandom.com/wiki/Hardcore_Leveling_Tank?oldid=68384"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "studio-hohoee",
  "label": "Studio Hohoee",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "kim-sehoon",
  "label": "Kim Sehoon",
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
  "id": "naver-webtoon",
  "label": "naver-webtoon",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["hlw-main","hlw-tank"];

// The World After the Fall: The user asked for "world after the end"; this is The World After the Fall (멸망 이후의 세계) by Sing-Shong, the series with a web novel and a webtoon (Wikipedia: "The
// Generated from research (w7/research-the-world-after-the-fall.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'the-world-after-the-fall', name: "The World After the Fall", short_name: "World After the Fall", order: 137, enabled: true,
  accent: { primary: '#8B1E1E', secondary: '#1A1A1A' }, default_continuity: 'twaf-webtoon', data_dir: 'the-world-after-the-fall', last_verified: null,
  description: "Sing-Shong's Korean web novel 멸망 이후의 세계 (The World After the Fall), about Jaehwan, who refuses to regress after clearing the Tower of Nightmares, and its Redice Studio webtoon on Naver Webtoon.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "twaf-novel",
  "universe": "the-world-after-the-fall",
  "name": "The World After the Fall (original web novel)",
  "short_name": "The World After the Fall",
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
  "description": "Sing-Shong's original web novel, the fan wiki's \"First Edition\". Wikipedia: \"The The World After the Fall was presumably released in 2016-2017. … It is a post-apocalyptic fantasy webnovel, written by the Korean author duo known as 싱숑, or Sing-Shong\"",
  "source_urls": [
   "https://the-world-after-the-fall.fandom.com/wiki/The_World_After_the_Fall_Webnovel?oldid=581",
   "https://the-world-after-the-fall.fandom.com/wiki/The_World_After_the_Fall_Wiki?oldid=1883"
  ],
  "notes": ""
 },
 {
  "id": "twaf-novel-revised",
  "universe": "the-world-after-the-fall",
  "name": "The World After the Fall (revised web novel)",
  "short_name": "The World After the Fall",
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
  "description": "The 2022 revised edition on Munpia (\"[개정판] 멸망 이후의 세계\", 266 chapters). Wikipedia: \"[개정판] 멸망 이후의 세계 … 총 266화. 완결.\"",
  "source_urls": [
   "https://www.munpia.com/novel/detail/303365",
   "https://en.wikipedia.org/w/index.php?title=The_World_After_the_Fall&oldid=1368867135"
  ],
  "notes": ""
 },
 {
  "id": "twaf-webtoon",
  "universe": "the-world-after-the-fall",
  "name": "The World After the Fall (webtoon)",
  "short_name": "The World After the Fall",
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
  "description": "The Redice Studio webtoon on Naver Webtoon / WEBTOON (2022–). Wikipedia: \"A webtoon adaptation of The World After the Fall was first serialized in Webtoon on February 7, 2022.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_World_After_the_Fall&oldid=1368867135",
   "https://the-world-after-the-fall.fandom.com/wiki/The_World_After_the_Fall_Manhwa?oldid=582"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "sing-shong",
  "label": "Sing Shong",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "redice-studio",
  "label": "Redice Studio",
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
export const SORT_BY_YEAR = ["twaf-novel","twaf-novel-revised","twaf-webtoon"];

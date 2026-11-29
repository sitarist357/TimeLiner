// Blue Lock: Manga, anime, the Episode Nagi spin-off (manga and its film) and the live-action film are separate continuities (adaptations are not merged); the Nagi film adap
// Generated from research (w7/research-blue-lock.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'blue-lock', name: "Blue Lock", short_name: "Blue Lock", order: 230, enabled: true,
  accent: { primary: '#1565C0', secondary: '#0B1F3A' }, default_continuity: 'bl-manga', data_dir: 'blue-lock', last_verified: null,
  description: "Muneyuki Kaneshiro and Yusuke Nomura's football survival manga, the Eight Bit anime, the Episode Nagi spin-off and the 2026 live-action film.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "bl-manga",
  "universe": "blue-lock",
  "name": "Blue Lock (manga)",
  "short_name": "Blue Lock",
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
  "description": "Muneyuki Kaneshiro and Yusuke Nomura's football manga, set in 2018-2019 after Japan's 2018 World Cup loss. Wikipedia: \"Wikipedia (Blue Lock): \"The Japan national team finished 16th in the 2018 FIFA World Cup.\" Blue Lock Wiki (Blue Lock Project): \"The project began on November 20, 2018.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Blue_Lock&oldid=1387103153",
   "https://bluelock.fandom.com/wiki/Blue_Lock_Project?oldid=54502"
  ],
  "notes": ""
 },
 {
  "id": "bl-anime",
  "universe": "blue-lock",
  "name": "Blue Lock (anime)",
  "short_name": "Blue Lock",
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
  "description": "Eight Bit's TV seasons 1 (2022) and 2, vs. U-20 Japan (2024). Wikipedia: \"Wikipedia: \"The series' first season ran for 24 episodes from October 9, 2022, to March 26, 2023\"; second season \"vs. U-20 Japan\".\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Blue_Lock&oldid=1387103153",
   "https://en.wikipedia.org/w/index.php?title=List_of_Blue_Lock_episodes&oldid=1384090504"
  ],
  "notes": ""
 },
 {
  "id": "bl-nagi",
  "universe": "blue-lock",
  "name": "Blue Lock: Episode Nagi",
  "short_name": "Blue Lock: Episode Nagi",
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
  "description": "The Seishiro Nagi spin-off manga and its film, retelling the first selections from Nagi's side. Wikipedia: \"Wikipedia: \"A spin-off manga focusing on Seishiro Nagi, titled Blue Lock: Episode Nagi, was serialized ... from June 9, 2022, to July 9, 2025.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Blue_Lock&oldid=1387103153",
   "https://bluelock.fandom.com/wiki/Story_Arcs_(Episode_Nagi)?oldid=47725"
  ],
  "notes": ""
 },
 {
  "id": "bl-live-action",
  "universe": "blue-lock",
  "name": "Blue Lock (live-action film)",
  "short_name": "Blue Lock",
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
  "description": "The 2026 live-action film adaptation, its own continuity. Wikipedia: \"Wikipedia: \"A live-action film adaptation premiered in Japan in August 2026.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Blue_Lock&oldid=1387103153"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "muneyuki-kaneshiro",
  "label": "Muneyuki Kaneshiro",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "eight-bit",
  "label": "Eight Bit",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "credeus",
  "label": "Credeus",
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
  "id": "weekly-sho-nen-magazine",
  "label": "Weekly Shōnen Magazine",
  "kind": "broadcast",
  "note": ""
 },
 {
  "id": "bessatsu-sho-nen-magazine",
  "label": "Bessatsu Shōnen Magazine",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["bl-manga","bl-anime","bl-nagi","bl-live-action"];

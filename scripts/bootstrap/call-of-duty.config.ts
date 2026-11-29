// Call of Duty: The split follows the Call of Duty Wiki "Timeline" portal, which keeps a separate timeline for each sub-series: "World War 2 Timeline" (Call of Duty, United Off
// Generated from research (w7/research-call-of-duty.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'call-of-duty', name: "Call of Duty", short_name: "Call of Duty", order: 106, enabled: true,
  accent: { primary: '#C9A227', secondary: '#4B5320' }, default_continuity: 'cod-black-ops', data_dir: 'call-of-duty', last_verified: null,
  description: "Activision's first-person shooter series: World War II campaigns, the Modern Warfare and Black Ops sagas, and the stand-alone future wars of Ghosts, Advanced Warfare and Infinite Warfare.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "cod-ww2",
  "universe": "call-of-duty",
  "name": "World War II games",
  "short_name": "World War II games",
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
  "description": "The stand-alone World War II campaigns from Call of Duty (2003) to WWII (2017), which the Call of Duty Wiki groups as its \"World War 2 Timeline\". Each game tells its own story; the shared calendar is the real war. Wikipedia: \"World War 2 Timeline: A timeline of events in the \"World War 2 Timeline\". It features events from Call of Duty series from January 1st, 1897 until September 2nd, 1945 from the games Call of Duty, Call of Duty: United Offensive, Call of Duty: Finest Hour, Call of Duty 2, Call of Duty 2: Big Red One, Call of Duty 3, Call of Duty: Roads to Victory, Call of Duty: World at War: Final Fronts, Call of Du\"",
  "source_urls": [
   "https://callofduty.fandom.com/wiki/Portal%3ATimeline?oldid=3039113",
   "https://callofduty.fandom.com/wiki/Portal%3ATimeline/WW2?oldid=2978279"
  ],
  "notes": ""
 },
 {
  "id": "cod-vanguard",
  "universe": "call-of-duty",
  "name": "Vanguard",
  "short_name": "Vanguard",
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
  "description": "Call of Duty: Vanguard (2021), which the Call of Duty Wiki gives its own \"Vanguard Timeline\". Wikipedia: \"A timeline of events in the \"Vanguard Universe.\" It features events from October 21st, 1900 until May, 1945 from the Call of Duty series from the game Call of Duty: Vanguard.\"",
  "source_urls": [
   "https://callofduty.fandom.com/wiki/Portal%3ATimeline?oldid=3039113",
   "https://callofduty.fandom.com/wiki/Portal%3ATimeline/Vanguard?oldid=2812942"
  ],
  "notes": ""
 },
 {
  "id": "cod-mw",
  "universe": "call-of-duty",
  "name": "Modern Warfare (original trilogy)",
  "short_name": "Modern Warfare",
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
  "description": "Call of Duty 4: Modern Warfare (2007), Modern Warfare 2 (2009) and Modern Warfare 3 (2011). Wikipedia: \"A timeline of events in the \"Modern Warfare universe\". It features events from the Call of Duty series from October 25th, 1917 until January 21st, 2017 from the games Call of Duty 4: Modern Warfare (Remastered), Call of Duty: Modern Warfare 2, and Call of Duty: Modern Warfare 3.\"",
  "source_urls": [
   "https://callofduty.fandom.com/wiki/Portal%3ATimeline?oldid=3039113",
   "https://callofduty.fandom.com/wiki/Portal%3ATimeline/MW?oldid=2961107"
  ],
  "notes": ""
 },
 {
  "id": "cod-mw-reboot",
  "universe": "call-of-duty",
  "name": "Modern Warfare (reboot)",
  "short_name": "Modern Warfare",
  "order": 4,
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
  "description": "The rebooted Modern Warfare series: Modern Warfare (2019), II (2022), III (2023) and 4 (2026). Wikipedia: \"A timeline of events in the \"Modern Warfare Reboot Universe\". It features events from the Call of Duty series from the 1970s until October 20th, 2026 from the game Call of Duty: Modern Warfare, Call of Duty: Modern Warfare II, Call of Duty: Warzone 2.0, Call of Duty: Modern Warfare III and Call of Duty: Modern Warfare 4. [Wikipedia:] Call of Duty: Modern Warfare is the sixteenth entry in the Call \"",
  "source_urls": [
   "https://callofduty.fandom.com/wiki/Portal%3ATimeline?oldid=3039113",
   "https://callofduty.fandom.com/wiki/Portal%3ATimeline/MW2019?oldid=3040847",
   "https://en.wikipedia.org/w/index.php?title=Call_of_Duty&oldid=1388420079"
  ],
  "notes": ""
 },
 {
  "id": "cod-black-ops",
  "universe": "call-of-duty",
  "name": "Black Ops (with World at War)",
  "short_name": "Black Ops",
  "order": 5,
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
  "description": "World at War (2008) and the Black Ops games, including Declassified, Black Ops Cold War, Black Ops 6 and Black Ops 7. Wikipedia: \"A timeline of events in the \"Black Ops Timeline\". It features events from Call of Duty series from 1894 until 2070 from the games Call of Duty: World at War, Call of Duty: Black Ops, Call of Duty: Black Ops: Declassified, Call of Duty: Black Ops II, Call of Duty: Black Ops III, Call of Duty: Black Ops 4, Call of Duty: Black Ops Cold War, Call of Duty: Black Ops 6 and Call of Duty: Black Ops 7. [Wi\"",
  "source_urls": [
   "https://callofduty.fandom.com/wiki/Portal%3ATimeline?oldid=3039113",
   "https://callofduty.fandom.com/wiki/Portal%3ATimeline/BO?oldid=3020856",
   "https://en.wikipedia.org/w/index.php?title=Call_of_Duty%3A_World_at_War&oldid=1386309765"
  ],
  "notes": ""
 },
 {
  "id": "cod-ghosts",
  "universe": "call-of-duty",
  "name": "Ghosts",
  "short_name": "Ghosts",
  "order": 6,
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
  "description": "Call of Duty: Ghosts (2013). Wikipedia: \"A timeline of events in the \"Ghosts universe\". It features events from the Call of Duty series from March 6th, 1974 until July 5th, 2027 from Call of Duty: Ghosts.\"",
  "source_urls": [
   "https://callofduty.fandom.com/wiki/Portal%3ATimeline?oldid=3039113",
   "https://callofduty.fandom.com/wiki/Portal%3ATimeline/Ghosts?oldid=3007926"
  ],
  "notes": ""
 },
 {
  "id": "cod-aw",
  "universe": "call-of-duty",
  "name": "Advanced Warfare",
  "short_name": "Advanced Warfare",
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
  "description": "Call of Duty: Advanced Warfare (2014). Wikipedia: \"A timeline of events in the \"Advanced Warfare universe\". It features events from the Call of Duty series from 1994 until January 8th, 2061 from Call of Duty: Advanced Warfare.\"",
  "source_urls": [
   "https://callofduty.fandom.com/wiki/Portal%3ATimeline?oldid=3039113",
   "https://callofduty.fandom.com/wiki/Portal%3ATimeline/AW?oldid=2894066"
  ],
  "notes": ""
 },
 {
  "id": "cod-iw",
  "universe": "call-of-duty",
  "name": "Infinite Warfare",
  "short_name": "Infinite Warfare",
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
  "description": "Call of Duty: Infinite Warfare (2016), set in the distant future. Wikipedia: \"A timeline of events of the \"Infinite Warfare universe\". It features events from the Call of Duty series from December 17th, 1903 until May 8th, 31 ASW from Call of Duty: Infinite Warfare.\"",
  "source_urls": [
   "https://callofduty.fandom.com/wiki/Portal%3ATimeline?oldid=3039113",
   "https://callofduty.fandom.com/wiki/Portal%3ATimeline/IW?oldid=2822554"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "infinity-ward",
  "label": "Infinity Ward",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "gray-matter-studios",
  "label": "Gray Matter Studios",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "spark-unlimited",
  "label": "Spark Unlimited",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "treyarch",
  "label": "Treyarch",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "amaze-entertainment",
  "label": "Amaze Entertainment",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "rebellion-developments",
  "label": "Rebellion Developments",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "sledgehammer-games",
  "label": "Sledgehammer Games",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "nstigate-games",
  "label": "Nstigate Games",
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
export const SORT_BY_YEAR = ["cod-ww2","cod-vanguard","cod-mw","cod-mw-reboot","cod-black-ops","cod-ghosts","cod-aw","cod-iw"];

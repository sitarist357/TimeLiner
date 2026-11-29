// Diablo seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "diablo",
  "title": "Diablo",
  "type": "video-game",
  "wiki": "Diablo (video game)",
  "continuity": "diablo-main",
  "studio": "blizzard-north",
  "platform": "windows",
  "chars": [],
  "notes": "Includes the expansion Hellfire as its own unit (Wikipedia article: Diablo: Hellfire, revision 1375160926). The Diablo Wiki timeline cites the Hellfire manual only for a detail about the Seekers of the Light and gives the expansion no year, so it stays relative.",
  "units": [
   {
    "key": "game",
    "rank": 1,
    "label": "Diablo",
    "iu": {
     "y": 1258,
     "label": "1258 AK",
     "precision": "year",
     "confidence": "stated",
     "note": "[Diablo Wiki, Timeline] ==The Darkening of Tristram== Main article: Diablo I ===1258=== One of the Bleaked Years. … Archbishop Lazarus kidnaps Leoric's youngest son, Prince Albrecht, to be used as a vessel for Diablo himself. The Diablo Wiki says it follows the latest official timeline and notes contradictions: \"A timeline for the series was posted on Blizzard's Diablo III page, its dates ranging from 964 to 1265. This was later taken down. With the release of Book of Tyrael, the timeline was finally solidified.\" The Darkening of Tristram section carries a single year heading, 1258, so the game is dated to that year; the section after it starts at 1264.",
     "src": [
      "https://diablo.fandom.com/wiki/Timeline?oldid=273091"
     ]
    },
    "rel": {
     "date": "1997-01",
     "end": null,
     "src": "Diablo (video game)",
     "note": "Wikipedia: It was scheduled for release in January 1997 by Blizzard and was widely available by January 6, 1997, but had started shipping to retailers in December 1996"
    }
   },
   {
    "key": "hellfire",
    "rank": 2,
    "label": "Hellfire",
    "iu": {
     "label": "After Diablo (no year given)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Wikipedia] Hellfire, often called Diablo: Hellfire, is an expansion pack for the video game Diablo, developed by Synergistic Software, a Sierra division, and published by Sierra On-Line in 1997. The Diablo Wiki timeline gives the expansion no year, so none is given here.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Diablo:_Hellfire&oldid=1375160926"
     ]
    },
    "rel": {
     "date": "1997-11",
     "end": null,
     "src": "Diablo (video game)",
     "note": "Wikipedia: An expansion pack, Diablo: Hellfire, was released in November 1997 by Synergistic Software."
    }
   }
  ]
 },
 {
  "id": "diablo-ii",
  "title": "Diablo II",
  "type": "video-game",
  "wiki": "Diablo II",
  "continuity": "diablo-main",
  "studio": "blizzard-north",
  "platform": "windows",
  "chars": [],
  "notes": "Includes the expansion Lord of Destruction as its own unit (Wikipedia article: Diablo II: Lord of Destruction, revision 1376616397).",
  "links": [
   {
    "to": "diablo",
    "kind": "sequel",
    "note": "Wikipedia: \"Diablo II takes place after the end of the previous game, Diablo, in the world of Sanctuary.\""
   }
  ],
  "units": [
   {
    "key": "base",
    "rank": 3,
    "label": "Diablo II",
    "iu": {
     "y": 1264,
     "label": "1264 AK",
     "precision": "year",
     "confidence": "stated",
     "note": "[Diablo Wiki, Timeline] ==The Reunion of the Three== ===1264=== Main article: Diablo II … A group of heroes begins a quest to defeat Diablo and his brothers. The Diablo Wiki says it follows the latest official timeline and notes contradictions: \"A timeline for the series was posted on Blizzard's Diablo III page, its dates ranging from 964 to 1265. This was later taken down. With the release of Book of Tyrael, the timeline was finally solidified.\" ",
     "src": [
      "https://diablo.fandom.com/wiki/Timeline?oldid=273091"
     ]
    },
    "rel": {
     "date": "2000",
     "end": null,
     "src": "Diablo II",
     "note": "Wikipedia: Diablo II is a 2000 action role-playing game developed by Blizzard North"
    }
   },
   {
    "key": "lod",
    "rank": 4,
    "label": "Lord of Destruction",
    "iu": {
     "y": 1265,
     "label": "1265 AK",
     "precision": "year",
     "confidence": "stated",
     "note": "[Diablo Wiki, Timeline] ===1265=== Main article: Diablo II: Lord of Destruction The Diablo Wiki says it follows the latest official timeline and notes contradictions: \"A timeline for the series was posted on Blizzard's Diablo III page, its dates ranging from 964 to 1265. This was later taken down. With the release of Book of Tyrael, the timeline was finally solidified.\" ",
     "src": [
      "https://diablo.fandom.com/wiki/Timeline?oldid=273091"
     ]
    },
    "rel": {
     "date": "2001",
     "end": null,
     "src": "Diablo II",
     "note": "Wikipedia: An expansion to the game, Diablo II: Lord of Destruction, was released in 2001."
    }
   }
  ]
 },
 {
  "id": "diablo-ii-resurrected",
  "title": "Diablo II: Resurrected",
  "type": "video-game",
  "wiki": "Diablo II: Resurrected",
  "continuity": "diablo-main",
  "studio": "blizzard-entertainment",
  "platform": "windows",
  "chars": [],
  "notes": "Remaster of Diablo II and Lord of Destruction; the 2026 Reign of the Warlock DLC is not listed as a unit.",
  "links": [
   {
    "to": "diablo-ii",
    "kind": "remake",
    "note": "Wikipedia: \"a remastered version of Diablo II which also includes the Lord of Destruction expansion\"."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 5,
    "label": "Diablo II: Resurrected",
    "iu": {
     "y": 1264,
     "y2": 1265,
     "label": "1264-1265 AK",
     "precision": "range",
     "confidence": "inferred",
     "note": "[Wikipedia] Diablo II: Resurrected, a remastered version of Diablo II which also includes the Lord of Destruction expansion, was released on September 23, 2021. Same story as Diablo II (1264) and Lord of Destruction (1265), so it takes the same years; not a new story.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Diablo_II&oldid=1384321834"
     ]
    },
    "rel": {
     "date": "2021-09-23",
     "end": null,
     "src": "Diablo II: Resurrected",
     "note": "Wikipedia: Diablo II: Resurrected was released on September 23, 2021"
    }
   }
  ]
 },
 {
  "id": "diablo-iii",
  "title": "Diablo III",
  "type": "video-game",
  "wiki": "Diablo III",
  "continuity": "diablo-main",
  "studio": "blizzard-entertainment",
  "platform": "windows",
  "chars": [],
  "notes": "Includes the expansion Reaper of Souls as its own unit (Wikipedia article: Diablo III: Reaper of Souls, revision 1349700277). The Rise of the Necromancer pack (2017) only adds a class and is not listed.",
  "links": [
   {
    "to": "diablo-ii",
    "kind": "sequel",
    "note": "Wikipedia: \"Set 20 years after the events of Diablo II\"."
   }
  ],
  "units": [
   {
    "key": "base",
    "rank": 7,
    "label": "Diablo III",
    "iu": {
     "y": 1285,
     "label": "1285 AK",
     "precision": "year",
     "confidence": "stated",
     "note": "[Diablo Wiki, Timeline] ==The End of Days== ===1285=== Main article: Diablo III … After twenty years, Tyrael succeeds in regaining his physical form. [Wikipedia] Set 20 years after the events of Diablo II The Diablo Wiki says it follows the latest official timeline and notes contradictions: \"A timeline for the series was posted on Blizzard's Diablo III page, its dates ranging from 964 to 1265. This was later taken down. With the release of Book of Tyrael, the timeline was finally solidified.\" Consistent with Wikipedia: 1265 (Lord of Destruction) + 20 = 1285.",
     "src": [
      "https://diablo.fandom.com/wiki/Timeline?oldid=273091"
     ]
    },
    "rel": {
     "date": "2012-05-15",
     "end": null,
     "src": "Diablo III",
     "note": "Wikipedia: Diablo III, the sequel to Diablo II, was released on May 15, 2012."
    }
   },
   {
    "key": "ros",
    "rank": 8,
    "label": "Reaper of Souls",
    "iu": {
     "y": 1286,
     "label": "1286 AK",
     "precision": "year",
     "confidence": "inferred",
     "note": "[Diablo Wiki, Timeline] ===1286=== … Malthael's Reapers assault Westmarch. Tyrael and his allies do what they can to defend the populace. [Wikipedia, Diablo IV] Diablo IV takes place 50 years after the events of Diablo III: Reaper of Souls. Derived: the timeline puts Malthael's assault (the expansion's plot) under 1286, and Diablo IV (1336, Diablo Wiki) minus the 50 years Wikipedia gives = 1286. Both agree.",
     "src": [
      "https://diablo.fandom.com/wiki/Timeline?oldid=273091"
     ]
    },
    "rel": {
     "date": "2014-03-25",
     "end": null,
     "src": "Diablo III",
     "note": "Wikipedia: It was released for the PC and Mac versions of Diablo III on March 25, 2014."
    }
   }
  ]
 },
 {
  "id": "diablo-iv",
  "title": "Diablo IV",
  "type": "video-game",
  "wiki": "Diablo IV",
  "continuity": "diablo-main",
  "studio": "blizzard-entertainment",
  "platform": "windows",
  "chars": [],
  "notes": "Expansions as units: Vessel of Hatred (Wikipedia revision 1385094987) and Lord of Hatred (revision 1377454155). Seasons are not units.",
  "links": [
   {
    "to": "diablo-iii",
    "kind": "sequel",
    "note": "Wikipedia: \"Diablo IV takes place 50 years after the events of Diablo III: Reaper of Souls.\""
   }
  ],
  "units": [
   {
    "key": "base",
    "rank": 9,
    "label": "Diablo IV",
    "iu": {
     "y": 1336,
     "label": "1336 AK",
     "precision": "year",
     "confidence": "inferred",
     "note": "[Diablo Wiki, Timeline] ==The Age of Hatred== ===1336=== The Knights Penitent garrison at Yelesna stockpiles supplies in preparation for the winter. [Wikipedia] Diablo IV takes place 50 years after the events of Diablo III: Reaper of Souls. Derived: 1286 (Reaper of Souls) + 50 = 1336, which is also the timeline's heading for the Age of Hatred.",
     "src": [
      "https://diablo.fandom.com/wiki/Timeline?oldid=273091"
     ]
    },
    "rel": {
     "date": "2023-06-05",
     "end": null,
     "src": "Diablo IV",
     "note": "Wikipedia: the game was released on June 5, 2023"
    }
   },
   {
    "key": "voh",
    "rank": 10,
    "label": "Vessel of Hatred",
    "iu": {
     "y": 1336,
     "label": "1336 AK",
     "precision": "year",
     "confidence": "stated",
     "note": "[Diablo Wiki, Vessel of Hatred] Vessel of Hatred is set in Nahantu, and takes place in 1336. Wikipedia gives both October 7 and October 8, 2024 for the release; the later date is used.",
     "src": [
      "https://diablo.fandom.com/wiki/Diablo_IV:_Vessel_of_Hatred?oldid=267499"
     ]
    },
    "rel": {
     "date": "2024-10-08",
     "end": null,
     "src": "Diablo IV",
     "note": "Wikipedia: It was released on October 7, 2024 … Vessel of Hatred was released on October 8, 2024"
    }
   },
   {
    "key": "loh",
    "rank": 11,
    "label": "Lord of Hatred",
    "iu": {
     "label": "After Vessel of Hatred (no year given)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Wikipedia] Diablo IV: Lord of Hatred is a major expansion pack for the action role-playing dungeon crawling game Diablo IV … It is the second major expansion for the game, following Vessel of Hatred. No source checked gives a year for this expansion, so it is relative.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Diablo_IV:_Lord_of_Hatred&oldid=1377454155"
     ]
    },
    "rel": {
     "date": "2026-04-28",
     "end": null,
     "src": "Diablo IV",
     "note": "Wikipedia: It was released on April 28, 2026"
    }
   }
  ]
 },
 {
  "id": "diablo-immortal",
  "title": "Diablo Immortal",
  "type": "video-game",
  "wiki": "Diablo Immortal",
  "continuity": "diablo-main",
  "studio": "blizzard-entertainment",
  "platform": "android",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "diablo-ii",
    "kind": "sequel",
    "note": "Wikipedia: \"set five years after the events of Diablo II, but prior to Diablo III\"."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 6,
    "label": "Diablo Immortal",
    "iu": {
     "y": 1269,
     "y2": 1275,
     "label": "c. 1269-1275 AK",
     "precision": "range",
     "confidence": "disputed",
     "note": "[Wikipedia] Immortal takes place in the series' world of Sanctuary and is set five years after the events of Diablo II, but prior to Diablo III. [Diablo Wiki, Diablo Immortal] as of the Nation in Agony roadmap, the timeframe has extended to approx. 1275. Wikipedia: five years after Diablo II (1264 + 5 = 1269, or 1270 counting from Lord of Destruction). The Diablo Wiki says the game's timeframe has since extended to about 1275, and its timeline carries a note that the 1273 events \"may take place in 1272\". Start and end are therefore estimates and flagged disputed.",
     "src": [
      "https://diablo.fandom.com/wiki/Diablo_Immortal?oldid=264652"
     ]
    },
    "rel": {
     "date": "2022-06-02",
     "end": null,
     "src": "Diablo Immortal",
     "note": "Wikipedia: It was released on Android and iOS on June 2, 2022"
    }
   }
  ]
 }
];

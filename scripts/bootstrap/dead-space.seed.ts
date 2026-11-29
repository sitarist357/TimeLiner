// Dead Space seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "dead-space-martyr",
  "title": "Dead Space: Martyr",
  "type": "novel",
  "wiki": "Dead Space: Martyr",
  "continuity": "ds-main",
  "studio": "b-k-evenson",
  "platform": "print-hardcover",
  "chars": [],
  "notes": "Wikipedia: \"the first novel set in the Dead Space universe\".",
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Novel",
    "iu": {
     "y": 2214,
     "y2": 2215,
     "label": "2214 - 2215 (discovery of the Black Marker)",
     "precision": "range",
     "confidence": "disputed",
     "note": "[Wikipedia] Set roughly 200 years before the events of the video game series, Martyr tells the story of geophysicist Michael Altman, who discovers a mysterious signal within the Chicxulub crater [Dead Space Wiki, Timeline, 2214-2215] The Black Marker is discovered in the Chicxulub crater near the Yucatán Peninsula in Mexico … March 15, 2215: Michael Altman is assassinated The fan timeline gives 2214-2215 for the events the novel covers but does not cite the novel for them. Wikipedia says only \"roughly 200 years before\" the games (2508 - 2215 is about 293). Marked disputed.",
     "src": [
      "https://deadspace.fandom.com/wiki/Timeline?oldid=180024"
     ]
    },
    "rel": {
     "date": "2010-07-20",
     "end": null,
     "src": "Dead Space: Martyr",
     "note": "Wikipedia: publication_date = July 20, 2010 (Wikipedia infobox)"
    }
   }
  ]
 },
 {
  "id": "dead-space-catalyst",
  "title": "Dead Space: Catalyst",
  "type": "novel",
  "wiki": "Dead Space: Catalyst",
  "continuity": "ds-main",
  "studio": "b-k-evenson",
  "platform": "print-hardcover",
  "chars": [],
  "notes": "No Wikipedia article of its own; release date and years are from the Dead Space Wiki.",
  "links": [
   {
    "to": "dead-space-martyr",
    "kind": "sequel",
    "note": "second Evenson novel"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 2,
    "label": "Novel",
    "iu": {
     "y": 2294,
     "y2": 2311,
     "label": "2294 - 2311 (Red Marker outbreaks)",
     "precision": "range",
     "confidence": "disputed",
     "note": "[Dead Space Wiki, Timeline, 2294-2311] Eighty years after the original Black Marker disaster, Sovereign Colonies researchers successfully reverse-engineer the Black Marker. … The Red Markers are activated for the first time and trigger Necromorph outbreaks on all planets' test sites. [Wikipedia] The second novel by Evenson, the 2012 Dead Space: Catalyst, is set two hundred and fifty years after the events of Martyr The Timeline page cites Catalyst for the Red Marker events (2294-2311). Wikipedia's \"two hundred and fifty years after Martyr\" does not match that, so it is marked disputed.",
     "src": [
      "https://deadspace.fandom.com/wiki/Timeline?oldid=180024"
     ]
    },
    "rel": {
     "date": "2012-10-02",
     "end": null,
     "src": "Dead Space: Catalyst",
     "note": "Wikipedia: Catalyst was released on October 2, 2012, in North America (Dead Space Wiki article text)"
    }
   }
  ]
 },
 {
  "id": "dead-space-comic-2008",
  "title": "Dead Space (Image Comics miniseries)",
  "type": "comic",
  "wiki": "Dead Space (comics)",
  "continuity": "ds-main",
  "studio": "antony-johnston",
  "platform": "print-hardcover",
  "chars": [],
  "notes": "Six issues, March to September 2008 on Wikipedia (the Dead Space Wiki says March to August). Release date left null because only the month is given.",
  "links": [
   {
    "to": "dead-space-2008",
    "kind": "sequel",
    "note": "prequel to the 2008 game"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 3,
    "label": "Comic",
    "iu": {
     "y": 2508,
     "label": "2508 (five weeks before Dead Space)",
     "precision": "year",
     "confidence": "inferred",
     "note": "It is a prequel to the 2008 survival horror video game of the same name, detailing the five weeks leading up to the destruction of a space colony on the planet Aegis VII following the discovery of an artifact called the Marker. [Dead Space Wiki, Timeline, 2508] 5 weeks prior to Dead Space: CEC personnel rediscover Marker 3A on Aegis VII. Dead Space is set in 2508 (Wikipedia), and the comic runs up to it, so 2508.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Dead_Space_(comics)&oldid=1383228400"
     ]
    },
    "rel": {
     "date": "2008-09",
     "end": null,
     "src": "Dead Space (comics)",
     "note": "Wikipedia: published from March to September 2008 by the American company Image Comics (Wikipedia; month only, so no exact date is set)"
    }
   }
  ]
 },
 {
  "id": "dead-space-downfall",
  "title": "Dead Space: Downfall",
  "type": "animated-film",
  "wiki": "Dead Space: Downfall",
  "continuity": "ds-main",
  "studio": "starz-media",
  "platform": "video",
  "chars": [],
  "notes": "Direct-to-video animated film.",
  "links": [
   {
    "to": "dead-space-2008",
    "kind": "sequel",
    "note": "prequel"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 4,
    "label": "Film",
    "iu": {
     "y": 2508,
     "label": "2508 (just before Dead Space)",
     "precision": "year",
     "confidence": "inferred",
     "note": "Downfall is a prequel to Dead Space, taking place after the limited comic series. Wikipedia gives no year for it; it is a prequel to the 2508 game and is parallel to Extraction (\"The events of Extraction play out prior to the events of Dead Space, and in parallel to the prequel comic and the tie-in movie Dead Space: Downfall\").",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Dead_Space:_Downfall&oldid=1383303308"
     ]
    },
    "rel": {
     "date": "2008-10-28",
     "end": null,
     "src": "Dead Space: Downfall",
     "note": "Wikipedia: {{film date|2008|10|28}} (Wikipedia infobox)"
    }
   }
  ]
 },
 {
  "id": "dead-space-extraction",
  "title": "Dead Space: Extraction",
  "type": "video-game",
  "wiki": "Dead Space: Extraction",
  "continuity": "ds-main",
  "studio": "visceral-games",
  "platform": "wii",
  "chars": [],
  "notes": "On-rails prequel on Wii; a PlayStation 3 version followed on 2011-01-25.",
  "links": [
   {
    "to": "dead-space-2008",
    "kind": "sequel",
    "note": "prequel"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 5,
    "label": "Game",
    "iu": {
     "y": 2508,
     "label": "2508 (before and during Dead Space)",
     "precision": "year",
     "confidence": "stated",
     "note": "Dead Space: Extraction takes place in the year 2508, centuries after humanity narrowly escaped extinction due to resource depletion",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Dead_Space:_Extraction&oldid=1386897693"
     ]
    },
    "rel": {
     "date": "2009-09-24",
     "end": null,
     "src": "Dead Space: Extraction",
     "note": "Wikipedia: Wii: {{vgrelease|AU|September 24, 2009|EU|September 25, 2009|NA|September 29, 2009}} (Wikipedia infobox; earliest region)"
    }
   }
  ]
 },
 {
  "id": "dead-space-2008",
  "title": "Dead Space",
  "type": "video-game",
  "wiki": "Dead Space (2008 video game)",
  "continuity": "ds-main",
  "studio": "ea-redwood-shores",
  "platform": "playstation-3",
  "chars": [],
  "notes": "The 2023 remake by EA Motive (released 2023-01-27; Wikipedia: \"A remake of the 2008 game of the same name developed by EA Redwood Shores\") is noted here, not split out. The Dead Space Wiki Timeline treats them as one story (\"Dead Space (2008/2023) begins\").",
  "units": [
   {
    "key": "",
    "rank": 6,
    "label": "Game",
    "iu": {
     "y": 2508,
     "label": "2508",
     "precision": "year",
     "confidence": "stated",
     "note": "Dead Space is set in the year 2508, a time when humanity has spread throughout the universe.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Dead_Space_(2008_video_game)&oldid=1388339823"
     ]
    },
    "rel": {
     "date": "2008-10-13",
     "end": null,
     "src": "Dead Space (2008 video game)",
     "note": "Wikipedia: {{Video game release|NA|October 13, 2008|NA|October 20, 2008 (Windows)|AU|October 23, 2008|EU|October 24, 2008}} (Wikipedia infobox)"
    }
   }
  ]
 },
 {
  "id": "dead-space-aftermath",
  "title": "Dead Space: Aftermath",
  "type": "animated-film",
  "wiki": "Dead Space: Aftermath",
  "continuity": "ds-main",
  "studio": "starz-media",
  "platform": "video",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "dead-space-2008",
    "kind": "sequel",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 7,
    "label": "Film",
    "iu": {
     "y": 2509,
     "label": "2509 (about three weeks after Dead Space)",
     "precision": "year",
     "confidence": "disputed",
     "note": "[Wikipedia] Aftermath is set in 2509, between the events of Dead Space, and Dead Space 2. [Dead Space Wiki, Timeline, under 2508] 3 weeks after Dead Space: The events of Dead Space: Aftermath occur. Wikipedia and the Dead Space Wiki film tagline (\"The year is 2509\") say 2509; the fan Timeline page files it under 2508 (\"3 weeks after Dead Space\"). Marked disputed.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Dead_Space:_Aftermath&oldid=1384972005"
     ]
    },
    "rel": {
     "date": "2011-01-25",
     "end": null,
     "src": "Dead Space: Aftermath",
     "note": "Wikipedia: {{Film date|2011|1|25}} (Wikipedia infobox)"
    }
   }
  ]
 },
 {
  "id": "dead-space-salvage",
  "title": "Dead Space: Salvage",
  "type": "graphic-novel",
  "wiki": "Dead Space: Salvage",
  "continuity": "ds-main",
  "studio": "antony-johnston",
  "platform": "print-hardcover",
  "chars": [],
  "notes": "No Wikipedia article of its own; the franchise article says \"the 2010 comic book Dead Space: Salvage by Antony Johnston\".",
  "links": [
   {
    "to": "dead-space-2008",
    "kind": "sequel",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 8,
    "label": "Graphic novel",
    "iu": {
     "y": 2508,
     "label": "2508 (about a month after Dead Space)",
     "precision": "year",
     "confidence": "inferred",
     "note": "[Dead Space Wiki, Timeline, under 2508] 1 month after Dead Space: The events of Dead Space: Salvage occur. The Magpies discover the derelict Ishimura. EarthGov recovers the Ishimura. Fan Timeline placement, one month after the 2508 game; compare Aftermath, which Wikipedia puts in 2509.",
     "src": [
      "https://deadspace.fandom.com/wiki/Timeline?oldid=180024"
     ]
    },
    "rel": {
     "date": "2010-12-07",
     "end": null,
     "src": "Dead Space: Salvage",
     "note": "Wikipedia: Date Released = December 7, 2010 (Dead Space Wiki infobox)"
    }
   }
  ]
 },
 {
  "id": "dead-space-mobile-2011",
  "title": "Dead Space (2011 mobile game)",
  "type": "video-game",
  "wiki": "Dead Space (mobile game)",
  "continuity": "ds-main",
  "studio": "ironmonkey-studios",
  "platform": "ios",
  "chars": [],
  "notes": "Called Dead Space: Sabotage on the Dead Space Wiki.",
  "links": [
   {
    "to": "dead-space-2",
    "kind": "sequel",
    "note": "precursor to Dead Space 2"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 9,
    "label": "Game",
    "iu": {
     "y": 2510,
     "y2": 2511,
     "label": "2510 or 2511 (before Dead Space 2)",
     "precision": "range",
     "confidence": "disputed",
     "note": "[Wikipedia] The mobile Dead Space takes place in the year 2510, directly before the events of Dead Space 2. [Dead Space Wiki, Sabotage] Dead Space iOS takes place in the year 2511 and serves as the precursor to the events that transpire in Dead Space: Ignition, Dead Space 2 and Severed. Wikipedia says 2510, the Dead Space Wiki says 2511 (February 7, 2511 on its Timeline page).",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Dead_Space_(mobile_game)&oldid=1365609551"
     ]
    },
    "rel": {
     "date": "2011-01-25",
     "end": null,
     "src": "Dead Space (mobile game)",
     "note": "Wikipedia: {{ubl|'''iOS'''|January 25, 2011|'''Android'''|December 2011}} (Wikipedia infobox)"
    }
   }
  ]
 },
 {
  "id": "dead-space-ignition",
  "title": "Dead Space: Ignition",
  "type": "video-game",
  "wiki": "Dead Space: Ignition",
  "continuity": "ds-main",
  "studio": "visceral-games",
  "platform": "xbox-live-arcade",
  "chars": [],
  "notes": "No Wikipedia article read for it (the page request returned none). Also on PlayStation Network.",
  "links": [
   {
    "to": "dead-space-2",
    "kind": "sequel",
    "note": "prequel"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 10,
    "label": "Game",
    "iu": {
     "y": 2511,
     "label": "2511 (hours before Dead Space 2)",
     "precision": "year",
     "confidence": "stated",
     "note": "The game takes place three years after the events of Dead Space, in 2511, and hours before the events of Dead Space 2 start to unfold. Dead Space Wiki page text (arithmetic checks: 2508 + 3).",
     "src": [
      "https://deadspace.fandom.com/wiki/Dead_Space:_Ignition?oldid=173875"
     ]
    },
    "rel": {
     "date": "2010-10-12",
     "end": null,
     "src": "Dead Space: Ignition",
     "note": "Wikipedia: releasedate = NA: October 12, 2010; EU: October 13, 2010; AU: October 13, 2010 (Dead Space Wiki infobox)"
    }
   }
  ]
 },
 {
  "id": "dead-space-2",
  "title": "Dead Space 2",
  "type": "video-game",
  "wiki": "Dead Space 2",
  "continuity": "ds-main",
  "studio": "visceral-games",
  "platform": "playstation-3",
  "chars": [],
  "notes": "The Severed DLC was not checked and is left out.",
  "links": [
   {
    "to": "dead-space-2008",
    "kind": "sequel",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 11,
    "label": "Game",
    "iu": {
     "y": 2511,
     "label": "2511",
     "precision": "year",
     "confidence": "stated",
     "note": "Dead Space 2 takes place in the year 2511, three years after the events of Dead Space.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Dead_Space_2&oldid=1386311013"
     ]
    },
    "rel": {
     "date": "2011-01-25",
     "end": null,
     "src": "Dead Space 2",
     "note": "Wikipedia: {{Video game release|NA|January 25, 2011|AU|January 27, 2011|EU|January 28, 2011}} (Wikipedia infobox)"
    }
   }
  ]
 },
 {
  "id": "dead-space-liberation",
  "title": "Dead Space: Liberation",
  "type": "graphic-novel",
  "wiki": "Dead Space: Liberation",
  "continuity": "ds-main",
  "studio": "ian-edginton",
  "platform": "print-hardcover",
  "chars": [],
  "notes": "Published to promote Dead Space 3.",
  "links": [
   {
    "to": "dead-space-3",
    "kind": "sequel",
    "note": "prequel to Dead Space 3"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 12,
    "label": "Graphic novel",
    "iu": {
     "y": 2514,
     "label": "2514 (before Dead Space 3)",
     "precision": "year",
     "confidence": "stated",
     "note": "[Wikipedia] Liberation is a prequel to Dead Space 3 (2013) detailing the experiences of EarthGov soldier John Carver following an outbreak of deadly monsters called Necromorphs, joining with Ellie Langford and Robert Norton on a search for the Necromorphs' origins. [Dead Space Wiki, Timeline, 2514] Damara Carver rediscovers information regarding the Sovereign Colonies' experimentation with the Markers. Year from the fan Timeline's 2514 entries, which cite Liberation.",
     "src": [
      "https://deadspace.fandom.com/wiki/Timeline?oldid=180024"
     ]
    },
    "rel": {
     "date": "2013-02-05",
     "end": null,
     "src": "Dead Space: Liberation",
     "note": "Wikipedia: date = February 5, 2013 (Wikipedia infobox)"
    }
   }
  ]
 },
 {
  "id": "dead-space-3",
  "title": "Dead Space 3",
  "type": "video-game",
  "wiki": "Dead Space 3",
  "continuity": "ds-main",
  "studio": "visceral-games",
  "platform": "playstation-3",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "dead-space-2",
    "kind": "sequel",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 13,
    "label": "Game",
    "iu": {
     "y": 2514,
     "label": "2514 (prologue 2314)",
     "precision": "year",
     "confidence": "stated",
     "note": "Dead Space 3 is set in 2514. … Dead Space 3 first begins with a Prologue set in June 18, 2314 on the frozen planet of Tau Volantis. Dead Space Wiki page text; Timeline: Dead Space 3 begins under 2514, with the prologue on June 18, 2314.",
     "src": [
      "https://deadspace.fandom.com/wiki/Dead_Space_3?oldid=178809"
     ]
    },
    "rel": {
     "date": "2013-02-05",
     "end": null,
     "src": "Dead Space 3",
     "note": "Wikipedia: releasedate = NA: February 5, 2013; AU: February 7, 2013; EU: February 8, 2013 (Dead Space Wiki; Wikipedia infobox agrees)"
    }
   }
  ]
 },
 {
  "id": "dead-space-3-awakened",
  "title": "Dead Space 3: Awakened",
  "type": "expansion",
  "wiki": "Dead Space 3: Awakened",
  "continuity": "ds-main",
  "studio": "visceral-games",
  "platform": "playstation-3",
  "chars": [],
  "notes": "Downloadable expansion.",
  "links": [
   {
    "to": "dead-space-3",
    "kind": "sequel",
    "note": "direct continuation (DLC)"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 14,
    "label": "Expansion",
    "iu": {
     "y": 2514,
     "label": "2514 (after Dead Space 3)",
     "precision": "year",
     "confidence": "stated",
     "note": "[Dead Space Wiki, Timeline, 2514] Dead Space 3: Awakened begins. Isaac Clarke and John Carver, seemingly doomed to die after defeating the Moon in orbit … wake up on its surface after mysteriously surviving.",
     "src": [
      "https://deadspace.fandom.com/wiki/Timeline?oldid=180024"
     ]
    },
    "rel": {
     "date": "2013-03-12",
     "end": null,
     "src": "Dead Space 3: Awakened",
     "note": "Wikipedia: releasedate = US: March 12, 2013 (Dead Space Wiki infobox)"
    }
   }
  ]
 }
];

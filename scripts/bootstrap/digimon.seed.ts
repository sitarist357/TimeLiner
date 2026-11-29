// Digimon seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "digimon-adventure-1999",
  "title": "Digimon Adventure (1999)",
  "type": "animated-series",
  "wiki": "Digimon Adventure (1999 TV series)",
  "continuity": "digimon-adventure",
  "studio": "toei-animation",
  "platform": "fuji-tv",
  "chars": [],
  "notes": "54 episodes. The 1999 TV series; the 2020 reboot is a separate title and continuity.",
  "units": [
   {
    "key": "",
    "rank": 2,
    "label": "Series",
    "episodes": 54,
    "iu": {
     "y": 1999,
     "label": "Summer 1999",
     "precision": "year",
     "confidence": "inferred",
     "note": "The film series [tri.] is set six years after Digimon Adventure and takes place in 2005. [Digimon Wiki, Digimon Adventure 02: \"Haruhiko Takenouchi: Sora's father, a folklore college professor who was at Kyoto during the summer of 1999. Learning of the adventure his daughter went through\"] [Wikipedia, Digimon Adventure 02: \"In the Japanese version, Digimon Adventure 02 takes place three years after Digimon Adventure\"] Arithmetic: tri. is set in 2005 and is \"six years after\" Adventure, so Adventure is 1999; Adventure 02 is set in 2002 (Wikipedia category) and \"three years after\" Adventure, so also 1999. The Digimon Wiki line about \"the summer of 1999\" and the category \"Television series set in the 1990s\" on the Adventure article agree. Not given outright as a sentence for Adventure itself, hence inferred.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Digimon_Adventure_tri.&oldid=1380985492",
      "https://en.wikipedia.org/w/index.php?title=Digimon_Adventure_02&oldid=1386999990",
      "https://digimon.fandom.com/wiki/Digimon_Adventure_02?oldid=681603"
     ]
    },
    "rel": {
     "date": "1999-03-07",
     "end": "2000-03-26",
     "src": "Digimon Adventure (1999 TV series)",
     "note": "Wikipedia: Wikipedia Digimon, anime table: \"Digimon Adventure (1999) | 54 | {{Start date|1999|3|7}} | {{End date|2000|3|26}}\""
    }
   }
  ]
 },
 {
  "id": "digimon-adventure-film-1999",
  "title": "Digimon Adventure (1999 film)",
  "type": "animated-film",
  "wiki": "Digimon Adventure (1999 TV series)",
  "continuity": "digimon-adventure",
  "studio": "toei-animation",
  "platform": "theatrical",
  "chars": [],
  "notes": "Short film; Wikipedia article for the film not fetched, so the wiki URL is the Digimon Adventure series page where the film is described.",
  "links": [
   {
    "to": "digimon-adventure-1999",
    "kind": "spinoff",
    "note": "short film released the day before the TV series"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Film",
    "iu": {
     "label": "Short film before the series",
     "precision": "relative",
     "confidence": "disputed",
     "note": "Digimon Adventure was originally released on March 6, 1999. The story focuses on Tai and Kari finding a Digi-egg from their computer, which hatches and quickly Digivolves, culminating in a battle. Wikipedia lists this film with the Adventure series but no fetched source says where in the story it sits; it is ranked by release date and flagged disputed. Released a day before the TV series.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Digimon_Adventure_%281999_TV_series%29&oldid=1386096263"
     ]
    },
    "rel": {
     "date": "1999-03-06",
     "end": null,
     "src": "Digimon Adventure (1999 TV series)",
     "note": "Wikipedia: Wikipedia Digimon, films table: \"Digimon Adventure (1999 film) | {{Start date|1999|3|6}}\""
    }
   }
  ]
 },
 {
  "id": "digimon-adventure-02",
  "title": "Digimon Adventure 02",
  "type": "animated-series",
  "wiki": "Digimon Adventure 02",
  "continuity": "digimon-adventure",
  "studio": "toei-animation",
  "platform": "fuji-tv",
  "chars": [],
  "notes": "50 episodes.",
  "links": [
   {
    "to": "digimon-adventure-1999",
    "kind": "sequel",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 4,
    "label": "Series",
    "episodes": 50,
    "iu": {
     "y": 2002,
     "label": "2002",
     "precision": "year",
     "confidence": "inferred",
     "note": "Digimon Adventure 02 [Wikipedia categories]: Category:Television series set in 2002. \"In the Japanese version, Digimon Adventure 02 takes place three years after Digimon Adventure.\" Wikipedia files the series under \"Television series set in 2002\"; the three-year gap from 1999 agrees. The English dub changed the gap to four years (Wikipedia footnote), so the Japanese version is followed. The only source for the year is a Wikipedia category (\"set in <year>\"), so it is inferred rather than stated.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Digimon_Adventure_02&oldid=1386999990"
     ]
    },
    "rel": {
     "date": "2000-04-02",
     "end": "2001-03-25",
     "src": "Digimon Adventure 02",
     "note": "Wikipedia: Wikipedia Digimon, anime table: \"Digimon Adventure 02 | 50 | {{Start date|2000|4|2}} | {{End date|2001|3|25}}\""
    }
   }
  ]
 },
 {
  "id": "digimon-adventure-our-war-game",
  "title": "Digimon Adventure: Our War Game!",
  "type": "animated-film",
  "wiki": "Digimon",
  "continuity": "digimon-adventure",
  "studio": "toei-animation",
  "platform": "theatrical",
  "chars": [],
  "notes": "Own Wikipedia article not fetched; cited through the Digimon article tables.",
  "links": [
   {
    "to": "digimon-adventure-1999",
    "kind": "spinoff",
    "note": "short film"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 3,
    "label": "Film",
    "iu": {
     "label": "Adventure-era film",
     "precision": "relative",
     "confidence": "disputed",
     "note": "Digimon Adventure: Our War Game! | {{Start date|2000|3|4}} (films table) Wikipedia lists this film with the Adventure series but no fetched source says where in the story it sits; it is ranked by release date and flagged disputed.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Digimon&oldid=1387801399"
     ]
    },
    "rel": {
     "date": "2000-03-04",
     "end": null,
     "src": "Digimon",
     "note": "Wikipedia: Wikipedia Digimon, films table: \"Digimon Adventure: Our War Game! | {{Start date|2000|3|4}}\""
    }
   }
  ]
 },
 {
  "id": "digimon-adventure-02-hurricane-touchdown",
  "title": "Digimon Adventure 02: Hurricane Touchdown!!",
  "type": "animated-film",
  "wiki": "Digimon Adventure 02",
  "continuity": "digimon-adventure",
  "studio": "toei-animation",
  "platform": "theatrical",
  "chars": [],
  "notes": "Described in the Digimon Adventure 02 article (Films section).",
  "links": [
   {
    "to": "digimon-adventure-02",
    "kind": "spinoff",
    "note": "short film"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 5,
    "label": "Film",
    "iu": {
     "label": "02-era film",
     "precision": "relative",
     "confidence": "disputed",
     "note": "Digimon Adventure 02: Hurricane Touchdown!! | {{Start date|2000|7|8}} (films table) Wikipedia lists this film with the Adventure series but no fetched source says where in the story it sits; it is ranked by release date and flagged disputed.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Digimon&oldid=1387801399"
     ]
    },
    "rel": {
     "date": "2000-07-08",
     "end": null,
     "src": "Digimon Adventure 02",
     "note": "Wikipedia: Wikipedia Digimon, films table: \"Digimon Adventure 02: Hurricane Touchdown!! | {{Start date|2000|7|8}}\""
    }
   }
  ]
 },
 {
  "id": "digimon-adventure-02-revenge-of-diaboromon",
  "title": "Digimon Adventure 02: Revenge of Diaboromon",
  "type": "animated-film",
  "wiki": "Digimon Adventure 02",
  "continuity": "digimon-adventure",
  "studio": "toei-animation",
  "platform": "theatrical",
  "chars": [],
  "notes": "Described in the Digimon Adventure 02 article (Films section).",
  "links": [
   {
    "to": "digimon-adventure-02",
    "kind": "spinoff",
    "note": "short film"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 6,
    "label": "Film",
    "iu": {
     "label": "02-era film",
     "precision": "relative",
     "confidence": "disputed",
     "note": "was released on March 3, 2001. The story follows the DigiDestined fighting against a resurrected Diaboromon. Wikipedia lists this film with the Adventure series but no fetched source says where in the story it sits; it is ranked by release date and flagged disputed.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Digimon_Adventure_02&oldid=1386999990"
     ]
    },
    "rel": {
     "date": "2001-03-03",
     "end": null,
     "src": "Digimon Adventure 02",
     "note": "Wikipedia: Wikipedia Digimon, films table: \"Digimon Adventure 02: Revenge of Diaboromon | {{Start date|2001|3|3}}\""
    }
   }
  ]
 },
 {
  "id": "digimon-adventure-tri",
  "title": "Digimon Adventure tri.",
  "type": "animated-film",
  "wiki": "Digimon Adventure tri.",
  "continuity": "digimon-adventure",
  "studio": "toei-animation",
  "platform": "theatrical",
  "chars": [],
  "notes": "Six-chapter film series; one unit per chapter.",
  "links": [
   {
    "to": "digimon-adventure-02",
    "kind": "continues",
    "note": "follows the original DigiDestined six years after Adventure"
   }
  ],
  "units": [
   {
    "key": "ch1",
    "rank": 7,
    "label": "Digimon Adventure tri. Chapter 1: Reunion",
    "iu": {
     "y": 2005,
     "label": "2005",
     "precision": "year",
     "confidence": "stated",
     "note": "The film series is set six years after Digimon Adventure and takes place in 2005. Stated outright; also Category:Films set in 2005. Six years after 1999 agrees.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Digimon_Adventure_tri.&oldid=1380985492"
     ]
    },
    "rel": {
     "date": "2015-11-21",
     "end": null,
     "src": "Digimon Adventure tri.",
     "note": "Wikipedia: Wikipedia Digimon, films table: \"Digimon Adventure tri. Chapter 1: Reunion | {{Start date|2015|11|21}}\""
    }
   },
   {
    "key": "ch2",
    "rank": 8,
    "label": "Digimon Adventure tri. Chapter 2: Determination",
    "iu": {
     "y": 2005,
     "label": "2005",
     "precision": "year",
     "confidence": "stated",
     "note": "The film series is set six years after Digimon Adventure and takes place in 2005. Stated outright; also Category:Films set in 2005. Six years after 1999 agrees.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Digimon_Adventure_tri.&oldid=1380985492"
     ]
    },
    "rel": {
     "date": "2016-03-12",
     "end": null,
     "src": "Digimon Adventure tri.",
     "note": "Wikipedia: Wikipedia Digimon, films table: \"Digimon Adventure tri. Chapter 2: Determination | {{Start date|2016|3|12}}\""
    }
   },
   {
    "key": "ch3",
    "rank": 9,
    "label": "Digimon Adventure tri. Chapter 3: Confession",
    "iu": {
     "y": 2005,
     "label": "2005",
     "precision": "year",
     "confidence": "stated",
     "note": "The film series is set six years after Digimon Adventure and takes place in 2005. Stated outright; also Category:Films set in 2005. Six years after 1999 agrees.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Digimon_Adventure_tri.&oldid=1380985492"
     ]
    },
    "rel": {
     "date": "2016-09-24",
     "end": null,
     "src": "Digimon Adventure tri.",
     "note": "Wikipedia: Wikipedia Digimon, films table: \"Digimon Adventure tri. Chapter 3: Confession | {{Start date|2016|9|24}}\""
    }
   },
   {
    "key": "ch4",
    "rank": 10,
    "label": "Digimon Adventure tri. Chapter 4: Loss",
    "iu": {
     "y": 2005,
     "label": "2005",
     "precision": "year",
     "confidence": "stated",
     "note": "The film series is set six years after Digimon Adventure and takes place in 2005. Stated outright; also Category:Films set in 2005. Six years after 1999 agrees.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Digimon_Adventure_tri.&oldid=1380985492"
     ]
    },
    "rel": {
     "date": "2017-02-25",
     "end": null,
     "src": "Digimon Adventure tri.",
     "note": "Wikipedia: Wikipedia Digimon, films table: \"Digimon Adventure tri. Chapter 4: Loss | {{Start date|2017|2|25}}\""
    }
   },
   {
    "key": "ch5",
    "rank": 11,
    "label": "Digimon Adventure tri. Chapter 5: Coexistence",
    "iu": {
     "y": 2005,
     "label": "2005",
     "precision": "year",
     "confidence": "stated",
     "note": "The film series is set six years after Digimon Adventure and takes place in 2005. Stated outright; also Category:Films set in 2005. Six years after 1999 agrees.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Digimon_Adventure_tri.&oldid=1380985492"
     ]
    },
    "rel": {
     "date": "2017-09-30",
     "end": null,
     "src": "Digimon Adventure tri.",
     "note": "Wikipedia: Wikipedia Digimon, films table: \"Digimon Adventure tri. Chapter 5: Coexistence | {{Start date|2017|9|30}}\""
    }
   },
   {
    "key": "ch6",
    "rank": 12,
    "label": "Digimon Adventure tri. Chapter 6: Future",
    "iu": {
     "y": 2005,
     "label": "2005",
     "precision": "year",
     "confidence": "stated",
     "note": "The film series is set six years after Digimon Adventure and takes place in 2005. Stated outright; also Category:Films set in 2005. Six years after 1999 agrees.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Digimon_Adventure_tri.&oldid=1380985492"
     ]
    },
    "rel": {
     "date": "2018-05-05",
     "end": null,
     "src": "Digimon Adventure tri.",
     "note": "Wikipedia: Wikipedia Digimon, films table: \"Digimon Adventure tri. Chapter 6: Future | {{Start date|2018|5|5}}\""
    }
   }
  ]
 },
 {
  "id": "digimon-adventure-last-evolution-kizuna",
  "title": "Digimon Adventure: Last Evolution Kizuna",
  "type": "animated-film",
  "wiki": "Digimon Adventure: Last Evolution Kizuna",
  "continuity": "digimon-adventure",
  "studio": "toei-animation",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "digimon-adventure-tri",
    "kind": "continues",
    "note": "five years after tri."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 13,
    "label": "Film",
    "iu": {
     "y": 2010,
     "label": "2010",
     "precision": "year",
     "confidence": "stated",
     "note": "Five years after the events of Digimon Adventure tri., Tai and the other DigiDestined are approaching adulthood Wikipedia files the film under \"Films set in 2010\", which agrees with 2005 (tri.) + 5 = 2010.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Digimon_Adventure:_Last_Evolution_Kizuna&oldid=1385898793"
     ]
    },
    "rel": {
     "date": "2020-02-21",
     "end": null,
     "src": "Digimon Adventure: Last Evolution Kizuna",
     "note": "Wikipedia: Wikipedia Digimon, films table: \"Digimon Adventure: Last Evolution Kizuna | {{Start date|2020|2|21}}\""
    }
   }
  ]
 },
 {
  "id": "digimon-adventure-02-the-beginning",
  "title": "Digimon Adventure 02: The Beginning",
  "type": "animated-film",
  "wiki": "Digimon Adventure 02: The Beginning",
  "continuity": "digimon-adventure",
  "studio": "toei-animation",
  "platform": "theatrical",
  "chars": [],
  "notes": "Premiere 2023-10-05 at Shinjuku Wald 9; general Japanese release 2023-10-27 (Wikipedia).",
  "links": [
   {
    "to": "digimon-adventure-last-evolution-kizuna",
    "kind": "sequel",
    "note": "serves as the series finale of the Adventure 02 story"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 14,
    "label": "Film",
    "iu": {
     "y": 2012,
     "label": "2012",
     "precision": "year",
     "confidence": "stated",
     "note": "In 2012, a giant Digi-Egg appears over Tokyo, transmitting a mysterious message that wishes for everyone on Earth to have a Digimon friend. Stated in the plot summary; also Category:Films set in 2012.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Digimon_Adventure_02:_The_Beginning&oldid=1385898784"
     ]
    },
    "rel": {
     "date": "2023-10-05",
     "end": null,
     "src": "Digimon Adventure 02: The Beginning",
     "note": "Wikipedia: Wikipedia Digimon, films table: \"Digimon Adventure 02: The Beginning | {{Start date|2023|10|5}}\""
    }
   }
  ]
 },
 {
  "id": "digimon-tamers",
  "title": "Digimon Tamers",
  "type": "animated-series",
  "wiki": "Digimon Tamers",
  "continuity": "digimon-tamers",
  "studio": "toei-animation",
  "platform": "fuji-tv",
  "chars": [],
  "notes": "51 episodes.",
  "units": [
   {
    "key": "",
    "rank": 15,
    "label": "Series",
    "episodes": 51,
    "iu": {
     "label": "Single series",
     "precision": "relative",
     "confidence": "inferred",
     "note": "The story takes place initially in the \"real world\", a world much like ours where Digimon is just a franchise (Digimon Wiki) No source fetched gives a calendar year for this story; it is ordered only.",
     "src": [
      "https://digimon.fandom.com/wiki/Digimon_Tamers?oldid=682037"
     ]
    },
    "rel": {
     "date": "2001-04-01",
     "end": "2002-03-31",
     "src": "Digimon Tamers",
     "note": "Wikipedia: Wikipedia Digimon, anime table: \"Digimon Tamers | 51 | {{Start date|2001|4|1}} | {{End date|2002|3|31}}\""
    }
   }
  ]
 },
 {
  "id": "digimon-frontier",
  "title": "Digimon Frontier",
  "type": "animated-series",
  "wiki": "Digimon Frontier",
  "continuity": "digimon-frontier",
  "studio": "toei-animation",
  "platform": "fuji-tv",
  "chars": [],
  "notes": "50 episodes.",
  "units": [
   {
    "key": "",
    "rank": 18,
    "label": "Series",
    "episodes": 50,
    "iu": {
     "label": "Single series",
     "precision": "relative",
     "confidence": "inferred",
     "note": "The series aired in Japan from April 2002 to March 2003. No source fetched gives a calendar year for this story; it is ordered only.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Digimon_Frontier&oldid=1387003813"
     ]
    },
    "rel": {
     "date": "2002-04-07",
     "end": "2003-03-30",
     "src": "Digimon Frontier",
     "note": "Wikipedia: Wikipedia Digimon, anime table: \"Digimon Frontier | 50 | {{Start date|2002|4|7}} | {{End date|2003|3|30}}\""
    }
   }
  ]
 },
 {
  "id": "digimon-data-squad",
  "title": "Digimon Data Squad",
  "type": "animated-series",
  "wiki": "Digimon Data Squad",
  "continuity": "digimon-data-squad",
  "studio": "toei-animation",
  "platform": "fuji-tv",
  "chars": [],
  "notes": "48 episodes.",
  "units": [
   {
    "key": "",
    "rank": 20,
    "label": "Series",
    "episodes": 48,
    "iu": {
     "label": "Single series",
     "precision": "relative",
     "confidence": "inferred",
     "note": "The Digital Accident Tactics Squad (DATS) is a government organization established to maintain the peace between the Real World and the Digital World No source fetched gives a calendar year for this story; it is ordered only.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Digimon_Data_Squad&oldid=1382141009"
     ]
    },
    "rel": {
     "date": "2006-04-02",
     "end": "2007-03-25",
     "src": "Digimon Data Squad",
     "note": "Wikipedia: Wikipedia Digimon, anime table: \"Digimon Data Squad | 48 | {{Start date|2006|4|2}} | {{End date|2007|3|25}}\""
    }
   }
  ]
 },
 {
  "id": "digimon-universe-app-monsters",
  "title": "Digimon Universe: App Monsters",
  "type": "animated-series",
  "wiki": "Digimon Universe: App Monsters",
  "continuity": "digimon-universe-app-monsters",
  "studio": "toei-animation",
  "platform": "tv-tokyo",
  "chars": [],
  "notes": "52 episodes.",
  "units": [
   {
    "key": "",
    "rank": 26,
    "label": "Series",
    "episodes": 52,
    "iu": {
     "y": 2045,
     "label": "2045",
     "precision": "year",
     "confidence": "inferred",
     "note": "Category:Television series set in 2045 Wikipedia files the series under \"Television series set in 2045\". The only source for the year is a Wikipedia category (\"set in <year>\"), so it is inferred rather than stated.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Digimon_Universe:_App_Monsters&oldid=1380579257"
     ]
    },
    "rel": {
     "date": "2016-10-01",
     "end": "2017-09-30",
     "src": "Digimon Universe: App Monsters",
     "note": "Wikipedia: Wikipedia Digimon, anime table: \"Digimon Universe: App Monsters | 52 | {{Start date|2016|10|1}} | {{End date|2017|9|30}}\""
    }
   }
  ]
 },
 {
  "id": "digimon-adventure-2020",
  "title": "Digimon Adventure (2020)",
  "type": "animated-series",
  "wiki": "Digimon Adventure (2020 TV series)",
  "continuity": "digimon-adventure-2020",
  "studio": "toei-animation",
  "platform": "fuji-tv",
  "chars": [],
  "notes": "67 episodes. Reboot of the 1999 series.",
  "units": [
   {
    "key": "",
    "rank": 27,
    "label": "Series",
    "episodes": 67,
    "iu": {
     "y": 2020,
     "label": "2020",
     "precision": "year",
     "confidence": "inferred",
     "note": "Category:Television series set in 2020 Wikipedia files the series under \"Television series set in 2020\". The Adventure (2020) reboot is its own continuity and is not merged with the 1999 story. The only source for the year is a Wikipedia category (\"set in <year>\"), so it is inferred rather than stated.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Digimon_Adventure_%282020_TV_series%29&oldid=1386096200"
     ]
    },
    "rel": {
     "date": "2020-04-05",
     "end": "2021-09-26",
     "src": "Digimon Adventure (2020 TV series)",
     "note": "Wikipedia: Wikipedia Digimon, anime table: \"Digimon Adventure (2020) | 67 | {{Start date|2020|4|5}} | {{End date|2021|9|26}}\""
    }
   }
  ]
 },
 {
  "id": "digimon-ghost-game",
  "title": "Digimon Ghost Game",
  "type": "animated-series",
  "wiki": "Digimon Ghost Game",
  "continuity": "digimon-ghost-game",
  "studio": "toei-animation",
  "platform": "fuji-tv",
  "chars": [],
  "notes": "67 episodes plus 1 special per the Digimon table and infobox (\"67+1 special\"); the special is not counted in the unit.",
  "units": [
   {
    "key": "",
    "rank": 28,
    "label": "Series",
    "episodes": 67,
    "iu": {
     "label": "Single series",
     "precision": "relative",
     "confidence": "inferred",
     "note": "The first trailer for the series was shown during the 65th episode of Digimon Adventure:. The series premiered on Fuji TV on October 3, 2021 No source fetched gives a calendar year for this story; it is ordered only.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Digimon_Ghost_Game&oldid=1377463727"
     ]
    },
    "rel": {
     "date": "2021-10-03",
     "end": "2023-03-26",
     "src": "Digimon Ghost Game",
     "note": "Wikipedia: Wikipedia Digimon, anime table: \"Digimon Ghost Game | 67 | {{Start date|2021|10|3}} | {{End date|2023|3|26}}\""
    }
   }
  ]
 },
 {
  "id": "digimon-beatbreak",
  "title": "Digimon Beatbreak",
  "type": "animated-series",
  "wiki": "Digimon Beatbreak",
  "continuity": "digimon-beatbreak",
  "studio": "toei-animation",
  "platform": "fuji-tv",
  "chars": [],
  "notes": "49 episodes.",
  "units": [
   {
    "key": "",
    "rank": 29,
    "label": "Series",
    "episodes": 49,
    "iu": {
     "y": 2050,
     "label": "2050",
     "precision": "year",
     "confidence": "inferred",
     "note": "Category:Television series set in 2050 Wikipedia files the series under \"Television series set in 2050\". The only source for the year is a Wikipedia category (\"set in <year>\"), so it is inferred rather than stated.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Digimon_Beatbreak&oldid=1386960169"
     ]
    },
    "rel": {
     "date": "2025-10-05",
     "end": "2026-09-27",
     "src": "Digimon Beatbreak",
     "note": "Wikipedia: Wikipedia Digimon, anime table: \"Digimon Beatbreak | 49 | {{Start date|2025|10|5}} | {{End date|2026|9|27}}\""
    }
   }
  ]
 },
 {
  "id": "digimon-tamers-battle-of-adventurers",
  "title": "Digimon Tamers: Battle of Adventurers",
  "type": "animated-film",
  "wiki": "Digimon Tamers: Battle of Adventurers",
  "continuity": "digimon-tamers",
  "studio": "toei-animation",
  "platform": "theatrical",
  "chars": [],
  "notes": "Own article not fetched; cited through the Digimon article tables.",
  "links": [
   {
    "to": "digimon-tamers",
    "kind": "spinoff",
    "note": "film"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 16,
    "label": "Film",
    "iu": {
     "label": "Tamers-era film",
     "precision": "relative",
     "confidence": "disputed",
     "note": "Digimon Tamers: Battle of Adventurers | {{Start date|2001|7|14}} (films table) No fetched source places this film in its series' story; ranked by release date and flagged disputed.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Digimon&oldid=1387801399"
     ]
    },
    "rel": {
     "date": "2001-07-14",
     "end": null,
     "src": "Digimon Tamers: Battle of Adventurers",
     "note": "Wikipedia: Wikipedia Digimon, films table: \"Digimon Tamers: Battle of Adventurers | {{Start date|2001|7|14}}\""
    }
   }
  ]
 },
 {
  "id": "digimon-tamers-runaway-locomon",
  "title": "Digimon Tamers: Runaway Locomon",
  "type": "animated-film",
  "wiki": "Digimon Tamers: Runaway Locomon",
  "continuity": "digimon-tamers",
  "studio": "toei-animation",
  "platform": "theatrical",
  "chars": [],
  "notes": "Own article not fetched; cited through the Digimon article tables.",
  "links": [
   {
    "to": "digimon-tamers",
    "kind": "spinoff",
    "note": "film"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 17,
    "label": "Film",
    "iu": {
     "label": "Tamers-era film",
     "precision": "relative",
     "confidence": "disputed",
     "note": "Digimon Tamers: Runaway Locomon | {{Start date|2002|3|2}} (films table) No fetched source places this film in its series' story; ranked by release date and flagged disputed.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Digimon&oldid=1387801399"
     ]
    },
    "rel": {
     "date": "2002-03-02",
     "end": null,
     "src": "Digimon Tamers: Runaway Locomon",
     "note": "Wikipedia: Wikipedia Digimon, films table: \"Digimon Tamers: Runaway Locomon | {{Start date|2002|3|2}}\""
    }
   }
  ]
 },
 {
  "id": "digimon-frontier-island-of-lost-digimon",
  "title": "Digimon Frontier: Island of Lost Digimon",
  "type": "animated-film",
  "wiki": "Digimon Frontier: Island of Lost Digimon",
  "continuity": "digimon-frontier",
  "studio": "toei-animation",
  "platform": "theatrical",
  "chars": [],
  "notes": "Own article not fetched; cited through the Digimon article tables.",
  "links": [
   {
    "to": "digimon-frontier",
    "kind": "spinoff",
    "note": "film"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 19,
    "label": "Film",
    "iu": {
     "label": "Frontier-era film",
     "precision": "relative",
     "confidence": "disputed",
     "note": "Digimon Frontier: Island of Lost Digimon | {{Start date|2002|7|20}} (films table) No fetched source places this film in its series' story; ranked by release date and flagged disputed.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Digimon&oldid=1387801399"
     ]
    },
    "rel": {
     "date": "2002-07-20",
     "end": null,
     "src": "Digimon Frontier: Island of Lost Digimon",
     "note": "Wikipedia: Wikipedia Digimon, films table: \"Digimon Frontier: Island of Lost Digimon | {{Start date|2002|7|20}}\""
    }
   }
  ]
 },
 {
  "id": "digimon-savers-3d",
  "title": "Digimon Savers 3D: The Digital World in Imminent Danger!",
  "type": "animated-film",
  "wiki": "Digimon Data Squad",
  "continuity": "digimon-data-squad",
  "studio": "toei-animation",
  "platform": "theatrical",
  "chars": [],
  "notes": "Cited through the Digimon article tables; Data Squad is called Savers in Japan.",
  "links": [
   {
    "to": "digimon-data-squad",
    "kind": "spinoff",
    "note": "film"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 21,
    "label": "Film",
    "iu": {
     "label": "Savers-era film",
     "precision": "relative",
     "confidence": "disputed",
     "note": "Digimon Savers 3D: The Digital World in Imminent Danger! | {{Start date|2006|7|8}} (films table) No fetched source places this film in its series' story; ranked by release date and flagged disputed.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Digimon&oldid=1387801399"
     ]
    },
    "rel": {
     "date": "2006-07-08",
     "end": null,
     "src": "Digimon Data Squad",
     "note": "Wikipedia: Wikipedia Digimon, films table: \"Digimon Savers 3D: The Digital World in Imminent Danger! | {{Start date|2006|7|8}}\""
    }
   }
  ]
 },
 {
  "id": "digimon-savers-ultimate-power",
  "title": "Digimon Savers: Ultimate Power! Activate Burst Mode!!",
  "type": "animated-film",
  "wiki": "Digimon Data Squad",
  "continuity": "digimon-data-squad",
  "studio": "toei-animation",
  "platform": "theatrical",
  "chars": [],
  "notes": "Cited through the Digimon article tables; Data Squad is called Savers in Japan.",
  "links": [
   {
    "to": "digimon-data-squad",
    "kind": "spinoff",
    "note": "film"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 22,
    "label": "Film",
    "iu": {
     "label": "Savers-era film",
     "precision": "relative",
     "confidence": "disputed",
     "note": "Digimon Savers: Ultimate Power! Activate Burst Mode!! | {{Start date|2006|12|9}} (films table) No fetched source places this film in its series' story; ranked by release date and flagged disputed.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Digimon&oldid=1387801399"
     ]
    },
    "rel": {
     "date": "2006-12-09",
     "end": null,
     "src": "Digimon Data Squad",
     "note": "Wikipedia: Wikipedia Digimon, films table: \"Digimon Savers: Ultimate Power! Activate Burst Mode!! | {{Start date|2006|12|9}}\""
    }
   }
  ]
 },
 {
  "id": "digimon-fusion",
  "title": "Digimon Fusion",
  "type": "animated-series",
  "wiki": "Digimon Fusion",
  "continuity": "digimon-fusion",
  "studio": "toei-animation",
  "platform": "tv-asahi",
  "chars": [],
  "notes": "79 episodes in three seasons (30 + 24 + 25). Known in Japan as Digimon Xros Wars. Season 3 was never dubbed into English.",
  "units": [
   {
    "key": "s1",
    "rank": 23,
    "label": "Season 1",
    "season": 1,
    "episodes": 30,
    "iu": {
     "label": "Season 1",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Digimon Fusion season 1 No source fetched gives a calendar year for this story; it is ordered only.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Digimon_Fusion_season_1&oldid=1379114319"
     ]
    },
    "rel": {
     "date": "2010-07-06",
     "end": "2011-03-08",
     "src": "Digimon Fusion",
     "note": "Wikipedia: Season 1 infobox: num_episodes = 30; first_aired = {{Start date|2010|7|6}}; last_aired = {{End date|2011|3|8}}"
    }
   },
   {
    "key": "s2",
    "rank": 24,
    "label": "Season 2",
    "season": 2,
    "episodes": 24,
    "iu": {
     "label": "Season 2",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Digimon Fusion season 2 No source fetched gives a calendar year for this story; it is ordered only.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Digimon_Fusion_season_2&oldid=1374155032"
     ]
    },
    "rel": {
     "date": "2011-04-05",
     "end": "2011-09-27",
     "src": "Digimon Fusion",
     "note": "Wikipedia: Season 2 infobox: num_episodes = 24; first_aired = {{Start date|2011|4|5}}; last_aired = {{End date|2011|9|27}}"
    }
   },
   {
    "key": "s3",
    "rank": 25,
    "label": "Season 3",
    "season": 3,
    "episodes": 25,
    "iu": {
     "label": "Season 3",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Digimon Fusion season 3 No source fetched gives a calendar year for this story; it is ordered only. The main Digimon Fusion article gives the last air date as 2012-03-25; the season 3 page's 2012-03-21 is used.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Digimon_Fusion_season_3&oldid=1317773196"
     ]
    },
    "rel": {
     "date": "2011-10-04",
     "end": "2012-03-21",
     "src": "Digimon Fusion",
     "note": "Wikipedia: Season 3 infobox: num_episodes = 25; first_aired = {{Start date|2011|10|4}}; last_aired = {{End date|2012|3|21}}"
    }
   }
  ]
 }
];

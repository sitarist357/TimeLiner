// Death Note seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "death-note-manga",
  "title": "Death Note",
  "type": "comic",
  "wiki": "Death Note",
  "continuity": "dn-manga",
  "studio": "tsugumi-ohba",
  "platform": "weekly-sho-nen-jump",
  "chars": [],
  "notes": "Wikipedia: 12 volumes, 108 chapters (volumes file). The Death Note 13: How to Read databook is not a unit.",
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Manga",
    "iu": {
     "y": 2003,
     "y2": 2011,
     "label": "28 November 2003 to 2011",
     "precision": "range",
     "confidence": "stated",
     "note": "Death Note Wiki (Manga Timeline): \"November 28, 2003 | Light Yagami picks up the Death Note.\" ... Post-Kira Case, 2011: \"January 28 | The surviving members of the old Kira Task Force ... are re-united\" (chapter 108, Finis). The story starts on 28 November 2003 (chapter 1) and the final chapter, 'Finis', is dated January 2011 on the wiki's timeline. The wiki's earlier entries (1998-2002) are backstory and the Another Note novel's events, and are not used. The 2013 date is the C-Kira one-shot, listed as its own title.",
     "src": [
      "https://deathnote.fandom.com/wiki/Manga_Timeline?oldid=73222"
     ]
    },
    "rel": {
     "date": "2003-12-01",
     "end": "2006-05-15",
     "src": "Death Note",
     "note": "Wikipedia: Death Note ... was serialized in Shueisha's shōnen manga magazine Weekly Shōnen Jump from December 1, 2003, to May 15, 2006. Its 108 chapters were collected into twelve tankōbon volumes"
    }
   }
  ]
 },
 {
  "id": "death-note-c-kira",
  "title": "Death Note: C-Kira (Special One-Shot, 2008)",
  "type": "one-shot",
  "wiki": "Death Note",
  "continuity": "dn-manga",
  "studio": "tsugumi-ohba",
  "platform": "weekly-sho-nen-jump",
  "chars": [],
  "notes": "Collected in Death Note: Short Stories (2021) and the 2016 All-in-One Edition per Wikipedia.",
  "links": [
   {
    "to": "death-note-manga",
    "kind": "sequel",
    "note": "One-shot sequel to the manga."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 2,
    "label": "One-shot",
    "iu": {
     "y": 2013,
     "y2": 2013,
     "label": "2013",
     "precision": "year",
     "confidence": "stated",
     "note": "Death Note Wiki (Manga Timeline), 2013 (Cheap Kira Investigation): \"February 9, 2013 | The sudden rise in the number of deaths of the elderly in Japan leads to speculation on the internet that Kira has returned.\" Wikipedia: \"Set two years after the manga's epilogue\". Wikipedia's 'two years after the epilogue' agrees with the wiki's 2013 (epilogue 2011 + 2). Wikipedia's synopsis says 'Three years later' (after Light's death in 2010, also 2013).",
     "src": [
      "https://deathnote.fandom.com/wiki/Manga_Timeline?oldid=73222"
     ]
    },
    "rel": {
     "date": "2008-02-09",
     "end": null,
     "src": "Death Note",
     "note": "Wikipedia: A one-shot chapter, titled \"C-Kira\" (\"Death Note: Special One-Shot\"), was published in Weekly Shōnen Jump on February 9, 2008."
    }
   }
  ]
 },
 {
  "id": "death-note-a-kira",
  "title": "Death Note: Special One-Shot (a-Kira, 2020)",
  "type": "one-shot",
  "wiki": "Death Note",
  "continuity": "dn-manga",
  "studio": "tsugumi-ohba",
  "platform": "jump-square",
  "chars": [],
  "notes": "The 'Short Story' volume Death Note: Short Stories (2021) collects C-Kira, a-Kira and other standalone stories (Wikipedia); it is not a separate title here.",
  "links": [
   {
    "to": "death-note-c-kira",
    "kind": "sequel",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 3,
    "label": "One-shot",
    "iu": {
     "y": 2017,
     "y2": 2019,
     "label": "2017 to 2019",
     "precision": "range",
     "confidence": "disputed",
     "note": "Death Note Wiki (Manga Timeline): 2017 \"Ryuk returns the Death Note to the human world and drops it on Minoru Tanaka\"; \"May 1, 2019 | Ryuk returns the Death Note to Minoru Tanaka after two years.\" Wikipedia: \"Another ten years later, Ryuk returns to Earth and gives the Death Note to Minoru Tanaka\". The wiki dates it 2017-2019 (June 2019 Minoru dies). Wikipedia's synopsis says 'Another ten years later' after C-Kira (2013), which would be about 2023. The two disagree, so it is disputed; the wiki's years are shown.",
     "src": [
      "https://deathnote.fandom.com/wiki/Manga_Timeline?oldid=73222"
     ]
    },
    "rel": {
     "date": "2020-02-04",
     "end": null,
     "src": "Death Note",
     "note": "Wikipedia: Titled \"Death Note: Special One-Shot\", the entire 87-page chapter was published in Jump Square on February 4, 2020, and on Viz Media's website. A collected volume titled Death Note: Short Stories ... (re-titled \"a-Kira\")"
    }
   }
  ]
 },
 {
  "id": "death-note-anime",
  "title": "Death Note (anime)",
  "type": "animated-series",
  "wiki": "Death Note (2006 TV series)",
  "continuity": "dn-anime",
  "studio": "madhouse",
  "platform": "nippon-television",
  "chars": [],
  "notes": "The Relight recap TV films (2007, 2008) are not included.",
  "links": [
   {
    "to": "death-note-manga",
    "kind": "adapts",
    "note": "Adapts the manga; the anime moves the start from 2003 to 2006 and rushes Part II."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 4,
    "label": "Season 1",
    "episodes": 37,
    "iu": {
     "y": 2006,
     "label": "From 2006",
     "precision": "year",
     "confidence": "stated",
     "note": "Death Note Wiki (Death Note (anime), Manga-to-anime differences): \"The story begins in the year 2006 instead of 2003.\" Only the start year is stated; no source gives the anime's end year, so year_end is empty.",
     "src": [
      "https://deathnote.fandom.com/wiki/Death_Note_%28anime%29?oldid=71845"
     ]
    },
    "rel": {
     "date": "2006-10-04",
     "end": "2007-06-27",
     "src": "Death Note (2006 TV series)",
     "note": "Wikipedia: aired in Japan on Nippon Television every Wednesday ... from October 4, 2006, to June 27, 2007. (num_episodes = 37)"
    }
   }
  ]
 },
 {
  "id": "death-note-2006-film",
  "title": "Death Note (2006 film)",
  "type": "film",
  "wiki": "Death Note (2006 film)",
  "continuity": "dn-films-jp",
  "studio": "nikkatsu",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "death-note-manga",
    "kind": "adapts",
    "note": "Live-action film series with its own continuity."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 5,
    "label": "Film",
    "iu": {
     "label": "First film",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Wikipedia: \"is a 2006 Japanese supernatural thriller film directed by Shusuke Kaneko. It is based on the manga series of the same title\" No source gives an in-world year; ordered by release.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Death_Note_%282006_film%29&oldid=1378298398"
     ]
    },
    "rel": {
     "date": "2006-06-17",
     "end": null,
     "src": "Death Note (2006 film)",
     "note": "Wikipedia: The film premiered in Japan on June 17, 2006"
    }
   }
  ]
 },
 {
  "id": "death-note-the-last-name",
  "title": "Death Note: The Last Name",
  "type": "film",
  "wiki": "Death Note 2: The Last Name",
  "continuity": "dn-films-jp",
  "studio": "nippon-television",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "death-note-2006-film",
    "kind": "sequel",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 6,
    "label": "Film",
    "iu": {
     "label": "Second film",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Wikipedia: \"One year later, on Light's birthday, Soichiro maintains the false story to his wife and Sayu\" No in-world year is stated; ordered after the first film.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Death_Note_2%3A_The_Last_Name&oldid=1366087410"
     ]
    },
    "rel": {
     "date": "2006-11-03",
     "end": null,
     "src": "Death Note 2: The Last Name",
     "note": "Wikipedia: The film premiered on November 3, 2006"
    }
   }
  ]
 },
 {
  "id": "death-note-l-change-the-world",
  "title": "L: Change the World",
  "type": "film",
  "wiki": "L: Change the World",
  "continuity": "dn-films-jp",
  "studio": "nippon-television",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "death-note-the-last-name",
    "kind": "spinoff",
    "note": "Set during The Last Name."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 7,
    "label": "Film",
    "iu": {
     "label": "Set during The Last Name",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Wikipedia: \"It is set during the events of Death Note 2: The Last Name.\" Set during The Last Name per Wikipedia; no year is stated.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=L%3A_Change_the_World&oldid=1376453009"
     ]
    },
    "rel": {
     "date": "2008-02-09",
     "end": null,
     "src": "L: Change the World",
     "note": "Wikipedia: (Infobox) Film date 2008-2-9"
    }
   }
  ]
 },
 {
  "id": "death-note-new-generation",
  "title": "Death Note: New Generation",
  "type": "series",
  "wiki": "Death Note: Light Up the New World",
  "continuity": "dn-films-jp",
  "studio": "hulu-japan",
  "platform": "streaming",
  "chars": [],
  "notes": "The Hulu Japan release platform and the 3-episode count come from the Death Note Wiki's film-series page; no Wikipedia article for the miniseries was cached. The last-episode date is not given.",
  "links": [
   {
    "to": "death-note-light-up-the-new-world",
    "kind": "sequel",
    "note": "Prequel miniseries to the 2016 film."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 8,
    "label": "Miniseries",
    "episodes": 3,
    "iu": {
     "label": "Between the 2006 films and Light Up the New World",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Wikipedia (Light Up the New World): \"It bridges the 10-year gap between the previous films and the 2016 film.\" No in-world year; placed in the 10-year gap.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Death_Note%3A_Light_Up_the_New_World&oldid=1374154561"
     ]
    },
    "rel": {
     "date": "2016-09-16",
     "end": null,
     "src": "Death Note: Light Up the New World",
     "note": "Wikipedia: Death Note Wiki (Death Note (film series)): \"A three-episode prequel miniseries bridging the 10-year gap, titled Death Note: New Generation, premiered September 16, 2016 on Hulu Japan.\""
    }
   }
  ]
 },
 {
  "id": "death-note-light-up-the-new-world",
  "title": "Death Note: Light Up the New World",
  "type": "film",
  "wiki": "Death Note: Light Up the New World",
  "continuity": "dn-films-jp",
  "studio": "nippon-television",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "death-note-new-generation",
    "kind": "continues",
    "note": "Takes place after the New Generation miniseries."
   },
   {
    "to": "death-note-the-last-name",
    "kind": "sequel",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 9,
    "label": "Film",
    "iu": {
     "label": "Ten years after the deaths of Light and L",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Wikipedia: \"Ten years after the deaths of Light Yagami/Kira and L, in a world afflicted with cyber-terrorism ...\" 'Ten years after' is relative to the 2006 films, whose year is not stated, so no calendar year can be derived.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Death_Note%3A_Light_Up_the_New_World&oldid=1374154561"
     ]
    },
    "rel": {
     "date": "2016-10-29",
     "end": null,
     "src": "Death Note: Light Up the New World",
     "note": "Wikipedia: (Infobox) Film date 2016-10-29; \"It premiered in Japan on October 29, 2016, by Warner Bros.\""
    }
   }
  ]
 },
 {
  "id": "death-note-2015-drama",
  "title": "Death Note (2015 TV drama)",
  "type": "series",
  "wiki": "Death Note (2015 TV series)",
  "continuity": "dn-tv-drama",
  "studio": "nippon-television",
  "platform": "nippon-television",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "death-note-manga",
    "kind": "adapts",
    "note": "Separate retelling with its own continuity."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 10,
    "label": "Season 1",
    "episodes": 11,
    "iu": {
     "label": "Separate retelling",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Wikipedia: \"a Japanese television drama series based on the manga series Death Note\" No in-world year is stated in the sources checked.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Death_Note_%282015_TV_series%29&oldid=1374340929"
     ]
    },
    "rel": {
     "date": "2015-07-05",
     "end": "2015-09-13",
     "src": "Death Note (2015 TV series)",
     "note": "Wikipedia: The drama premiered on NTV on July 5, 2015. (Infobox: first_aired 2015-07-05; last_aired 2015-09-13; num_episodes = 11)"
    }
   }
  ]
 },
 {
  "id": "death-note-2017-film",
  "title": "Death Note (2017 film)",
  "type": "film",
  "wiki": "Death Note (2017 film)",
  "continuity": "dn-netflix",
  "studio": "vertigo-entertainment",
  "platform": "netflix",
  "chars": [],
  "notes": "Infobox studio: Netflix, Vertigo Entertainment, LP Entertainment.",
  "links": [
   {
    "to": "death-note-manga",
    "kind": "adapts",
    "note": "Loose adaptation."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 11,
    "label": "Film",
    "iu": {
     "label": "Set in Seattle",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Wikipedia: \"Death Note is a 2017 American supernatural crime thriller film ... loosely based on the manga of the same name\"; categories: Films set in Seattle. No in-world year is stated in the sources checked.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Death_Note_%282017_film%29&oldid=1386298602"
     ]
    },
    "rel": {
     "date": "2017-08-25",
     "end": null,
     "src": "Death Note (2017 film)",
     "note": "Wikipedia: Death Note premiered at FrightFest on August 24, 2017, and was released by Netflix on August 25, 2017."
    }
   }
  ]
 }
];

// JoJo's Bizarre Adventure seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "jojo-manga",
  "title": "JoJo's Bizarre Adventure (Parts 1–6)",
  "type": "comic",
  "wiki": "JoJo's Bizarre Adventure",
  "continuity": "jojo-manga-original",
  "studio": "hirohiko-araki",
  "platform": "weekly-sho-nen-jump",
  "chars": [],
  "notes": "One title for Parts 1–6 (the original universe); the Parts are the 'part' grouping in the arcs file. Chapters use the JoJo Wiki's overall numbering (Part 1 ch. 1 = 1 … Stone Ocean ch. 1 = 595, ch. 158 = 752). Volumes use Wikipedia's numbering: 1–63 for Parts 1–5, then Stone Ocean restarts at 1 and Wikipedia gives the overall number in brackets, \"1 (64)\" … \"17 (80)\"; the overall number is used.",
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Manga (Parts 1–6)",
    "iu": {
     "y": 1880,
     "y2": 2011,
     "label": "1880s–2011 (Parts 1–6)",
     "precision": "range",
     "confidence": "stated",
     "note": "[Wikipedia] Phantom Blood: \"The story is set in England in the middle-to-late 1880s\" (Dario Brando dies in 1880; Jonathan defeats Dio on February 7, 1889). Battle Tendency: \"Set in North America and Europe in 1938–39\". Stardust Crusaders: \"In Japan, 1987\" (note: \"The arc's setting was later changed to 1988\"). Diamond Is Unbreakable: \"In 1999, Jotaro Kujo arrives to the town of Morioh\". Golden Wind: \"Taking place in Italy in the year 2001\". Stone Ocean: \"Set near Port St. Lucie, Florida in 2011\". Each Part's year is stated on its Wikipedia article; the unit spans them. Part 3 is 1987 in the original text and 1988 after a retcon (JoJo Wiki: \"The story begins in the year 1988 in Tokyo\"), see the arcs file. Part years: Phantom Blood 1880–1889, Battle Tendency 1938–1939, Stardust Crusaders 1987/1988, Diamond Is Unbreakable 1999, Golden Wind 2001, Stone Ocean 2011.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Phantom_Blood&oldid=1387508009",
      "https://en.wikipedia.org/w/index.php?title=Battle_Tendency&oldid=1373116902",
      "https://en.wikipedia.org/w/index.php?title=Stardust_Crusaders&oldid=1386450246",
      "https://en.wikipedia.org/w/index.php?title=Diamond_Is_Unbreakable&oldid=1384847938",
      "https://en.wikipedia.org/w/index.php?title=Golden_Wind_(manga)&oldid=1379283537",
      "https://en.wikipedia.org/w/index.php?title=Stone_Ocean&oldid=1384706795",
      "https://jojowiki.com/Stardust_Crusaders?oldid=1339967"
     ]
    },
    "rel": {
     "date": "1987-01-01",
     "end": "2003-04-08",
     "src": "JoJo's Bizarre Adventure",
     "note": "Wikipedia: [JoJo's Bizarre Adventure] began serialization in the weekly shōnen manga anthology Weekly Shōnen Jump's combined issue #1–2 of 1987, published by Shueisha on January 1, 1987. [Stone Ocean] serialized in Weekly Shōnen Jump from December 7, 1999, to April 8, 2003"
    }
   }
  ]
 },
 {
  "id": "jojo-manga-sbr",
  "title": "JoJo's Bizarre Adventure (Parts 7–9: Steel Ball Run, JoJolion, The JoJoLands)",
  "type": "comic",
  "wiki": "Steel Ball Run",
  "continuity": "jojo-manga-sbr",
  "studio": "hirohiko-araki",
  "platform": "ultra-jump",
  "chars": [],
  "notes": "One title for Parts 7–9 in the rebooted universe. Chapters use the JoJo Wiki's overall numbering (Steel Ball Run ch. 1 = 753, JoJolion ch. 1 = 848, The JoJoLands ch. 1 = 958). Each Part restarts its volume numbering at 1; Wikipedia also gives the overall number in brackets (Steel Ball Run \"1 (81)\" … The JoJoLands \"9 (140)\"), and the overall number is used.",
  "links": [
   {
    "to": "jojo-manga",
    "kind": "reboot-of",
    "note": "Separate universe; shares names and a few Stands only."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 4,
    "label": "Manga (Parts 7–9)",
    "iu": {
     "y": 1890,
     "y2": 2011,
     "label": "1890–2011, then the early 2020s",
     "precision": "range",
     "confidence": "stated",
     "note": "[Steel Ball Run] Set in the United States in 1890 … [JoJolion] Set in Japan in 2011 … [The JoJoLands] Set in the U.S. state of Hawaii in the early 2020s The JoJoLands is only \"early 2020s\": the JoJo Wiki says \"the year that The JOJOLands takes place isn't stated, several contradictory elements point to different dates\", so year_end stops at JoJolion's 2011.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Steel_Ball_Run&oldid=1388057810",
      "https://en.wikipedia.org/w/index.php?title=JoJolion&oldid=1380684380",
      "https://en.wikipedia.org/w/index.php?title=The_JoJoLands&oldid=1387937701",
      "https://jojowiki.com/The_JOJOLands?oldid=1361669"
     ]
    },
    "rel": {
     "date": "2004-01-19",
     "end": null,
     "src": "Steel Ball Run",
     "note": "Wikipedia: [Steel Ball Run infobox] Weekly Shōnen Jump (January 19 – October 16, 2004), Ultra Jump (March 19, 2005 – April 19, 2011) … [The JoJoLands infobox] first = February 17, 2023 (ongoing)"
    }
   }
  ]
 },
 {
  "id": "jojo-rohan-manga",
  "title": "Thus Spoke Rohan Kishibe",
  "type": "comic",
  "wiki": "Thus Spoke Rohan Kishibe",
  "continuity": "jojo-manga-original",
  "studio": "hirohiko-araki",
  "platform": "weekly-sho-nen-jump",
  "chars": [],
  "notes": "Ongoing one-shot series; three volumes (2013, 2018, 2025).",
  "links": [
   {
    "to": "jojo-manga",
    "kind": "spinoff",
    "note": "Spin-off of Diamond Is Unbreakable."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 2,
    "label": "One-shots",
    "iu": {
     "label": "After Part 4 (various)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Diamond Is Unbreakable] Thus Spoke Rohan Kishibe ~Episode 16.. Confessional~, starring Rohan after the events of Part 4. … Thus Spoke Rohan Kishibe ~Mutsukabezaka~, set seven years after the events of Part IV. Episodic one-shots with no single year. Only Mutsu-kabe Hill is placed (seven years after Part 4: 1999 + 7 = 2006). Ranked after the Parts 1–6 manga unit, since a unit cannot sit inside it.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Diamond_Is_Unbreakable&oldid=1384847938"
     ]
    },
    "rel": {
     "date": "1997-07-07",
     "end": null,
     "src": "Thus Spoke Rohan Kishibe",
     "note": "Wikipedia: It began with \"Episode 16: At a Confessional\", which was published by Shueisha on July 7, 1997, in Weekly Shōnen Jump #30/1997."
    }
   }
  ]
 },
 {
  "id": "jojo-rohan-at-the-louvre",
  "title": "Rohan at the Louvre",
  "type": "graphic-novel",
  "wiki": "Thus Spoke Rohan Kishibe",
  "continuity": "jojo-manga-original",
  "studio": "hirohiko-araki",
  "platform": "ultra-jump",
  "chars": [],
  "notes": "Full-colour 123-page story made for the Louvre's 2009 comics exhibition.",
  "links": [
   {
    "to": "jojo-rohan-manga",
    "kind": "spinoff",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 3,
    "label": "Graphic novel",
    "iu": {
     "label": "After Part 4",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No year stated; a Rohan Kishibe story, so after Diamond Is Unbreakable.",
     "src": []
    },
    "rel": {
     "date": "2010-03-19",
     "end": null,
     "src": "Thus Spoke Rohan Kishibe",
     "note": "Wikipedia: Rohan at the Louvre (Ultra Jump, March 19 – May 19, 2010) … Rohan at the Louvre was originally released in France on April 9, 2010. [hardcover May 27, 2011]"
    }
   }
  ]
 },
 {
  "id": "jojo-anime",
  "title": "JoJo's Bizarre Adventure (TV series)",
  "type": "animated-series",
  "wiki": "JoJo's Bizarre Adventure (TV series)",
  "continuity": "jojo-anime-original",
  "studio": "david-production",
  "platform": "tokyo-mx",
  "chars": [],
  "notes": "Season 5 premiered on Netflix before Japanese TV. Season 6 (Steel Ball Run) is a separate title because it is in the rebooted universe.",
  "links": [
   {
    "to": "jojo-manga",
    "kind": "adapts",
    "note": "Adapts Parts 1–6."
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 5,
    "label": "Season 1: Phantom Blood & Battle Tendency",
    "season": 1,
    "episodes": 26,
    "iu": {
     "y": 1880,
     "y2": 1939,
     "label": "1880s–1939",
     "precision": "range",
     "confidence": "stated",
     "note": "The first part, Phantom Blood, is set in the early-to-late 1880s in England. … The second part, Battle Tendency, takes place in 1939. … [ep. 10] In 1938, Speedwagon, now a wealthy oil tycoon, travels with Straizo to Mexico Episode 1 opens with a prologue in 1868 (\"In 1868 England, petty thief Dario Brando…\"); the range starts at the 1880s main story.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=JoJo's_Bizarre_Adventure_season_1&oldid=1386619568"
     ]
    },
    "rel": {
     "date": "2012-10-06",
     "end": "2013-04-06",
     "src": "JoJo's Bizarre Adventure (TV series)",
     "note": "Wikipedia: Series overview: Phantom Blood 9 episodes, October 6 – December 1, 2012; Battle Tendency 17 episodes, December 8, 2012 – April 6, 2013."
    }
   },
   {
    "key": "s2",
    "rank": 6,
    "label": "Season 2: Stardust Crusaders",
    "season": 2,
    "episodes": 48,
    "iu": {
     "y": 1987,
     "label": "1987",
     "precision": "year",
     "confidence": "stated",
     "note": "In Japan in 1987, Jotaro has willingly turned himself into jail, refusing to leave as he believes his Stand Star Platinum … is an evil spirit The anime season's article states 1987; the manga's setting was later retconned to 1988 (see the manga unit). The second half aired as \"Battle in Egypt\".",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=JoJo's_Bizarre_Adventure:_Stardust_Crusaders&oldid=1387727010"
     ]
    },
    "rel": {
     "date": "2014-04-05",
     "end": "2015-06-20",
     "src": "JoJo's Bizarre Adventure (TV series)",
     "note": "Wikipedia: Series overview: 24 episodes April 5 – September 13, 2014; 24 episodes January 10 – June 20, 2015."
    }
   },
   {
    "key": "s3",
    "rank": 7,
    "label": "Season 3: Diamond Is Unbreakable",
    "season": 3,
    "episodes": 39,
    "iu": {
     "y": 1999,
     "label": "1999",
     "precision": "year",
     "confidence": "stated",
     "note": "Set in 1999, the season follows the adventures of Josuke Higashikata … In April 1999, Jotaro Kujo, now a marine explorer, travels to the Japanese town of Morioh",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=JoJo's_Bizarre_Adventure:_Diamond_Is_Unbreakable&oldid=1381560236"
     ]
    },
    "rel": {
     "date": "2016-04-02",
     "end": "2016-12-24",
     "src": "JoJo's Bizarre Adventure (TV series)",
     "note": "Wikipedia: [Season article infobox] first_aired April 2, 2016; last_aired December 24, 2016 (episode 1: April 2, 2016)."
    }
   },
   {
    "key": "s4",
    "rank": 9,
    "label": "Season 4: Golden Wind",
    "season": 4,
    "episodes": 39,
    "iu": {
     "y": 2001,
     "label": "2001",
     "precision": "year",
     "confidence": "stated",
     "note": "Set in Italy during 2001, two years after the events of Diamond is Unbreakable",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=JoJo's_Bizarre_Adventure:_Golden_Wind&oldid=1388235435"
     ]
    },
    "rel": {
     "date": "2018-10-06",
     "end": "2019-07-28",
     "src": "JoJo's Bizarre Adventure (TV series)",
     "note": "Wikipedia: Series overview: 39 episodes, October 6, 2018 – July 28, 2019."
    }
   },
   {
    "key": "s5",
    "rank": 10,
    "label": "Season 5: Stone Ocean",
    "season": 5,
    "episodes": 38,
    "iu": {
     "y": 2011,
     "label": "2011",
     "precision": "year",
     "confidence": "stated",
     "note": "Set in 2011 in the United States, Jolyne Cujoh is sentenced to 15 years in prison",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=JoJo's_Bizarre_Adventure:_Stone_Ocean&oldid=1388618599"
     ]
    },
    "rel": {
     "date": "2021-12-01",
     "end": "2022-12-01",
     "src": "JoJo's Bizarre Adventure (TV series)",
     "note": "Wikipedia: The first twelve episodes of Stone Ocean were initially released worldwide as part of an original net animation season on Netflix on December 1, 2021 … the next twelve episodes released worldwide on September 1, 2022, and the final fourteen episodes were released on December 1 of the same year."
    }
   }
  ]
 },
 {
  "id": "jojo-rohan-ova",
  "title": "Thus Spoke Rohan Kishibe (OVA)",
  "type": "special",
  "wiki": "Thus Spoke Kishibe Rohan",
  "continuity": "jojo-anime-original",
  "studio": "david-production",
  "platform": "home-media",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "jojo-rohan-manga",
    "kind": "adapts",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 8,
    "label": "OVAs 1–4",
    "episodes": 4,
    "iu": {
     "label": "After Diamond Is Unbreakable",
     "precision": "relative",
     "confidence": "inferred",
     "note": "An original video animation (OVA) based on the \"Millionaire Village\" episode of the Thus Spoke Rohan Kishibe spin-off manga was distributed in 2017 to those who purchased every DVD or Blu-ray volume of Diamond Is Unbreakable. Placed in the TV anime continuity because David Production made it as a Diamond Is Unbreakable bonus with the same staff; no source dates it. Ranked after season 3.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=JoJo's_Bizarre_Adventure&oldid=1382026619"
     ]
    },
    "rel": {
     "date": "2017",
     "end": "2019-12-08",
     "src": "Thus Spoke Kishibe Rohan",
     "note": "Wikipedia: OVA 1 \"Episode 5: Millionaire Village\" 2017; OVA 2 July 19, 2018; OVAs 3–4 December 8, 2019 … Two more OVA episodes adapting the \"At a Confessional\" and \"The Run\" episodes were screened in Japanese theaters in December 2019 and released on DVD and Blu-ray in March 2020."
    }
   }
  ]
 },
 {
  "id": "jojo-steel-ball-run-anime",
  "title": "Steel Ball Run: JoJo's Bizarre Adventure",
  "type": "animated-series",
  "wiki": "Steel Ball Run: JoJo's Bizarre Adventure",
  "continuity": "jojo-anime-sbr",
  "studio": "david-production",
  "platform": "netflix",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "jojo-manga-sbr",
    "kind": "adapts",
    "note": "Adapts Steel Ball Run (Part 7)."
   },
   {
    "to": "jojo-anime",
    "kind": "references",
    "note": "Same studio and series branding; different universe."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 11,
    "label": "Season 1 (Wikipedia: season 6)",
    "episodes": 12,
    "iu": {
     "y": 1890,
     "label": "September 1890",
     "precision": "year",
     "confidence": "stated",
     "note": "In September 1890, 3,852 jockeys from around the world assemble in San Diego to take part in the Steel Ball Run",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Steel_Ball_Run:_JoJo's_Bizarre_Adventure&oldid=1388518340"
     ]
    },
    "rel": {
     "date": "2026-03-19",
     "end": "2026-12-04",
     "src": "Steel Ball Run: JoJo's Bizarre Adventure",
     "note": "Wikipedia: The season premiered its first episode on Netflix on March 19, 2026. The next cours, which will consist of 11 episodes each, begun streaming weekly on September 25 of the same year. (Series overview: 1 episode March 19, 2026; 11 episodes September 25 – December 4, 2026.)"
    }
   }
  ]
 },
 {
  "id": "jojo-ova",
  "title": "JoJo's Bizarre Adventure (OVA)",
  "type": "animated-series",
  "wiki": "JoJo's Bizarre Adventure (OVA)",
  "continuity": "jojo-ova-appp",
  "studio": "appp",
  "platform": "home-media",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "jojo-manga",
    "kind": "adapts",
    "note": "Adapts Stardust Crusaders."
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 12,
    "label": "Episodes 1–7 (2000–2002 prequel episodes)",
    "season": 1,
    "episodes": 7,
    "iu": {
     "y": 1987,
     "label": "1987",
     "precision": "year",
     "confidence": "stated",
     "note": "Set in 1987, the series follows Jotaro Kujo, who has developed a mysterious power known as a Stand.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=JoJo's_Bizarre_Adventure_(OVA)&oldid=1387086387"
     ]
    },
    "rel": {
     "date": "2000-05-25",
     "end": "2002-01-25",
     "src": "JoJo's Bizarre Adventure (OVA)",
     "note": "Wikipedia: The series was released by Klock Worx on DVD and VHS from 2000 to 2002, starting with seven newly produced prequel episodes adapting the beginning of the arc. (Episode table: 1 May 25, 2000 … 7 January 25, 2002.)"
    }
   },
   {
    "key": "s2",
    "rank": 13,
    "label": "Episodes 8–13 (1993–1994 episodes)",
    "season": 2,
    "episodes": 6,
    "iu": {
     "y": 1987,
     "label": "1987",
     "precision": "year",
     "confidence": "stated",
     "note": "Set in 1987, the series follows Jotaro Kujo",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=JoJo's_Bizarre_Adventure_(OVA)&oldid=1387086387"
     ]
    },
    "rel": {
     "date": "1993-11-19",
     "end": "1994-11-18",
     "src": "JoJo's Bizarre Adventure (OVA)",
     "note": "Wikipedia: The first set of six episodes, which begin during the middle of the arc, were released by Pony Canyon on VHS and Laserdisc from 1993 to 1994. (Infobox: November 19, 1993 – November 18, 1994.)"
    }
   }
  ]
 },
 {
  "id": "jojo-phantom-blood-film",
  "title": "JoJo's Bizarre Adventure: Phantom Blood",
  "type": "animated-film",
  "wiki": "Phantom Blood",
  "continuity": "jojo-phantom-blood-2007",
  "studio": "appp",
  "platform": "theatrical",
  "chars": [],
  "notes": "Never released on home video.",
  "links": [
   {
    "to": "jojo-manga",
    "kind": "adapts",
    "note": "Adapts Phantom Blood."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 14,
    "label": "Film",
    "iu": {
     "label": "Story order only",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Wikipedia's short film section gives no setting year for the film itself; the manga's 1880s are not carried across continuities.",
     "src": []
    },
    "rel": {
     "date": "2007-02-17",
     "end": null,
     "src": "Phantom Blood",
     "note": "Wikipedia: A.P.P.P. also produced JoJo's Bizarre Adventure: Phantom Blood, a feature film adaptation of the manga's first arc; it was released theatrically in Japan on February 17, 2007."
    }
   }
  ]
 },
 {
  "id": "jojo-diamond-is-unbreakable-chapter-1",
  "title": "JoJo's Bizarre Adventure: Diamond Is Unbreakable – Chapter I",
  "type": "film",
  "wiki": "JoJo's Bizarre Adventure: Diamond Is Unbreakable – Chapter 1",
  "continuity": "jojo-live-action-2017",
  "studio": "toho",
  "platform": "theatrical",
  "chars": [],
  "notes": "Planned sequels were never made.",
  "links": [
   {
    "to": "jojo-manga",
    "kind": "adapts",
    "note": "Adapts the start of Diamond Is Unbreakable."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 15,
    "label": "Film",
    "iu": {
     "label": "Story order only",
     "precision": "relative",
     "confidence": "inferred",
     "note": "The film's article sets it in the fictional town of Morioh but gives no year.",
     "src": []
    },
    "rel": {
     "date": "2017-08-04",
     "end": null,
     "src": "JoJo's Bizarre Adventure: Diamond Is Unbreakable – Chapter 1",
     "note": "Wikipedia: It was released in Japan by Toho and Warner Bros. Pictures on August 4, 2017. (Premiere: Neuchâtel, July 2, 2017.)"
    }
   }
  ]
 },
 {
  "id": "jojo-rohan-drama",
  "title": "Thus Spoke Rohan Kishibe (TV series)",
  "type": "series",
  "wiki": "Thus Spoke Kishibe Rohan",
  "continuity": "jojo-rohan-live-action",
  "studio": "nhk-enterprises",
  "platform": "nhk",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "jojo-rohan-manga",
    "kind": "adapts",
    "note": "Also adapts some Diamond Is Unbreakable arcs (Cheap Trick, Rosham Boy)."
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 16,
    "label": "Season 1",
    "season": 1,
    "episodes": 3,
    "iu": {
     "label": "Episodic; release order",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Episodic stories with no stated year; ordered by release.",
     "src": []
    },
    "rel": {
     "date": "2020-12-28",
     "end": "2020-12-30",
     "src": "Thus Spoke Kishibe Rohan",
     "note": "Wikipedia: NHK announced on October 13, 2020 that it was producing a three-episode live-action mini-series … aired on NHK General TV and NHK BS4K on December 28 through December 30."
    }
   },
   {
    "key": "s2",
    "rank": 17,
    "label": "Season 2",
    "season": 2,
    "episodes": 3,
    "iu": {
     "label": "Episodic; release order",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Episodic stories with no stated year; ordered by release.",
     "src": []
    },
    "rel": {
     "date": "2021-12-27",
     "end": "2021-12-29",
     "src": "Thus Spoke Kishibe Rohan",
     "note": "Wikipedia: On August 15, 2021, NHK announced that a second season the series would be aired from December 27 through the 29th. The second season consisted of three episodes"
    }
   },
   {
    "key": "s3",
    "rank": 18,
    "label": "Season 3",
    "season": 3,
    "episodes": 2,
    "iu": {
     "label": "Episodic; release order",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Episodic stories with no stated year; ordered by release.",
     "src": []
    },
    "rel": {
     "date": "2022-12-26",
     "end": "2022-12-27",
     "src": "Thus Spoke Kishibe Rohan",
     "note": "Wikipedia: On August 20, 2022, NHK announced a third season to begin airing on December 26. (Episodes 7–8: December 26 and 27, 2022.)"
    }
   },
   {
    "key": "s4",
    "rank": 20,
    "label": "Season 4",
    "season": 4,
    "episodes": 1,
    "iu": {
     "label": "Episodic; release order",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Episodic stories with no stated year; ordered by release.",
     "src": []
    },
    "rel": {
     "date": "2024-05-05",
     "end": "2024-05-05",
     "src": "Thus Spoke Kishibe Rohan",
     "note": "Wikipedia: On April 1, 2024, NHK announced that a fourth season would premiere on May 5. This fourth season consisted of a single episode adapting the \"Poaching Seashore\" story"
    }
   },
   {
    "key": "special-1",
    "rank": 21,
    "label": "Special: The Other Poaching Seashore",
    "episodes": 1,
    "iu": {
     "label": "Episodic; release order",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Episodic stories with no stated year; ordered by release.",
     "src": []
    },
    "rel": {
     "date": "2024-05-18",
     "end": "2024-05-18",
     "src": "Thus Spoke Kishibe Rohan",
     "note": "Wikipedia: A short special episode was released exclusively on Amazon Prime Video on May 18, depicting a conversation between the characters Kyoka Izumi and Hatsune Morishima."
    }
   },
   {
    "key": "special-2",
    "rank": 23,
    "label": "Special: Kyoka Izumi Will Not Be Silenced",
    "episodes": 1,
    "iu": {
     "label": "Episodic; release order",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Episodic stories with no stated year; ordered by release.",
     "src": []
    },
    "rel": {
     "date": "2026-05-04",
     "end": "2026-05-04",
     "src": "Thus Spoke Kishibe Rohan",
     "note": "Wikipedia: A special episode centered around the character Kyoka Izumi was announced on March 3, 2026 and premiered on May 4."
    }
   }
  ]
 },
 {
  "id": "jojo-rohan-at-the-louvre-film",
  "title": "Rohan at the Louvre (film)",
  "type": "film",
  "wiki": "Thus Spoke Kishibe Rohan",
  "continuity": "jojo-rohan-live-action",
  "studio": "nhk-enterprises",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "jojo-rohan-at-the-louvre",
    "kind": "adapts",
    "note": ""
   },
   {
    "to": "jojo-rohan-drama",
    "kind": "spinoff",
    "note": "Film of the NHK series, same cast."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 19,
    "label": "Film",
    "iu": {
     "label": "Episodic; release order",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No stated year; ordered by release among the live-action stories.",
     "src": []
    },
    "rel": {
     "date": "2023-05-26",
     "end": null,
     "src": "Thus Spoke Kishibe Rohan",
     "note": "Wikipedia: On January 4, 2023, it was announced that the series would receive a live-action film on May 26. The film was titled Rohan at the Louvre, based on the manga story of the same name. The cast and staff from the series returned for the film."
    }
   }
  ]
 },
 {
  "id": "jojo-rohan-confessional-film",
  "title": "Thus Spoke Kishibe Rohan: At a Confessional",
  "type": "film",
  "wiki": "Thus Spoke Kishibe Rohan",
  "continuity": "jojo-rohan-live-action",
  "studio": "nhk-enterprises",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "jojo-rohan-manga",
    "kind": "adapts",
    "note": "Adapts \"At a Confessional\"."
   },
   {
    "to": "jojo-rohan-drama",
    "kind": "spinoff",
    "note": "Second film of the NHK series."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 22,
    "label": "Film",
    "iu": {
     "label": "Episodic; release order",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No stated year; ordered by release among the live-action stories.",
     "src": []
    },
    "rel": {
     "date": "2025-05-23",
     "end": null,
     "src": "Thus Spoke Kishibe Rohan",
     "note": "Wikipedia: On January 6, 2025, the series's second live-action film, Thus Spoke Kishibe Rohan: At a Confessional, was announced. The film, based on the titular story from the manga, premiered on May 23."
    }
   }
  ]
 }
];

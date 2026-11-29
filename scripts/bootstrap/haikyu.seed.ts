// Haikyu!! seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "haikyu-manga",
  "title": "Haikyu!!",
  "type": "comic",
  "wiki": "Haikyu!!",
  "continuity": "haikyu-manga",
  "studio": "haruichi-furudate",
  "platform": "weekly-sho-nen-jump",
  "chars": [],
  "notes": "Chapters 1-402 in 45 volumes (volumes file); complete. Haikyubu!! (spin-off) and the one-shots are not included.",
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Manga",
    "iu": {
     "y": 2012,
     "y2": 2018,
     "label": "2012 to 2018",
     "precision": "range",
     "confidence": "stated",
     "note": "Haikyuu Wiki (Timeline): \"An official timeline of Haikyū!! was released in the 6-7th issue of Weekly Shōnen Jump's 2020 series. ... It confirms that majority of the series took place during 2012 - 2013 and Hinata being born in 1996.\" Timeline, 2012: \"April: Hinata enrolls in Karasuno and finds Kageyama there\"; 2018: \"November 17th: Hinata faces off against Kageyama in the V.League\" (chapter 379). The main story runs April 2012 to January 2013 (Karasuno's first year); the final arc jumps to 2015-2018 (Hinata in Brazil 2016-2018, V.League Nov 17, 2018). Opening flashbacks go back to 2008 and 2011. The wiki adds later special-chapter events (2019-2022) that are not in the numbered chapters.",
     "src": [
      "https://haikyuu.fandom.com/wiki/Timeline?oldid=155145"
     ]
    },
    "rel": {
     "date": "2012-02-20",
     "end": "2020-07-20",
     "src": "Haikyu!!",
     "note": "Wikipedia: Infobox: first = February 20, 2012; last = July 20, 2020; volumes = 45. Lead: \"serialized ... from February 2012 to July 2020, with its chapters collected in 45 tankōbon volumes\"."
    }
   }
  ]
 },
 {
  "id": "haikyu-anime",
  "title": "Haikyu!! (anime)",
  "type": "animated-series",
  "wiki": "Haikyu!!",
  "continuity": "haikyu-anime",
  "studio": "production-ig",
  "platform": "mbs",
  "chars": [],
  "notes": "OVAs (five, 2014-2020) and the four compilation films (2015, 2017) are left out; the compilation films re-cut seasons 1-3. Season 4 is split into two cours (episodes 61-72 and 73-85).",
  "links": [
   {
    "to": "haikyu-manga",
    "kind": "adapts",
    "note": "Adapts chapters 1-369."
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 2,
    "label": "Season 1",
    "season": 1,
    "episodes": 25,
    "iu": {
     "y": 2012,
     "y2": 2012,
     "label": "April to June 2012",
     "precision": "year",
     "confidence": "inferred",
     "note": "Haikyuu Wiki (Arcs): \"Karasuno High Team Formation Arc: Chapters 1-35, Episodes: Season 1, 1-14\"; \"Interhigh Arc: Chapters: 36-71, Episodes: Season 1, 15-25\". Timeline: \"April: Hinata enrolls in Karasuno\"; \"June: Karasuno loses to Aoba Johsai in the third round of the Interhigh Preliminaries\". Derived: the season's arcs (Karasuno formation, Interhigh) fall between April and June 2012 on the official timeline.",
     "src": [
      "https://haikyuu.fandom.com/wiki/Arcs?oldid=160278",
      "https://haikyuu.fandom.com/wiki/Timeline?oldid=155145"
     ]
    },
    "rel": {
     "date": "2014-04-06",
     "end": "2014-09-21",
     "src": "Haikyu!!",
     "note": "Wikipedia: Wikipedia: \"aired from April 6 to September 21, 2014\"; episode list: 25 episodes, 2014-04-06 to 2014-09-21."
    }
   },
   {
    "key": "s2",
    "rank": 3,
    "label": "Season 2",
    "season": 2,
    "episodes": 25,
    "iu": {
     "y": 2012,
     "y2": 2012,
     "label": "July to October 2012",
     "precision": "year",
     "confidence": "inferred",
     "note": "Haikyuu Wiki (Arcs): \"Tokyo Expedition Arc: Chapters: 72-96, Episodes: Season 2, 1-11\"; \"Spring High Preliminary Arc: Chapters: 97-206, Episodes: Season 2, 11-25, and Season 3, 1-10\". Timeline: \"July: Tokyo training camp\"; \"August: Spring National Tournament Miyagi Prefecture Qualifying Rounds\". Derived: the Tokyo training camp (July 2012) and the start of the Spring High preliminaries (August onward, 2012).",
     "src": [
      "https://haikyuu.fandom.com/wiki/Arcs?oldid=160278",
      "https://haikyuu.fandom.com/wiki/Timeline?oldid=155145"
     ]
    },
    "rel": {
     "date": "2015-10-04",
     "end": "2016-03-27",
     "src": "Haikyu!!",
     "note": "Wikipedia: Wikipedia: \"A second season aired from October 4, 2015, to March 27, 2016\"; episode list: 25 episodes."
    }
   },
   {
    "key": "s3",
    "rank": 4,
    "label": "Season 3",
    "season": 3,
    "episodes": 10,
    "iu": {
     "y": 2012,
     "y2": 2012,
     "label": "October 2012",
     "precision": "year",
     "confidence": "inferred",
     "note": "Haikyuu Wiki (Arcs): \"Spring High Preliminary Arc ... Season 2, 11-25, and Season 3, 1-10\". Timeline: \"October 25-27: Miyagi Prefecture Spring Tournament Qualifiers ... Karasuno vs. Johzenji High, Wakutani Minami High, Aoba Johsai High, and Shiratorizawa Academy\". Derived: season 3 is the Aoba Johsai semifinal and the Shiratorizawa final of the qualifiers, held October 25-27, 2012.",
     "src": [
      "https://haikyuu.fandom.com/wiki/Arcs?oldid=160278",
      "https://haikyuu.fandom.com/wiki/Timeline?oldid=155145"
     ]
    },
    "rel": {
     "date": "2016-10-08",
     "end": "2016-12-10",
     "src": "Haikyu!!",
     "note": "Wikipedia: Wikipedia: \"A third season ... aired from October 8 to December 10, 2016\"; episode list: 10 episodes."
    }
   },
   {
    "key": "s4",
    "rank": 5,
    "label": "Season 4",
    "season": 4,
    "episodes": 25,
    "iu": {
     "y": 2012,
     "y2": 2013,
     "label": "December 2012 to January 2013",
     "precision": "range",
     "confidence": "inferred",
     "note": "Haikyuu Wiki (Arcs): \"Tokyo Nationals Arc: Chapters: 207-369, Episodes: Season 4, 1-25\". Timeline: \"December: All-Japan Youth Training Camp and Miyagi Prefecture First Years Training Camp\"; 2013: \"January 4th: Karasuno leaves for Tokyo\"; \"5th: Karasuno vs. Tsubakihara Academy\"; \"6th: Karasuno vs. Inarizaki High\". Derived: the Tokyo Nationals Arc opens with the December 2012 camps and plays out in the January 2013 Spring Tournament.",
     "src": [
      "https://haikyuu.fandom.com/wiki/Arcs?oldid=160278",
      "https://haikyuu.fandom.com/wiki/Timeline?oldid=155145"
     ]
    },
    "rel": {
     "date": "2020-01-11",
     "end": "2020-12-19",
     "src": "Haikyu!!",
     "note": "Wikipedia: Wikipedia: \"It ran for 25 episodes, with the first cour running weekly from January 11, 2020, to April 4, 2020 ... The second cour aired from October 3 to December 19, 2020\"."
    }
   }
  ]
 },
 {
  "id": "haikyu-dumpster-battle",
  "title": "Haikyu!! The Dumpster Battle",
  "type": "animated-film",
  "wiki": "Haikyu!! The Dumpster Battle",
  "continuity": "haikyu-anime",
  "studio": "production-ig",
  "platform": "theatrical",
  "chars": [],
  "notes": "Wikipedia: Final film 1 of 2 (\"On August 13, 2022, two Haikyu!! Final anime films were announced\").",
  "links": [
   {
    "to": "haikyu-anime",
    "kind": "sequel",
    "note": "Direct sequel to the TV series (Haikyu!! Final, part 1)."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 6,
    "label": "Film",
    "iu": {
     "y": 2013,
     "y2": 2013,
     "label": "January 2013",
     "precision": "year",
     "confidence": "inferred",
     "note": "Wikipedia (premise): \"Karasuno High School and Nekoma High School face each other in an official match for the first time, in the third round of the Spring Nationals.\" Haikyuu Wiki (Timeline), January 2013: \"7th: Karasuno vs. Nekoma High and loses to Kamomedai High in the Spring Tournament quarterfinals\". Arcs page: Tokyo Nationals Arc lists the film. Derived: the Spring Nationals match on the wiki timeline (January 2013); the film states no year.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Haikyu!!_The_Dumpster_Battle&oldid=1375703713",
      "https://haikyuu.fandom.com/wiki/Timeline?oldid=155145",
      "https://haikyuu.fandom.com/wiki/Arcs?oldid=160278"
     ]
    },
    "rel": {
     "date": "2024-02-16",
     "end": null,
     "src": "Haikyu!! The Dumpster Battle",
     "note": "Wikipedia: Wikipedia: \"Haikyu!! The Dumpster Battle was released by Toho in Japan on February 16, 2024.\" (Infobox: released = 2024-02-16)"
    }
   }
  ]
 },
 {
  "id": "haikyu-vs-the-little-giant",
  "title": "Haikyu!! vs. The Little Giant",
  "type": "animated-film",
  "wiki": "Haikyu!!",
  "continuity": "haikyu-anime",
  "studio": "production-ig",
  "platform": "theatrical",
  "chars": [],
  "notes": "Announced with a year only (2027); the exact date is not given. The anime short Haikyu!! Where Monsters Go (released alongside) is not included.",
  "links": [
   {
    "to": "haikyu-dumpster-battle",
    "kind": "sequel",
    "note": "Haikyu!! Final, part 2."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 7,
    "label": "Film",
    "iu": {
     "y": 2013,
     "y2": 2013,
     "label": "January 2013",
     "precision": "year",
     "confidence": "inferred",
     "note": "Haikyuu Wiki (Arcs): Tokyo Nationals Arc \"Movies: 1, 2\" (Haikyū!! The Movie: VS The Little Giant); arc text: \"During the fourth round, Karasuno plays against Kamomedai High ... a Small Giant of their own\". Timeline, January 2013: \"7th: ... loses to Kamomedai High in the Spring Tournament quarterfinals\". Derived: the Kamomedai match is in the same January 2013 Spring Tournament. The wiki ties the second film to the Tokyo Nationals Arc but names no match, so this is inferred.",
     "src": [
      "https://haikyuu.fandom.com/wiki/Arcs?oldid=160278",
      "https://haikyuu.fandom.com/wiki/Timeline?oldid=155145"
     ]
    },
    "rel": {
     "date": "2027",
     "end": null,
     "src": "Haikyu!!",
     "note": "Wikipedia: Wikipedia (Haikyu!!): \"The second film, Haikyu!! vs. The Little Giant, is set to be released in 2027 along with the anime short Haikyu!! Where Monsters Go.\""
    }
   }
  ]
 }
];

// Heroes seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "heroes",
  "title": "Heroes",
  "type": "series",
  "wiki": "Heroes (American TV series)",
  "continuity": "heroes-main",
  "studio": "tailwind-productions",
  "platform": "nbc",
  "chars": [],
  "notes": "Wikipedia: \"aired on NBC for four seasons from September 25, 2006, to February 8, 2010\" (78 episodes: 23+11+25+19). The web series Heroes: Evolutions / Dark Matters and the graphic novels are not included.",
  "links": [
   {
    "to": "heroes-reborn",
    "kind": "sequel",
    "note": "Heroes Reborn continues the story"
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 1,
    "label": "Season 1",
    "season": 1,
    "episodes": 23,
    "iu": {
     "y": 2006,
     "label": "October – November 2006",
     "precision": "year",
     "confidence": "stated",
     "note": "Wikipedia (Heroes season 1, episode 1 summary): \"In October 2006, people around the world discover that they have superpowers.\" Heroes Wiki (Timeline), under 2006: \"October 2-November 8 — Events of Season One.\" The season also shows a future in 2011 (the destruction of New York, \"five years after\"); the main story is 2006.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Heroes_season_1&oldid=1379928151"
     ]
    },
    "rel": {
     "date": "2006-09-25",
     "end": "2007-05-21",
     "src": "Heroes (American TV series)",
     "note": "Wikipedia: infobox: first_aired {{Start date|2006|09|25}}, last_aired {{End date|2007|5|21}}, num_episodes 23."
    }
   },
   {
    "key": "s2",
    "rank": 2,
    "label": "Season 2",
    "season": 2,
    "episodes": 11,
    "iu": {
     "y": 2007,
     "label": "From March 2007",
     "precision": "year",
     "confidence": "stated",
     "note": "Wikipedia (Heroes season 2, episode 1 summary): \"In March 2007, Suresh and Bennet are conspiring to bring the Company down.\" Heroes (TV series): \"Season two, known as 'Volume Two: Generations,' begins four months after the events at Kirby Plaza.\" Season 1 ended in November 2006 (Heroes Wiki), and four months later is March 2007: consistent.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Heroes_season_2&oldid=1379928153"
     ]
    },
    "rel": {
     "date": "2007-09-24",
     "end": "2007-12-03",
     "src": "Heroes (American TV series)",
     "note": "Wikipedia: infobox: first_aired {{Start date|2007|09|24}}, last_aired {{End date|2007|12|3}}, num_episodes 11 (\"The second season comprises a single volume of 11 episodes called Generations\", cut short by the 2007-08 writers' strike)."
    }
   },
   {
    "key": "s3",
    "rank": 3,
    "label": "Season 3",
    "season": 3,
    "episodes": 25,
    "iu": {
     "label": "After season 2 (year not found)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Wikipedia (Heroes TV series): \"Volume three begins with an assassination attempt on Nathan Petrelli\". No page checked gives the season 3 story year or the gap after season 2. No source found for a year. Story dates need not track airing (season 2 is set from March 2007 but aired from September 2007), so no year is guessed. Placed by order only.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Heroes_(American_TV_series)&oldid=1388435290"
     ]
    },
    "rel": {
     "date": "2008-09-22",
     "end": "2009-04-27",
     "src": "Heroes (American TV series)",
     "note": "Wikipedia: infobox: first_aired {{Start date|2008|09|22}}, last_aired {{End date|2009|4|27}}, num_episodes 25."
    }
   },
   {
    "key": "s4",
    "rank": 4,
    "label": "Season 4",
    "season": 4,
    "episodes": 19,
    "iu": {
     "label": "Six weeks after season 3 (year not found)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Wikipedia (Heroes TV series): \"Season four contains 'Volume Five: Redemption,' and takes place six weeks after the events of season three.\" Relative placement only; no source found for the year.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Heroes_(American_TV_series)&oldid=1388435290"
     ]
    },
    "rel": {
     "date": "2009-09-21",
     "end": "2010-02-08",
     "src": "Heroes (American TV series)",
     "note": "Wikipedia: infobox: first_aired {{Start date|2009|09|21}}, last_aired {{End date|2010|2|8}}, num_episodes 19."
    }
   }
  ]
 },
 {
  "id": "heroes-reborn",
  "title": "Heroes Reborn",
  "type": "series",
  "wiki": "Heroes Reborn (miniseries)",
  "continuity": "heroes-main",
  "studio": "studio-not-stated",
  "platform": "nbc",
  "chars": [],
  "notes": "Wikipedia calls it a miniseries / \"event series\" of 13 episodes; it was not renewed. Prequel web series Dark Matters (six chapters, July 9, 2015) is not included.",
  "links": [
   {
    "to": "heroes",
    "kind": "continues",
    "note": "continuation of the NBC series"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 5,
    "label": "Season 1",
    "episodes": 13,
    "iu": {
     "label": "Years after the original series (year not found)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Wikipedia: \"Heroes creator Tim Kring said in interviews that, rather than a direct continuation, Heroes Reborn takes place considerably after the events of the original series.\" Heroes Wiki: \"continued in the fall of 2015\" (real-world release). The 2015 in the brief is the release year; no page checked gives an in-universe year for the miniseries. Placed after season 4 by order only.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Heroes_Reborn_(miniseries)&oldid=1387219433"
     ]
    },
    "rel": {
     "date": "2015-09-24",
     "end": "2016-01-21",
     "src": "Heroes Reborn (miniseries)",
     "note": "Wikipedia: Heroes Reborn is an American television series with 13 episodes which premiered on September 24, 2015, as a continuation of the NBC superhero drama series Heroes. [infobox last_aired {{End date|2016|1|21}}]"
    }
   }
  ]
 }
];

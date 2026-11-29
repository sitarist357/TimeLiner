// Westworld seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "westworld-1973",
  "title": "Westworld",
  "type": "film",
  "wiki": "Westworld (film)",
  "continuity": "westworld-classic",
  "studio": "metro-goldwyn-mayer",
  "platform": "theatrical",
  "chars": [],
  "notes": "Written and directed by Michael Crichton. The 1996 video-game sequel Westworld 2000 (Byron Preiss Multimedia) is not included.",
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Film",
    "iu": {
     "y": 1983,
     "label": "1983",
     "precision": "year",
     "confidence": "stated",
     "note": "In 1983, a highly realistic adult amusement park called Delos features three themed \"worlds\" – Western World (the American Old West), Medieval World (medieval Europe) and Roman World",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Westworld_(film)&oldid=1359505739"
     ]
    },
    "rel": {
     "date": "1973-08-17",
     "end": null,
     "src": "Westworld (film)",
     "note": "Wikipedia: released = {{Film date|1973|08|17}}"
    }
   }
  ]
 },
 {
  "id": "futureworld",
  "title": "Futureworld",
  "type": "film",
  "wiki": "Futureworld",
  "continuity": "westworld-classic",
  "studio": "the-aubrey-company",
  "platform": "theatrical",
  "chars": [],
  "notes": "Crichton and MGM were not involved. Studio: The Aubrey Company; distributor: AIP.",
  "links": [
   {
    "to": "westworld-1973",
    "kind": "sequel",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 2,
    "label": "Film",
    "iu": {
     "y": 1985,
     "label": "1985",
     "precision": "year",
     "confidence": "stated",
     "note": "In 1985, two years after the Westworld tragedy, the Delos Corporation owners have reopened the park after spending $1.5 billion in safety improvements, and also shutting down Westworld.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Futureworld&oldid=1387217112"
     ]
    },
    "rel": {
     "date": "1976-07-14",
     "end": null,
     "src": "Futureworld",
     "note": "Wikipedia: released = {{Film date|1976|07|14}}"
    }
   }
  ]
 },
 {
  "id": "beyond-westworld",
  "title": "Beyond Westworld",
  "type": "series",
  "wiki": "Beyond Westworld",
  "continuity": "westworld-classic",
  "studio": "lou-shaw-productions",
  "platform": "cbs",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "westworld-1973",
    "kind": "sequel",
    "note": "follows the film"
   },
   {
    "to": "futureworld",
    "kind": "ignores",
    "note": "\"it ignored the 1976 film sequel Futureworld\""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 3,
    "label": "Season 1",
    "episodes": 5,
    "iu": {
     "label": "after the 1973 film",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Although the DVD box cover mentions that it follows the film's events, it ignored the 1976 film sequel Futureworld. No year is given. It follows Westworld (1973) but ignores Futureworld (a branch), so its order against Futureworld is undefined. It is ranked after Futureworld by release.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Beyond_Westworld&oldid=1377061177"
     ]
    },
    "rel": {
     "date": "1980-03-05",
     "end": "1980-03-19",
     "src": "Beyond Westworld",
     "note": "Wikipedia: first_aired = {{start date|1980|3|5}} last_aired = {{end date|1980|3|19}} num_episodes = 5 (2 originally unaired) … Only three of these episodes aired by CBS before cancellation."
    }
   }
  ]
 },
 {
  "id": "westworld-hbo",
  "title": "Westworld",
  "type": "series",
  "wiki": "Westworld (TV series)",
  "continuity": "westworld-hbo",
  "studio": "hbo-entertainment",
  "platform": "hbo",
  "chars": [],
  "notes": "Created by Jonathan Nolan and Lisa Joy. Infobox: 4 seasons, 36 episodes, 2016-10-02 to 2022-08-14. HBO cancelled the planned fifth season in November 2022. The tie-in games (Westworld mobile, Westworld Awakening) are not included.",
  "links": [
   {
    "to": "westworld-1973",
    "kind": "remake",
    "note": "\"based upon the 1973 film … and loosely upon its 1976 sequel, Futureworld\""
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 4,
    "label": "Season 1",
    "season": 1,
    "episodes": 10,
    "iu": {
     "y": 2052,
     "label": "2052 (William's storyline about 30 years earlier)",
     "precision": "year",
     "confidence": "disputed",
     "note": "[Westworld Wiki, Timeline] Maeve's near escape was marked at June 15, 2052, on Delos' security footage. Several official sources cite the time period of 2053. … ==2022== Dates taken from William/Man in Black's comment that he has been coming to the park for \"30 years\" [Wikipedia, season 1] Ford … spent the last thirty-five years preparing them to fight back. From the fan wiki only. 2052 comes from a date on Delos security footage shown on screen, but the same page notes official sources citing 2053 (and one citing 2058), so it is disputed. The season's second timeline (young William and Logan) is about 30 years earlier, c. 2022 by fan arithmetic. Arnold died about 35 years before the present.",
     "src": [
      "https://westworld.fandom.com/wiki/Timeline?oldid=45172"
     ]
    },
    "rel": {
     "date": "2016-10-02",
     "end": "2016-12-04",
     "src": "Westworld (TV series)",
     "note": "Wikipedia: The first season … subtitled The Maze, premiered on HBO on October 2, 2016, and concluded on December 4, 2016, consisting of ten episodes."
    }
   },
   {
    "key": "s2",
    "rank": 5,
    "label": "Season 2",
    "season": 2,
    "episodes": 10,
    "iu": {
     "y": 2052,
     "label": "2052 (the weeks after the gala; far-future coda)",
     "precision": "year",
     "confidence": "disputed",
     "note": "[Wikipedia] After killing Dr. Ford at the end of season one, Dolores converts and leads the other hosts in killing many of the other guests in the few weeks that follow. [Westworld Wiki, Timeline] ==2052== … ===Season Two=== … ===Two Weeks After the Gala Massacre=== Continues straight from season 1 (\"the few weeks that follow\"), so it takes season 1's disputed 2052. It also has flashbacks across earlier decades, and a post-credits scene the Westworld Wiki puts in \"The Far Future\". Westworld Wiki: https://westworld.fandom.com/wiki/Timeline?oldid=45172",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Westworld_season_2&oldid=1365379547"
     ]
    },
    "rel": {
     "date": "2018-04-22",
     "end": "2018-06-24",
     "src": "Westworld (TV series)",
     "note": "Wikipedia: The second season … subtitled The Door, premiered on HBO on April 22, 2018, and concluded on June 24, 2018, consisting of ten episodes."
    }
   },
   {
    "key": "s3",
    "rank": 6,
    "label": "Season 3",
    "season": 3,
    "episodes": 8,
    "iu": {
     "y": 2053,
     "label": "2053",
     "precision": "year",
     "confidence": "stated",
     "note": "Taking residence in neo-Los Angeles in 2053, Dolores develops a relationship with Caleb and comes to learn how artificial beings and lower-class humans are treated in the real world.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Westworld_season_3&oldid=1365379567"
     ]
    },
    "rel": {
     "date": "2020-03-15",
     "end": "2020-05-03",
     "src": "Westworld (TV series)",
     "note": "Wikipedia: The third season … subtitled The New World, premiered on HBO on March 15, 2020, and concluded on May 3, 2020, consisting of eight episodes."
    }
   },
   {
    "key": "s4",
    "rank": 7,
    "label": "Season 4",
    "season": 4,
    "episodes": 8,
    "iu": {
     "y": 2060,
     "y2": 2083,
     "label": "2060 and 2083",
     "precision": "range",
     "confidence": "stated",
     "note": "The first half of the fourth season picks up in 2060, seven years after the end of season 3, while the second half takes place 23 years later, in 2083. The Westworld Wiki timeline puts the two halves in 2061 and 2084 instead (fan arithmetic). Wikipedia's explicit years are used.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Westworld_season_4&oldid=1375228457"
     ]
    },
    "rel": {
     "date": "2022-06-26",
     "end": "2022-08-14",
     "src": "Westworld (TV series)",
     "note": "Wikipedia: The fourth and final season … subtitled The Choice, premiered on HBO on June 26, 2022, and concluded on August 14, 2022, consisting of eight episodes."
    }
   }
  ]
 }
];

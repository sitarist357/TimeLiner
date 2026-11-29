// Cowboy Bebop seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "cowboy-bebop-tv",
  "title": "Cowboy Bebop",
  "type": "animated-series",
  "wiki": "Cowboy Bebop",
  "continuity": "bebop-anime",
  "studio": "sunrise",
  "platform": "tv-tokyo",
  "chars": [],
  "notes": "The manga adaptations (Shooting Star by Cain Kuga, 1997-98; Cowboy Bebop by Yutaka Nanten, 1998-2000) are tie-ins listed in the anime article's infobox and are not included here.",
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Season 1 (26 sessions)",
    "episodes": 26,
    "iu": {
     "y": 2071,
     "label": "2071",
     "precision": "year",
     "confidence": "stated",
     "note": "The series, which ran for twenty-six episodes (dubbed \"sessions\"), is set in the year 2071 and follows the lives of a traveling bounty-hunting crew aboard a spaceship, the Bebop. ... In the year 2071, roughly fifty years after an accident with a hyperspace gateway that made Earth almost uninhabitable, humanity has colonized most of the rocky planets and moons of the Solar System.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Cowboy_Bebop&oldid=1382858966"
     ]
    },
    "rel": {
     "date": "1998-04-03",
     "end": "1999-04-24",
     "src": "Cowboy Bebop",
     "note": "Wikipedia: Infobox: first = \"TV Tokyo broadcast April 3, 1998 – June 26, 1998; Wowow broadcast October 24, 1998\", last = April 24, 1999, episodes = 26. \"Cowboy Bebop debuted on TV Tokyo ... airing from April 3 until June 26, 1998 ... Later that year, the series aired in its entirety ... on satellite network Wowow.\""
    }
   }
  ]
 },
 {
  "id": "cowboy-bebop-movie",
  "title": "Cowboy Bebop: Knockin' on Heaven's Door",
  "type": "animated-film",
  "wiki": "Cowboy Bebop: The Movie",
  "continuity": "bebop-anime",
  "studio": "bones",
  "platform": "theatrical",
  "chars": [],
  "notes": "Released in North America as Cowboy Bebop: The Movie (Wikipedia article title); the Japanese title is Knockin' on Heaven's Door.",
  "links": [
   {
    "to": "cowboy-bebop-tv",
    "kind": "spinoff",
    "note": "set between episodes 22 and 23 of the series"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 2,
    "label": "Film",
    "iu": {
     "y": 2071,
     "label": "2071 (between episodes 22 and 23)",
     "precision": "year",
     "confidence": "inferred",
     "note": "Set between episodes 22 and 23 of the original series, the plot centers on a mysterious terrorist planning to exterminate the human population of Mars by releasing a virus ... The film article gives no year of its own. It is set between episodes 22 and 23 of the series, which is set in the year 2071 (Wikipedia, Cowboy Bebop): same year, so inferred, not stated. Ranked after the whole series only because TimeLiner orders by unit; in the story it sits between episodes 22 and 23.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Cowboy_Bebop:_The_Movie&oldid=1387365643"
     ]
    },
    "rel": {
     "date": "2001-09-01",
     "end": null,
     "src": "Cowboy Bebop: The Movie",
     "note": "Wikipedia: Infobox: released = {{Film date|2001|09|01}} (Japan; the infobox lists the Japanese release only)."
    }
   }
  ]
 },
 {
  "id": "cowboy-bebop-live-action",
  "title": "Cowboy Bebop (2021 TV series)",
  "type": "series",
  "wiki": "Cowboy Bebop (2021 TV series)",
  "continuity": "bebop-netflix",
  "studio": "tomorrow-studios",
  "platform": "netflix",
  "chars": [],
  "notes": "Cancelled after one season.",
  "links": [
   {
    "to": "cowboy-bebop-tv",
    "kind": "adapts",
    "note": "live-action series based on the 1998 anime and the 2001 film; its own continuity"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 3,
    "label": "Season 1 (10 episodes)",
    "episodes": 10,
    "iu": {
     "y": 2071,
     "label": "2071 (on-screen 2171?)",
     "precision": "year",
     "confidence": "disputed",
     "note": "Set in the year 2071,<!-- Do NOT change year. It has been cited and in Season 1, Episode 2, security cameras clearly state the year 2171. Other sources with the incorrect year are misinformed with the anime year and should not be used. Also, prequel novel also takes place in 2161. --> Wikipedia's lead says 2071, but a hidden editor comment in the same sentence says that on screen (season 1, episode 2) security cameras state 2171, and that a prequel novel is set in 2161. Not resolved from a second source, so disputed; the year kept is the one in the article text (2071).",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Cowboy_Bebop_(2021_TV_series)&oldid=1387201067"
     ]
    },
    "rel": {
     "date": "2021-11-19",
     "end": "2021-11-19",
     "src": "Cowboy Bebop (2021 TV series)",
     "note": "Wikipedia: \"The ten-episode series was released on Netflix on November 19, 2021 ... Less than a month later on December 9, 2021, Netflix canceled the series after one season.\""
    }
   }
  ]
 }
];

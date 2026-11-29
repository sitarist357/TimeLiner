// All of Us Are Dead seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "aoad-webtoon",
  "title": "All of Us Are Dead (Now at Our School)",
  "type": "comic",
  "wiki": "All of Us Are Dead (webtoon)",
  "continuity": "aoad-webtoon",
  "studio": "joo-dong-geun",
  "platform": "naver-webtoon",
  "chars": [],
  "notes": "Also known as School Attack in an early English translation. English edition on Line Webtoon. Five Korean print volumes released 2017-07-31 (not modelled).",
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Webtoon",
    "episodes": 130,
    "iu": {
     "label": "not dated",
     "precision": "relative",
     "confidence": "inferred",
     "note": "the story is about a group of high-schoolers surviving the zombie apocalypse in their school No source consulted gives an in-universe year; left null.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=All_of_Us_Are_Dead_(webtoon)&oldid=1388180192"
     ]
    },
    "rel": {
     "date": "2009-05-13",
     "end": "2011-11-02",
     "src": "All of Us Are Dead (webtoon)",
     "note": "Wikipedia: This webtoon was released on internet portal Naver WEBTOON from May 13, 2009, to November 2, 2011, with a total 130 chapters."
    }
   }
  ]
 },
 {
  "id": "aoad-series",
  "title": "All of Us Are Dead",
  "type": "series",
  "wiki": "All of Us Are Dead",
  "continuity": "aoad-netflix",
  "studio": "film-monster",
  "platform": "netflix",
  "chars": [],
  "notes": "Season 2 is announced (Wikipedia: cast additions in June 2025) but no release date is given there, so it is not added. All episodes are dated 2022-01-28 by the infobox start date (release_end set to the same day; not verified per episode).",
  "links": [
   {
    "to": "aoad-webtoon",
    "kind": "adapts",
    "note": "based on the webtoon; separate continuity"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 2,
    "label": "Season 1",
    "episodes": 12,
    "iu": {
     "label": "not dated",
     "precision": "relative",
     "confidence": "inferred",
     "note": "The series mainly follows a class of South Korean students and their struggles while surviving against a highly-contagious zombie virus. No source consulted gives an in-universe year; left null.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=All_of_Us_Are_Dead&oldid=1386789068"
     ]
    },
    "rel": {
     "date": "2022-01-28",
     "end": "2022-01-28",
     "src": "All of Us Are Dead",
     "note": "Wikipedia: The show was released on January 28, 2022, on Netflix. [infobox: first_aired {{Start date|2022|1|28}}, num_seasons = 1, num_episodes = 12]"
    }
   }
  ]
 }
];

// Carnby Kim and Hwang Young-chan seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "sweet-home-webtoon",
  "title": "Sweet Home",
  "type": "comic",
  "wiki": "Sweet Home (webtoon)",
  "continuity": "ck-sweet-home-webtoon",
  "studio": "kim-carnby",
  "platform": "naver-webtoon",
  "chars": [],
  "notes": "141 = 140 chapters plus the prologue (Wikipedia); Naver lists 141 rows. Print: Wisdom House, 12 volumes.",
  "units": [
   {
    "key": "",
    "rank": 2,
    "label": "Webtoon",
    "episodes": 141,
    "iu": {
     "label": "Relative only",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Wikipedia] \"tries to survive a 'monsterization' apocalypse (goemulhwa) where people turn into monsters that reflect their innermost, most desperate desires.\" No source gives an in-story year. Single unit.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Sweet_Home_(webtoon)&oldid=1384916497"
     ]
    },
    "rel": {
     "date": "2017-10-12",
     "end": "2020-07-02",
     "src": "Sweet Home (webtoon)",
     "note": "Wikipedia: [Wikipedia] \"the webtoon ran for a total of 140 chapters plus 1 prologue from October 12, 2017, to July 2, 2020.\" [Naver Webtoon episode list API, titleId 701081, accessed 2026-11-29] first dated 17.10.12, last 20.07.02, finished = true."
    }
   }
  ]
 },
 {
  "id": "sweet-home-netflix",
  "title": "Sweet Home (Netflix series)",
  "type": "series",
  "wiki": "Sweet Home (TV series)",
  "continuity": "ck-sweet-home-netflix",
  "studio": "studio-dragon",
  "platform": "netflix",
  "chars": [],
  "notes": "Infobox: 3 seasons, 26 episodes (10 + 8 + 8). Netflix release, so each season's end date equals its start date in the episode table.",
  "links": [
   {
    "to": "sweet-home-webtoon",
    "kind": "adapts",
    "note": "based on the Naver webtoon"
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 3,
    "label": "Season 1",
    "season": 1,
    "episodes": 10,
    "iu": {
     "label": "First outbreak",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Wikipedia] Cha Hyun-su relocates into the run down apartment complex known as Green Home. One night, horrific monsters begin appearing and ravage the city. No in-story year in the article; order is by season. Wikipedia's category list marks the series as set in 2020, but that is a category tag, so it is not used as a year.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Sweet_Home_(TV_series)&oldid=1386789175"
     ]
    },
    "rel": {
     "date": "2020-12-18",
     "end": "2020-12-18",
     "src": "Sweet Home (TV series)",
     "note": "Wikipedia: [Wikipedia] \"The first season was released on Netflix on December 18, 2020.\" episodes1 = 10; all episodes dated 2020-12-18."
    }
   },
   {
    "key": "s2",
    "rank": 4,
    "label": "Season 2",
    "season": 2,
    "episodes": 8,
    "iu": {
     "label": "After season 1",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Wikipedia] \"The survivors of Green Home venture out into the ruined world beyond its walls.\" Follows season 1; no in-story year.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Sweet_Home_(TV_series)&oldid=1386789175"
     ]
    },
    "rel": {
     "date": "2023-12-01",
     "end": "2023-12-01",
     "src": "Sweet Home (TV series)",
     "note": "Wikipedia: [Wikipedia] \"The second season was released on December 1, 2023.\" episodes2 = 8."
    }
   },
   {
    "key": "s3",
    "rank": 5,
    "label": "Season 3",
    "season": 3,
    "episodes": 8,
    "iu": {
     "label": "After season 2",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Wikipedia] \"The survivors continue to face new threats and challenges ...\" Follows season 2; no in-story year.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Sweet_Home_(TV_series)&oldid=1386789175"
     ]
    },
    "rel": {
     "date": "2024-07-19",
     "end": "2024-07-19",
     "src": "Sweet Home (TV series)",
     "note": "Wikipedia: [Wikipedia] \"The third and final season was released on July 19, 2024.\" episodes3 = 8."
    }
   }
  ]
 },
 {
  "id": "bastard-webtoon",
  "title": "Bastard",
  "type": "comic",
  "wiki": null,
  "continuity": "ck-bastard-webtoon",
  "studio": "kim-carnby",
  "platform": "naver-webtoon",
  "chars": [],
  "notes": "Korean title 후레자식. English Wikipedia has no article of its own for it. Not linked to Sweet Home by any source beyond the shared writer and artist.",
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Webtoon",
    "episodes": 97,
    "iu": {
     "label": "Relative only",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Wikipedia] a thriller story about son who lives with his father, a serial killer. No in-story year in any source. Single unit.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Sweet_Home_(webtoon)&oldid=1384916497"
     ]
    },
    "rel": {
     "date": "2014-07-05",
     "end": "2016-04-29",
     "src": null,
     "note": "Wikipedia: [Korean Wikipedia, 후레자식 (웹툰), infobox] 개시 2014년 7월 5일, 종료 2016년 4월 29일, 화수 97화, Saturdays on Naver Webtoon. [English Wikipedia, Sweet Home] \"Bastard (2014-16), a thriller story about son who lives with his father, a serial killer.\" Naver's own episode list is login-restricted (HTTP 401), so the Korean Wikipedia dates could not be checked against it."
    }
   }
  ]
 }
];

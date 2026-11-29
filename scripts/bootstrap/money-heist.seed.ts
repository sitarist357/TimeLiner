// Money Heist seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "money-heist-series",
  "title": "Money Heist",
  "type": "series",
  "wiki": "Money Heist",
  "continuity": "mh-main",
  "studio": "atresmedia",
  "platform": "netflix",
  "chars": [],
  "notes": "Wikipedia counts 3 seasons / 5 parts (41 episodes as originally aired: 15 on Antena 3 plus parts 3-5). Units here are the Netflix parts: part 1 = 13 episodes, part 2 = 9 (the 22 re-cut episodes), part 3 = 8, part 4 = 8, part 5 = 10. Release_date is the Netflix date; Antena 3 dates are in the part notes.",
  "links": [
   {
    "to": "money-heist-berlin",
    "kind": "spinoff",
    "note": "Berlin is a prequel spin-off"
   },
   {
    "to": "money-heist-korea",
    "kind": "remake",
    "note": "South Korean remake"
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 3,
    "label": "Part 1",
    "season": 1,
    "episodes": 13,
    "iu": {
     "label": "the Royal Mint heist (multi-day)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Part 1 begins with the aftermath of a failed bank robbery by a woman using the alias \"Tokyo\" ... the story jumps to the beginning of a multi-day assault on the Royal Mint of Spain. No calendar year given. Original Antena 3 run: 9 episodes, 2017-05-02 to 2017-06-27 (series overview).",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Money_Heist&oldid=1381220767"
     ]
    },
    "rel": {
     "date": "2017-12-20",
     "end": "2017-12-20",
     "src": "Money Heist",
     "note": "Wikipedia: Part 1 was re-cut and released as 13 episodes on 20 December 2017 on Netflix"
    }
   },
   {
    "key": "s2",
    "rank": 4,
    "label": "Part 2",
    "season": 2,
    "episodes": 9,
    "iu": {
     "label": "the Royal Mint heist (128 hours) and a year after",
     "precision": "relative",
     "confidence": "inferred",
     "note": "At the end of part 2, after 128 hours, the robbers escape from the Mint with EUR 984 million ... One year after the heist, Raquel finds a series of postcards left by the Professor No calendar year given. Original Antena 3 run: 6 episodes, 2017-10-16 to 2017-11-23.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Money_Heist&oldid=1381220767"
     ]
    },
    "rel": {
     "date": "2018-04-06",
     "end": "2018-04-06",
     "src": "Money Heist",
     "note": "Wikipedia: Part 2 was re-cut and released as 9 episodes on 6 April 2018 on Netflix"
    }
   },
   {
    "key": "s3",
    "rank": 5,
    "label": "Part 3",
    "season": 3,
    "episodes": 8,
    "iu": {
     "label": "three years after the Mint heist",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Part 3 begins three years after the heist on the Royal Mint of Spain Relative only; Wikipedia gives no calendar year.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Money_Heist&oldid=1381220767"
     ]
    },
    "rel": {
     "date": "2019-07-19",
     "end": "2019-07-19",
     "src": "Money Heist",
     "note": "Wikipedia: Part 3, with eight episodes, was released on 19 July 2019."
    }
   },
   {
    "key": "s4",
    "rank": 6,
    "label": "Part 4",
    "season": 4,
    "episodes": 8,
    "iu": {
     "label": "during the Bank of Spain heist",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Part 4 begins with the robbers rushing to save Nairobi's life. Continues directly from part 3; no calendar year given.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Money_Heist&oldid=1381220767"
     ]
    },
    "rel": {
     "date": "2020-04-03",
     "end": "2020-04-03",
     "src": "Money Heist",
     "note": "Wikipedia: Part 4, also with eight episodes, was released on 3 April 2020."
    }
   },
   {
    "key": "s5",
    "rank": 7,
    "label": "Part 5",
    "season": 5,
    "episodes": 10,
    "iu": {
     "label": "end of the Bank of Spain heist",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Part 5 Volume 1 begins with Sierra finding the Professor and knocking him out Continues directly from part 4; no calendar year given.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Money_Heist&oldid=1381220767"
     ]
    },
    "rel": {
     "date": "2021-09-03",
     "end": "2021-12-03",
     "src": "Money Heist",
     "note": "Wikipedia: In July 2020, Netflix renewed the show for a fifth and final part, which was released in two five-episode volumes, on 3 September and 3 December 2021, respectively."
    }
   }
  ]
 },
 {
  "id": "money-heist-berlin",
  "title": "Berlin",
  "type": "series",
  "wiki": "Berlin (Spanish TV series)",
  "continuity": "mh-main",
  "studio": "vancouver-media",
  "platform": "netflix",
  "chars": [],
  "notes": "Infobox: 2 seasons, 16 episodes, first aired 2023-12-29, last aired 2026-05-15. Seasons are released as separate miniseries.",
  "links": [
   {
    "to": "money-heist-series",
    "kind": "spinoff",
    "note": "prequel; \"before the events of the first two seasons\""
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 1,
    "label": "Season 1: Berlin and the Jewels of Paris",
    "season": 1,
    "episodes": 8,
    "iu": {
     "label": "many years before Money Heist",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Many years before the events of Money Heist, Berlin made another heist, stealing EUR 44 million in jewels No calendar year given anywhere checked; prequel \"before the events of the first two seasons of the original series\".",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Berlin_(Spanish_TV_series)&oldid=1385920380"
     ]
    },
    "rel": {
     "date": "2023-12-29",
     "end": "2023-12-29",
     "src": "Berlin (Spanish TV series)",
     "note": "Wikipedia: The series premiered on 29 December 2023 and consists of eight episodes. (released1 = 2023-12-29)"
    }
   },
   {
    "key": "s2",
    "rank": 2,
    "label": "Season 2: Berlin and the Lady with an Ermine",
    "season": 2,
    "episodes": 8,
    "iu": {
     "label": "before Money Heist, after season 1 (assumed)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "A prequel to Money Heist, it focuses on the life of Andrés de Fonollosa, aka \"Berlin\", before the events of the first two seasons of the original series. Wikipedia does not say how season 2 sits against season 1; ordered after season 1 by default.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Berlin_(Spanish_TV_series)&oldid=1385920380"
     ]
    },
    "rel": {
     "date": "2026-05-15",
     "end": "2026-05-15",
     "src": "Berlin (Spanish TV series)",
     "note": "Wikipedia: On 19 February 2024, the show was renewed for a second season, Berlin and the Lady with an Ermine, which was released on 15 May 2026."
    }
   }
  ]
 },
 {
  "id": "money-heist-korea",
  "title": "Money Heist: Korea - Joint Economic Area",
  "type": "series",
  "wiki": "Money Heist: Korea – Joint Economic Area",
  "continuity": "mh-korea",
  "studio": "bh-entertainment",
  "platform": "netflix",
  "chars": [],
  "notes": "Infobox: 12 episodes in two 6-episode parts, 2022-06-24 and 2022-12-09.",
  "links": [
   {
    "to": "money-heist-series",
    "kind": "remake",
    "note": "follows the storyline and characters of the original Spanish series"
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 8,
    "label": "Part 1",
    "season": 1,
    "episodes": 6,
    "iu": {
     "y": 2025,
     "label": "from 2025",
     "precision": "year",
     "confidence": "stated",
     "note": "The story begins in 2025 when the North-South border of the Korean peninsula opens to allow North Koreans and South Koreans to commute between both countries for work Stated in the episode 1 summary; start year only. The Money Heist article calls the remake \"set in an alternate universe\".",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Money_Heist:_Korea_%E2%80%93_Joint_Economic_Area&oldid=1388143863"
     ]
    },
    "rel": {
     "date": "2022-06-24",
     "end": "2022-06-24",
     "src": "Money Heist: Korea – Joint Economic Area",
     "note": "Wikipedia: released1A = 2022-06-24 (episodes1A = 6)"
    }
   },
   {
    "key": "s2",
    "rank": 9,
    "label": "Part 2",
    "season": 2,
    "episodes": 6,
    "iu": {
     "label": "after part 1",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Part 1 would be released on 24 June 2022 and Part 2 would be released on 9 December 2022. [Money Heist article] No year found for part 2; follows part 1 in the same story.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Money_Heist&oldid=1381220767"
     ]
    },
    "rel": {
     "date": "2022-12-09",
     "end": "2022-12-09",
     "src": "Money Heist: Korea – Joint Economic Area",
     "note": "Wikipedia: released1B = 2022-12-09 (episodes1B = 6)"
    }
   }
  ]
 }
];

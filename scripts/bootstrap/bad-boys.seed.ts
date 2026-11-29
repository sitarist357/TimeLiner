// Bad Boys seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "bad-boys-1995",
  "title": "Bad Boys",
  "type": "film",
  "wiki": "Bad Boys (1995 film)",
  "continuity": "bb-main",
  "studio": "don-simpson",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Film",
    "iu": {
     "y": 1995,
     "label": "1995",
     "precision": "year",
     "confidence": "inferred",
     "note": "[[Category:Films set in 1995]] (Wikipedia category; no prose year found) Category only. The article has no prose year. Film set in 1995 per the category. The only source for the year is a Wikipedia category (\"set in <year>\"), so it is inferred rather than stated.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Bad_Boys_(1995_film)&oldid=1388001661"
     ]
    },
    "rel": {
     "date": "1995-04-07",
     "end": null,
     "src": "Bad Boys (1995 film)",
     "note": "Wikipedia: The film was released on April 7, 1995, by Sony Pictures Releasing."
    }
   }
  ]
 },
 {
  "id": "bad-boys-ii",
  "title": "Bad Boys II",
  "type": "film",
  "wiki": "Bad Boys II",
  "continuity": "bb-main",
  "studio": "jerry-bruckheimer-films",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "bad-boys-1995",
    "kind": "sequel",
    "note": "Plot: \"Eight years after taking down Fouchet, as depicted in Bad Boys (1995 film)...\""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 2,
    "label": "Film",
    "iu": {
     "y": 2003,
     "label": "2003",
     "precision": "year",
     "confidence": "inferred",
     "note": "Category: Films set in 2003. Prose: \"Eight years after taking down Fouchet, Miami PD detectives Mike Lowrey and Marcus Burnett are investigating...\" Category gives 2003 (the only explicit year). Cross-check: Bad Boys (1995 film) category 1995 + \"eight years\" = 2003, consistent. The only source for the year is a Wikipedia category (\"set in <year>\"), so it is inferred rather than stated.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Bad_Boys_II&oldid=1388001699"
     ]
    },
    "rel": {
     "date": "2003-07-18",
     "end": null,
     "src": "Bad Boys II",
     "note": "Wikipedia: The film was released on July 18, 2003, by Sony Pictures Releasing."
    }
   }
  ]
 },
 {
  "id": "la-finest",
  "title": "L.A.'s Finest",
  "type": "series",
  "wiki": "L.A.'s Finest",
  "continuity": "bb-main",
  "studio": "sony-pictures-television",
  "platform": "spectrum",
  "chars": [],
  "notes": "Season 1 aired on Spectrum (2019) and was later broadcast on Fox (2020). Season 2 end date not verified.",
  "links": [
   {
    "to": "bad-boys-ii",
    "kind": "spinoff",
    "note": "Spin-off of the Bad Boys films; Syd Burnett (Gabrielle Union) from Bad Boys II."
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 3,
    "label": "Season 1",
    "season": 1,
    "episodes": 13,
    "iu": {
     "label": "undated",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No in-universe year is stated in the article.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=L.A.%27s_Finest&oldid=1387228871"
     ]
    },
    "rel": {
     "date": "2019-05-13",
     "end": "2019-06-17",
     "src": "L.A.'s Finest",
     "note": "Wikipedia: The series premiered on Spectrum on May 13, 2019. Season 1 table: start 2019-05-13, end 2019-06-17, 13 episodes."
    }
   },
   {
    "key": "s2",
    "rank": 4,
    "label": "Season 2",
    "season": 2,
    "episodes": 13,
    "iu": {
     "label": "undated",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No in-universe year is stated. Season 2 end date not checked; the infobox last_aired field (2020-09-09) matches the season 2 start, so it is not used.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=L.A.%27s_Finest&oldid=1387228871"
     ]
    },
    "rel": {
     "date": "2020-09-09",
     "end": null,
     "src": "L.A.'s Finest",
     "note": "Wikipedia: The second season premiered on September 9, 2020."
    }
   }
  ]
 },
 {
  "id": "bad-boys-for-life",
  "title": "Bad Boys for Life",
  "type": "film",
  "wiki": "Bad Boys for Life",
  "continuity": "bb-main",
  "studio": "jerry-bruckheimer-films",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "bad-boys-ii",
    "kind": "sequel",
    "note": "Plot: \"Seventeen years after Johnny Tapia was taken down by Miami PD Detectives Mike Lowrey and Marcus Burnett, as depicted in Bad Boys II (2003).\""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 5,
    "label": "Film",
    "iu": {
     "y": 2020,
     "label": "2020",
     "precision": "year",
     "confidence": "inferred",
     "note": "Category: Films set in 2020. Prose: \"Seventeen years after Johnny Tapia was taken down...\" Category gives 2020. Cross-check: 2003 (Bad Boys II category) + seventeen years = 2020, consistent. The only source for the year is a Wikipedia category (\"set in <year>\"), so it is inferred rather than stated.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Bad_Boys_for_Life&oldid=1388001686"
     ]
    },
    "rel": {
     "date": "2020-01-17",
     "end": null,
     "src": "Bad Boys for Life",
     "note": "Wikipedia: Bad Boys for Life was theatrically released in the United States on January 17, 2020, by Sony Pictures Releasing."
    }
   }
  ]
 },
 {
  "id": "bad-boys-ride-or-die",
  "title": "Bad Boys: Ride or Die",
  "type": "film",
  "wiki": "Bad Boys: Ride or Die",
  "continuity": "bb-main",
  "studio": "jerry-bruckheimer-films",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "bad-boys-for-life",
    "kind": "sequel",
    "note": "Plot: \"Four years after the death of Isabel Aretas, as depicted in Bad Boys for Life (2020).\""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 6,
    "label": "Film",
    "iu": {
     "y": 2024,
     "label": "2024",
     "precision": "year",
     "confidence": "inferred",
     "note": "Category: Films set in 2024. Prose: \"Four years after the death of Isabel Aretas...\" Category gives 2024. Cross-check: 2020 (Bad Boys for Life) + four years = 2024, consistent. The only source for the year is a Wikipedia category (\"set in <year>\"), so it is inferred rather than stated.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Bad_Boys:_Ride_or_Die&oldid=1388001726"
     ]
    },
    "rel": {
     "date": "2024-06-07",
     "end": null,
     "src": "Bad Boys: Ride or Die",
     "note": "Wikipedia: The film premiered at Coca-Cola Arena in Dubai on May 22, 2024, and was released in the United States on June 7 by Sony Pictures Releasing."
    }
   }
  ]
 }
];

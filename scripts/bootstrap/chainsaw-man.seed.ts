// Chainsaw Man seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "chainsaw-man-manga",
  "title": "Chainsaw Man",
  "type": "comic",
  "wiki": "Chainsaw Man",
  "continuity": "csm-manga",
  "studio": "tatsuki-fujimoto",
  "platform": "weekly-sho-nen-jump",
  "chars": [],
  "notes": "24 volumes, 232 chapters, all collected (volumes file). Wikipedia lists the series as complete on March 25, 2026.",
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Manga",
    "iu": {
     "y": 1997,
     "y2": 1999,
     "label": "Alternate 1997 to 1999",
     "precision": "range",
     "confidence": "stated",
     "note": "Chainsaw Man Wiki (Timeline): \"The events of Chainsaw Man take place from 1997 to 1999. Its fictional history resembles real history, but diverges due to the presence of Devils.\" Wikipedia: \"The series is set in the late 1990s, in an alternative timeline where the Soviet Union still exists.\" Part 1 (Public Safety Saga) is 1997: Chainsaw Man Wiki (Timeline) '1997 | The plot of the Public Safety Saga begins'. Part 2 (Academy Saga) is 1998-1999: '1998 | The plot of the Academy Saga begins' and the story runs to 1999. Alternate history: the Soviet Union still exists and Devils exist.",
     "src": [
      "https://chainsaw-man.fandom.com/wiki/Timeline?oldid=44821"
     ]
    },
    "rel": {
     "date": "2018-12-03",
     "end": "2026-03-25",
     "src": "Chainsaw Man",
     "note": "Wikipedia: Infobox: first = December 3, 2018; last = March 25, 2026; volumes = 24 (Part 1 in Weekly Shōnen Jump to December 14, 2020; Part 2 in Shōnen Jump+ from July 13, 2022 to March 25, 2026)."
    }
   }
  ]
 },
 {
  "id": "chainsaw-man-anime",
  "title": "Chainsaw Man",
  "type": "animated-series",
  "wiki": "Chainsaw Man (TV series)",
  "continuity": "csm-anime",
  "studio": "mappa",
  "platform": "tv-tokyo",
  "chars": [],
  "notes": "Season 2, 'Assassins Arc', was announced at Jump Festa '26 without a release date (Wikipedia), so it is not included.",
  "links": [
   {
    "to": "chainsaw-man-manga",
    "kind": "adapts",
    "note": "Adapts chapters 1-38."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 2,
    "label": "Season 1",
    "episodes": 12,
    "iu": {
     "y": 1997,
     "y2": 1997,
     "label": "1997",
     "precision": "year",
     "confidence": "inferred",
     "note": "Wikipedia (List of Chainsaw Man episodes): the series \"adapts the first 38 chapters of the manga in 12 episodes\". Chainsaw Man Wiki (Timeline), 1997: \"The plot of the Public Safety Saga begins.\" Wikipedia category on the series article: \"Television series set in 1997\". Derived: the season adapts manga chapters 1-38, which belong to the Public Safety Saga (1997 on the wiki timeline). The Wikipedia category is a category tag, not prose. Alternate history.",
     "src": [
      "https://chainsaw-man.fandom.com/wiki/Timeline?oldid=44821"
     ]
    },
    "rel": {
     "date": "2022-10-12",
     "end": "2022-12-28",
     "src": "Chainsaw Man (TV series)",
     "note": "Wikipedia: The series aired on TV Tokyo and its TXN affiliates from October 12 to December 28, 2022. (Infobox: first_aired 2022-10-12; last_aired 2022-12-28; num_episodes = 12)"
    }
   }
  ]
 },
 {
  "id": "chainsaw-man-reze-arc",
  "title": "Chainsaw Man – The Movie: Reze Arc",
  "type": "animated-film",
  "wiki": "Chainsaw Man – The Movie: Reze Arc",
  "continuity": "csm-anime",
  "studio": "mappa",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "chainsaw-man-anime",
    "kind": "sequel",
    "note": "Direct sequel to season 1."
   },
   {
    "to": "chainsaw-man-manga",
    "kind": "adapts",
    "note": "Adapts the Bomb Girl arc (volumes 5-6)."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 3,
    "label": "Film",
    "iu": {
     "y": 1997,
     "y2": 1997,
     "label": "1997",
     "precision": "year",
     "confidence": "inferred",
     "note": "Wikipedia: the film \"is a direct sequel to the first season of the anime television series and adapts events covered by the original manga's fifth and sixth volumes.\" Chainsaw Man Wiki: \"an anime film adaptation of the Bomb Girl arc\" (chapters 39-52, Public Safety Saga); Timeline: 1997, \"The plot of the Public Safety Saga begins.\" Derived from the Public Safety Saga's 1997 setting; the film itself states no year. Alternate history.",
     "src": [
      "https://chainsaw-man.fandom.com/wiki/Chainsaw_Man_%E2%80%93_The_Movie%3A_Reze_Arc?oldid=44830"
     ]
    },
    "rel": {
     "date": "2025-09-19",
     "end": null,
     "src": "Chainsaw Man – The Movie: Reze Arc",
     "note": "Wikipedia: Chainsaw Man – The Movie: Reze Arc was released in Japan on September 19, 2025, by Toho."
    }
   }
  ]
 }
];

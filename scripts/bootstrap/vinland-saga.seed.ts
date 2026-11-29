// Vinland Saga seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "vinland-saga-anime",
  "title": "Vinland Saga",
  "type": "animated-series",
  "wiki": "Vinland Saga (TV series)",
  "continuity": "vinland-saga-anime",
  "studio": "wit-studio",
  "platform": "tv-japan",
  "chars": [],
  "notes": "Episodes are numbered 1-48 overall (season 2 = 25-48). Wikipedia: \"num_seasons = 2, num_episodes = 48\". Studios: Wit Studio (season 1), MAPPA (season 2). Recap episodes in the Wikipedia episode table (e.g. 30.5, 42.5) are not counted.",
  "links": [
   {
    "to": "vinland-saga-manga",
    "kind": "adapts",
    "note": "season 1: chapters 1-54; season 2: chapters 55-101 (Vinland Saga Wiki)"
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 1,
    "label": "Season 1 (2019)",
    "season": 1,
    "episodes": 24,
    "iu": {
     "y": 1002,
     "y2": 1014,
     "label": "1002 (flashbacks) and 1013 to early February 1014",
     "precision": "range",
     "confidence": "inferred",
     "note": "[Wikipedia, Vinland Saga (manga)] \"Vinland Saga is initially set mostly in England in 1013 AD\" [Vinland Saga Wiki, Timeline] \"13 November 1002 | Chapter 3 | Episode 1 | The English massacre a village of Danes in Danelaw.\" … \"August 1013 | Chapter 18 | Episode 9 | The Danish Viking fleet, led by King Sweyn, invades England up the river Humber.\" … \"Early February 1014 | Chapter 47 | Episode 22 | … Askeladd attacks King Sweyn at swordpoint at the feast. … Canute claims the crown of Denmark.\" … \"1014 | Canute is crowned. Thorfinn is sold as a slave.\" The Vinland Saga Wiki Timeline dates episodes 1 to 22 directly (1002 for the Iceland flashback in episode 1, 1013 from episode 9, early February 1014 for episode 22). Season 1 ends at episode 24 (Fandom: \"End of the Prologue\", chapters 1-54, the War Arc), after episode 22 and before the 1015 start of season 2, which fixes the end at 1014 only by inference. Hence inferred rather than stated; the story proper opens in 1013 (Wikipedia).",
     "src": [
      "https://vinlandsaga.fandom.com/wiki/Timeline?oldid=18290",
      "https://en.wikipedia.org/w/index.php?title=Vinland_Saga_(manga)&oldid=1386583483"
     ]
    },
    "rel": {
     "date": "2019-07-08",
     "end": "2019-12-30",
     "src": "Vinland Saga (TV series)",
     "note": "Wikipedia: Series overview: season 1 (2019), 24 episodes, {{Start date|2019|7|8}} – {{End date|2019|12|30}}"
    }
   },
   {
    "key": "s2",
    "rank": 2,
    "label": "Season 2 (2023)",
    "season": 2,
    "episodes": 24,
    "iu": {
     "y": 1015,
     "y2": 1018,
     "label": "late June 1015 to December 1018",
     "precision": "range",
     "confidence": "stated",
     "note": "[Vinland Saga Wiki, Timeline] \"Late June 1015 | Chapter 55 | Episode 25 | Einar is bought by Ketil. In Southern Jutland, Denmark, Einar meets Thorfinn at Ketil's Farm for the first time.\" … \"September 1018 | Chapter 73 | Episode 34 | After three years, Thorfinn and Einar finish turning the forest into farmland.\" … \"December 1018 | Chapter 100, Chapter 101, Chapter 110 | Episode 48 | Thorfinn reunites with his family in Iceland.\" Both ends are rows of the Timeline that name season 2's first and last episodes (25 and 48). The Timeline is a fan wiki and notes it \"shouldn't be seen as an accurate timeline of real-world history\".",
     "src": [
      "https://vinlandsaga.fandom.com/wiki/Timeline?oldid=18290"
     ]
    },
    "rel": {
     "date": "2023-01-10",
     "end": "2023-06-20",
     "src": "Vinland Saga (TV series)",
     "note": "Wikipedia: Series overview: season 2 (2023), 24 episodes, {{Start date|2023|1|10}} – {{End date|2023|6|20}}"
    }
   }
  ]
 },
 {
  "id": "vinland-saga-manga",
  "title": "Vinland Saga",
  "type": "comic",
  "wiki": "Vinland Saga (manga)",
  "continuity": "vinland-saga-manga",
  "studio": "makoto-yukimura",
  "platform": "monthly-afternoon",
  "chars": [],
  "notes": "220 chapters in 29 volumes. Split into volumes from volumes-vinland-saga.json.",
  "units": [
   {
    "key": "",
    "rank": 3,
    "label": "Manga",
    "iu": {
     "y": 1002,
     "y2": 1023,
     "label": "1002 (flashbacks), 1013 to late November 1023",
     "precision": "range",
     "confidence": "inferred",
     "note": "[Wikipedia] \"Vinland Saga is initially set mostly in England in 1013 AD\" [Vinland Saga Wiki, Timeline] \"13 November 1002 | Chapter 3 | … \" … \"Late November 1023 | Chapter 206/Chapter 207 | | While Gudrid is in labour, Ga'aoqi and several other natives come to attack Arnheid Village in search of swords.\" Start (1002, chapter 3 flashback; present story 1013) and the last dated row (late November 1023, chapters 206/207) are explicit in the Timeline. Chapters 208-220 (the Fandom \"Vinland Arc\" runs to chapter 220) follow with no dates, so the end is inferred.",
     "src": [
      "https://vinlandsaga.fandom.com/wiki/Timeline?oldid=18290",
      "https://en.wikipedia.org/w/index.php?title=Vinland_Saga_(manga)&oldid=1386583483"
     ]
    },
    "rel": {
     "date": "2005-04-13",
     "end": "2025-07-25",
     "src": "Vinland Saga (manga)",
     "note": "Wikipedia: Infobox: \"magazine = Weekly Shōnen Magazine (April 13 – October 5, 2005) | Monthly Afternoon (December 24, 2005 – July 25, 2025) | first = April 13, 2005 | last = July 25, 2025 | volumes = 29\""
    }
   }
  ]
 }
];

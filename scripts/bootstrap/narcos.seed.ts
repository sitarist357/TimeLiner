// Narcos seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "narcos",
  "title": "Narcos",
  "type": "series",
  "wiki": "Narcos",
  "continuity": "narcos-main",
  "studio": "gaumont-international-television",
  "platform": "netflix",
  "chars": [],
  "notes": "Seasons 1-2: Pablo Escobar; season 3: Cali Cartel. All seasons have 10 episodes, each released in full on one day.",
  "links": [
   {
    "to": "narcos-mexico",
    "kind": "spinoff",
    "note": "Mexico was originally intended as season 4 and became a companion series"
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 1,
    "label": "Season 1",
    "season": 1,
    "episodes": 10,
    "iu": {
     "label": "Late 1970s – July 1992",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Season 1 chronicles the life of Pablo Escobar from the late 1970s, when he first began manufacturing cocaine, to July 1992. Wikipedia states \"late 1970s\" (no single year) to July 1992, so the start has no year; only the end year 1992 is stated. year is left null rather than guessing a start year. The source gives the end (1992) but only \"late 1970s\" for the start, so no calendar range is set.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Narcos&oldid=1388621662"
     ]
    },
    "rel": {
     "date": "2015-08-28",
     "end": "2015-08-28",
     "src": "Narcos",
     "note": "Wikipedia: All 10 episodes of the season became available for streaming on Netflix on August 28, 2015"
    }
   },
   {
    "key": "s2",
    "rank": 4,
    "label": "Season 2",
    "season": 2,
    "episodes": 10,
    "iu": {
     "y": 1992,
     "label": "From July 1992",
     "precision": "year",
     "confidence": "inferred",
     "note": "[Wikipedia, Narcos] Season 1 … to July 1992. [Narcos Wiki, Season 2] Season 2 continues where season 1 ended. Season 1 ends July 1992 (Wikipedia); season 2 \"continues where season 1 ended\" (Narcos Wiki), so it starts mid-1992. The end date is not stated in the sources fetched.",
     "src": [
      "https://narcos.fandom.com/wiki/Season_2_(Narcos)?oldid=4424"
     ]
    },
    "rel": {
     "date": "2016-09-02",
     "end": "2016-09-02",
     "src": "Narcos",
     "note": "Wikipedia: All 10 episodes of the season became available for streaming on Netflix on September 2, 2016"
    }
   },
   {
    "key": "s3",
    "rank": 5,
    "label": "Season 3",
    "season": 3,
    "episodes": 10,
    "iu": {
     "label": "Undated",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Season 3 picks up after the fall of Escobar and continues to follow the DEA as they try to shut down the rise of the infamous Cali Cartel. Only \"after the fall of Escobar\" is stated; the sources fetched give no year. Left undated; ordered after season 2 only.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Narcos&oldid=1388621662"
     ]
    },
    "rel": {
     "date": "2017-09-01",
     "end": "2017-09-01",
     "src": "Narcos",
     "note": "Wikipedia: All 10 episodes of the season became available for streaming on Netflix on September 1, 2017"
    }
   }
  ]
 },
 {
  "id": "narcos-mexico",
  "title": "Narcos: Mexico",
  "type": "series",
  "wiki": "Narcos: Mexico",
  "continuity": "narcos-main",
  "studio": "gaumont-international-television",
  "platform": "netflix",
  "chars": [],
  "notes": "Season 3 is the final season. The Narcos Wiki links Narcos season 3 to Mexico season 1 as \"previous\", which is release order, not in-universe order.",
  "links": [
   {
    "to": "narcos",
    "kind": "continues",
    "note": "companion series, originally planned as season 4 of Narcos; characters such as Pacho Herrera reprise their roles"
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 2,
    "label": "Season 1",
    "season": 1,
    "episodes": 10,
    "iu": {
     "y": 1980,
     "y2": 1989,
     "label": "1980s",
     "precision": "range",
     "confidence": "stated",
     "note": "It dramatizes the creation and rise of the Guadalajara Cartel in the 1980s as Miguel Ángel Félix Gallardo (Diego Luna) unifies several plazas The decade is stated; 1980 and 1989 are the decade boundaries, not stated dates. The Narcos article also says the series \"is set in Mexico in the 1980s\".",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Narcos:_Mexico&oldid=1387992298"
     ]
    },
    "rel": {
     "date": "2018-11-16",
     "end": "2018-11-16",
     "src": "Narcos: Mexico",
     "note": "Wikipedia: premiered on Netflix on November 16, 2018"
    }
   },
   {
    "key": "s2",
    "rank": 3,
    "label": "Season 2",
    "season": 2,
    "episodes": 10,
    "iu": {
     "label": "Undated",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Narcos Wiki, Season 2 (Narcos: Mexico)] Félix must cope with the U.S. and the consequences of his actions against the DEA while facing discontent within his organization. No source fetched gives a year for season 2; left undated. Ranked between seasons 1 and 3 by the plot only.",
     "src": [
      "https://narcos.fandom.com/wiki/Season_2_(Narcos:_Mexico)?oldid=5839"
     ]
    },
    "rel": {
     "date": "2020-02-13",
     "end": "2020-02-13",
     "src": "Narcos: Mexico",
     "note": "Wikipedia: The series' second season premiered on February 13, 2020."
    }
   },
   {
    "key": "s3",
    "rank": 6,
    "label": "Season 3",
    "season": 3,
    "episodes": 10,
    "iu": {
     "y": 1990,
     "y2": 1999,
     "label": "1990s",
     "precision": "range",
     "confidence": "inferred",
     "note": "[Narcos Wiki, Season 3 (Narcos: Mexico)] The new episodes take place in the '90s … [Wikipedia] In the third season, General Gutiérrez Rebollo, the Anti-Drug Czar, is arrested … on the night of February 6, 1997 The 1990s decade comes from the Narcos Wiki synopsis (a fan wiki, revid 5841); Wikipedia's Factual differences section agrees by tying the season to the 1997 arrest. Endpoints are decade boundaries.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Narcos:_Mexico&oldid=1387992298"
     ]
    },
    "rel": {
     "date": "2021-11-05",
     "end": "2021-11-05",
     "src": "Narcos: Mexico",
     "note": "Wikipedia: The third and final season premiered on November 5, 2021."
    }
   }
  ]
 }
];

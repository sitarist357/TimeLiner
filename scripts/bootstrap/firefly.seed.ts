// Firefly seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "firefly",
  "title": "Firefly",
  "type": "series",
  "wiki": "Firefly (TV series)",
  "continuity": "firefly-main",
  "studio": "mutant-enemy-productions",
  "platform": "fox",
  "chars": [],
  "notes": "Wikipedia: \"Firefly consists of a two-hour pilot and thirteen one-hour episodes\"; the series was cancelled after 11 episodes had aired in the US.",
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Season 1",
    "episodes": 14,
    "iu": {
     "y": 2517,
     "label": "2517",
     "precision": "year",
     "confidence": "stated",
     "note": "The series takes place in the year 2517, on a variety of planets with numerous habitable moons. (Wikipedia) Firefly Wiki Timeline agrees: \"2517 … The majority of the episodes of the television series Firefly take place during this year.\" release_end is the last Fox broadcast; the three unaired episodes first appeared later (the table lists 2003-07-21 for a UK broadcast).",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Firefly_(TV_series)&oldid=1387840652"
     ]
    },
    "rel": {
     "date": "2002-09-20",
     "end": "2002-12-20",
     "src": "Firefly (TV series)",
     "note": "Wikipedia: \"Firefly premiered in the United States on the Fox network on September 20, 2002.\" … \"canceled after 11 of the 14 produced episodes\" [infobox: num_seasons 1, num_episodes 14, first_aired 2002-09-20; last Fox air date in the episode table 2002-12-20]"
    }
   }
  ]
 },
 {
  "id": "serenity-2005",
  "title": "Serenity (2005 film)",
  "type": "film",
  "wiki": "Serenity (2005 film)",
  "continuity": "firefly-main",
  "studio": "universal-pictures",
  "platform": "theatrical",
  "chars": [],
  "notes": "Written and directed by Joss Whedon.",
  "links": [
   {
    "to": "firefly",
    "kind": "continues",
    "note": "takes place after the final episode"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 2,
    "label": "Film",
    "iu": {
     "y": 2518,
     "label": "2518",
     "precision": "year",
     "confidence": "stated",
     "note": "Firefly Wiki (Timeline): \"2518 — The origin of the Reavers of Miranda is revealed. (Serenity) … The Universe battle annihilates the Reaver fleet\". Wikipedia: the film is \"a continuation of Whedon's short-lived 2002 Fox television series Firefly, taking place after the events of the final episode\". The 2518 year is given by the fan wiki Timeline; Wikipedia only places it after the series (2517).",
     "src": [
      "https://firefly.fandom.com/wiki/Timeline?oldid=27451"
     ]
    },
    "rel": {
     "date": "2005-09-30",
     "end": null,
     "src": "Serenity (2005 film)",
     "note": "Wikipedia: \"Serenity was released in North America on September 30, 2005, by Universal Pictures\" (infobox: released 2005-08-22 at the Edinburgh International Film Festival, 2005-09-30 in the United States)"
    }
   }
  ]
 }
];

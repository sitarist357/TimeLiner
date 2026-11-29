// Pacific Rim seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "pacific-rim-2013",
  "title": "Pacific Rim",
  "type": "film",
  "wiki": "Pacific Rim (film)",
  "continuity": "pacific-rim-main",
  "studio": "legendary-pictures",
  "platform": "theatrical",
  "chars": [],
  "notes": "The 2025 end-point is arithmetic, not an explicit year in the article.",
  "links": [
   {
    "to": "pacific-rim-uprising",
    "kind": "sequel",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Film",
    "iu": {
     "y": 2013,
     "y2": 2025,
     "label": "2013-2025",
     "precision": "range",
     "confidence": "inferred",
     "note": "In 2013, colossal extraterrestrials called Kaiju emerge from an interdimensional portal ... In 2020, brothers Yancy and Raleigh Becket pilot the Jaeger Gipsy Danger ... Five years later, world leaders divert funding from the Jaeger program Brief said 2013-2025 is stated. The article states 2013 and 2020 outright. 2025 is worked out from \"Five years later\" after 2020 (2020 + 5). Confidence is therefore inferred, not stated. Flagged for review.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Pacific_Rim_(film)&oldid=1388430214"
     ]
    },
    "rel": {
     "date": "2013-07-12",
     "end": null,
     "src": "Pacific Rim (film)",
     "note": "Wikipedia: {{Film date|2013|07|01|Mexico City|2013|07|12|United States}}"
    }
   }
  ]
 },
 {
  "id": "pacific-rim-uprising",
  "title": "Pacific Rim Uprising",
  "type": "film",
  "wiki": "Pacific Rim Uprising",
  "continuity": "pacific-rim-main",
  "studio": "studio-not-stated",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "pacific-rim-2013",
    "kind": "sequel",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 4,
    "label": "Film",
    "iu": {
     "y": 2035,
     "label": "2035",
     "precision": "year",
     "confidence": "stated",
     "note": "In 2035, ten years after the events of the previous film, the Jaeger Program has been reinstated Plot section.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Pacific_Rim_Uprising&oldid=1387415383"
     ]
    },
    "rel": {
     "date": "2018-03-23",
     "end": null,
     "src": "Pacific Rim Uprising",
     "note": "Wikipedia: {{Film date|2018|3|21|TCL Chinese Theatre|2018|03|23|United States}}"
    }
   }
  ]
 },
 {
  "id": "pacific-rim-the-black",
  "title": "Pacific Rim: The Black",
  "type": "animated-series",
  "wiki": "Pacific Rim: The Black",
  "continuity": "pacific-rim-main",
  "studio": "polygon-pictures",
  "platform": "netflix",
  "chars": [],
  "notes": "Netflix anime. 14 episodes (infobox). Not an anime-universe bootstrap: no arcs or volumes files were written for this universe.",
  "links": [
   {
    "to": "pacific-rim-2013",
    "kind": "references",
    "note": "set in the same universe as the original film"
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 2,
    "label": "Season 1",
    "season": 1,
    "episodes": 7,
    "iu": {
     "label": "relative (Kaiju overrun Australia; five years later the Travis siblings find the Atlas Destroyer)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Set in the same universe as the original film, a race of monsters called Kaiju arise from the Pacific Rim and overrun the continent of Australia. Plot: \"Five years later, Hayley stumbles across a long-abandoned training Jaeger\". No calendar year stated. Placed between the 2013 film and Uprising (2035) by default.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Pacific_Rim%3A_The_Black&oldid=1387242759"
     ]
    },
    "rel": {
     "date": "2021-03-04",
     "end": null,
     "src": "Pacific Rim: The Black",
     "note": "Wikipedia: Season 1 debuted on March 4, 2021"
    }
   },
   {
    "key": "s2",
    "rank": 3,
    "label": "Season 2 (final)",
    "season": 2,
    "episodes": 7,
    "iu": {
     "label": "relative (after season 1)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No year stated. Placed after season 1 by default.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Pacific_Rim%3A_The_Black&oldid=1387242759"
     ]
    },
    "rel": {
     "date": "2022-04-19",
     "end": null,
     "src": "Pacific Rim: The Black",
     "note": "Wikipedia: released2 = {{Start date|2022|04|19}}"
    }
   }
  ]
 }
];

// National Treasure seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "national-treasure",
  "title": "National Treasure",
  "type": "film",
  "wiki": "National Treasure (film)",
  "continuity": "nt-main",
  "studio": "walt-disney-pictures",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "national-treasure-book-of-secrets",
    "kind": "sequel",
    "note": "Sequel: 'It is a sequel to the 2004 film National Treasure'."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Film",
    "iu": {
     "y": 2004,
     "label": "2004 (1974 prologue; 'Thirty years later')",
     "precision": "year",
     "confidence": "inferred",
     "note": "In 1974, a child named Benjamin Franklin Gates is told by his grandfather about a fabled treasure ... Thirty years later, Ben is an American historian, cryptographer, and treasure hunter Arithmetic: 1974 + 30 = 2004. The 1974 opening is a prologue; the adult story is 'Thirty years later'. Inferred, not stated.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=National_Treasure_(film)&oldid=1387115333"
     ]
    },
    "rel": {
     "date": "2004-11-19",
     "end": null,
     "src": "National Treasure (film)",
     "note": "Wikipedia: {{Film date|2004|11|19}}"
    }
   }
  ]
 },
 {
  "id": "national-treasure-book-of-secrets",
  "title": "National Treasure: Book of Secrets",
  "type": "film",
  "wiki": "National Treasure: Book of Secrets",
  "continuity": "nt-main",
  "studio": "walt-disney-pictures",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "national-treasure",
    "kind": "sequel",
    "note": "Second film of the series."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 2,
    "label": "Film",
    "iu": {
     "label": "",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No in-universe year stated; the plot's dated events (1924, 1863-65) are historical flashbacks, not the story's setting.",
     "src": []
    },
    "rel": {
     "date": "2007-12-21",
     "end": null,
     "src": "National Treasure: Book of Secrets",
     "note": "Wikipedia: {{film date|2007|12|13|New York City|2007|12|21|United States}}"
    }
   }
  ]
 },
 {
  "id": "national-treasure-edge-of-history",
  "title": "National Treasure: Edge of History",
  "type": "series",
  "wiki": "National Treasure: Edge of History",
  "continuity": "nt-main",
  "studio": "jerry-bruckheimer-television",
  "platform": "disney",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "national-treasure",
    "kind": "continues",
    "note": "Continuation of the film franchise; treated as canon per the franchise article."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 3,
    "label": "Season 1",
    "episodes": 10,
    "iu": {
     "label": "",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No in-universe year stated. The franchise article says the series is 'set 20 years after the films', which is not a year.",
     "src": []
    },
    "rel": {
     "date": "2022-12-14",
     "end": "2023-02-08",
     "src": "National Treasure: Edge of History",
     "note": "Wikipedia: The series premiered December 14, 2022, on Disney+, with its first two episodes available immediately"
    }
   }
  ]
 }
];

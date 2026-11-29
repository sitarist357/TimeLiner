// Dabangg seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "dabangg",
  "title": "Dabangg",
  "type": "film",
  "wiki": "Dabangg",
  "continuity": "dabangg-main",
  "studio": "arbaaz-khan-productions",
  "platform": "theatrical",
  "chars": [],
  "notes": "Dabangg 2 article has a 'Circumquel' section and the series article says Dabangg 3 is a circumquel; the Dabangg 3 article says prequel (see DATA_NOTES-style note in _meta).",
  "links": [
   {
    "to": "dabangg-2",
    "kind": "sequel",
    "note": "Dabangg 2 (2012) is the sequel"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 2,
    "label": "Film",
    "iu": {
     "label": "undated",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No in-universe year is stated in the article; left undated (relative order only).",
     "src": []
    },
    "rel": {
     "date": "2010-09-10",
     "end": null,
     "src": "Dabangg",
     "note": "Wikipedia: \"Dabangg released worldwide on 10 September 2010.\"; infobox {{Film date|df=yes|2010|9|10}}"
    }
   }
  ]
 },
 {
  "id": "dabangg-2",
  "title": "Dabangg 2",
  "type": "film",
  "wiki": "Dabangg 2",
  "continuity": "dabangg-main",
  "studio": "arbaaz-khan-productions",
  "platform": "theatrical",
  "chars": [],
  "notes": "Dabangg 3 is placed before this in the ranking per the Dabangg 3 lead, so its relation here is disputed.",
  "links": [
   {
    "to": "dabangg",
    "kind": "sequel",
    "note": "sequel to Dabangg (2010)"
   },
   {
    "to": "dabangg-3",
    "kind": "sequel",
    "note": "Dabangg 2 article calls Dabangg 3 a circumquel; Dabangg 3 article calls it a prequel (disputed)"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 3,
    "label": "Film",
    "iu": {
     "label": "undated",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No in-universe year is stated in the article; left undated (relative order only).",
     "src": []
    },
    "rel": {
     "date": "2012-12-21",
     "end": null,
     "src": "Dabangg 2",
     "note": "Wikipedia: \"Dabangg 2 was theatrically released in India on 21 December 2012\"; infobox {{Film date|df=yes|2012|12|21}}"
    }
   }
  ]
 },
 {
  "id": "dabangg-3",
  "title": "Dabangg 3",
  "type": "film",
  "wiki": "Dabangg 3",
  "continuity": "dabangg-main",
  "studio": "salman-khan-films",
  "platform": "theatrical",
  "chars": [],
  "notes": "Infobox and lead: 'a prequel to Dabangg (2010) and Dabangg 2 (2012)'. Dabangg 2 article: 'a circumquel'. Disputed; the lead's wording is used.",
  "links": [
   {
    "to": "dabangg",
    "kind": "continues",
    "note": "prequel to Dabangg (2010) per the Dabangg 3 lead; the Dabangg 2 article calls it a circumquel"
   },
   {
    "to": "dabangg-2",
    "kind": "continues",
    "note": "same caveat as above"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Film",
    "iu": {
     "label": "undated",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No in-universe year is stated in the article; left undated (relative order only).",
     "src": []
    },
    "rel": {
     "date": "2019-12-20",
     "end": null,
     "src": "Dabangg 3",
     "note": "Wikipedia: \"Dabangg 3 ... was theatrically released worldwide on 20 December\" (2019); infobox {{Film date|df=yes|2019|12|20}}; the release row gives 13 Nov 2019 for the music"
    }
   }
  ]
 }
];

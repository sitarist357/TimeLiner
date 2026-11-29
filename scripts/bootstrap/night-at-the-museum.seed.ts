// Night at the Museum seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "night-at-the-museum",
  "title": "Night at the Museum",
  "type": "film",
  "wiki": "Night at the Museum",
  "continuity": "night-main",
  "studio": "21-laps-entertainment",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "night-at-the-museum-battle-of-the-smithsonian",
    "kind": "sequel",
    "note": "Second film; 'the sequel to Night at the Museum (2006)'."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Film",
    "iu": {
     "label": "",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No in-universe year stated. The plot's '1952 arrival' of the tablet is a past event, not the setting year.",
     "src": []
    },
    "rel": {
     "date": "2006-12-22",
     "end": null,
     "src": "Night at the Museum",
     "note": "Wikipedia: {{Film date|2006|12|17|New York City|2006|12|22|United States}}"
    }
   }
  ]
 },
 {
  "id": "night-at-the-museum-battle-of-the-smithsonian",
  "title": "Night at the Museum: Battle of the Smithsonian",
  "type": "film",
  "wiki": "Night at the Museum: Battle of the Smithsonian",
  "continuity": "night-main",
  "studio": "studio-not-stated",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "night-at-the-museum",
    "kind": "sequel",
    "note": "Sequel to Night at the Museum."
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
     "note": "'Two years after the events of the first film' gives no year, because the first film's year is not stated.",
     "src": []
    },
    "rel": {
     "date": "2009-05-22",
     "end": null,
     "src": "Night at the Museum: Battle of the Smithsonian",
     "note": "Wikipedia: {{Film date|2009|5|22}}"
    }
   }
  ]
 },
 {
  "id": "night-at-the-museum-secret-of-the-tomb",
  "title": "Night at the Museum: Secret of the Tomb",
  "type": "film",
  "wiki": "Night at the Museum: Secret of the Tomb",
  "continuity": "night-main",
  "studio": "studio-not-stated",
  "platform": "theatrical",
  "chars": [],
  "notes": "US date used.",
  "links": [
   {
    "to": "night-at-the-museum-battle-of-the-smithsonian",
    "kind": "sequel",
    "note": "Third film; 'a sequel to Night at the Museum: Battle of the Smithsonian (2009)'."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 3,
    "label": "Film",
    "iu": {
     "y": 2014,
     "label": "2014 (1938 prologue; 'Seventy-six years later')",
     "precision": "year",
     "confidence": "inferred",
     "note": "In 1938, archaeologists are searching for the tomb of pharaoh Ahkmenrah in Egypt ... Seventy-six years later in New York City, five years after the events of the second film Arithmetic: 1938 + 76 = 2014. The 1938 opening is a prologue; the main story is 'Seventy-six years later'. Inferred, not stated.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Night_at_the_Museum:_Secret_of_the_Tomb&oldid=1387408438"
     ]
    },
    "rel": {
     "date": "2014-12-19",
     "end": null,
     "src": "Night at the Museum: Secret of the Tomb",
     "note": "Wikipedia: the film's release date was moved up from December 25, 2014, to December 19, 2014"
    }
   }
  ]
 },
 {
  "id": "night-at-the-museum-kahmunrah-rises-again",
  "title": "Night at the Museum: Kahmunrah Rises Again",
  "type": "animated-film",
  "wiki": "Night at the Museum: Kahmunrah Rises Again",
  "continuity": "night-main",
  "studio": "studio-not-stated",
  "platform": "disney",
  "chars": [],
  "notes": "Kahmunrah Rises Again runs 77 min; its plot text gives no dated anchor.",
  "links": [
   {
    "to": "night-at-the-museum-secret-of-the-tomb",
    "kind": "spinoff",
    "note": "'The fully animated spin-off to Night at the Museum: Secret of the Tomb (2014)'."
   },
   {
    "to": "night-at-the-museum-battle-of-the-smithsonian",
    "kind": "references",
    "note": "Kahmunrah, the antagonist of Battle of the Smithsonian, returns."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 4,
    "label": "Film",
    "iu": {
     "label": "",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No in-universe year stated in the plot.",
     "src": []
    },
    "rel": {
     "date": "2022-12-09",
     "end": null,
     "src": "Night at the Museum: Kahmunrah Rises Again",
     "note": "Wikipedia: Night at the Museum: Kahmunrah Rises Again was released on December 9, 2022, on Disney+"
    }
   }
  ]
 }
];

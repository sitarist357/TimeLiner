// The Transporter seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "the-transporter",
  "title": "The Transporter",
  "type": "film",
  "wiki": "The Transporter (film)",
  "continuity": "transporter-films",
  "studio": "europacorp",
  "platform": "theatrical",
  "chars": [],
  "notes": "Studio EuropaCorp taken from the article's distributor line, not re-checked.",
  "links": [
   {
    "to": "transporter-2",
    "kind": "sequel",
    "note": "Wikipedia lead: 'It is the sequel to The Transporter (2002)'."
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
     "note": "No in-universe year stated in the fetched revision; the plot has no dated anchor. Release date is the US date (the LA date is a premiere).",
     "src": []
    },
    "rel": {
     "date": "2002-10-11",
     "end": null,
     "src": "The Transporter (film)",
     "note": "Wikipedia: {{Film date|df=yes|2002|10|02|Los Angeles|2002|10|11|United States|2002|10|23|France}}"
    }
   }
  ]
 },
 {
  "id": "transporter-2",
  "title": "Transporter 2",
  "type": "film",
  "wiki": "Transporter 2",
  "continuity": "transporter-films",
  "studio": "studio-not-stated",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "transporter-3",
    "kind": "sequel",
    "note": "Third installment follows Transporter 2 (2005)."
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
     "note": "No in-universe year stated; the plot is undated.",
     "src": []
    },
    "rel": {
     "date": "2005-08-03",
     "end": null,
     "src": "Transporter 2",
     "note": "Wikipedia: Transporter 2 was theatrically released in France on August 3, 2005, by EuropaCorp"
    }
   }
  ]
 },
 {
  "id": "transporter-3",
  "title": "Transporter 3",
  "type": "film",
  "wiki": "Transporter 3",
  "continuity": "transporter-films",
  "studio": "studio-not-stated",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "the-transporter-refueled",
    "kind": "reboot-of",
    "note": "The Refueled reboot follows as the fourth film in a new continuity."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 3,
    "label": "Film",
    "iu": {
     "label": "",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No in-universe year stated; the plot is undated.",
     "src": []
    },
    "rel": {
     "date": "2008-11-26",
     "end": null,
     "src": "Transporter 3",
     "note": "Wikipedia: {{Film date|2008|11|26|df=y}}"
    }
   }
  ]
 },
 {
  "id": "the-transporter-refueled",
  "title": "The Transporter Refueled",
  "type": "film",
  "wiki": "The Transporter Refueled",
  "continuity": "transporter-reboot",
  "studio": "studio-not-stated",
  "platform": "theatrical",
  "chars": [],
  "notes": "Kept as its own continuity (source calls it a reboot with no returning cast).",
  "links": [
   {
    "to": "transporter-3",
    "kind": "reboot-of",
    "note": "Wikipedia: 'a reboot and the fourth installment in the Transporter film series'; separate continuity."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 6,
    "label": "Film",
    "iu": {
     "y": 2010,
     "label": "2010 (1995 prologue; main story 'Fifteen years later')",
     "precision": "year",
     "confidence": "inferred",
     "note": "In 1995, Russian criminal mobster Arkady Karasov and his associates Leo Imasov and Yuri took over rival gangs' sex trafficking business at the French Riviera. ... Fifteen years later, Anna arranges to dismantle Karasov's criminal enterprise. Arithmetic: 1995 + 15 = 2010. The 1995 opening is a prologue; the main story is 'Fifteen years later'. No explicit 2010 in the text, so inferred.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=The_Transporter_Refueled&oldid=1387314372"
     ]
    },
    "rel": {
     "date": "2015-09-09",
     "end": null,
     "src": "The Transporter Refueled",
     "note": "Wikipedia: {{Film date|df=y|2015|09|09|France|2015|11|19|China}}"
    }
   }
  ]
 },
 {
  "id": "transporter-the-series",
  "title": "Transporter: The Series",
  "type": "series",
  "wiki": "Transporter: The Series",
  "continuity": "transporter-tv",
  "studio": "studio-not-stated",
  "platform": "tv",
  "chars": [],
  "notes": "Season episode counts are from article prose, not a full episode-table count.",
  "links": [
   {
    "to": "transporter-3",
    "kind": "spinoff",
    "note": "Wikipedia: 'a spinoff of the Transporter film series'; Chris Vance replaces Statham."
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 4,
    "label": "Season 1",
    "season": 1,
    "episodes": 12,
    "iu": {
     "label": "",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No in-universe year stated. Season 2 is described as 'Now two years later', with no anchor year.",
     "src": []
    },
    "rel": {
     "date": "2012-10-11",
     "end": "2013-03-15",
     "src": "Transporter: The Series",
     "note": "Wikipedia: The series started airing out-of-order on RTL in Germany on 11 October 2012"
    }
   },
   {
    "key": "s2",
    "rank": 5,
    "label": "Season 2",
    "season": 2,
    "episodes": 12,
    "iu": {
     "label": "",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No in-universe year stated.",
     "src": []
    },
    "rel": {
     "date": "2014-10-05",
     "end": null,
     "src": "Transporter: The Series",
     "note": "Wikipedia: Season 2 premiered in Canada on The Movie Network and Movie Central on 5 October 2014."
    }
   }
  ]
 }
];

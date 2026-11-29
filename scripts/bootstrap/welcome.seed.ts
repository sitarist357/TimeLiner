// Welcome seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "welcome-2007",
  "title": "Welcome",
  "type": "film",
  "wiki": "Welcome (2007 film)",
  "continuity": "welcome-main",
  "studio": "base-industries-group",
  "platform": "theatrical",
  "chars": [],
  "notes": "Studio Base Industries Group (infobox). Distributor field not checked. Loose remake of Mickey Blue Eyes (1999), per the article.",
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Film",
    "iu": {
     "label": "No year stated",
     "precision": "relative",
     "confidence": "inferred",
     "note": "The article gives no in-universe year (lead, plot, infobox). Set in Dubai and Mumbai per its categories, with no date. Left relative. The infobox also lists a digital release of 1 November 2007; the theatrical date is used.",
     "src": [
      "Welcome (2007 film)"
     ]
    },
    "rel": {
     "date": "2007-12-21",
     "end": null,
     "src": "Welcome (2007 film)",
     "note": "Wikipedia: \"The first film Welcome was released on 21 December 2007\" (Welcome (film series))"
    }
   }
  ]
 },
 {
  "id": "welcome-back-2015",
  "title": "Welcome Back",
  "type": "film",
  "wiki": "Welcome Back (film)",
  "continuity": "welcome-main",
  "studio": "base-industries-group",
  "platform": "theatrical",
  "chars": [],
  "notes": "Distributor Eros International (infobox).",
  "links": [
   {
    "to": "welcome-2007",
    "kind": "sequel",
    "note": "\"A sequel to the 2007 film Welcome, it features an ensemble cast\" (Welcome Back (film) lead)"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 2,
    "label": "Film",
    "iu": {
     "label": "No year stated",
     "precision": "relative",
     "confidence": "inferred",
     "note": "The article's plot gives no in-universe year. Left relative. Set in Dubai, Delhi and Mumbai per its categories.",
     "src": [
      "Welcome Back (film)"
     ]
    },
    "rel": {
     "date": "2015-09-04",
     "end": null,
     "src": "Welcome Back (film)",
     "note": "Wikipedia: \"Welcome Back ... was released on 4 September 2015.\" (Welcome (film series)); infobox film date 4 September 2015 (India)"
    }
   }
  ]
 },
 {
  "id": "welcome-to-the-jungle-2026",
  "title": "Welcome to the Jungle",
  "type": "film",
  "wiki": "Welcome to the Jungle (2026 film)",
  "continuity": "welcome-to-the-jungle",
  "studio": "star-studio18",
  "platform": "theatrical",
  "chars": [],
  "notes": "Distributor Star Studio18 (infobox). Gross 186.84 crore in the infobox; 196.10 crore in the article body. Streaming on JioHotstar per the article.",
  "links": [
   {
    "to": "welcome-back-2015",
    "kind": "references",
    "note": "Welcome Back (film) says \"the makers announced a third instalment of this franchise ... titled Welcome to the Jungle\", but Welcome (2007 film) calls it \"unrelated\" and Welcome (film series) calls it \"standalone\". Kept as its own continuity."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 3,
    "label": "Film",
    "iu": {
     "label": "No year stated",
     "precision": "relative",
     "confidence": "inferred",
     "note": "The article gives no in-universe year. The film is a comedy about a film shoot, with no dated in-story setting. Its 2023 photography dates are production dates, not in-universe. Left relative.",
     "src": [
      "Welcome to the Jungle (2026 film)"
     ]
    },
    "rel": {
     "date": "2026-06-26",
     "end": null,
     "src": "Welcome to the Jungle (2026 film)",
     "note": "Wikipedia: \"''Welcome to the Jungle'' was a worldwide theatrical release on 26 June 2026.\""
    }
   }
  ]
 }
];

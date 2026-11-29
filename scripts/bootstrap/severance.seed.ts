// Severance seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "severance",
  "title": "Severance",
  "type": "series",
  "wiki": "Severance (TV series)",
  "continuity": "severance-main",
  "studio": "red-hour-productions",
  "platform": "apple-tv",
  "chars": [],
  "notes": "Created by Dan Erickson; executive produced and mostly directed by Ben Stiller. Infobox: 2 seasons, 19 episodes. Renewed for a third season (filming began July 2026) but with no release date, so season 3 is not included. The in-world self-help book The You You Are (Apple Books, 2025) is not included.",
  "units": [
   {
    "key": "s1",
    "rank": 1,
    "label": "Season 1",
    "season": 1,
    "episodes": 9,
    "iu": {
     "label": "present day (no year given)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No source fetched gives an in-universe year. Checked Wikipedia and the Severance Wiki (severance-tv.fandom.com).",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Severance_(TV_series)&oldid=1387249381"
     ]
    },
    "rel": {
     "date": "2022-02-18",
     "end": "2022-04-08",
     "src": "Severance (TV series)",
     "note": "Wikipedia: Its first season aired from February 18 until April 8, 2022 [overview: episodes1 = 9, start1 = {{Start date|2022|02|18}}, end1 = {{End date|2022|04|08}}]"
    }
   },
   {
    "key": "s2",
    "rank": 3,
    "label": "Season 2",
    "season": 2,
    "episodes": 10,
    "iu": {
     "label": "after season 1",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Continues season 1; no year given.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Severance_(TV_series)&oldid=1387249381"
     ]
    },
    "rel": {
     "date": "2025-01-17",
     "end": "2025-03-21",
     "src": "Severance (TV series)",
     "note": "Wikipedia: its second season from January 17 to March 21, 2025. {{efn|The official release date is on January 17, 2025. However, Apple TV+ actually premiered the first episode at 9PM EST on January 16, 2025.}}"
    }
   }
  ]
 },
 {
  "id": "severance-the-lexington-letter",
  "title": "Severance: The Lexington Letter",
  "type": "novella",
  "wiki": "Severance (TV series)",
  "continuity": "severance-main",
  "studio": "apple-books",
  "platform": "apple-books",
  "chars": [],
  "notes": "Credited to \"Anonymous\"; the Severance Wiki says it is by \"the creators of Severance\".",
  "links": [
   {
    "to": "severance",
    "kind": "spinoff",
    "note": "canon epistolary tie-in"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 2,
    "label": "E-book",
    "iu": {
     "label": "unplaced (Peg Kincaid's letter, dated November 12, no year)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Severance Wiki] The story begins with a November 12 email from Topeka Star reporter Daria Thorne to her boss … The letter starts with its writer identifying herself as Peg Kincaid, a former employee of Lumon. No year is given, and no source places it against the series. It is ranked after season 1 only because it was released then; there is no in-universe source for that.",
     "src": [
      "https://severance-tv.fandom.com/wiki/The_Lexington_Letter?oldid=3238"
     ]
    },
    "rel": {
     "date": "2022-03-18",
     "end": null,
     "src": "Severance (TV series)",
     "note": "Wikipedia: [Apple Books listing] Severance (The Lexington Letter) … Release date: March 18, 2022 … 43 pages … Available for free, and exclusively on Apple Books. [Wikipedia] An epistolary novel related to the series, Severance: The Lexington Letter, was released by Apple Books"
    }
   }
  ]
 }
];

// Sakamoto Days seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "sakamoto-days-tv",
  "title": "Sakamoto Days",
  "type": "animated-series",
  "wiki": "Sakamoto Days (TV series)",
  "continuity": "sd-anime",
  "studio": "tms-entertainment",
  "platform": "tv-tokyo",
  "chars": [],
  "notes": "Episode count of season 2 not yet given.",
  "units": [
   {
    "key": "s1",
    "rank": 1,
    "label": "Season 1",
    "season": 1,
    "episodes": 22,
    "iu": {
     "label": "Amusement Park Arc to JCC Transfer Exams Arc",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No in-universe year: the Sakamoto Days Wikipedia article and the Sakamoto Days Wiki give no calendar dates for the story.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Sakamoto_Days_(TV_series)&oldid=1388634726"
     ]
    },
    "rel": {
     "date": "2025-01-11",
     "end": "2025-09-23",
     "src": "Sakamoto Days (TV series)",
     "note": "Wikipedia: | episodes1 = 22 | episodes1A = 11 | start1A = {{Start date|2025|1|11}} | end1A = {{End date|2025|3|22}} | episodes1B = 11 | start1B = {{Start date|2025|7|15}} | end1B = {{End date|2025|9|23}}"
    }
   },
   {
    "key": "s2",
    "rank": 2,
    "label": "Season 2",
    "season": 2,
    "iu": {
     "label": "after season 1",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No in-universe year: the Sakamoto Days Wikipedia article and the Sakamoto Days Wiki give no calendar dates for the story. Announced; episode count not yet given.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Sakamoto_Days_(TV_series)&oldid=1388634726"
     ]
    },
    "rel": {
     "date": "2027-01-19",
     "end": null,
     "src": "Sakamoto Days (TV series)",
     "note": "Wikipedia: | start2 = {{Start date|2027|1|19}} … It is set to premiere on January 19, 2027."
    }
   }
  ]
 },
 {
  "id": "sakamoto-days-manga",
  "title": "Sakamoto Days",
  "type": "comic",
  "wiki": "Sakamoto Days",
  "continuity": "sd-manga",
  "studio": "yuto-suzuki",
  "platform": "weekly-sho-nen-jump",
  "chars": [],
  "notes": "Ended November 24, 2026 with chapter 284; chapters 265–284 are not yet in a volume (List of Sakamoto Days chapters). The spin-off Sakamoto Holidays and the novel are not included.",
  "units": [
   {
    "key": "",
    "rank": 3,
    "label": "Manga (29 volumes so far)",
    "iu": {
     "label": "present day (no year given)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No in-universe year: the Sakamoto Days Wikipedia article and the Sakamoto Days Wiki give no calendar dates for the story.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Sakamoto_Days&oldid=1387371753"
     ]
    },
    "rel": {
     "date": "2020-11-21",
     "end": "2026-11-24",
     "src": "Sakamoto Days",
     "note": "Wikipedia: | first = November 21, 2020 | last = November 24, 2026 | volumes = 29"
    }
   }
  ]
 },
 {
  "id": "sakamoto-days-live-action-film",
  "title": "Sakamoto Days (live-action film)",
  "type": "film",
  "wiki": "Sakamoto Days",
  "continuity": "sd-live-action",
  "studio": "credeus",
  "platform": "theatrical",
  "chars": [],
  "notes": "No standalone Wikipedia article (\"Sakamoto Days (film)\" does not exist); cited from the Live-action film section of the manga article. Written and directed by Yūichi Fukuda, starring Ren Meguro.",
  "links": [
   {
    "to": "sakamoto-days-manga",
    "kind": "adapts",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 4,
    "label": "Film",
    "iu": {
     "label": "no year given",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No in-universe year: the Sakamoto Days Wikipedia article and the Sakamoto Days Wiki give no calendar dates for the story.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Sakamoto_Days&oldid=1387371753"
     ]
    },
    "rel": {
     "date": "2026-04-29",
     "end": null,
     "src": "Sakamoto Days",
     "note": "Wikipedia: | type = live film … | released = {{Start date|2026|04|29}} … It premiered in Japan on April 29, 2026. … The film is set to premiere worldwide on Amazon Prime Video on October 30, 2026."
    }
   }
  ]
 }
];

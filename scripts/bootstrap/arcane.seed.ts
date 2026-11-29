// Arcane seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "arcane",
  "title": "Arcane",
  "type": "animated-series",
  "wiki": "Arcane (TV series)",
  "continuity": "arcane-main",
  "studio": "fortiche",
  "platform": "netflix",
  "chars": [],
  "notes": "Created by Christian Linke and Alex Yee. Each season was released on Netflix in three weekly \"acts\" of three episodes. The infobox has no company field; the lead says it was \"produced by the French animation studio Fortiche, under the supervision of Riot Games, and distributed by Netflix\".",
  "units": [
   {
    "key": "s1",
    "rank": 1,
    "label": "Season 1",
    "season": 1,
    "episodes": 9,
    "iu": {
     "label": "Vi and Powder's childhood, then \"several years later\"",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Wikipedia, ep. 4] Several years later, Piltover prospers with Jayce's Hextech technology and celebrates its 200th anniversary on Progress Day. [Arcane Wiki, Timeline] Keep in mind that some dates are taken from writer statements and are not directly stated in the show. Runeterra has no real-world calendar. The Arcane Wiki gives in-world years (Act 1 in 982; Piltover founded in 789, which would put the 200th Progress Day in 989), but it says some come from writer statements \"not directly stated in the show\". Left relative. Arcane Wiki: https://arcane.fandom.com/wiki/Timeline?oldid=10131",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Arcane_(TV_series)&oldid=1387190091"
     ]
    },
    "rel": {
     "date": "2021-11-06",
     "end": "2021-11-20",
     "src": "Arcane (TV series)",
     "note": "Wikipedia: {{Series overview}} episodes1 = 9, start1 = {{Start date|2021|11|6}}, end1 = {{End date|2021|11|20}}"
    }
   },
   {
    "key": "s2",
    "rank": 2,
    "label": "Season 2",
    "season": 2,
    "episodes": 9,
    "iu": {
     "label": "directly after season 1",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Continues season 1. Wikipedia gives no in-world year.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Arcane_(TV_series)&oldid=1387190091"
     ]
    },
    "rel": {
     "date": "2024-11-09",
     "end": "2024-11-23",
     "src": "Arcane (TV series)",
     "note": "Wikipedia: {{Series overview}} episodes2 = 9, start2 = {{Start date|2024|11|9}}, end2 = {{End date|2024|11|23}} … a second and final season was released in November 2024."
    }
   }
  ]
 }
];

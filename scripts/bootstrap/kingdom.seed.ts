// Kingdom seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "kingdom",
  "title": "Kingdom",
  "type": "series",
  "wiki": "Kingdom (South Korean TV series)",
  "continuity": "kingdom-main",
  "studio": "astory",
  "platform": "netflix",
  "chars": [],
  "notes": "Wikipedia notes the first two seasons were cut from a planned eight to six episodes each. Based on the webcomic The Kingdom of the Gods by Kim Eun-hee and Yang Kyung-il (created in 2014 per Wikipedia), which \"do[es] not share much commonality other than their basic concepts\"; kept as a note only because no dated, sourced release data was found for it.",
  "units": [
   {
    "key": "s1",
    "rank": 2,
    "label": "Season 1",
    "season": 1,
    "episodes": 6,
    "iu": {
     "y": 1601,
     "label": "1601",
     "precision": "year",
     "confidence": "stated",
     "note": "Set in 1601, three years after the end of the Imjin War, Kingdom takes place in a fictional Joseon Wikipedia's lead states 1601 for the series.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Kingdom_(South_Korean_TV_series)&oldid=1386789145"
     ]
    },
    "rel": {
     "date": "2019-01-25",
     "end": "2019-01-25",
     "src": "Kingdom (South Korean TV series)",
     "note": "Wikipedia: {{Start date|2019|01|25}} (infobox first_aired and all six season-1 episode air dates); \"it premiered on January 25, 2019\""
    }
   },
   {
    "key": "s2",
    "rank": 3,
    "label": "Season 2",
    "season": 2,
    "episodes": 6,
    "iu": {
     "y": 1601,
     "label": "c. 1601 (continues season 1)",
     "precision": "year",
     "confidence": "inferred",
     "note": "Set in 1601, three years after the end of the Imjin War, Kingdom takes place in a fictional Joseon Wikipedia gives 1601 for the series as a whole and describes season 2 as the continuation; no separate season-2 year is stated, so the year is carried over.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Kingdom_(South_Korean_TV_series)&oldid=1386789145"
     ]
    },
    "rel": {
     "date": "2020-03-13",
     "end": "2020-03-13",
     "src": "Kingdom (South Korean TV series)",
     "note": "Wikipedia: {{Start date|2020|3|13}} (series overview and all six season-2 episode dates); \"a second season, which premiered March 13, 2020\""
    }
   }
  ]
 },
 {
  "id": "kingdom-ashin-of-the-north",
  "title": "Kingdom: Ashin of the North",
  "type": "series",
  "wiki": "Kingdom (South Korean TV series)",
  "continuity": "kingdom-main",
  "studio": "studio-dragon",
  "platform": "netflix",
  "chars": [],
  "notes": "Wikipedia: \"a special feature-length episode ... sidequel to the second season\". Released after season 2 but set earlier (it explores Ashin's backstory), so it is ranked first.",
  "links": [
   {
    "to": "kingdom",
    "kind": "spinoff",
    "note": "sidequel to season 2; explains the origin of the resurrection plant"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Special",
    "episodes": 1,
    "iu": {
     "y": 1592,
     "y2": 1598,
     "label": "During the Imjin War (1592-1598)",
     "precision": "range",
     "confidence": "inferred",
     "note": "[Kingdom article, special summary] During the Imjin War, Ashin, a member of a Jurchen tribe living in northern Joseon, becomes the only survivor of her village ... [Imjin War article, infobox] 23 May 1592 - 16 December 1598 Inferred: the special's opening is placed during the Imjin War and the war is dated 1592-1598 by Wikipedia. Later scenes (\"Having fed them animals for years\") may run past the war; the special's own end date is not given. Range is an upper bound, not a stated year. Imjin War source: https://en.wikipedia.org/w/index.php?title=Imjin_War&oldid=1388559135",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Kingdom_(South_Korean_TV_series)&oldid=1386789145"
     ]
    },
    "rel": {
     "date": "2021-07-23",
     "end": "2021-07-23",
     "src": "Kingdom (South Korean TV series)",
     "note": "Wikipedia: {{Start date|2021|07|23}} (infobox last_aired; special episode 13); \"was released on July 23, 2021\""
    }
   }
  ]
 }
];

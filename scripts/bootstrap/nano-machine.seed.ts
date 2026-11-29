// Nano Machine seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "nano-machine-novel",
  "title": "Nano Machine (novel)",
  "type": "novel",
  "wiki": "Nano Machine",
  "continuity": "nm-novel",
  "studio": "hanjung-wolya",
  "platform": "munpia",
  "chars": [],
  "notes": "Platform Munpia per EverybodyWiki; e-book volumes on Naver Series (one source says 51 volumes; unverified, not used). Grand prize at the 3rd Korea Web Novel Contest 2017 per the same article. No Wikipedia article exists (English or Korean, searched) and Namu Wiki blocked bots. The dates come from one secondary source that I could read only as a search excerpt (a direct fetch returned HTTP 403), so treat them as unverified. No side-story release confirmed, so none added.",
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Web novel",
    "iu": {
     "label": "not dated",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No in-universe date stated by the source. No source consulted gives an in-universe year; left null.",
     "src": [
      "https://en.everybodywiki.com/Nano_Machine_(Web_novel)"
     ]
    },
    "rel": {
     "date": "2017-06-26",
     "end": "2018-05-16",
     "src": "Nano Machine",
     "note": "Wikipedia: Nano Machine (Hangul: 나노 마신) is a South Korean web-novel written by Hanjung Wolya. It was first published on June 26, 2017, on the platform Munpia, and ended on May 16, 2018."
    }
   }
  ]
 },
 {
  "id": "nano-machine-webtoon",
  "title": "Nano Machine (webtoon)",
  "type": "comic",
  "wiki": "Nano Machine",
  "continuity": "nm-webtoon",
  "studio": "ggbg",
  "platform": "naver-webtoon",
  "chars": [],
  "notes": "Only the year 2020 is sourced (MangaUpdates 'Year: 2020'); the exact start date was not found. MangaUpdates lists 338 chapters (S1: 142, S2: 195, SS: 1+) and ongoing; the English WEBTOON page (accessed 2026-11-29, https://www.webtoons.com/en/action/nano-machine/list?title_no=2194, titled 'Nano Mashin') lists 322 episodes, latest 24 Nov 2026. The counts differ (different editions) and no dated season split was found, so one unit is used and `episodes` is left empty.",
  "links": [
   {
    "to": "nano-machine-novel",
    "kind": "adapts",
    "note": "webtoon adaptation of the web novel"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 2,
    "label": "Webtoon",
    "iu": {
     "label": "not dated",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No in-universe date stated by the source. No source consulted gives an in-universe year; left null.",
     "src": [
      "https://www.mangaupdates.com/series/01w7hvo/nano-machine"
     ]
    },
    "rel": {
     "date": "2020",
     "end": null,
     "src": "Nano Machine",
     "note": "Wikipedia: MangaUpdates: Year 2020; serialized on Naver Webtoon and Naver Series; Great H (HANJUNG WOLYA, original) and GGBG (artist)."
    }
   }
  ]
 }
];

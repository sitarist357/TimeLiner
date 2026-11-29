// The World After the Fall seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "twaf-novel",
  "title": "The World After the Fall (original edition)",
  "type": "novel",
  "wiki": "The World After the Fall",
  "continuity": "twaf-novel",
  "studio": "sing-shong",
  "platform": "munpia",
  "chars": [],
  "notes": "Written by Sing-Shong (싱숑, also credited as singNsong), the authors of Omniscient Reader's Viewpoint. The TWAF Wiki splits its pages into \"First Edition\" (novel) and \"Revised Edition\" categories. English translation on Webnovel.com per the fan wiki. Platform of the first edition not confirmed by a source (Munpia assumed from Wikipedia's \"Official novel website in Munpia\", which links the revised edition).",
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Web novel (first edition)",
    "iu": {
     "label": "Whole story",
     "precision": "relative",
     "confidence": "inferred",
     "note": "The fan wiki calls this the \"First Edition\". The plot (Wikipedia: \"strange towers suddenly appeared around the world\") gives no year.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=The_World_After_the_Fall&oldid=1368867135"
     ]
    },
    "rel": {
     "date": null,
     "end": null,
     "src": "The World After the Fall",
     "note": "Wikipedia: [TWAF Wiki] The The World After the Fall was presumably released in 2016-2017. … [Korean Wikipedia, 전지적 독자 시점 infobox] 이전 작품 = 멸망 이후의 세계 … 문피아에서 2018년 1월 6일부터 2020년 2월 2일까지 연재되었고"
    }
   }
  ]
 },
 {
  "id": "twaf-novel-revised",
  "title": "The World After the Fall (revised edition)",
  "type": "novel",
  "wiki": "The World After the Fall",
  "continuity": "twaf-novel-revised",
  "studio": "sing-shong",
  "platform": "munpia",
  "chars": [],
  "notes": "Wikipedia's infobox (pub_date February 2, 2022 – present; publisher Noi Company) describes this revised edition: its \"Official novel website in Munpia\" link is novel 303365, the \"[개정판]\" (revised edition) page.",
  "links": [
   {
    "to": "twaf-novel",
    "kind": "remake",
    "note": "revised edition of the original web novel"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 2,
    "label": "Web novel (revised edition, 266 chapters)",
    "iu": {
     "label": "Whole story",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Retelling of the same story as the first edition; no year given.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=The_World_After_the_Fall&oldid=1368867135"
     ]
    },
    "rel": {
     "date": "2022-02-07",
     "end": null,
     "src": "The World After the Fall",
     "note": "Wikipedia: [Munpia, accessed 2026-11-29] [개정판] 멸망 이후의 세계 … 총 266화. 완결. … \"datePublished\":\"2022-02-07T10:00:00\" [Wikipedia] It was serialized in Munpia's digital comic and fiction platform Naver beginning on February 2, 2022."
    }
   }
  ]
 },
 {
  "id": "twaf-webtoon",
  "title": "The World After the Fall",
  "type": "comic",
  "wiki": "The World After the Fall",
  "continuity": "twaf-webtoon",
  "studio": "redice-studio",
  "platform": "naver-webtoon",
  "chars": [],
  "notes": "Naver credits 언데드딸기 (Undead Ttalgi), 언데드감자 (Undead Gamja) and 싱숑. Fan wiki: \"adapted by S-Cynan, and the artist in charge of the illustrations is Undead Gamja. It is being produced by Redice studio\". Wikipedia's infobox website link (titleId=769209) points to a different Naver title; the correct id 789979 is in its references. An aeni (Korean TV anime) by Studio EEK has been announced (Wikipedia, \"When?\" tag) with no date, so it is not included.",
  "links": [
   {
    "to": "twaf-novel-revised",
    "kind": "adapts",
    "note": "serialized alongside the revised edition (both February 2022)"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 3,
    "label": "Webtoon",
    "episodes": 261,
    "iu": {
     "label": "Whole story",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No year given; adapts the revised edition.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=The_World_After_the_Fall&oldid=1368867135"
     ]
    },
    "rel": {
     "date": "2022-02-07",
     "end": null,
     "src": "The World After the Fall",
     "note": "Wikipedia: [Wikipedia] A webtoon adaptation launched in Webtoon on February 7, 2022. [Naver Webtoon episode list, accessed 2026-11-29] 1 프롤로그 22.02.07 … 251 제 250 화 26.11.23 … 261 제 260 화 (63일 후 무료)"
    }
   }
  ]
 }
];

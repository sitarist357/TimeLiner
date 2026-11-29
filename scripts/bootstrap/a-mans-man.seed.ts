// A Man's Man seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "a-mans-man-novel",
  "title": "A Man's Man",
  "type": "novel",
  "wiki": null,
  "continuity": "amm-novel",
  "studio": "kim-taegung",
  "platform": "naver-series",
  "chars": [],
  "notes": "상남자 [독점] (Naver Series exclusive), 글 김태궁 (Kim Taegung), publisher 마이더스스토리 (Midas Story), genre 현판 (modern fantasy). Complete. The WEBTOON Wiki credits the original work to 'Lucas' (apparently an English pen name); Naver Series credits 김태궁. No separate side-story (외전) release was found.",
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Web novel",
    "episodes": 874,
    "iu": {
     "label": "Yuhyeon returns to his first years as a new employee",
     "precision": "relative",
     "confidence": "inferred",
     "note": "샐러리맨의 꿈인 CEO 드디어 올랐다. 그런데....... 사람이 없다. 함께 부대낄 사람이 없었다. No source gives the novel's in-story years (the webtoon's 2007/2027 comes only from a fan wiki about the webtoon and is not carried over). Release dates: Naver Series shows no explicit start date; the API field is a per-episode upload/update timestamp, so treat both dates as approximate (the cover image path is dated 20190510, consistent with May 2019).",
     "src": [
      "https://series.naver.com/novel/detail.series?productNo=4166689"
     ]
    },
    "rel": {
     "date": "2019-05-16",
     "end": "2021-02-17",
     "src": null,
     "note": "Wikipedia: Naver Series product 4166689 (accessed 2026-11-29): '874 화 완결'; its volume-list API (novel/volumeList.series) gives episode 1 lastVolumeUpdateDate '2019-05-16 00:00:11' and episode 874 '2021-02-17 06:00:06'."
    }
   }
  ]
 },
 {
  "id": "a-mans-man",
  "title": "A Man's Man",
  "type": "comic",
  "wiki": "A Man's Man",
  "continuity": "amm-webtoon",
  "studio": "haneulso",
  "platform": "naver-webtoon",
  "chars": [],
  "notes": "상남자 (Sangnamja). Naver credits 하늘소 / 도가도 / 김태궁 and tags it 소설원작 (based on a novel). The WEBTOON Wiki says 'art by Dogado and original work by Lucas'. English title on WEBTOON: A Man's Man (from July 2021). The user's title matches this series (English WEBTOON title 'A Man's Man', Korean 상남자); no other adaptation (drama, film, anime) was found.",
  "links": [
   {
    "to": "a-mans-man-novel",
    "kind": "adapts",
    "note": "webtoon adaptation of the web novel"
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 2,
    "label": "Season 1",
    "season": 1,
    "episodes": 206,
    "iu": {
     "y": 2007,
     "label": "2007 (sent back from 2027)",
     "precision": "year",
     "confidence": "disputed",
     "note": "Yuhyeon Han (a.k.a. Steve Han in U.S.): male lead, 40-something CEO of Korean chaebol corporation Hansung in first life, isekai'd in 2027 back to his 20s in 2007. Only the WEBTOON Wiki (fan wiki) character list gives the years; the official synopsis on the same page says only that he wakes up '20 years younger at the beginning of his career'. 2027 − 20 = 2007 is consistent, but with no official source the year is disputed.",
     "src": [
      "https://webtoon.fandom.com/wiki/A_Man%27s_Man?oldid=38909"
     ]
    },
    "rel": {
     "date": "2020-07-30",
     "end": "2024-10-10",
     "src": "A Man's Man",
     "note": "Wikipedia: Naver Webtoon episode list (accessed 2026-11-29, via comic.naver.com/api/article/list?titleId=751168): no. 1 '01화' and no. 2 '02화' 20.07.30 … no. 207 '206화 시즌1 완결' 24.10.10, then '시즌1 완결 후기 편' 24.10.17. Entries 1–207 include one '특별편' (special, 22.05.19), so 206 numbered episodes. (The WEBTOON Wiki gives the Korean premiere as July 29, 2020; Naver's own date is used.)"
    }
   },
   {
    "key": "s2",
    "rank": 3,
    "label": "Season 2",
    "season": 2,
    "episodes": 82,
    "iu": {
     "label": "Continues season 1",
     "precision": "relative",
     "confidence": "inferred",
     "note": "시즌2 01화 No source gives a year for season 2. Episode count is a running count, including 5 paid previews.",
     "src": [
      "https://comic.naver.com/webtoon/list?titleId=751168"
     ]
    },
    "rel": {
     "date": "2025-05-29",
     "end": null,
     "src": "A Man's Man",
     "note": "Wikipedia: Naver Webtoon episode list (accessed 2026-11-29, via comic.naver.com/api/article/list?titleId=751168): '시즌2 예고편' (trailer) 25.05.22; no. 210 '시즌2 01화' 25.05.29 … no. 286 '시즌2 77화' 26.11.26; episodes 78–82 are paid previews. Ongoing."
    }
   }
  ]
 }
];

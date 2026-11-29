// Kang Full Universe seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "apartment-webtoon",
  "title": "Apartment",
  "type": "comic",
  "wiki": null,
  "continuity": "kfu-webtoons",
  "studio": "kang-full",
  "platform": "daum-webtoon",
  "chars": [],
  "notes": "Korean Wikipedia's Kang Full article gives the run as May to September 2004, which conflicts with the 2008-01-15 end date used here (from the Daum Webtoon list and English Wikipedia).",
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Webtoon",
    "episodes": 30,
    "iu": {
     "label": "Relative only",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Wikipedia, Kang Full] \"The 'Kang Full Universe' is a shared continuity encompassing many of Kang's supernatural and action webtoons serialized on Daum. ... the universe began with the horror-thriller Apartment (2004) and expanded through Timing (2005), Again (2009), Light Shop (2011), Moving (2015), and Bridge (2017).\" The Wikipedia text says the universe \"began with\" it. No source gives a calendar year; the order is by serialization start (a default), which agrees with the sourced links (Again is a Timing side story; Bridge follows Moving).",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Kang_Full&oldid=1377441442"
     ]
    },
    "rel": {
     "date": "2004-05",
     "end": "2008-01-15",
     "src": null,
     "note": "Wikipedia: [Wikipedia, Kang Full, works table] Apartment, May 25, 2004 - January 15, 2008. [Korean Wikipedia, Daum Webtoon list] 2004-05-19, to 2008-01-15, 30 episodes in total. The two sources disagree on the day, so only the month is used."
    }
   }
  ]
 },
 {
  "id": "timing-webtoon",
  "title": "Timing",
  "type": "comic",
  "wiki": "Timing (manhwa)",
  "continuity": "kfu-webtoons",
  "studio": "kang-full",
  "platform": "daum-webtoon",
  "chars": [],
  "notes": "The Korean Wikipedia Kang Full article gives the run as June to October 2005 (months only), which conflicts with the November end date in the two other sources.",
  "links": [
   {
    "to": "again-webtoon",
    "kind": "spinoff",
    "note": "Again is a side story of Timing (Korean Wikipedia)"
   },
   {
    "to": "bridge-webtoon",
    "kind": "references",
    "note": "Bridge unites Timing's time-ability characters with Moving's"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 2,
    "label": "Webtoon",
    "iu": {
     "label": "Relative only",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Wikipedia, Kang Full] \"The 'Kang Full Universe' is a shared continuity encompassing many of Kang's supernatural and action webtoons serialized on Daum. ... the universe began with the horror-thriller Apartment (2004) and expanded through Timing (2005), Again (2009), Light Shop (2011), Moving (2015), and Bridge (2017).\" Korean Wikipedia: four lead characters with time abilities (time-stopper, precognitive dreamer, time-rewinder, precognitive-eyes). No source gives a calendar year; the order is by serialization start (a default), which agrees with the sourced links (Again is a Timing side story; Bridge follows Moving).",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Kang_Full&oldid=1377441442"
     ]
    },
    "rel": {
     "date": "2005-06-10",
     "end": "2005-11-07",
     "src": "Timing (manhwa)",
     "note": "Wikipedia: [Korean Wikipedia, Daum Webtoon list] 2005-06-10 ~ 2005-11-07. [English Wikipedia, Kang Full] Timing, June 10, 2005 - November 7, 2005, \"1st Kang Full's Superpower series\"."
    }
   }
  ]
 },
 {
  "id": "again-webtoon",
  "title": "Again",
  "type": "comic",
  "wiki": null,
  "continuity": "kfu-webtoons",
  "studio": "kang-full",
  "platform": "daum-webtoon",
  "chars": [],
  "notes": "End month 2009-11 is given by all three sources (days differ: 20 or 26).",
  "links": [
   {
    "to": "timing-webtoon",
    "kind": "spinoff",
    "note": "side story of Timing (Korean Wikipedia)"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 3,
    "label": "Webtoon",
    "episodes": 30,
    "iu": {
     "label": "After Timing",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Wikipedia, Kang Full] \"The 'Kang Full Universe' is a shared continuity encompassing many of Kang's supernatural and action webtoons serialized on Daum. ... the universe began with the horror-thriller Apartment (2004) and expanded through Timing (2005), Again (2009), Light Shop (2011), Moving (2015), and Bridge (2017).\" [Korean Wikipedia] \"타이밍의 외전판\" = a side story of Timing; no timing inside the story is given. No source gives a calendar year; the order is by serialization start (a default), which agrees with the sourced links (Again is a Timing side story; Bridge follows Moving).",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Kang_Full&oldid=1377441442"
     ]
    },
    "rel": {
     "date": "2009",
     "end": "2009-11",
     "src": null,
     "note": "Wikipedia: [Korean Wikipedia, Kang Full] \"[2009] 7월부터 11월까지 연재했다. 타이밍의 외전판\" (serialized July to November 2009; a side story of Timing). [Daum Webtoon list] 2009-06-22 ~ 2009-11-26, 30 episodes; [English Wikipedia] July 6 - November 20, 2009. The start day and month disagree, so only the year is used."
    }
   }
  ]
 },
 {
  "id": "light-shop-webtoon",
  "title": "Light Shop",
  "type": "comic",
  "wiki": null,
  "continuity": "kfu-webtoons",
  "studio": "kang-full",
  "platform": "daum-webtoon",
  "chars": [],
  "notes": "Korean title 조명가게; English Wikipedia's Kang Full article calls it Lighting Store, the TV article Light Shop.",
  "links": [
   {
    "to": "timing-webtoon",
    "kind": "references",
    "note": "time-sleepers and precognitives from Timing reappear (English Wikipedia, Kang Full)"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 4,
    "label": "Webtoon",
    "iu": {
     "label": "Relative only",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Wikipedia, Kang Full] \"The 'Kang Full Universe' is a shared continuity encompassing many of Kang's supernatural and action webtoons serialized on Daum. ... the universe began with the horror-thriller Apartment (2004) and expanded through Timing (2005), Again (2009), Light Shop (2011), Moving (2015), and Bridge (2017).\" The Wikipedia text says \"time-sleepers and precognitives from Timing reappear in the afterlife-focused Light Shop\". No source gives a calendar year; the order is by serialization start (a default), which agrees with the sourced links (Again is a Timing side story; Bridge follows Moving).",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Kang_Full&oldid=1377441442"
     ]
    },
    "rel": {
     "date": "2011-08",
     "end": "2011-12-06",
     "src": null,
     "note": "Wikipedia: [English Wikipedia, Kang Full] \"From August 8 to December 6, 2011, Kang serialized the horror-mystery webtoon Lighting Store on Daum.\" [Korean Wikipedia, Daum Webtoon list] 2011-08-01 ~ 2011-12-06. The start day disagrees (Korean Wikipedia's Kang Full article also says August 8), so only the month is used."
    }
   }
  ]
 },
 {
  "id": "moving-webtoon",
  "title": "Moving",
  "type": "comic",
  "wiki": null,
  "continuity": "kfu-webtoons",
  "studio": "kang-full",
  "platform": "kakao-webtoon",
  "chars": [],
  "notes": "Episode count left empty: the Daum Webtoon list says 47, Korean Wikipedia's Kang Full article says 45. Published on Daum, now Kakao Webtoon (the Moving TV article names Kakao Webtoon).",
  "links": [
   {
    "to": "bridge-webtoon",
    "kind": "sequel",
    "note": "Bridge is the sequel to Moving"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 5,
    "label": "Webtoon",
    "iu": {
     "label": "Before Bridge",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Wikipedia, Kang Full] \"The 'Kang Full Universe' is a shared continuity encompassing many of Kang's supernatural and action webtoons serialized on Daum. ... the universe began with the horror-thriller Apartment (2004) and expanded through Timing (2005), Again (2009), Light Shop (2011), Moving (2015), and Bridge (2017).\" [Korean Wikipedia] Moving ran in three parts: students, parents, then both together. No source gives a calendar year; the order is by serialization start (a default), which agrees with the sourced links (Again is a Timing side story; Bridge follows Moving).",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Kang_Full&oldid=1377441442"
     ]
    },
    "rel": {
     "date": "2015-02",
     "end": "2015-09",
     "src": null,
     "note": "Wikipedia: [English Wikipedia, Kang Full] Moving, February 16, 2015 - September 15, 2015, \"Kang Full's Action Series Season 1\". [Korean Wikipedia, Daum Webtoon list] 2015-02-02 ~ 2015-09-21, 47 episodes. The days disagree, so only months are used."
    }
   }
  ]
 },
 {
  "id": "bridge-webtoon",
  "title": "Bridge",
  "type": "comic",
  "wiki": null,
  "continuity": "kfu-webtoons",
  "studio": "kang-full",
  "platform": "daum-webtoon",
  "chars": [],
  "notes": "Hidden, planned as the final part of the trilogy, has not been released and has no date, so it is not included.",
  "links": [
   {
    "to": "moving-webtoon",
    "kind": "sequel",
    "note": "sequel to Moving"
   },
   {
    "to": "timing-webtoon",
    "kind": "references",
    "note": "crossover with Timing's characters (Kim Young-tak, Kang Min-hyuk)"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 6,
    "label": "Webtoon",
    "iu": {
     "label": "After Moving",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Wikipedia, Kang Full] \"The 'Kang Full Universe' is a shared continuity encompassing many of Kang's supernatural and action webtoons serialized on Daum. ... the universe began with the horror-thriller Apartment (2004) and expanded through Timing (2005), Again (2009), Light Shop (2011), Moving (2015), and Bridge (2017).\" [English Wikipedia] \"In March 2017, Kang released Bridge, a sequel to Moving set in the Kang Full Universe.\" [Korean Wikipedia] \"타이밍 시리즈의 시간 능력자들과 무빙에서 먼저 등장했던 신체 능력자들이 한 세계관에서 얽히는 크로스오버작이다\" (a crossover in which Timing's time-ability users and Moving's physical-ability users meet in one world). No source gives a calendar year; the order is by serialization start (a default), which agrees with the sourced links (Again is a Timing side story; Bridge follows Moving).",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Kang_Full&oldid=1377441442"
     ]
    },
    "rel": {
     "date": "2017-03-27",
     "end": "2018-01-01",
     "src": null,
     "note": "Wikipedia: [Korean Wikipedia, Daum Webtoon list] 2017-03-27 ~ 2018-01-01. [English Wikipedia, Kang Full] Bridge, March 27, 2017 - January 1, 2018, \"Kang Full's Action Series Season 2\"."
    }
   }
  ]
 },
 {
  "id": "moving-disney",
  "title": "Moving (Disney+ series)",
  "type": "series",
  "wiki": "Moving (South Korean TV series)",
  "continuity": "kfu-drama",
  "studio": "studio-new",
  "platform": "disney-plus",
  "chars": [],
  "notes": "Season 2: Wikipedia says development began (announced 2024-11-21) with a target of \"sometime in 2026\"; no date, so it is not included.",
  "links": [
   {
    "to": "moving-webtoon",
    "kind": "adapts",
    "note": "written by Kang Full himself"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 7,
    "label": "Season 1",
    "episodes": 20,
    "iu": {
     "label": "Relative only",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Wikipedia] \"the series is a supernatural drama that depicts the familial story of three teenage high school students and their parents who discover their super powers.\" The article gives no in-story year (none found). Placed first in the drama continuity by release.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Moving_(South_Korean_TV_series)&oldid=1384601425"
     ]
    },
    "rel": {
     "date": "2023-08-09",
     "end": "2023-09-20",
     "src": "Moving (South Korean TV series)",
     "note": "Wikipedia: [Wikipedia] \"The first season was released from August 9 to September 20, 2023.\" num_episodes = 20; episode table dates 2023-08-09 to 2023-09-20."
    }
   }
  ]
 },
 {
  "id": "light-shop-disney",
  "title": "Light Shop (Disney+ series)",
  "type": "series",
  "wiki": "Light Shop",
  "continuity": "kfu-drama",
  "studio": "mr-romance",
  "platform": "disney-plus",
  "chars": [],
  "notes": "Wikipedia's Production section says Kim Hee-won was selected as director of the series based on the webtoon serialized in 2011.",
  "links": [
   {
    "to": "light-shop-webtoon",
    "kind": "adapts",
    "note": "written by Kang Full"
   },
   {
    "to": "moving-disney",
    "kind": "references",
    "note": "both written by Kang Full for Disney+; Wikipedia compares their premieres"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 8,
    "label": "Season 1",
    "episodes": 8,
    "iu": {
     "label": "Relative only",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Wikipedia] \"a group of strangers who are all having a hard time processing a horrible experience from their past\" No in-story year in the article. Placed after Moving only because of its release date.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Light_Shop&oldid=1386789146"
     ]
    },
    "rel": {
     "date": "2024-12-04",
     "end": "2024-12-18",
     "src": "Light Shop",
     "note": "Wikipedia: [Wikipedia] \"It was released on Disney+ from December 4 to 18, 2024.\" num_episodes = 8."
    }
   }
  ]
 }
];

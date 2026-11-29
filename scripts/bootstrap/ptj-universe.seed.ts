// PTJ Universe (Park Tae-jun's webtoons) seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "lookism-webtoon",
  "title": "Lookism",
  "type": "comic",
  "wiki": "Lookism (manhwa)",
  "continuity": "ptj-main",
  "studio": "taejun-pak",
  "platform": "naver-webtoon",
  "chars": [],
  "notes": "Naver Webtoon, weekly (Fridays per the platform). Still running: last listed episode 628 on 2026-11-26. The print volumes (Daewon, 20 volumes) are not separate units.",
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Webtoon",
    "episodes": 628,
    "iu": {
     "label": "Present day (flagship series); flashbacks reach 'about 30 years ago'",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Lookism Wiki, Timeline] \"Dates are given as years before the present, which begins with Daniel Park's third year of high school in Episode 531.\" Most dates are approximate, and several conflict with one another. The in-world timeline is only in years before a present, with no calendar years, so no year is given. The webtoon is the hub of the universe and is placed first by default.",
     "src": [
      "https://lookism.fandom.com/wiki/Timeline?oldid=55956"
     ]
    },
    "rel": {
     "date": "2014-11-20",
     "end": null,
     "src": "Lookism (manhwa)",
     "note": "Wikipedia: [Wikipedia] The webtoon was first published weekly on Naver Webtoon in November 2014. [Naver Webtoon episode list API, accessed 2026-11-29] episode 1, serviceDate 14.11.20; 628 episodes (totalRows), last no. 628 dated 26.11.26, finished = false. Entries other than numbered episodes are not counted."
    }
   }
  ]
 },
 {
  "id": "my-life-as-a-loser",
  "title": "My Life as a Loser",
  "type": "comic",
  "wiki": null,
  "continuity": "ptj-main",
  "studio": "taejun-pak",
  "platform": "naver-webtoon",
  "chars": [],
  "notes": "The PTJ Universe wiki says: \"Its characters and events are connected to other PTJ Universe works, particularly Viral Hit and Loser Coin.\" Loser Coin is not included (no dates found).",
  "links": [
   {
    "to": "lookism-webtoon",
    "kind": "references",
    "note": "Lookism characters cameo in episode 11 (Lookism Wiki, References)"
   },
   {
    "to": "viral-hit-webtoon",
    "kind": "references",
    "note": "PTJ Universe wiki: its characters and events are connected to Viral Hit and Loser Coin"
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 2,
    "label": "Season 1",
    "season": 1,
    "episodes": 57,
    "iu": {
     "label": "Placement within the universe uncertain",
     "precision": "relative",
     "confidence": "disputed",
     "note": "[Lookism Wiki, PTJ Universe] \"The exact placement of Viral Hit, Manager Kim, My Life as a Loser, Questism, and other works remains partly uncertain.\" [Lookism Wiki, References] Daniel, Amy and Natalie \"appear in the background\" in My Life as a Loser episode 11 (a cameo, not a placement). No source dates or orders this series against the others, so its place in the order is a default by first release.",
     "src": [
      "https://lookism.fandom.com/wiki/PTJ_Universe?oldid=49242"
     ]
    },
    "rel": {
     "date": "2019-11-10",
     "end": "2020-12-06",
     "src": null,
     "note": "Wikipedia: [Naver Webtoon episode list API, titleId 733766 (인생존망), accessed 2026-11-29] 57 episodes, first dated 19.11.10, last 20.12.06, finished = true."
    }
   },
   {
    "key": "s2",
    "rank": 7,
    "label": "Season 2 (My Life as a Loser 2)",
    "season": 2,
    "episodes": 60,
    "iu": {
     "label": "Placement within the universe uncertain",
     "precision": "relative",
     "confidence": "disputed",
     "note": "[Lookism Wiki, PTJ Universe] \"The exact placement of Viral Hit, Manager Kim, My Life as a Loser, Questism, and other works remains partly uncertain.\" Treated as the second season because Naver lists it as a separate title called 인생존망2 by the same story team; no source calls it Season 2 in English. No source dates or orders this series against the others, so its place in the order is a default by first release.",
     "src": [
      "https://lookism.fandom.com/wiki/PTJ_Universe?oldid=49242"
     ]
    },
    "rel": {
     "date": "2024-01-08",
     "end": "2025-02-28",
     "src": null,
     "note": "Wikipedia: [Naver Webtoon episode list API, titleId 820354 (인생존망2), accessed 2026-11-29] 60 episodes, first dated 24.01.08, last 25.02.28, finished = true."
    }
   }
  ]
 },
 {
  "id": "viral-hit-webtoon",
  "title": "Viral Hit",
  "type": "comic",
  "wiki": "Viral Hit",
  "continuity": "ptj-main",
  "studio": "taejun-pak",
  "platform": "naver-webtoon",
  "chars": [],
  "notes": "English title also How to Fight. The platform lists the first episode on 2019-11-16; Wikipedia says November 15, 2019 (the platform date is used). Wikipedia says the manhwa has run \"since November 2019\" with a last year of 2024; the platform marks it finished with episode 223 on 2024-02-24.",
  "links": [
   {
    "to": "manager-kim",
    "kind": "references",
    "note": "Taehoon Seong is the son of Manager Kim's Hansu Seong"
   },
   {
    "to": "lookism-webtoon",
    "kind": "references",
    "note": "Viral Hit characters appear at the same event as Daniel Park (Lookism ep. 288)"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 3,
    "label": "Webtoon",
    "episodes": 223,
    "iu": {
     "label": "Placement within the universe uncertain",
     "precision": "relative",
     "confidence": "disputed",
     "note": "[Lookism Wiki, PTJ Universe] \"The exact placement of Viral Hit, Manager Kim, My Life as a Loser, Questism, and other works remains partly uncertain.\" [Lookism Wiki, PTJ Universe] \"Taehoon Seong is the son of Hansu Seong, an important character in Manager Kim.\" No source dates or orders this series against the others, so its place in the order is a default by first release.",
     "src": [
      "https://lookism.fandom.com/wiki/PTJ_Universe?oldid=49242"
     ]
    },
    "rel": {
     "date": "2019-11-16",
     "end": "2024-02-24",
     "src": "Viral Hit",
     "note": "Wikipedia: [Naver Webtoon episode list API, titleId 736277 (싸움독학), accessed 2026-11-29] 223 episodes, first dated 19.11.16, last 24.02.24, finished = true. [Wikipedia] serialized on Naver Webtoon since November 15, 2019."
    }
   }
  ]
 },
 {
  "id": "manager-kim",
  "title": "Manager Kim",
  "type": "comic",
  "wiki": null,
  "continuity": "ptj-main",
  "studio": "taejun-pak",
  "platform": "naver-webtoon",
  "chars": [],
  "notes": "Still running: last listed episode 265 on 2026-11-23.",
  "links": [
   {
    "to": "lookism-webtoon",
    "kind": "spinoff",
    "note": "Senior Manager Kim originally appeared as a supporting character in Lookism"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 5,
    "label": "Webtoon",
    "episodes": 265,
    "iu": {
     "label": "Older generation; placement uncertain",
     "precision": "relative",
     "confidence": "disputed",
     "note": "[Lookism Wiki, PTJ Universe] \"The exact placement of Viral Hit, Manager Kim, My Life as a Loser, Questism, and other works remains partly uncertain.\" [Lookism Wiki, PTJ Universe] \"The series expands the histories of Senior Manager Kim, Hansu Seong, Jincheol Park, and other military and martial arts figures.\" No source dates or orders this series against the others, so its place in the order is a default by first release.",
     "src": [
      "https://lookism.fandom.com/wiki/PTJ_Universe?oldid=49242"
     ]
    },
    "rel": {
     "date": "2021-11-01",
     "end": null,
     "src": null,
     "note": "Wikipedia: [Naver Webtoon episode list API, titleId 783053 (김부장), accessed 2026-11-29] 265 episodes (totalRows), first dated 21.11.01, last no. 265 dated 26.11.23, finished = false."
    }
   }
  ]
 },
 {
  "id": "questism",
  "title": "Questism (Quest Supremacy)",
  "type": "comic",
  "wiki": null,
  "continuity": "ptj-main",
  "studio": "taejun-pak",
  "platform": "naver-webtoon",
  "chars": [],
  "notes": "Also called Quest Supremacy. The Lookism Wiki References page lists the crossovers (for example Gukja Yang being related to Gun Park, episode 61; 'Tank Top Suhyeon' mentioned in Lookism episode 397).",
  "links": [
   {
    "to": "lookism-webtoon",
    "kind": "references",
    "note": "Direct appearances and references involving Lookism characters, families, crews and events"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 4,
    "label": "Webtoon",
    "episodes": 174,
    "iu": {
     "label": "After Johan Seong leaves Gangbuk",
     "precision": "relative",
     "confidence": "disputed",
     "note": "[Lookism Wiki, PTJ Universe] \"The exact placement of Viral Hit, Manager Kim, My Life as a Loser, Questism, and other works remains partly uncertain.\" [Lookism Wiki, PTJ Universe] \"The story takes place in Gangbuk after Johan Seong abandons his control of the region.\" No source dates or orders this series against the others, so its place in the order is a default by first release.",
     "src": [
      "https://lookism.fandom.com/wiki/PTJ_Universe?oldid=49242"
     ]
    },
    "rel": {
     "date": "2021-10-24",
     "end": "2025-03-02",
     "src": null,
     "note": "Wikipedia: [Naver Webtoon episode list API, titleId 783052 (퀘스트지상주의), accessed 2026-11-29] 174 episodes, first dated 21.10.24, last 25.03.02, finished = true."
    }
   }
  ]
 },
 {
  "id": "juvenile-offender",
  "title": "Juvenile Offender",
  "type": "comic",
  "wiki": null,
  "continuity": "ptj-main",
  "studio": "taejun-pak",
  "platform": "naver-webtoon",
  "chars": [],
  "notes": "The Lookism Wiki's suggested fan reading order puts it after Viral Hit; that order is explicitly not chronological.",
  "links": [
   {
    "to": "viral-hit-webtoon",
    "kind": "references",
    "note": "Viral Hit characters appear in the story"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 6,
    "label": "Webtoon",
    "episodes": 82,
    "iu": {
     "label": "Placement within the universe uncertain",
     "precision": "relative",
     "confidence": "disputed",
     "note": "[Lookism Wiki, PTJ Universe] \"The exact placement of Viral Hit, Manager Kim, My Life as a Loser, Questism, and other works remains partly uncertain.\" [Lookism Wiki, PTJ Universe] \"The series is most directly connected to Viral Hit, with characters from that series appearing in Yunseong's story.\" No source dates or orders this series against the others, so its place in the order is a default by first release.",
     "src": [
      "https://lookism.fandom.com/wiki/PTJ_Universe?oldid=49242"
     ]
    },
    "rel": {
     "date": "2023-04-05",
     "end": "2024-10-23",
     "src": null,
     "note": "Wikipedia: [Naver Webtoon episode list API, titleId 808198 (촉법소년), accessed 2026-11-29] 82 episodes, first dated 23.04.05, last 24.10.23, finished = true."
    }
   }
  ]
 },
 {
  "id": "lookism-netflix-anime",
  "title": "Lookism (Netflix animated series)",
  "type": "animated-series",
  "wiki": "Lookism (manhwa)",
  "continuity": "ptj-lookism-anime",
  "studio": "studio-mir",
  "platform": "netflix",
  "chars": [],
  "notes": "Directed by Kwang Il Han. Only one season is listed on Wikipedia as of the cited revision.",
  "links": [
   {
    "to": "lookism-webtoon",
    "kind": "adapts",
    "note": "Netflix Studio Mir adaptation"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 8,
    "label": "Season 1",
    "episodes": 8,
    "iu": {
     "label": "Adaptation of the early webtoon",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Wikipedia] \"Its story revolves around a high-school student who can switch between two bodies: one fat and ugly, and the other fit and handsome.\" The anime has its own story order inside its own continuity; the sources give no calendar date. Single unit.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Lookism_(manhwa)&oldid=1383773759"
     ]
    },
    "rel": {
     "date": "2022-12-08",
     "end": "2022-12-08",
     "src": "Lookism (manhwa)",
     "note": "Wikipedia: [Wikipedia] A Korean aeni series adaptation by Studio Mir ... was originally set to be released worldwide on Netflix on November 4, 2022, but was delayed to December 8. [infobox] num_episodes 8; every episode OriginalAirDate 2022-12-08."
    }
   }
  ]
 },
 {
  "id": "lookism-tencent-series",
  "title": "Lookism (Tencent series)",
  "type": "series",
  "wiki": "Lookism (manhwa)",
  "continuity": "ptj-lookism-cn",
  "studio": "tencent",
  "platform": "tencent",
  "chars": [],
  "notes": "Release given by Wikipedia as the year 2019 only; no month or platform detail was checked beyond Tencent being named as the producer.",
  "links": [
   {
    "to": "lookism-webtoon",
    "kind": "adapts",
    "note": "Chinese television adaptation"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 9,
    "label": "Season 1",
    "episodes": 38,
    "iu": {
     "label": "Adaptation of the early webtoon",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Wikipedia] a 38-episode Chinese television series based on Lookism, in 2019. Own continuity; no in-story date in the source.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Lookism_(manhwa)&oldid=1383773759"
     ]
    },
    "rel": {
     "date": "2019",
     "end": null,
     "src": "Lookism (manhwa)",
     "note": "Wikipedia: [Wikipedia] \"Tencent produced 外貌至上主义 (Wàimào Zhìshàng Zhǔyì), a 38-episode Chinese television series based on Lookism, in 2019.\" (only the year is given)"
    }
   }
  ]
 },
 {
  "id": "viral-hit-anime",
  "title": "Viral Hit (anime)",
  "type": "animated-series",
  "wiki": "Viral Hit",
  "continuity": "ptj-viral-hit-anime",
  "studio": "okuruto-noboru",
  "platform": "fuji-tv",
  "chars": [],
  "notes": "Directed by Masakazu Hishida; licensed by Crunchyroll (Wikipedia infobox).",
  "links": [
   {
    "to": "viral-hit-webtoon",
    "kind": "adapts",
    "note": "anime adaptation by Okuruto Noboru for Fuji TV (+Ultra); licensed by Crunchyroll"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 10,
    "label": "Season 1",
    "episodes": 12,
    "iu": {
     "label": "Adaptation of the webtoon",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Wikipedia] The plot stars Yoo Ho-bin, a bullied high school student with a mother sick with cancer. Own continuity; no in-story date.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Viral_Hit&oldid=1388244989"
     ]
    },
    "rel": {
     "date": "2024-04-11",
     "end": "2024-06-27",
     "src": "Viral Hit",
     "note": "Wikipedia: [Wikipedia infobox] first = April 11, 2024; last = June 27, 2024; episodes = 12; network Fuji TV (+Ultra)."
    }
   }
  ]
 },
 {
  "id": "viral-hit-live-action",
  "title": "Viral Hit (Japanese live-action series)",
  "type": "series",
  "wiki": "Viral Hit (TV series)",
  "continuity": "ptj-viral-hit-live",
  "studio": "myriagon-studio",
  "platform": "netflix",
  "chars": [],
  "notes": "Release end not recorded: the Wikipedia article does not say whether all six episodes dropped on one day.",
  "links": [
   {
    "to": "viral-hit-webtoon",
    "kind": "adapts",
    "note": "Japanese live-action Netflix series"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 11,
    "label": "Season 1",
    "episodes": 6,
    "iu": {
     "label": "Adaptation of the webtoon",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Wikipedia] a 2026 Japanese live-action television series based on the South Korean webtoon of the same name Own continuity; the characters are Japanese versions.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Viral_Hit_(TV_series)&oldid=1384919018"
     ]
    },
    "rel": {
     "date": "2026-06-11",
     "end": null,
     "src": "Viral Hit (TV series)",
     "note": "Wikipedia: [Wikipedia] \"It premiered on June 11, 2026 on Netflix.\" num_episodes = 6. It was originally supposed to air on May 28, 2026 but was delayed two weeks."
    }
   }
  ]
 }
];

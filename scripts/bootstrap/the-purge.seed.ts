// The Purge seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "the-first-purge",
  "title": "The First Purge",
  "type": "film",
  "wiki": "The First Purge",
  "continuity": "purge-main",
  "studio": "studio-not-stated",
  "platform": "theatrical",
  "chars": [],
  "notes": "Prequel. Franchise article is the source for the 2016 date.",
  "links": [
   {
    "to": "the-purge-2013",
    "kind": "references",
    "note": "prequel to the series; the 2013 film is set in 2022"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Film",
    "iu": {
     "y": 2016,
     "label": "2016 (Staten Island)",
     "precision": "year",
     "confidence": "stated",
     "note": "The prequel film, set in 2016, takes place in the New York City borough of Staten Island Franchise article gives 2016 for the film. The First Purge article also says \"In 2014, rising unemployment ...\" (the NFFA rise), which is not the film date. The brief example said 2014; the sources say 2016.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=The_Purge&oldid=1387346655"
     ]
    },
    "rel": {
     "date": "2018-07-04",
     "end": null,
     "src": "The First Purge",
     "note": "Wikipedia: The First Purge was released on July 4, 2018, by Universal Pictures."
    }
   }
  ]
 },
 {
  "id": "the-purge-2013",
  "title": "The Purge",
  "type": "film",
  "wiki": "The Purge (2013 film)",
  "continuity": "purge-main",
  "studio": "studio-not-stated",
  "platform": "theatrical",
  "chars": [],
  "notes": "Wikipedia title is \"The Purge (2013 film)\"; the bare title is the franchise article.",
  "links": [
   {
    "to": "the-purge-anarchy",
    "kind": "sequel",
    "note": "Anarchy is set in 2023, a year after the first film"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 2,
    "label": "Film",
    "iu": {
     "y": 2022,
     "label": "2022 (purge night, March 21-22)",
     "precision": "year",
     "confidence": "stated",
     "note": "The film, set in the year 2022, depicts the struggle of a wealthy family Film article plot: \"In 2022, security systems salesman James Sandin returns to his home ...\". Franchise timeline: \"March 21–22, 2022\".",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=The_Purge&oldid=1387346655"
     ]
    },
    "rel": {
     "date": "2013-06-07",
     "end": null,
     "src": "The Purge (2013 film)",
     "note": "Wikipedia: released in theaters on June 7, 2013, in the United States"
    }
   }
  ]
 },
 {
  "id": "the-purge-anarchy",
  "title": "The Purge: Anarchy",
  "type": "film",
  "wiki": "The Purge: Anarchy",
  "continuity": "purge-main",
  "studio": "studio-not-stated",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "the-purge-2013",
    "kind": "sequel",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 3,
    "label": "Film",
    "iu": {
     "y": 2023,
     "label": "2023 (purge night, March 21-22)",
     "precision": "year",
     "confidence": "stated",
     "note": "In 2023, as people across America prepare for the annual Purge, where all crimes are legalized Film article plot. Franchise timeline: \"March 21–22, 2023\".",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=The_Purge%3A_Anarchy&oldid=1386316879"
     ]
    },
    "rel": {
     "date": "2014-07-18",
     "end": null,
     "src": "The Purge: Anarchy",
     "note": "Wikipedia: was released worldwide on July 18, 2014"
    }
   }
  ]
 },
 {
  "id": "the-purge-tv",
  "title": "The Purge",
  "type": "series",
  "wiki": "The Purge (TV series)",
  "continuity": "purge-main",
  "studio": "studio-not-stated",
  "platform": "usa-network",
  "chars": [],
  "notes": "Two seasons, 20 episodes (infobox). Canceled May 2020. Season 1 end date not checked.",
  "links": [
   {
    "to": "the-purge-anarchy",
    "kind": "references",
    "note": "set between the events of Anarchy and Election Year"
   },
   {
    "to": "the-purge-election-year",
    "kind": "references",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 4,
    "label": "Season 1",
    "season": 1,
    "episodes": 10,
    "iu": {
     "y": 2027,
     "label": "2027 (purge night; franchise timeline March 21, 2027 to March 21, 2028)",
     "precision": "year",
     "confidence": "stated",
     "note": "In the fictional timeline of the franchise, the first season takes place in 2027 Season end date (release_end) not checked, so left null.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=The_Purge_(TV_series)&oldid=1387245385"
     ]
    },
    "rel": {
     "date": "2018-09-04",
     "end": null,
     "src": "The Purge (TV series)",
     "note": "Wikipedia: premiered on USA Network on September 4, 2018"
    }
   },
   {
    "key": "s2",
    "rank": 5,
    "label": "Season 2",
    "season": 2,
    "episodes": 10,
    "iu": {
     "y": 2036,
     "y2": 2037,
     "label": "2036-2037",
     "precision": "range",
     "confidence": "stated",
     "note": "the second season between 2036 and 2037 Franchise timeline: \"March 22, 2036–March 22, 2037\". Season end date not checked.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=The_Purge_(TV_series)&oldid=1387245385"
     ]
    },
    "rel": {
     "date": "2019-10-15",
     "end": null,
     "src": "The Purge (TV series)",
     "note": "Wikipedia: which premiered on October 15, 2019"
    }
   }
  ]
 },
 {
  "id": "the-purge-election-year",
  "title": "The Purge: Election Year",
  "type": "film",
  "wiki": "The Purge: Election Year",
  "continuity": "purge-main",
  "studio": "studio-not-stated",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "the-forever-purge",
    "kind": "sequel",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 6,
    "label": "Film",
    "iu": {
     "y": 2040,
     "label": "2040 (purge night, March 21-22)",
     "precision": "year",
     "confidence": "stated",
     "note": "The film, set in 2040, takes place during a presidential election year in the United States Franchise article. Franchise timeline: \"March 21–22, 2040\".",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=The_Purge&oldid=1387346655"
     ]
    },
    "rel": {
     "date": "2016-07-01",
     "end": null,
     "src": "The Purge: Election Year",
     "note": "Wikipedia: was released on July 1, 2016, and received mixed reviews from critics"
    }
   }
  ]
 },
 {
  "id": "the-forever-purge",
  "title": "The Forever Purge",
  "type": "film",
  "wiki": "The Forever Purge",
  "continuity": "purge-main",
  "studio": "studio-not-stated",
  "platform": "theatrical",
  "chars": [],
  "notes": "Originally intended as the last film (DeMonaco, Oct 2018, per franchise article).",
  "links": [
   {
    "to": "the-purge-election-year",
    "kind": "sequel",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 7,
    "label": "Film",
    "iu": {
     "y": 2048,
     "y2": 2049,
     "label": "2048-2049",
     "precision": "range",
     "confidence": "stated",
     "note": "The film takes place eight years after Election Year, in 2048 and 2049 Forever Purge article lead: \"In 2048, eight years after Charlie Roan's presidential election\". An HTML comment in that article says the main events are 2049 and only the opening is 2048; the franchise timeline gives March 21-22, 2049. The range is kept as stated.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=The_Purge&oldid=1387346655"
     ]
    },
    "rel": {
     "date": "2021-07-02",
     "end": null,
     "src": "The Forever Purge",
     "note": "Wikipedia: theatrically released on July 2, 2021, by Universal Pictures"
    }
   }
  ]
 }
];

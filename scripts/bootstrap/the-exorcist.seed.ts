// The Exorcist seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "the-exorcist-1973",
  "title": "The Exorcist",
  "type": "film",
  "wiki": "The Exorcist (film)",
  "continuity": "exorcist-classic",
  "studio": "studio-not-stated",
  "platform": "theatrical",
  "chars": [],
  "notes": "Source of the continuity split: the 1973 film is the base for II, III, the TV series and Believer. Believer and the TV series are linked here as sequels, not merged.",
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Film",
    "iu": {
     "y": 1973,
     "label": "1973",
     "precision": "year",
     "confidence": "stated",
     "note": "In Georgetown, fifteen years after Regan MacNeil's exorcism in 1973, The year comes from the Exorcist III article (\"Regan MacNeil's exorcism in 1973\"), not from the 1973 article. The 1973 article gives no story year.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=The_Exorcist_III&oldid=1387055264"
     ]
    },
    "rel": {
     "date": "1973-12-26",
     "end": null,
     "src": "The Exorcist (film)",
     "note": "Wikipedia: The Exorcist was theatrically released in the United States on December 26, 1973, by Warner Bros."
    }
   }
  ]
 },
 {
  "id": "exorcist-ii-the-heretic",
  "title": "Exorcist II: The Heretic",
  "type": "film",
  "wiki": "Exorcist II: The Heretic",
  "continuity": "exorcist-classic",
  "studio": "studio-not-stated",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "the-exorcist-1973",
    "kind": "sequel",
    "note": "\"the sequel to The Exorcist (1973)\"."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 2,
    "label": "Film",
    "iu": {
     "y": 1977,
     "label": "1977 (inferred)",
     "precision": "year",
     "confidence": "inferred",
     "note": "The plot, which takes place four years after the first film 1973 (inferred from III) + \"four years after the first film\" = 1977. Inherits the 1973 inference.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=The_Exorcist_%28franchise%29&oldid=1388611561 ; https://en.wikipedia.org/w/index.php?title=The_Exorcist_III&oldid=1387055264"
     ]
    },
    "rel": {
     "date": "1977-06-17",
     "end": null,
     "src": "Exorcist II: The Heretic",
     "note": "Wikipedia: Exorcist II: The Heretic was theatrically released in the United States on June 17, 1977, by Warner Bros."
    }
   }
  ]
 },
 {
  "id": "exorcist-iii",
  "title": "The Exorcist III",
  "type": "film",
  "wiki": "The Exorcist III",
  "continuity": "exorcist-classic",
  "studio": "studio-not-stated",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "the-exorcist-1973",
    "kind": "sequel",
    "note": "\"a direct sequel to The Exorcist (1973)\"."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 3,
    "label": "Film",
    "iu": {
     "y": 1988,
     "label": "1988 (inferred)",
     "precision": "year",
     "confidence": "inferred",
     "note": "In Georgetown, fifteen years after Regan MacNeil's exorcism in 1973, 1973 + fifteen years = 1988 (arithmetic from the article's own 1973 date).",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=The_Exorcist_III&oldid=1387055264"
     ]
    },
    "rel": {
     "date": "1990-08-17",
     "end": null,
     "src": "The Exorcist III",
     "note": "Wikipedia: The Exorcist III was released in the United States on August 17, 1990, by 20th Century Fox."
    }
   }
  ]
 },
 {
  "id": "exorcist-believer",
  "title": "The Exorcist: Believer",
  "type": "film",
  "wiki": "The Exorcist: Believer",
  "continuity": "exorcist-believer",
  "studio": "studio-not-stated",
  "platform": "theatrical",
  "chars": [],
  "notes": "CONFLICT: the franchise article quotes David Gordon Green: \"each of the franchise installments are still canon to his new film\". The Believer article says the story \"does not acknowledge the events of the other four films\". The article is more specific, so it is followed and the conflict is noted here.",
  "links": [
   {
    "to": "the-exorcist-1973",
    "kind": "sequel",
    "note": "\"a direct sequel to The Exorcist\". Believer does not acknowledge II, III or the prequels."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 4,
    "label": "Film",
    "iu": {
     "y": 2023,
     "label": "2023 (inferred)",
     "precision": "year",
     "confidence": "inferred",
     "note": "gives Victor a memoir written by Chris MacNeil, who experienced a similar situation with her daughter Regan 50 years ago. \"Regan 50 years ago\": 1973 (inferred for the 1973 film) + 50 = 2023. Believer also \"serves as a legacy sequel\" per its lead.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=The_Exorcist:_Believer&oldid=1381916757 ; https://en.wikipedia.org/w/index.php?title=The_Exorcist_%28film%29&oldid=1388380598"
     ]
    },
    "rel": {
     "date": "2023-10-06",
     "end": null,
     "src": "The Exorcist: Believer",
     "note": "Wikipedia: The Exorcist: Believer was released in the United States on October 6, 2023."
    }
   }
  ]
 },
 {
  "id": "exorcist-tv",
  "title": "The Exorcist",
  "type": "series",
  "wiki": "The Exorcist (TV series)",
  "continuity": "exorcist-tv",
  "studio": "studio-not-stated",
  "platform": "television",
  "chars": [],
  "notes": "Cancelled after two seasons (May 2018, per article).",
  "links": [
   {
    "to": "the-exorcist-1973",
    "kind": "sequel",
    "note": "\"a direct sequel to the original 1973 film\"."
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 5,
    "label": "Season 1",
    "season": 1,
    "episodes": 10,
    "iu": {
     "label": "Relative (present day, not dated in article)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Season-level in-universe year not given.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=The_Exorcist_%28TV_series%29&oldid=1387208345"
     ]
    },
    "rel": {
     "date": "2016-09-23",
     "end": null,
     "src": "The Exorcist (TV series)",
     "note": "Wikipedia: The series premiered on September 23, 2016, and a second season premiered on September 29, 2017, each comprising 10 episodes."
    }
   },
   {
    "key": "s2",
    "rank": 6,
    "label": "Season 2",
    "season": 2,
    "episodes": 10,
    "iu": {
     "label": "Relative: after season 1",
     "precision": "relative",
     "confidence": "inferred",
     "note": "As season 1.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=The_Exorcist_%28TV_series%29&oldid=1387208345"
     ]
    },
    "rel": {
     "date": "2017-09-29",
     "end": null,
     "src": "The Exorcist (TV series)",
     "note": "Wikipedia: a second season premiered on September 29, 2017, each comprising 10 episodes"
    }
   }
  ]
 },
 {
  "id": "exorcist-beginning",
  "title": "Exorcist: The Beginning",
  "type": "film",
  "wiki": "Exorcist: The Beginning",
  "continuity": "exorcist-beginning",
  "studio": "studio-not-stated",
  "platform": "theatrical",
  "chars": [],
  "notes": "Studio and distributor: Warner Bros. per the release sentence.",
  "links": [
   {
    "to": "the-exorcist-1973",
    "kind": "continues",
    "note": "Prequel to the 1973 film (separate version)."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 7,
    "label": "Film",
    "iu": {
     "y": 1949,
     "label": "1949",
     "precision": "year",
     "confidence": "stated",
     "note": "In Cairo, Egypt, in 1949, a young Father Lankester Merrin struggles with his shattered faith. Prequel, one of two versions of the same prequel (franchise article). Kept apart from Dominion.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Exorcist:_The_Beginning&oldid=1387886971"
     ]
    },
    "rel": {
     "date": "2004-08-20",
     "end": null,
     "src": "Exorcist: The Beginning",
     "note": "Wikipedia: Exorcist: The Beginning was released theatrically on August 20, 2004, by Warner Bros."
    }
   }
  ]
 },
 {
  "id": "exorcist-dominion",
  "title": "Dominion: Prequel to the Exorcist",
  "type": "film",
  "wiki": "Dominion: Prequel to the Exorcist",
  "continuity": "exorcist-dominion",
  "studio": "studio-not-stated",
  "platform": "theatrical",
  "chars": [],
  "notes": "Dominion is the Schrader original, released after the retooled Beginning.",
  "links": [
   {
    "to": "the-exorcist-1973",
    "kind": "continues",
    "note": "Prequel to the 1973 film (separate version)."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 8,
    "label": "Film",
    "iu": {
     "y": 1947,
     "label": "1947 (main story); 1944 prologue",
     "precision": "year",
     "confidence": "stated",
     "note": "In 1947, Merrin, whose faith was shattered by the incident, is an archaeologist in Derati Prologue 1944 (\"In 1944, a Nazi SS lieutenant named Kessel forces ...\"). Theatrical date not in the article; the franchise article puts it nine months after The Beginning.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Dominion:_Prequel_to_the_Exorcist&oldid=1388589832"
     ]
    },
    "rel": {
     "date": "2005-10",
     "end": null,
     "src": "Dominion: Prequel to the Exorcist",
     "note": "Wikipedia: was given a small theatrical release (franchise article; no exact date); home video: The film was released on DVD and VHS October 25, 2005"
    }
   }
  ]
 }
];

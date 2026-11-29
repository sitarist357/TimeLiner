// Fairy Tail seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "fairy-tail-anime",
  "title": "Fairy Tail",
  "type": "animated-series",
  "wiki": "Fairy Tail (TV series)",
  "continuity": "fairy-tail-anime",
  "studio": "a-1-pictures",
  "platform": "tv-japan",
  "chars": [],
  "notes": "Wikipedia: the series \"aired for 328 episodes on TV Tokyo … from October 12, 2009, to September 29, 2019\", in three seasons (Funimation once listed 9 seasons: \"This has since been largely disregarded and replaced with the original 3-season production cycle used back in Japan\"). Episodes are numbered 1-328 overall. The 9 OVAs are not included.",
  "links": [
   {
    "to": "fairy-tail-manga",
    "kind": "adapts",
    "note": "chapters 1-545"
   },
   {
    "to": "fairy-tail-100-years-quest-anime",
    "kind": "sequel",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 1,
    "label": "Season 1 (2009–13)",
    "season": 1,
    "episodes": 175,
    "iu": {
     "y": 784,
     "y2": 791,
     "label": "X784 to X791",
     "precision": "range",
     "confidence": "inferred",
     "note": "[Fairy Tail Wiki, Timeline] \"July 4, X784 | Lucy Heartfilia joins Fairy Tail. Natsu Dragneel & Lucy Heartfilia vs. Vulcan (Macao Conbolt)\" (Macao arc, episodes 1-2) … \"December 16, X784 | War ends with Fairy Tail victorious … Tenrou Island is supposedly destroyed by Acnologia\" (Tenrou Island arc) … \"July 1–7, X791 | The X791 Grand Magic Games occur.\" (Grand Magic Games arc, episodes 151-203, which includes episode 175). Dates come from the Fairy Tail Wiki Timeline, which calls itself \"theoretical\", mapped to the arcs the Story Arcs page puts in episodes 1-175 (Macao arc, episodes 1-2, through the Grand Magic Games arc, episodes 151-203). Arithmetic: first arc X784, last arc X791. Episodes 69-75, 125-150 are anime-original filler arcs with no Timeline dates.",
     "src": [
      "https://fairytail.fandom.com/wiki/Timeline?oldid=1070225",
      "https://fairytail.fandom.com/wiki/Story_Arcs?oldid=1076531"
     ]
    },
    "rel": {
     "date": "2009-10-12",
     "end": "2013-03-30",
     "src": "Fairy Tail (TV series)",
     "note": "Wikipedia: Series overview: season 1 (2009–13), 175 episodes, {{Start date|2009|10|12}} – {{End date|2013|3|30}}"
    }
   },
   {
    "key": "s2",
    "rank": 3,
    "label": "Season 2 (2014–16)",
    "season": 2,
    "episodes": 102,
    "iu": {
     "y": 791,
     "y2": 792,
     "label": "X791 to X792",
     "precision": "range",
     "confidence": "inferred",
     "note": "[Fairy Tail Wiki, Timeline] \"July 1–7, X791 | The X791 Grand Magic Games occur.\" … \"X791 | Silver Fullbuster freezes entire Sun Village mistaking “The Eternal Flame” as a Demon. / Jackal massacres the Magic Council. / Fairy Tail declares war on Tartaros.\" … \"X792 | … Gray Fullbuster joins Avatar to spy on the cult.\" (Avatar arc, episodes 276-284). Mapped from the Story Arcs page: episodes 176-203 finish the Grand Magic Games arc (X791), 227-265 are the Sun Village and Tartaros arcs (X791 rows), and 276-277 open the Avatar arc (X792 row). Episodes 204-226 are the anime-original Eclipse Celestial Spirits filler arc (no Timeline dates). Episodes 266-275 adapt Fairy Tail Zerø, a prequel set at the guild's founding (Timeline: \"April, X686 | The Fairy Tail Guild is founded\"), so the unit is a range with flashback material.",
     "src": [
      "https://fairytail.fandom.com/wiki/Timeline?oldid=1070225",
      "https://fairytail.fandom.com/wiki/Story_Arcs?oldid=1076531"
     ]
    },
    "rel": {
     "date": "2014-04-05",
     "end": "2016-03-26",
     "src": "Fairy Tail (TV series)",
     "note": "Wikipedia: Series overview: season 2 (2014–16), 102 episodes, {{Start date|2014|4|5}} – {{End date|2016|3|26}}"
    }
   },
   {
    "key": "s3",
    "rank": 5,
    "label": "Season 3 (2018–19)",
    "season": 3,
    "episodes": 51,
    "iu": {
     "y": 792,
     "label": "X792",
     "precision": "year",
     "confidence": "inferred",
     "note": "[Fairy Tail Wiki, Timeline] \"X792 | … Gray Fullbuster joins Avatar to spy on the cult.\" … \"September X792 | Countries of Alvarez and Fiore engage in war over Fairy Heart. … Zeref Dragneel and Mavis Vermillion die.\" (Alvarez arc, episodes 285-328). Mapped from the Story Arcs page: episodes 278-284 are the end of the Avatar arc and 285-328 the Alvarez arc, both in the X792 rows (the Timeline dates the Alvarez-Fiore war and the deaths of Zeref and Mavis to \"September X792\"). The anime may close on the X793 epilogue row but no source ties it to an episode.",
     "src": [
      "https://fairytail.fandom.com/wiki/Timeline?oldid=1070225",
      "https://fairytail.fandom.com/wiki/Story_Arcs?oldid=1076531"
     ]
    },
    "rel": {
     "date": "2018-10-07",
     "end": "2019-09-29",
     "src": "Fairy Tail (TV series)",
     "note": "Wikipedia: Series overview: season 3 (2018–19), 51 episodes, {{Start date|2018|10|7}} – {{End date|2019|9|29}}"
    }
   }
  ]
 },
 {
  "id": "fairy-tail-100-years-quest-anime",
  "title": "Fairy Tail: 100 Years Quest",
  "type": "animated-series",
  "wiki": "Fairy Tail: 100 Years Quest",
  "continuity": "fairy-tail-anime",
  "studio": "jcstaff",
  "platform": "tv-japan",
  "chars": [],
  "notes": "One recap episode (13.5, aired 2024-10-06) is not numbered or counted. Wikipedia: \"A sequel series, titled Fairy Tail: 100 Years Quest, aired from July 2024 to January 2025.\"; the Fairy Tail Wiki calls it \"Season 1\". No second season is announced on the pages checked.",
  "links": [
   {
    "to": "fairy-tail-anime",
    "kind": "continues",
    "note": "sequel in the same anime continuity"
   },
   {
    "to": "fairy-tail-100-years-quest-manga",
    "kind": "adapts",
    "note": "chapters 1-90"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 6,
    "label": "Season 1",
    "episodes": 25,
    "iu": {
     "y": 793,
     "label": "from August X793",
     "precision": "year",
     "confidence": "inferred",
     "note": "[Fairy Tail Wiki, Timeline] \"August X793 | Lucy Heartfilia accepted her award from Kemu Zaleon Literary Prize for best new novelist. / Team Natsu embarks on 100-year quest. / Touka joins Fairy Tail.\" [Wikipedia, Fairy Tail: 100 Years Quest] \"One year after the demise of Zeref and Acnologia, Natsu Dragneel and his team from the Fairy Tail wizard guild disembark to the continent of Guiltina for the 100 Years Quest\" Zeref and Acnologia die in \"September X792\" (Timeline), one year before the quest: September X792 + about one year = X793, matching the Timeline row \"August X793 | Team Natsu embarks on 100-year quest\". The anime covers the first three arcs (Water, Wood and Moon Dragon God); the Timeline dates nothing after the start.",
     "src": [
      "https://fairytail.fandom.com/wiki/Timeline?oldid=1070225",
      "https://en.wikipedia.org/w/index.php?title=Fairy_Tail:_100_Years_Quest&oldid=1370247082"
     ]
    },
    "rel": {
     "date": "2024-07-07",
     "end": "2025-01-05",
     "src": "Fairy Tail: 100 Years Quest",
     "note": "Wikipedia: It is animated by J.C.Staff and aired on TV Tokyo from July 7, 2024, to January 5, 2025. (Infobox: episodes = 25)"
    }
   }
  ]
 },
 {
  "id": "fairy-tail-phoenix-priestess",
  "title": "Fairy Tail the Movie: Phoenix Priestess",
  "type": "animated-film",
  "wiki": "Fairy Tail the Movie: Phoenix Priestess",
  "continuity": "fairy-tail-anime",
  "studio": "a-1-pictures",
  "platform": "theatrical",
  "chars": [],
  "notes": "Wikipedia: \"Tetsuya Kakihara, Aya Hirano … reprise their character roles from the anime series.\"",
  "links": [
   {
    "to": "fairy-tail-anime",
    "kind": "spinoff",
    "note": "original story with the TV cast"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 2,
    "label": "Film",
    "iu": {
     "label": "original story; placement not given",
     "precision": "relative",
     "confidence": "disputed",
     "note": "[Wikipedia] \"the first based on the manga series Fairy Tail by Hiro Mashima … Mashima was involved as the film's story planner.\" [Fairy Tail Wiki] \"Fairy Tail gets a request that flew in with a request of apprehending Geese, a bandit group leader.\" Neither Wikipedia nor the Fairy Tail Wiki says where the film falls in the story or whether it is canon. Ranked by release order, between seasons 1 and 2. Natsu, Lucy, Gray, Erza, Wendy and Carla all appear, which fits after Wendy joins (Oración Seis arc, X784) but no source dates it.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Fairy_Tail_the_Movie:_Phoenix_Priestess&oldid=1374268470",
      "https://fairytail.fandom.com/wiki/Fairy_Tail:_Phoenix_Priestess?oldid=1066021"
     ]
    },
    "rel": {
     "date": "2012-08-18",
     "end": null,
     "src": "Fairy Tail the Movie: Phoenix Priestess",
     "note": "Wikipedia: Infobox: released = {{Film date|2012|8|18}}"
    }
   }
  ]
 },
 {
  "id": "fairy-tail-dragon-cry",
  "title": "Fairy Tail: Dragon Cry",
  "type": "animated-film",
  "wiki": "Fairy Tail: Dragon Cry",
  "continuity": "fairy-tail-anime",
  "studio": "a-1-pictures",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "fairy-tail-phoenix-priestess",
    "kind": "sequel",
    "note": "Wikipedia: \"the film is the sequel to 2012's movie Phoenix Priestess\""
   },
   {
    "to": "fairy-tail-anime",
    "kind": "spinoff",
    "note": "original story set between the last two arcs"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 4,
    "label": "Film",
    "iu": {
     "y": 792,
     "label": "between the Avatar and Alvarez arcs (X792)",
     "precision": "year",
     "confidence": "inferred",
     "note": "[Wikipedia] \"Set between Fairy Tail's penultimate and final story arcs, Dragon Cry focuses on the members of the titular wizard guild infiltrating the Kingdom of Stella to recover a stolen staff of cataclysmic power.\" Stated position, no year. The penultimate and final arcs of the series are the Avatar arc (episodes 276-284) and the Alvarez arc (285-328), both in X792 rows of the Fairy Tail Wiki Timeline, so the year is inferred as X792. Ranked between seasons 2 and 3 (the Avatar arc opens at episode 276, inside season 2, and ends in season 3).",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Fairy_Tail:_Dragon_Cry&oldid=1379115430",
      "https://fairytail.fandom.com/wiki/Timeline?oldid=1070225"
     ]
    },
    "rel": {
     "date": "2017-05-06",
     "end": null,
     "src": "Fairy Tail: Dragon Cry",
     "note": "Wikipedia: Infobox: released = {{Film date|2017|5|6}}"
    }
   }
  ]
 },
 {
  "id": "fairy-tail-manga",
  "title": "Fairy Tail",
  "type": "comic",
  "wiki": "Fairy Tail",
  "continuity": "fairy-tail-manga",
  "studio": "hiro-mashima",
  "platform": "weekly-sho-nen-magazine",
  "chars": [],
  "notes": "545 chapters in 63 volumes. Fairy Tail Zerø, Re:Fantasia, Ice Trail, Blue Mistral and the other spin-offs are not included. Split into volumes from volumes-fairy-tail.json.",
  "links": [
   {
    "to": "fairy-tail-100-years-quest-manga",
    "kind": "sequel",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 7,
    "label": "Manga",
    "iu": {
     "y": 784,
     "y2": 792,
     "label": "X784 to X792",
     "precision": "range",
     "confidence": "inferred",
     "note": "[Fairy Tail Wiki, Timeline] \"July 4, X784 | Lucy Heartfilia joins Fairy Tail. Natsu Dragneel & Lucy Heartfilia vs. Vulcan (Macao Conbolt)\" (Macao arc, episodes 1-2) … \"December 16, X784 | War ends with Fairy Tail victorious … Tenrou Island is supposedly destroyed by Acnologia\" (Tenrou Island arc) … \"July 1–7, X791 | The X791 Grand Magic Games occur.\" (Grand Magic Games arc, episodes 151-203, which includes episode 175). … [Fairy Tail Wiki, Timeline] \"X792 | … Gray Fullbuster joins Avatar to spy on the cult.\" … \"September X792 | Countries of Alvarez and Fiore engage in war over Fairy Heart. … Zeref Dragneel and Mavis Vermillion die.\" (Alvarez arc, episodes 285-328). Mapped from the Story Arcs page: chapter 1 is the Macao arc (X784) and the last arcs (Tartaros, Avatar, Alvarez; chapters 356-545) fall in X791 and X792. The Timeline also lists an X793 epilogue row (\"Lucy Heartfilia published her novel and won an award\") without a chapter reference, so the end is kept at X792.",
     "src": [
      "https://fairytail.fandom.com/wiki/Timeline?oldid=1070225",
      "https://fairytail.fandom.com/wiki/Story_Arcs?oldid=1076531"
     ]
    },
    "rel": {
     "date": "2006-08-02",
     "end": "2017-07-26",
     "src": "Fairy Tail",
     "note": "Wikipedia: The first chapter premiered in Kodansha's Weekly Shōnen Magazine on August 2, 2006, and it was serialized weekly until July 26, 2017. (List of Fairy Tail volumes)"
    }
   }
  ]
 },
 {
  "id": "fairy-tail-100-years-quest-manga",
  "title": "Fairy Tail: 100 Years Quest",
  "type": "comic",
  "wiki": "Fairy Tail: 100 Years Quest",
  "continuity": "fairy-tail-manga",
  "studio": "hiro-mashima",
  "platform": "magazine-pocket",
  "chars": [],
  "notes": "Ongoing. 24 volumes by August 2026 (chapters 1-215) plus uncollected chapters 216-223. Split into volumes from volumes-fairy-tail-fairy-tail-100-years-quest-manga.json.",
  "links": [
   {
    "to": "fairy-tail-manga",
    "kind": "continues",
    "note": "sequel in the same manga continuity"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 8,
    "label": "Manga",
    "iu": {
     "y": 793,
     "label": "from X793",
     "precision": "year",
     "confidence": "inferred",
     "note": "[Fairy Tail Wiki, Timeline] \"August X793 | … Team Natsu embarks on 100-year quest.\" [Wikipedia] \"One year after the demise of Zeref and Acnologia\" Zeref and Acnologia die in \"September X792\"; one year later is X793, matching the Timeline row \"August X793 | Team Natsu embarks on 100-year quest. / Touka joins Fairy Tail.\" Ongoing; no later dates in the Timeline.",
     "src": [
      "https://fairytail.fandom.com/wiki/Timeline?oldid=1070225",
      "https://en.wikipedia.org/w/index.php?title=Fairy_Tail:_100_Years_Quest&oldid=1370247082"
     ]
    },
    "rel": {
     "date": "2018-07-25",
     "end": null,
     "src": "Fairy Tail: 100 Years Quest",
     "note": "Wikipedia: Infobox: first = July 25, 2018; magazine = Magazine Pocket; volumes = 24. \"The manga was launched in Kodansha's Magazine Pocket manga app in July 2018\""
    }
   }
  ]
 }
];

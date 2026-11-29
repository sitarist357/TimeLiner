// Neon Genesis Evangelion seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "eva-tv",
  "title": "Neon Genesis Evangelion (TV series)",
  "type": "animated-series",
  "wiki": "Neon Genesis Evangelion",
  "continuity": "eva-tv",
  "studio": "gainax",
  "platform": "tv-tokyo",
  "chars": [],
  "notes": "Episodes 25 and 26 are retold by The End of Evangelion; the Director's Cut / Renewal cuts and Revival of Evangelion (1998) are re-releases and not separate titles here.",
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Season 1 (26 episodes)",
    "episodes": 26,
    "iu": {
     "y": 2015,
     "label": "2015 (Second Impact: 2000)",
     "precision": "year",
     "confidence": "stated",
     "note": "[Wikipedia] In 2015, 15 years after a global cataclysm known as the Second Impact, teenager Shinji Ikari is summoned to the futuristic city of Tokyo-3 by his estranged father Gendo Ikari … The story, set in 2015, fifteen years after a worldwide cataclysm in the futuristic fortified city of Tokyo-3 … the fictional Second Impact, which occurred in the year 2000 in the series. Second Impact is stated as 2000 and the story as 2015. The Evangelion Wiki Timeline gives Shinji's arrival as 2015 and dates the last episodes to late 2015 / \"01 January\" 2016 (Third Impact); it also flags alternative dates in January and March 2016 from a video game. Only 2015 is stated in the main sources.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Neon_Genesis_Evangelion&oldid=1388626651"
     ]
    },
    "rel": {
     "date": "1995-10-04",
     "end": "1996-03-27",
     "src": "Neon Genesis Evangelion",
     "note": "Wikipedia: It began broadcasting in Japan on TV Tokyo on October 4, 1995, and ended on March 27, 1996. (The series has twenty-six episodes per the Wikipedia article.)"
    }
   }
  ]
 },
 {
  "id": "eva-death-rebirth",
  "title": "Neon Genesis Evangelion: Death & Rebirth",
  "type": "animated-film",
  "wiki": "Neon Genesis Evangelion: Death & Rebirth",
  "continuity": "eva-tv",
  "studio": "gainax",
  "platform": "theatrical",
  "chars": [],
  "notes": "Part recap, part preview; ranked after the TV series and before The End of Evangelion (release order).",
  "links": [
   {
    "to": "eva-tv",
    "kind": "references",
    "note": "recaps episodes 1-24"
   },
   {
    "to": "eva-end-of-evangelion",
    "kind": "sequel",
    "note": "Rebirth previews The End of Evangelion"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 2,
    "label": "Film",
    "iu": {
     "y": 2015,
     "label": "2015 (recaps episodes 1-24)",
     "precision": "year",
     "confidence": "inferred",
     "note": "[Wikipedia, Death & Rebirth] The first section, Evangelion:Death, is a 're-cap,' editing together scenes from the first 24 episodes of Neon Genesis Evangelion … Evangelion:Rebirth consists of approximately 24 minutes of entirely new animation that would eventually form the first third of the alternate ending film The End of Evangelion. [Wikipedia categories] Films set in 2015. Inferred: it recaps the TV episodes (stated 2015) and previews the film ending; the article carries the category \"Films set in 2015\" but no year is written out in the text.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Neon_Genesis_Evangelion:_Death_%26_Rebirth&oldid=1377641355"
     ]
    },
    "rel": {
     "date": "1997-03-15",
     "end": null,
     "src": "Neon Genesis Evangelion: Death & Rebirth",
     "note": "Wikipedia: Infobox: released = {{Film date|1997|3|15}}. On March 15, 1997, Gainax released Neon Genesis Evangelion: Death & Rebirth, consisting of sixty minutes of clips taken from the first twenty-four episodes of the series for the segment Death, while Rebirth served as a preview of the theatrical finale."
    }
   }
  ]
 },
 {
  "id": "eva-end-of-evangelion",
  "title": "The End of Evangelion",
  "type": "animated-film",
  "wiki": "The End of Evangelion",
  "continuity": "eva-tv",
  "studio": "gainax",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "eva-tv",
    "kind": "continues",
    "note": "alternate ending of episodes 25-26, taking place after episode 24"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 3,
    "label": "Film",
    "iu": {
     "y": 2015,
     "y2": 2016,
     "label": "late 2015 to 1 January 2016",
     "precision": "range",
     "confidence": "inferred",
     "note": "[Wikipedia, The End of Evangelion] Taking place after the twenty-fourth episode of the series … described by Anno and in official materials as both a remake of the final two episodes and an alternative ending to the original series. [Evangelion Wiki, Timeline] \"At this point, the TV series begins focusing on the Instrumentality of Shinji, while The End of Evangelion records the war between SEELE and NERV, and 3rd Impact.\" … \"2016 … 01 January: Third Impact occurs.\" Inferred: it follows episode 24 (2015, stated) and the Evangelion Wiki Timeline (which treats the TV series and The End of Evangelion as one timeline) puts the Third Impact on 1 January 2016. Wikipedia only says the film follows episode 24 (category \"Films set in 2015\"); the 2016 end comes from the fan wiki alone.",
     "src": [
      "https://evangelion.fandom.com/wiki/Timeline?oldid=92352"
     ]
    },
    "rel": {
     "date": "1997-07-19",
     "end": null,
     "src": "The End of Evangelion",
     "note": "Wikipedia: Infobox: released = {{Film date|1997|7|19|Japan}}. The second film, The End of Evangelion, which premiered on July 19, 1997, provided the complete theatrical ending as a retelling of the final two episodes of the television series."
    }
   }
  ]
 },
 {
  "id": "eva-rebuild-1-0",
  "title": "Evangelion: 1.0 You Are (Not) Alone",
  "type": "animated-film",
  "wiki": "Evangelion: 1.0 You Are (Not) Alone",
  "continuity": "eva-rebuild",
  "studio": "studio-khara",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "eva-tv",
    "kind": "reboot-of",
    "note": "nearly shot-for-shot remake of episodes 1-6 (separate continuity)"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 4,
    "label": "Film",
    "iu": {
     "y": 2017,
     "label": "2017 (fifteen years after Second Impact)",
     "precision": "year",
     "confidence": "disputed",
     "note": "[Wikipedia, 1.0] Fifteen years after a global cataclysm known as the Second Impact, fourteen-year-old Shinji Ikari is summoned to Tokyo-3 … [Evangelion Wiki, Timeline (Rebuild)] \"Present Events … Events taking place during Evangelion: 1.0 You Are (Not) Alone and Evangelion: 2.0 You Can (Not) Advance … 2017: The Fourth Angel attacks Tokyo-3. Shinji Ikari is recruited by NERV to become the pilot of Evangelion Unit-01.\" The Evangelion Wiki (Timeline, Rebuild tab) says \"The events from the Evangelion New Theatrical Edition mostly have dates omitted from them, like Second Impact\", then headlines the first two films \"2017\". Its own Speculation section weighs 2017 against 2018 (and 2006/2007) from calendars on screen, and Wikipedia carries the category \"Films set in 2015\" on the 2.0 article. Wikipedia's plot says only \"Fifteen years after a global cataclysm known as the Second Impact\". Fan-only and conflicting, so disputed.",
     "src": [
      "https://evangelion.fandom.com/wiki/Timeline?oldid=92352"
     ]
    },
    "rel": {
     "date": "2007-09-01",
     "end": null,
     "src": "Evangelion: 1.0 You Are (Not) Alone",
     "note": "Wikipedia: Infobox: released = {{Film date|2007|9|1}} (Rebuild of Evangelion films table: Japan 1 September 2007)."
    }
   }
  ]
 },
 {
  "id": "eva-rebuild-2-0",
  "title": "Evangelion: 2.0 You Can (Not) Advance",
  "type": "animated-film",
  "wiki": "Evangelion: 2.0 You Can (Not) Advance",
  "continuity": "eva-rebuild",
  "studio": "studio-khara",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "eva-rebuild-1-0",
    "kind": "sequel",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 5,
    "label": "Film",
    "iu": {
     "y": 2017,
     "label": "2017 (same period as 1.0)",
     "precision": "year",
     "confidence": "disputed",
     "note": "[Evangelion Wiki, Timeline (Rebuild)] \"Present Events: Events taking place during Evangelion: 1.0 You Are (Not) Alone and Evangelion: 2.0 You Can (Not) Advance\" under the heading 2017. [Wikipedia, 2.0] continues the story of Evangelion: 1.0; category \"Films set in 2015\". The Evangelion Wiki (Timeline, Rebuild tab) says \"The events from the Evangelion New Theatrical Edition mostly have dates omitted from them, like Second Impact\", then headlines the first two films \"2017\". Its own Speculation section weighs 2017 against 2018 (and 2006/2007) from calendars on screen, and Wikipedia carries the category \"Films set in 2015\" on the 2.0 article. Wikipedia's plot says only \"Fifteen years after a global cataclysm known as the Second Impact\". Fan-only and conflicting, so disputed.",
     "src": [
      "https://evangelion.fandom.com/wiki/Timeline?oldid=92352"
     ]
    },
    "rel": {
     "date": "2009-06-27",
     "end": null,
     "src": "Evangelion: 2.0 You Can (Not) Advance",
     "note": "Wikipedia: Infobox: released = {{Film date|2009|06|27}}."
    }
   }
  ]
 },
 {
  "id": "eva-rebuild-3-0",
  "title": "Evangelion: 3.0 You Can (Not) Redo",
  "type": "animated-film",
  "wiki": "Evangelion: 3.0 You Can (Not) Redo",
  "continuity": "eva-rebuild",
  "studio": "studio-khara",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "eva-rebuild-2-0",
    "kind": "sequel",
    "note": "fourteen years after the end of 2.0"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 6,
    "label": "Film",
    "iu": {
     "y": 2031,
     "label": "fourteen years after Near Third Impact (about 2031)",
     "precision": "year",
     "confidence": "disputed",
     "note": "[Wikipedia, 3.0] Fourteen years after the worldwide cataclysm called the Third Impact, Asuka Langley Shikinami and Mari Illustrious Makinami … retrieve a container … carrying Evangelion Unit 01 and its pilot Shinji Ikari. [Wikipedia, Rebuild] Taking place fourteen years after the previous events. [Evangelion Wiki, Timeline (Rebuild)] \"while it's explicitly stated 14 years have passed between near third impact and Shinji awakening on the AAA Wunder\" Arithmetic: 2.0 is 2017 on the fan wiki (disputed, see 1.0) and 3.0 is fourteen years later: 2017 + 14 = 2031. The fan wiki's Speculation section gets 2032 by assuming 2018 for 2.0. The fourteen-year gap is stated in the film; the start year is not, so the year is disputed.",
     "src": [
      "https://evangelion.fandom.com/wiki/Timeline?oldid=92352"
     ]
    },
    "rel": {
     "date": "2012-11-17",
     "end": null,
     "src": "Evangelion: 3.0 You Can (Not) Redo",
     "note": "Wikipedia: Infobox: released = {{Film date|2012|11|17}}. It was released in Japan on November 17, 2012."
    }
   }
  ]
 },
 {
  "id": "eva-rebuild-3-0-1-0",
  "title": "Evangelion: 3.0+1.0 Thrice Upon a Time",
  "type": "animated-film",
  "wiki": "Evangelion: 3.0+1.0 Thrice Upon a Time",
  "continuity": "eva-rebuild",
  "studio": "studio-khara",
  "platform": "theatrical",
  "chars": [],
  "notes": "Released internationally on Prime Video on August 13, 2021 (Wikipedia). The Japanese theatrical date is used.",
  "links": [
   {
    "to": "eva-rebuild-3-0",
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
     "label": "after 3.0 (gap not stated)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Wikipedia, 3.0+1.0] Shinji apologizes to Asuka for being indecisive in saving her from the Ninth Angel fourteen years ago. [Evangelion Wiki, Timeline (Rebuild)] \"How Much Time Passed During Evangelion 3.0 and Thrice Upon a Time?\" It follows 3.0 directly, but no source states how much time passes between the two films (the wiki lists this as an open question), so no year is given.",
     "src": [
      "https://evangelion.fandom.com/wiki/Timeline?oldid=92352"
     ]
    },
    "rel": {
     "date": "2021-03-08",
     "end": null,
     "src": "Evangelion: 3.0+1.0 Thrice Upon a Time",
     "note": "Wikipedia: Infobox: released = {{Film date|2021|03|08}} after two COVID-19 delays; Rebuild of Evangelion: final film released 8 March 2021."
    }
   }
  ]
 },
 {
  "id": "eva-manga",
  "title": "Neon Genesis Evangelion (manga)",
  "type": "comic",
  "wiki": "Neon Genesis Evangelion (manga)",
  "continuity": "eva-manga",
  "studio": "yoshiyuki-sadamoto",
  "platform": "monthly-sho-nen-ace",
  "chars": [],
  "notes": "Volumes come from the volumes file (14 volumes, stages 1-95 plus the Final Stage and Extra Stage numbered 96 and 97 here; see that file). Spin-off manga (Angelic Days, Campus Apocalypse, Shinji Ikari Raising Project, Petit Eva) are not included.",
  "links": [
   {
    "to": "eva-tv",
    "kind": "adapts",
    "note": "adapts the TV series with many differences; its own continuity"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 8,
    "label": "Manga (14 volumes)",
    "iu": {
     "y": 2015,
     "label": "2015",
     "precision": "year",
     "confidence": "stated",
     "note": "[Evangelion Wiki, Neon Genesis Evangelion (manga)] \"In 2015, the \\\"Angels\\\" have returned, and Shinji Ikari, a fourteen year-old child of the new Earth, is forced by his father -- Gendo, commander of the secret organization NERV -- to pilot the monstrous biomechanical weapon called \\\"Evangelion\\\"\" Stated by the Evangelion Wiki only; Wikipedia's manga article gives no year, saying it follows the anime plot \"with numerous small differences\". Second Impact is not dated in the manga sources used.",
     "src": [
      "https://evangelion.fandom.com/wiki/Neon_Genesis_Evangelion_(manga)?oldid=91981"
     ]
    },
    "rel": {
     "date": "1994-12-26",
     "end": "2013-06-04",
     "src": "Neon Genesis Evangelion (manga)",
     "note": "Wikipedia: Infobox: first = December 26, 1994, last = June 4, 2013, volumes = 14. It began in Monthly Shōnen Ace in December 1994 and later moved to Young Ace, finishing in June 2013."
    }
   }
  ]
 }
];

// Tokyo Ghoul seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "tokyo-ghoul-manga",
  "title": "Tokyo Ghoul",
  "type": "comic",
  "wiki": "Tokyo Ghoul",
  "continuity": "tokyo-ghoul-manga",
  "studio": "sui-ishida",
  "platform": "weekly-young-jump",
  "chars": [],
  "notes": "143 chapters in 14 volumes (2012-2014). The prequel Tokyo Ghoul [Jack] (7 chapters), the [Zakki] side stories, the Joker one-shot and the light novels are not included. Split into volumes from volumes-tokyo-ghoul.json.",
  "links": [
   {
    "to": "tokyo-ghoul-re-manga",
    "kind": "sequel",
    "note": ""
   },
   {
    "to": "tokyo-ghoul-anime",
    "kind": "adapts",
    "note": "season 1 follows the manga; √A is an anime-original alternate story"
   },
   {
    "to": "tokyo-ghoul-film-2017",
    "kind": "adapts",
    "note": "live-action films adapt chapters of this manga"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Manga",
    "iu": {
     "y": 0,
     "y2": 1,
     "label": "October 0 ASBI to July 1 ASBI",
     "precision": "range",
     "confidence": "inferred",
     "note": "[Tokyo Ghoul Wiki, Timeline] \"0 ASBI | October | Steel Beam Incident\" … \"December 19 - 20 | 11th Ward Battle … Second Cochlea Raid\" … \"1 ASBI | July | Raid of Kanou's Lab … Owl Suppression Operation\" [Story Arcs] Introduction Arc chapters 1-3; Owl Suppression Operation Arc chapters 122-142. Dates are the wiki Timeline events; they are matched to chapters by the Story Arcs page (the Steel Beam Incident is chapter 1 per its event page; the Raid on Kanou's Lab and Owl Suppression Operation arcs are chapters 95-107 and 122-142). Chapter 143 is the epilogue, undated. The Timeline is a fan-wiki chronology.",
     "src": [
      "https://tokyoghoul.fandom.com/wiki/Timeline?oldid=493073",
      "https://tokyoghoul.fandom.com/wiki/Story_Arcs?oldid=493501",
      "https://tokyoghoul.fandom.com/wiki/Steel_Beam_Incident?oldid=493020"
     ]
    },
    "rel": {
     "date": "2011-09-08",
     "end": "2014-09-18",
     "src": "Tokyo Ghoul",
     "note": "Wikipedia: Infobox (Tokyo Ghoul): \"magazine = Weekly Young Jump | first = September 8, 2011 | last = September 18, 2014 | volumes = 14\""
    }
   }
  ]
 },
 {
  "id": "tokyo-ghoul-re-manga",
  "title": "Tokyo Ghoul:re",
  "type": "comic",
  "wiki": "Tokyo Ghoul",
  "continuity": "tokyo-ghoul-manga",
  "studio": "sui-ishida",
  "platform": "weekly-young-jump",
  "chars": [],
  "notes": "179 chapters in 16 volumes (2014-2018). Split into volumes from volumes-tokyo-ghoul-tokyo-ghoul-re-manga.json.",
  "links": [
   {
    "to": "tokyo-ghoul-manga",
    "kind": "continues",
    "note": "sequel in the same manga continuity"
   },
   {
    "to": "tokyo-ghoul-re-anime",
    "kind": "adapts",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 2,
    "label": "Manga",
    "iu": {
     "y": 3,
     "y2": 5,
     "label": "from 3 ASBI to April 5 ASBI",
     "precision": "range",
     "confidence": "inferred",
     "note": "[Tokyo Ghoul Wiki, Timeline] \"3 ASBI | November 11th | Auction Mopping-up Operation\" … \"4 ASBI | May | Tsukiyama Family Extermination Operation\" … \"5 ASBI | February 9 - 10 | Clown Siege\" … \"April | Goat Wipeout Operation … Defense of Tokyo\" [Story Arcs] Auction Mopping-Up arc chapters 17-31; Tsukiyama Family arc 46-59; Clown Siege arc 99-116; Dragon War arc 145-179. Start: the first dated :re arc is the Auction Mopping-Up Operation (chapters 17-31, November 3 ASBI); chapters 1-16 (Torso and Nutcracker investigations) come earlier but the Timeline does not date them. End: the Dragon War arc (chapters 145-179) matches the April 5 ASBI rows. The Timeline also lists a later \"Six Years Later\" entry (c. 11/12 ASBI) that the Story Arcs page does not assign to a chapter.",
     "src": [
      "https://tokyoghoul.fandom.com/wiki/Timeline?oldid=493073",
      "https://tokyoghoul.fandom.com/wiki/Story_Arcs?oldid=493501"
     ]
    },
    "rel": {
     "date": "2014-10-16",
     "end": "2018-07-05",
     "src": "Tokyo Ghoul",
     "note": "Wikipedia: Infobox (Tokyo Ghoul:re): \"magazine = Weekly Young Jump | first = October 16, 2014 | last = July 5, 2018 | volumes = 16\""
    }
   }
  ]
 },
 {
  "id": "tokyo-ghoul-anime",
  "title": "Tokyo Ghoul",
  "type": "animated-series",
  "wiki": "List of Tokyo Ghoul episodes",
  "continuity": "tokyo-ghoul-anime",
  "studio": "studio-pierrot",
  "platform": "tv-japan",
  "chars": [],
  "notes": "Wikipedia: \"A second season, titled Tokyo Ghoul √A, aired from January to March 2015.\" The OVAs Jack (2015-09-30) and Pinto (2015-12-25) are not included.",
  "links": [
   {
    "to": "tokyo-ghoul-manga",
    "kind": "adapts",
    "note": "season 1 only; √A is an anime-original alternate story"
   },
   {
    "to": "tokyo-ghoul-re-anime",
    "kind": "sequel",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 3,
    "label": "Season 1 (2014)",
    "season": 1,
    "episodes": 12,
    "iu": {
     "label": "follows the manga from the Steel Beam Incident",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Tokyo Ghoul Wiki, Tokyo Ghoul (anime)] \"Unlike the first season, which followed the original manga, the second season was advertised as an alternate story spun by Sui Ishida for the anime.\" [Steel Beam Incident] \"anime = Episode 1\" No calendar years for the anime: the BSBI/ASBI dates belong to the manga timeline and the anime continuity is kept separate. Season 1 follows the original manga, opening on the Steel Beam Incident (episode 1).",
     "src": [
      "https://tokyoghoul.fandom.com/wiki/Tokyo_Ghoul_(anime)?oldid=493011",
      "https://tokyoghoul.fandom.com/wiki/Steel_Beam_Incident?oldid=493020"
     ]
    },
    "rel": {
     "date": "2014-07-04",
     "end": "2014-09-19",
     "src": "List of Tokyo Ghoul episodes",
     "note": "Wikipedia: Series overview: season 1 (2014), 12 episodes, {{Start date|2014|7|4}} – {{End date|2014|9|19}}"
    }
   },
   {
    "key": "s2",
    "rank": 4,
    "label": "Season 2: √A (2015)",
    "season": 2,
    "episodes": 12,
    "iu": {
     "label": "alternate story after season 1",
     "precision": "relative",
     "confidence": "disputed",
     "note": "[Tokyo Ghoul Wiki, Tokyo Ghoul (anime)] \"the second season was advertised as an alternate story spun by Sui Ishida for the anime.\" Continues season 1 on screen but is not manga canon (\"an alternate story … for the anime\"), hence disputed relative to the manga. Wikipedia only says the manga ended while the anime continued; no source dates it.",
     "src": [
      "https://tokyoghoul.fandom.com/wiki/Tokyo_Ghoul_(anime)?oldid=493011"
     ]
    },
    "rel": {
     "date": "2015-01-09",
     "end": "2015-03-27",
     "src": "List of Tokyo Ghoul episodes",
     "note": "Wikipedia: Series overview: season 2: √A (2015), 12 episodes, {{Start date|2015|1|9}} – {{End date|2015|3|27}}"
    }
   }
  ]
 },
 {
  "id": "tokyo-ghoul-re-anime",
  "title": "Tokyo Ghoul:re",
  "type": "animated-series",
  "wiki": "List of Tokyo Ghoul episodes",
  "continuity": "tokyo-ghoul-anime",
  "studio": "studio-pierrot",
  "platform": "tv-japan",
  "chars": [],
  "notes": "Wikipedia: \"Tokyo Ghoul:re, aired from April to December 2018 in two split season cours.\"",
  "links": [
   {
    "to": "tokyo-ghoul-anime",
    "kind": "continues",
    "note": "\"two years after the events of Tokyo Ghoul √A\" (Tokyo Ghoul Wiki)"
   },
   {
    "to": "tokyo-ghoul-re-manga",
    "kind": "adapts",
    "note": "the sequel manga; the anime follows √A, not the manga's own continuity"
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 5,
    "label": ":re part 1 (2018)",
    "season": 1,
    "episodes": 12,
    "iu": {
     "label": "two years after √A",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Tokyo Ghoul Wiki, Tokyo Ghoul (anime)] \"A third season, titled Tokyo Ghoul:re … It takes place two years after the events of Tokyo Ghoul √A.\" Stated relation, no year. Wikipedia calls the 24 episodes one \"season 3\" aired \"in two split season cours\"; the Tokyo Ghoul Wiki calls them seasons 3 and 4.",
     "src": [
      "https://tokyoghoul.fandom.com/wiki/Tokyo_Ghoul_(anime)?oldid=493011"
     ]
    },
    "rel": {
     "date": "2018-04-03",
     "end": "2018-06-19",
     "src": "List of Tokyo Ghoul episodes",
     "note": "Wikipedia: Series overview: season 3: re (2018), 24 episodes in two parts; part 1: 12 episodes, {{Start date|2018|4|3}} – {{End date|2018|6|19}}"
    }
   },
   {
    "key": "s2",
    "rank": 6,
    "label": ":re part 2 (2018)",
    "season": 2,
    "episodes": 12,
    "iu": {
     "label": "after :re part 1",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Tokyo Ghoul Wiki, Tokyo Ghoul:re (anime)] \"The second and last part of the season was announced for broadcast on October 9, 2018 and ended on December 25, 2018.\" Follows part 1 directly; no years.",
     "src": [
      "https://tokyoghoul.fandom.com/wiki/Tokyo_Ghoul:re_(anime)?oldid=492960"
     ]
    },
    "rel": {
     "date": "2018-10-09",
     "end": "2018-12-25",
     "src": "List of Tokyo Ghoul episodes",
     "note": "Wikipedia: Series overview: part 2: 12 episodes, {{Start date|2018|10|9}} – {{End date|2018|12|25}}"
    }
   }
  ]
 },
 {
  "id": "tokyo-ghoul-film-2017",
  "title": "Tokyo Ghoul",
  "type": "film",
  "wiki": "Tokyo Ghoul (film)",
  "continuity": "tokyo-ghoul-live-action",
  "studio": "shochiku",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "tokyo-ghoul-manga",
    "kind": "adapts",
    "note": "chapters 1-30 (Introduction, Nishiki, Doves' Emergence arcs)"
   },
   {
    "to": "tokyo-ghoul-s-film-2019",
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
     "label": "adapts the Introduction, Nishiki and Doves' Emergence arcs",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Tokyo Ghoul Wiki] \"The film adapts the Introduction Arc, Nishiki Arc and Doves' Emergence Arc of the original series.\" No calendar years in the film. Placement is the manga arcs it adapts (chapters 1-30), noted here only; the live-action films are their own continuity and are not ordered against the manga.",
     "src": [
      "https://tokyoghoul.fandom.com/wiki/Tokyo_Ghoul_(film)?oldid=484259"
     ]
    },
    "rel": {
     "date": "2017-07-29",
     "end": null,
     "src": "Tokyo Ghoul (film)",
     "note": "Wikipedia: It was released in Japan by Shochiku on July 29, 2017."
    }
   }
  ]
 },
 {
  "id": "tokyo-ghoul-s-film-2019",
  "title": "Tokyo Ghoul S",
  "type": "film",
  "wiki": "Tokyo Ghoul S",
  "continuity": "tokyo-ghoul-live-action",
  "studio": "shochiku",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "tokyo-ghoul-film-2017",
    "kind": "continues",
    "note": "Wikipedia: \"A sequel film titled Tokyo Ghoul S was released in Japan on July 19, 2019\""
   },
   {
    "to": "tokyo-ghoul-manga",
    "kind": "adapts",
    "note": "Gourmet Arc (chapters 31-46)"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 8,
    "label": "Film",
    "iu": {
     "label": "adapts the Gourmet Arc",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Tokyo Ghoul Wiki] \"The film includes the Gourmet Arc of the original series.\" No calendar years in the film; it follows the first film in the live-action continuity.",
     "src": [
      "https://tokyoghoul.fandom.com/wiki/Tokyo_Ghoul_S?oldid=493342"
     ]
    },
    "rel": {
     "date": "2019-07-19",
     "end": null,
     "src": "Tokyo Ghoul S",
     "note": "Wikipedia: It was released theatrically in Japan by Shochiku on July 19, 2019."
    }
   }
  ]
 }
];

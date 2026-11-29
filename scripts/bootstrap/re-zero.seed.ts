// Re:Zero − Starting Life in Another World seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "re-zero-light-novel",
  "title": "Re:Zero − Starting Life in Another World",
  "type": "novel",
  "wiki": "Re:Zero − Starting Life in Another World",
  "continuity": "rez-ln",
  "studio": "tappei-nagatsuki",
  "platform": "mf-bunko-j",
  "chars": [],
  "notes": "Web novel on Shōsetsuka ni Narō began April 20, 2012 (Wikipedia infobox, first = April 20, 2012); the dated unit is the published light novel. Wikipedia's infobox says \"45 + 6 side stories and 14 short story collections\" while its lead says 46 light novels; the Re:Zero Wiki Arc 10 page lists volumes 44-46. Arc-by-volume segments are in the arcs file.",
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Light novel",
    "iu": {
     "label": "No calendar year (relative to Subaru's arrival)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Re:Zero Wiki (World Timeline): \"The characters within the story rarely describe historical events within helpful context, so the unit BA, “Before Arrival”, and AA, “After Arrival”, will be used to place moments in time with the best available knowledge. ... Also, note that the units are not official.\" No source gives a calendar year for the light novel. The Re:Zero Wiki timeline is relative (BA/AA = before/after Subaru's arrival) and says its units are not official, so year stays null. Story arcs 1-10 so far; Arc 10 still running.",
     "src": [
      "https://rezero.fandom.com/wiki/World_Timeline?oldid=184478"
     ]
    },
    "rel": {
     "date": "2014-01-24",
     "end": null,
     "src": "Re:Zero − Starting Life in Another World",
     "note": "Wikipedia: Infobox (light novel): publisher = Media Factory; imprint = MF Bunko J; first = January 24, 2014; last = (blank, ongoing). Lead: \"46 light novels, as well as six side story volumes and fourteen short story collections have been published by Media Factory under their MF Bunko J imprint.\""
    }
   }
  ]
 },
 {
  "id": "re-zero-anime",
  "title": "Re:Zero − Starting Life in Another World (anime)",
  "type": "animated-series",
  "wiki": "Re:Zero (TV series)",
  "continuity": "rez-anime",
  "studio": "white-fox",
  "platform": "tv-tokyo",
  "chars": [],
  "notes": "Lead says the first season \"premiered on April 3, 2016\" while the series overview and infobox give April 4; the table date is used. Season 1 episode 1 is an extended-length episode. The Wikipedia season counts are 25/25/16/19 (85 episodes). A fifth season is announced without a date, so it is not included. The Break Time and Re:Petit shorts are left out.",
  "links": [
   {
    "to": "re-zero-light-novel",
    "kind": "adapts",
    "note": "Adapts Arcs 1-6 (volumes 1-25)."
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 3,
    "label": "Season 1",
    "season": 1,
    "episodes": 25,
    "iu": {
     "label": "Arcs 1-3 (relative)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Re:Zero Wiki (Season 1): \"The season adapts Arc 1, Arc 2, and a majority of Arc 3.\" Re:Zero Wiki (Season 1): \"The season adapts Arc 1, Arc 2, and a majority of Arc 3.\" No calendar year exists; Arc 3 opens \"A couple months after Subaru managed to successfully drive away the Witchbeast Master\" (Re:Zero Wiki, Arc 3).",
     "src": [
      "https://rezero.fandom.com/wiki/Season_1?oldid=179295"
     ]
    },
    "rel": {
     "date": "2016-04-04",
     "end": "2016-09-19",
     "src": "Re:Zero (TV series)",
     "note": "Wikipedia: Series overview: episodes1 = 25; start1 = 2016-04-04; end1 = 2016-09-19. (Infobox first_aired = 2016-04-04.)"
    }
   },
   {
    "key": "s2",
    "rank": 5,
    "label": "Season 2",
    "season": 2,
    "episodes": 25,
    "iu": {
     "label": "Arc 3 end and Arc 4 (relative)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Re:Zero Wiki (Season 2): \"The season adapts the remainder of Arc 3 not included in Season 1 and all of Arc 4.\" Re:Zero Wiki (Season 2): \"The season adapts the remainder of Arc 3 not included in Season 1 and all of Arc 4.\" No calendar year is given.",
     "src": [
      "https://rezero.fandom.com/wiki/Season_2?oldid=176241"
     ]
    },
    "rel": {
     "date": "2020-07-08",
     "end": "2021-03-24",
     "src": "Re:Zero (TV series)",
     "note": "Wikipedia: Series overview: episodes2 = 25 (Part 1: 13, July 8-September 30, 2020; Part 2: 12, January 6-March 24, 2021)."
    }
   },
   {
    "key": "s3",
    "rank": 6,
    "label": "Season 3",
    "season": 3,
    "episodes": 16,
    "iu": {
     "label": "Arc 5, a year after the Sanctuary (relative)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Re:Zero Wiki (Season 3): \"The season adapts a majority of Arc 5.\" Re:Zero Wiki (Season 3): \"The season adapts a majority of Arc 5.\" Its synopsis: \"a full year passes\" after the Sanctuary is liberated. No calendar year is given.",
     "src": [
      "https://rezero.fandom.com/wiki/Season_3?oldid=176240"
     ]
    },
    "rel": {
     "date": "2024-10-02",
     "end": "2025-03-26",
     "src": "Re:Zero (TV series)",
     "note": "Wikipedia: Series overview: episodes3 = 16 (8 from October 2 to November 20, 2024; 8 from February 5 to March 26, 2025)."
    }
   },
   {
    "key": "s4",
    "rank": 7,
    "label": "Season 4",
    "season": 4,
    "episodes": 19,
    "iu": {
     "label": "Arc 5 end and Arc 6 (relative)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Re:Zero Wiki (Season 4): \"The season will adapt the remainder of Arc 5 not included in Season 3 and Arc 6.\" Re:Zero Wiki (Season 4): \"The season will adapt the remainder of Arc 5 not included in Season 3 and Arc 6.\" No calendar year is given.",
     "src": [
      "https://rezero.fandom.com/wiki/Season_4?oldid=184406"
     ]
    },
    "rel": {
     "date": "2026-04-08",
     "end": "2026-09-30",
     "src": "Re:Zero (TV series)",
     "note": "Wikipedia: Series overview: episodes4 = 19 (11 from April 8 to June 17, 2026; 8 from August 12 to September 30, 2026)."
    }
   }
  ]
 },
 {
  "id": "re-zero-memory-snow",
  "title": "Re:Zero − Starting Life in Another World: Memory Snow",
  "type": "special",
  "wiki": "Re:Zero (TV series)",
  "continuity": "rez-anime",
  "studio": "white-fox",
  "platform": "theatrical",
  "chars": [],
  "notes": "Wikipedia's episode list gives 2018-10-13 as the OVA's list date (home video); the theatrical start of October 6, 2018 is used.",
  "links": [
   {
    "to": "re-zero-anime",
    "kind": "sequel",
    "note": "Set inside season 1, between episodes 11 and 12 (Re:Zero Wiki)."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 4,
    "label": "OVA (theatrical screening)",
    "iu": {
     "label": "Between episodes 11 and 12 (relative)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Re:Zero Wiki (Episode 11): Next = Episode 12 (Released) / Re:Zero OVA, Memory Snow (Chronological) Re:Zero Wiki (Episode 11): the next episode in chronological order is \"Memory Snow\" (released order: Episode 12). Wikipedia (episode list): \"Shortly after the Mabeast incident, Subaru goes the Village...\". It is ranked after season 1 because a season is one unit.",
     "src": [
      "https://rezero.fandom.com/wiki/Episode_11?oldid=182286"
     ]
    },
    "rel": {
     "date": "2018-10-06",
     "end": null,
     "src": "Re:Zero (TV series)",
     "note": "Wikipedia: Wikipedia: \"Titled Memory Snow, the OVA was screened in Japanese theaters starting on 6 October 2018.\""
    }
   }
  ]
 },
 {
  "id": "re-zero-frozen-bond",
  "title": "Re:Zero − Starting Life in Another World: The Frozen Bond",
  "type": "special",
  "wiki": "Re:Zero (TV series)",
  "continuity": "rez-anime",
  "studio": "white-fox",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "re-zero-anime",
    "kind": "references",
    "note": "Prequel to the main story."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 2,
    "label": "OVA (theatrical screening)",
    "iu": {
     "label": "Before the main story: Emilia meets Puck (relative)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Wikipedia: \"The OVA is an adaptation of the prequel novel Re:Zero Kara Hajimeru Zenjitsu-tan: Hyōketsu no Kizuna ... focused on the meeting of Emilia and Puck.\" Wikipedia: the OVA adapts the prequel novel \"and focused on the meeting of Emilia and Puck\"; the Re:Zero Wiki lists it by release only. Placed first as a prequel; no year is given.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Re:Zero_(TV_series)&oldid=1388687685"
     ]
    },
    "rel": {
     "date": "2019-11-08",
     "end": null,
     "src": "Re:Zero (TV series)",
     "note": "Wikipedia: Wikipedia: \"A second OVA, titled The Frozen Bond ... It was released in Japanese theaters on 8 November 2019.\""
    }
   }
  ]
 }
];

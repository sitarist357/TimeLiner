// Blue Lock seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "blue-lock-manga",
  "title": "Blue Lock",
  "type": "comic",
  "wiki": "Blue Lock",
  "continuity": "bl-manga",
  "studio": "muneyuki-kaneshiro",
  "platform": "weekly-sho-nen-magazine",
  "chars": [],
  "notes": "Volumes 1-41 collected through chapter 362; chapters 363-370 not yet collected (volumes file). Wikipedia's chapter list lead says 42 volumes but its table and the main article show 41.",
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Manga",
    "iu": {
     "y": 2018,
     "y2": 2019,
     "label": "2018 to 2019",
     "precision": "range",
     "confidence": "inferred",
     "note": "Wikipedia (Blue Lock): \"The Japan national team finished 16th in the 2018 FIFA World Cup.\" Blue Lock Wiki (Blue Lock Project): \"The project began on November 20, 2018.\" Blue Lock Wiki (Blue Lock Project): Second Selection \"On December 30, 2018, a player battle selection broken into 5 stages\"; \"On March 10, 2019, each and every Blue Lock player who made it to the Third Selection ... are made to decide on a country to train in.\"; \"On June 18, 2019, the U-20 World Cup took place in Japan\". Dated by the Blue Lock Wiki's Blue Lock Project page: project start November 20, 2018, Second Selection December 30, 2018, country training choice March 10, 2019, U-20 World Cup June 18, 2019. The manga is still running, so the end year is only the latest dated event, not a stated end.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Blue_Lock&oldid=1387103153",
      "https://bluelock.fandom.com/wiki/Blue_Lock_Project?oldid=54502"
     ]
    },
    "rel": {
     "date": "2018-08-01",
     "end": null,
     "src": "Blue Lock",
     "note": "Wikipedia: Infobox: first = August 1, 2018; last = (blank, ongoing); volumes = 41. Lead: \"serialization in Kodansha's Weekly Shōnen Magazine since August 2018, with its chapters collected in 41 tankōbon volumes as of November 2026\"."
    }
   }
  ]
 },
 {
  "id": "blue-lock-anime",
  "title": "Blue Lock (anime)",
  "type": "animated-series",
  "wiki": "Blue Lock",
  "continuity": "bl-anime",
  "studio": "eight-bit",
  "platform": "tv-asahi",
  "chars": [],
  "notes": "Wikipedia's infobox gives 38 episodes (24 + 14). Season 3, Neo Egoist League, was announced in September 2025 without a date and is not included.",
  "links": [
   {
    "to": "blue-lock-manga",
    "kind": "adapts",
    "note": "Seasons 1-2 adapt chapters 1-151 (Introduction to U-20 Arc); season 1 ends at the start of the Third Selection (Blue Lock Wiki arc tables)."
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 2,
    "label": "Season 1",
    "season": 1,
    "episodes": 24,
    "iu": {
     "y": 2018,
     "y2": 2019,
     "label": "2018 to 2019",
     "precision": "range",
     "confidence": "inferred",
     "note": "Blue Lock Wiki (Story Arcs): season 1 covers the Introduction, First Selection, Second Selection and the start of the Third Selection (episodes 1-24). Blue Lock Wiki (Blue Lock Project): \"The project began on November 20, 2018.\" Blue Lock Wiki (Blue Lock Project): Second Selection \"On December 30, 2018, a player battle selection broken into 5 stages\"; \"On March 10, 2019, each and every Blue Lock player who made it to the Third Selection ... are made to decide on a country to train in.\"; \"On June 18, 2019, the U-20 World Cup took place in Japan\". Derived: the project starts November 20, 2018 and the Second Selection starts December 30, 2018; the Third Selection (episode 24) follows it, before March 10, 2019.",
     "src": [
      "https://bluelock.fandom.com/wiki/Story_Arcs?oldid=55286",
      "https://bluelock.fandom.com/wiki/Blue_Lock_Project?oldid=54502"
     ]
    },
    "rel": {
     "date": "2022-10-09",
     "end": "2023-03-26",
     "src": "Blue Lock",
     "note": "Wikipedia: Wikipedia: \"The series' first season ran for 24 episodes from October 9, 2022, to March 26, 2023, on TV Asahi's NUMAnimation programming block.\" (Episode list: 24 episodes, 2022-10-09 to 2023-03-26.)"
    }
   },
   {
    "key": "s2",
    "rank": 3,
    "label": "Season 2",
    "season": 2,
    "episodes": 14,
    "iu": {
     "y": 2019,
     "y2": 2019,
     "label": "early 2019",
     "precision": "year",
     "confidence": "inferred",
     "note": "Blue Lock Wiki (Story Arcs): season 2 covers the rest of the Third Selection and the U-20 Arc (episodes 25-38). Blue Lock Wiki (Blue Lock Project): Second Selection \"On December 30, 2018, a player battle selection broken into 5 stages\"; \"On March 10, 2019, each and every Blue Lock player who made it to the Third Selection ... are made to decide on a country to train in.\"; \"On June 18, 2019, the U-20 World Cup took place in Japan\". Derived: the Third Selection and the U-20 match come after the Second Selection (began December 30, 2018) and before the March 10, 2019 country training choice. A Third Selection that started on December 31, 2018 is not ruled out by the wiki, so this is inferred, not stated.",
     "src": [
      "https://bluelock.fandom.com/wiki/Story_Arcs?oldid=55286",
      "https://bluelock.fandom.com/wiki/Blue_Lock_Project?oldid=54502"
     ]
    },
    "rel": {
     "date": "2024-10-05",
     "end": "2024-12-28",
     "src": "Blue Lock",
     "note": "Wikipedia: Wikipedia: \"the season aired from October 5 to December 28, 2024, on TV Asahi's brand new IMAnimation block.\" (Episode list: 14 episodes, episodes 25-38.)"
    }
   }
  ]
 },
 {
  "id": "blue-lock-episode-nagi-manga",
  "title": "Blue Lock: Episode Nagi",
  "type": "comic",
  "wiki": "Blue Lock",
  "continuity": "bl-nagi",
  "studio": "muneyuki-kaneshiro",
  "platform": "bessatsu-sho-nen-magazine",
  "chars": [],
  "notes": "Eight volumes, 36 chapters (volumes file).",
  "links": [
   {
    "to": "blue-lock-manga",
    "kind": "references",
    "note": "Spin-off retelling the first three selections from Nagi's side."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 4,
    "label": "Manga",
    "iu": {
     "y": 2018,
     "y2": 2019,
     "label": "2018 to 2019",
     "precision": "range",
     "confidence": "inferred",
     "note": "Blue Lock Wiki (Story Arcs (Episode Nagi)): arcs Introduction (chapters 1-4), First Selection (5-11), Second Selection (12-32), Third Selection (33-36). Blue Lock Wiki (Blue Lock Project): \"The project began on November 20, 2018.\" Blue Lock Wiki (Blue Lock Project): Second Selection \"On December 30, 2018, a player battle selection broken into 5 stages\"; \"On March 10, 2019, each and every Blue Lock player who made it to the Third Selection ... are made to decide on a country to train in.\"; \"On June 18, 2019, the U-20 World Cup took place in Japan\". Derived from the same four selection stages as the main manga; Nagi's story has no separate calendar.",
     "src": [
      "https://bluelock.fandom.com/wiki/Story_Arcs_(Episode_Nagi)?oldid=47725",
      "https://bluelock.fandom.com/wiki/Blue_Lock_Project?oldid=54502"
     ]
    },
    "rel": {
     "date": "2022-06-09",
     "end": "2025-07-09",
     "src": "Blue Lock",
     "note": "Wikipedia: Infobox: first = June 9, 2022; last = July 9, 2025; volumes = 8. Blue Lock Wiki: \"ended on July 9, 2025 after 36 chapters\"."
    }
   }
  ]
 },
 {
  "id": "blue-lock-episode-nagi-film",
  "title": "Blue Lock: Episode Nagi (film)",
  "type": "animated-film",
  "wiki": "Blue Lock",
  "continuity": "bl-nagi",
  "studio": "eight-bit",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "blue-lock-episode-nagi-manga",
    "kind": "adapts",
    "note": "Wikipedia: \"an anime film adaptation of the Episode Nagi manga\"."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 5,
    "label": "Film",
    "iu": {
     "y": 2018,
     "y2": 2018,
     "label": "November to December 2018",
     "precision": "year",
     "confidence": "inferred",
     "note": "Blue Lock Wiki (Story Arcs (Episode Nagi)): the film is the listed episode for the Introduction Arc (chapters 1-4) and First Selection Arc (chapters 5-11). Blue Lock Wiki (Blue Lock Project): \"The project began on November 20, 2018.\" Blue Lock Wiki (Blue Lock Project): Second Selection \"On December 30, 2018, a player battle selection broken into 5 stages\"; \"On March 10, 2019, each and every Blue Lock player who made it to the Third Selection ... are made to decide on a country to train in.\"; \"On June 18, 2019, the U-20 World Cup took place in Japan\". Derived: the project began November 20, 2018 and the Second Selection began December 30, 2018, so the Introduction and First Selection fall in 2018.",
     "src": [
      "https://bluelock.fandom.com/wiki/Story_Arcs_(Episode_Nagi)?oldid=47725",
      "https://bluelock.fandom.com/wiki/Blue_Lock_Project?oldid=54502"
     ]
    },
    "rel": {
     "date": "2024-04-19",
     "end": null,
     "src": "Blue Lock",
     "note": "Wikipedia: Wikipedia: \"The film was distributed by Bandai Namco Filmworks and premiered in Japanese theaters on April 19, 2024.\" (Infobox: released = 2024-04-19.)"
    }
   }
  ]
 },
 {
  "id": "blue-lock-live-action",
  "title": "Blue Lock (2026 film)",
  "type": "film",
  "wiki": "Blue Lock",
  "continuity": "bl-live-action",
  "studio": "credeus",
  "platform": "theatrical",
  "chars": [],
  "notes": "Directed by Yusuke Taki, 128 minutes (infobox).",
  "links": [
   {
    "to": "blue-lock-manga",
    "kind": "adapts",
    "note": "Live-action adaptation of the manga."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 6,
    "label": "Film",
    "iu": {
     "label": "No in-world year (relative)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Wikipedia (Live-action film): \"In September 2025, it was announced that the manga would receive a live-action film adaptation.\" The fetched sources give only the release; no source dates the film's story, so year stays null.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Blue_Lock&oldid=1387103153"
     ]
    },
    "rel": {
     "date": "2026-08-07",
     "end": null,
     "src": "Blue Lock",
     "note": "Wikipedia: Wikipedia: \"It premiered in Japan on August 7, 2026. Credeus produced the film with CK Works and was distributed by Toho.\" (Infobox: released = 2026-08-07.)"
    }
   }
  ]
 }
];

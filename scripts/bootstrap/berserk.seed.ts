// Berserk seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "berserk-manga",
  "title": "Berserk",
  "type": "comic",
  "wiki": "Berserk (manga)",
  "continuity": "berserk-manga",
  "studio": "kentaro-miura",
  "platform": "young-animal",
  "chars": [],
  "notes": "Miura died in May 2021 (Wikipedia); Kouji Mori supervises and Studio Gaga draws from volume 42. Chapters (\"episodes\") are numbered here continuously: the 16 Animal House chapters (\"Episode 0-1\" to \"0-16\", unnumbered on Wikipedia) are 1-16 and Young Animal \"Episode N\" is chapter N + 16 (the Young Animal numbering reset to 1 in 1992, Berserk Wiki). Split into volumes from volumes-berserk.json.",
  "links": [
   {
    "to": "berserk-1997-anime",
    "kind": "adapts",
    "note": "volumes 1-13 in part"
   },
   {
    "to": "berserk-golden-age-arc-1",
    "kind": "adapts",
    "note": "Golden Age Arc"
   },
   {
    "to": "berserk-2016-anime",
    "kind": "adapts",
    "note": "Conviction and the first half of the Millennium Falcon arc"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Manga",
    "iu": {
     "label": "Golden Age (04-00 BE), Black Swordsman, Conviction, Millennium Falcon and Fantasia arcs",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Berserk Wiki, Timeline] \"04 BE | Guts defeats the infamous warrior Bazuso at fifteen and attracts Griffith's attention. … Griffith defeats Guts twice, then forces him to join the Band of the Falcon.\" … \"00 BE | … Griffith … unknowingly triggers the Eclipse's sacrificial ceremony.\" [Fandom, Black Swordsman Arc] \"In-universe, this arc takes place between episodes 94 and 95 of the manga, in-between the Golden Age Arc and Conviction Arc.\" Berserk has no calendar year: the Berserk Wiki Timeline counts \"relative to “Before the Birth of Guts” (BG), “Before the Eclipse” (BE), and the “Age of Darkness” (AD)\", so no year is given. Story order is the Golden Age Arc (chapters 9-110 here), then the Black Swordsman Arc (1-8), then Conviction onwards; the unit is ordered as one run. Ongoing: Wikipedia: \"Following Miura's death in May 2021, the final chapter that he worked on was published posthumously in September of that same year; the series resumed in June 2022, under the supervision of … Kouji Mori and … Studio Gaga.\"",
     "src": [
      "https://berserk.fandom.com/wiki/Timeline?oldid=100051",
      "https://berserk.fandom.com/wiki/Black_Swordsman_Arc?oldid=100075",
      "https://en.wikipedia.org/w/index.php?title=Berserk_(manga)&oldid=1388653595"
     ]
    },
    "rel": {
     "date": "1989-08-25",
     "end": null,
     "src": "Berserk (manga)",
     "note": "Wikipedia: Infobox (Berserk manga): \"magazine = Monthly Animal House (1989–1992) | Young Animal (1992–present) | first = August 25, 1989 | last = (blank) | volumes = 43\""
    }
   }
  ]
 },
 {
  "id": "berserk-1997-anime",
  "title": "Berserk (1997)",
  "type": "animated-series",
  "wiki": "Berserk (1997 TV series)",
  "continuity": "berserk-1997-anime",
  "studio": "olm-team-iguchi",
  "platform": "tv-japan",
  "chars": [],
  "notes": "A separate adaptation that \"removed plot-threads and key characters\" (Berserk Wiki, 1997 series page); it is not connected to the 2012 films or the 2016 series.",
  "links": [
   {
    "to": "berserk-manga",
    "kind": "adapts",
    "note": "volumes 1-13 in part; \"Volume 11 is omitted entirely\" (Berserk Wiki)"
   },
   {
    "to": "berserk-golden-age-arc-1",
    "kind": "references",
    "note": "the films later retell the same Golden Age Arc"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 2,
    "label": "Series",
    "episodes": 25,
    "iu": {
     "label": "Golden Age (04-00 BE)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Wikipedia] \"The series begins with the original manga's Black Swordsman arc, continuing through the Golden Age arc, covering twelve volumes (and part of the thirteenth volume) of the manga.\" [Berserk Wiki, Timeline] \"04 BE | Guts defeats the infamous warrior Bazuso at fifteen and attracts Griffith's attention. … Griffith defeats Guts twice, then forces him to join the Band of the Falcon.\" … \"00 BE | … Griffith … unknowingly triggers the Eclipse's sacrificial ceremony.\" Berserk has no calendar year: the Berserk Wiki Timeline counts \"relative to “Before the Birth of Guts” (BG), “Before the Eclipse” (BE), and the “Age of Darkness” (AD)\", so no year is given. The 1997 series ends with the Eclipse (the Golden Age Arc, 04 to 00 BE in the Timeline).",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Berserk_(1997_TV_series)&oldid=1388483529",
      "https://berserk.fandom.com/wiki/Timeline?oldid=100051"
     ]
    },
    "rel": {
     "date": "1997-10-08",
     "end": "1998-04-01",
     "src": "Berserk (1997 TV series)",
     "note": "Wikipedia: Its 25 episodes were broadcast in Japan on Nippon TV from October 8, 1997, to April 1, 1998. (Infobox: first_aired {{Start date|1997|10|08}}, last_aired {{End date|1998|04|01}})"
    }
   }
  ]
 },
 {
  "id": "berserk-golden-age-arc-1",
  "title": "Berserk: The Golden Age Arc I – The Egg of the King",
  "type": "animated-film",
  "wiki": "Berserk: The Golden Age Arc",
  "continuity": "berserk-2012-anime",
  "studio": "studio-4-c",
  "platform": "theatrical",
  "chars": [],
  "notes": "Film trilogy of \"the Golden Age arc\" (Wikipedia). Part of the shelved \"Berserk Saga Project\".",
  "links": [
   {
    "to": "berserk-manga",
    "kind": "adapts",
    "note": "Golden Age Arc"
   },
   {
    "to": "berserk-2016-anime",
    "kind": "sequel",
    "note": "Wikipedia: the 2016 series \"continues on from the Golden Age Arc animated film trilogy\""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 3,
    "label": "Film 1",
    "iu": {
     "label": "Golden Age (04-00 BE): from Guts' first encounter with the Band of the Falcon to Griffith telling Charlotte of his views on friendship",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Berserk Wiki, The Golden Age Arc] airdate: February 4, 2012 (part I), \"arc = Golden Age Arc\". [Berserk Wiki, Timeline] \"04 BE | Guts defeats the infamous warrior Bazuso at fifteen and attracts Griffith's attention. … Griffith defeats Guts twice, then forces him to join the Band of the Falcon.\" … \"00 BE | … Griffith … unknowingly triggers the Eclipse's sacrificial ceremony.\" Berserk has no calendar year: the Berserk Wiki Timeline counts \"relative to “Before the Birth of Guts” (BG), “Before the Eclipse” (BE), and the “Age of Darkness” (AD)\", so no year is given.",
     "src": [
      "https://berserk.fandom.com/wiki/Berserk:_The_Golden_Age_Arc?oldid=100070",
      "https://berserk.fandom.com/wiki/Timeline?oldid=100051",
      "https://en.wikipedia.org/w/index.php?title=Berserk:_The_Golden_Age_Arc&oldid=1388632624"
     ]
    },
    "rel": {
     "date": "2012-02-04",
     "end": null,
     "src": "Berserk: The Golden Age Arc",
     "note": "Wikipedia: Infobox: released = February 4, 2012 | June 23, 2012 | February 1, 2013 (parts I, II, III); \"The first two films … were released in Japan in February and June 2012, and the third film, The Advent, was released in February 2013.\""
    }
   }
  ]
 },
 {
  "id": "berserk-golden-age-arc-2",
  "title": "Berserk: The Golden Age Arc II – The Battle for Doldrey",
  "type": "animated-film",
  "wiki": "Berserk: The Golden Age Arc",
  "continuity": "berserk-2012-anime",
  "studio": "studio-4-c",
  "platform": "theatrical",
  "chars": [],
  "notes": "Film trilogy of \"the Golden Age arc\" (Wikipedia). Part of the shelved \"Berserk Saga Project\".",
  "links": [
   {
    "to": "berserk-golden-age-arc-1",
    "kind": "continues",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 4,
    "label": "Film 2",
    "iu": {
     "label": "Golden Age (04-00 BE): the Hundred-Year War and the fall of Doldrey",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Berserk Wiki, The Golden Age Arc] airdate: June 23, 2012 (part II), \"arc = Golden Age Arc\". [Berserk Wiki, Timeline] \"04 BE | Guts defeats the infamous warrior Bazuso at fifteen and attracts Griffith's attention. … Griffith defeats Guts twice, then forces him to join the Band of the Falcon.\" … \"00 BE | … Griffith … unknowingly triggers the Eclipse's sacrificial ceremony.\" Berserk has no calendar year: the Berserk Wiki Timeline counts \"relative to “Before the Birth of Guts” (BG), “Before the Eclipse” (BE), and the “Age of Darkness” (AD)\", so no year is given. Covers the second part of the Golden Age Arc.",
     "src": [
      "https://berserk.fandom.com/wiki/Berserk:_The_Golden_Age_Arc?oldid=100070",
      "https://berserk.fandom.com/wiki/Timeline?oldid=100051",
      "https://en.wikipedia.org/w/index.php?title=Berserk:_The_Golden_Age_Arc&oldid=1388632624"
     ]
    },
    "rel": {
     "date": "2012-06-23",
     "end": null,
     "src": "Berserk: The Golden Age Arc",
     "note": "Wikipedia: Infobox: released = February 4, 2012 | June 23, 2012 | February 1, 2013 (parts I, II, III); \"The first two films … were released in Japan in February and June 2012, and the third film, The Advent, was released in February 2013.\""
    }
   }
  ]
 },
 {
  "id": "berserk-golden-age-arc-3",
  "title": "Berserk: The Golden Age Arc III – The Advent",
  "type": "animated-film",
  "wiki": "Berserk: The Golden Age Arc",
  "continuity": "berserk-2012-anime",
  "studio": "studio-4-c",
  "platform": "theatrical",
  "chars": [],
  "notes": "Film trilogy of \"the Golden Age arc\" (Wikipedia). Part of the shelved \"Berserk Saga Project\".",
  "links": [
   {
    "to": "berserk-golden-age-arc-2",
    "kind": "continues",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 5,
    "label": "Film 3",
    "iu": {
     "label": "Golden Age (04-00 BE): Griffith's imprisonment, the rescue and the Eclipse",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Berserk Wiki, The Golden Age Arc] airdate: February 1, 2013 (part III), \"arc = Golden Age Arc\". [Berserk Wiki, Timeline] \"04 BE | Guts defeats the infamous warrior Bazuso at fifteen and attracts Griffith's attention. … Griffith defeats Guts twice, then forces him to join the Band of the Falcon.\" … \"00 BE | … Griffith … unknowingly triggers the Eclipse's sacrificial ceremony.\" Berserk has no calendar year: the Berserk Wiki Timeline counts \"relative to “Before the Birth of Guts” (BG), “Before the Eclipse” (BE), and the “Age of Darkness” (AD)\", so no year is given. Covers the third part of the Golden Age Arc.",
     "src": [
      "https://berserk.fandom.com/wiki/Berserk:_The_Golden_Age_Arc?oldid=100070",
      "https://berserk.fandom.com/wiki/Timeline?oldid=100051",
      "https://en.wikipedia.org/w/index.php?title=Berserk:_The_Golden_Age_Arc&oldid=1388632624"
     ]
    },
    "rel": {
     "date": "2013-02-01",
     "end": null,
     "src": "Berserk: The Golden Age Arc",
     "note": "Wikipedia: Infobox: released = February 4, 2012 | June 23, 2012 | February 1, 2013 (parts I, II, III); \"The first two films … were released in Japan in February and June 2012, and the third film, The Advent, was released in February 2013.\""
    }
   }
  ]
 },
 {
  "id": "berserk-golden-age-arc-memorial-edition",
  "title": "Berserk: The Golden Age Arc – Memorial Edition",
  "type": "animated-series",
  "wiki": "Berserk: The Golden Age Arc",
  "continuity": "berserk-2012-anime",
  "studio": "studio-4-c",
  "platform": "tv-japan",
  "chars": [],
  "notes": "Ranked after the films it re-edits.",
  "links": [
   {
    "to": "berserk-golden-age-arc-1",
    "kind": "remake",
    "note": "remastered television edit of the film trilogy with new scenes"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 6,
    "label": "Series",
    "episodes": 13,
    "iu": {
     "label": "Golden Age (04-00 BE), same events as the films",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Wikipedia] \"A remastered edited version for television with new scenes, labeled as “Memorial Edition”, was broadcast for 13 episodes from October to December 2022.\" [Berserk Wiki, Timeline] \"04 BE | Guts defeats the infamous warrior Bazuso at fifteen and attracts Griffith's attention. … Griffith defeats Guts twice, then forces him to join the Band of the Falcon.\" … \"00 BE | … Griffith … unknowingly triggers the Eclipse's sacrificial ceremony.\" Berserk has no calendar year: the Berserk Wiki Timeline counts \"relative to “Before the Birth of Guts” (BG), “Before the Eclipse” (BE), and the “Age of Darkness” (AD)\", so no year is given. A re-edit of the same three films, so it shares their place in the story.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Berserk:_The_Golden_Age_Arc&oldid=1388632624",
      "https://berserk.fandom.com/wiki/Timeline?oldid=100051"
     ]
    },
    "rel": {
     "date": "2022-10-02",
     "end": "2022-12-25",
     "src": "Berserk: The Golden Age Arc",
     "note": "Wikipedia: Infobox: \"Berserk: The Golden Age Arc – Memorial Edition | first = October 2, 2022 | last = December 25, 2022 | episodes = 13\""
    }
   }
  ]
 },
 {
  "id": "berserk-2016-anime",
  "title": "Berserk (2016)",
  "type": "animated-series",
  "wiki": "Berserk (2016 TV series)",
  "continuity": "berserk-2012-anime",
  "studio": "liden-films",
  "platform": "tv-japan",
  "chars": [],
  "notes": "Episodes are numbered 1-24 overall; the unnumbered recap episodes 12.5 and 21.5 are not counted. Wikipedia: \"num_seasons = 2, num_episodes = 24\".",
  "links": [
   {
    "to": "berserk-golden-age-arc-3",
    "kind": "continues",
    "note": "Wikipedia: it \"continues on from the Golden Age Arc animated film trilogy\""
   },
   {
    "to": "berserk-manga",
    "kind": "adapts",
    "note": "Conviction Arc and the first half of the Millennium Falcon Arc"
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 7,
    "label": "Season 1 (2016)",
    "season": 1,
    "episodes": 12,
    "iu": {
     "label": "Conviction Arc, about two years after the Eclipse",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Wikipedia] \"covering the Conviction story arc from the manga.\" [Berserk Wiki, Berserk (2016 Anime), episode 1] \"Two years after an solar eclipse said to mark the birth of the Falcon of Darkness who would usher a dark age, the vengeful swordsman named Guts ends up beating up a group of bandits\" Berserk has no calendar year: the Berserk Wiki Timeline counts \"relative to “Before the Birth of Guts” (BG), “Before the Eclipse” (BE), and the “Age of Darkness” (AD)\", so no year is given. The Eclipse is \"00 BE\" in the Timeline; no year after it is given.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Berserk_(2016_TV_series)&oldid=1381425374",
      "https://berserk.fandom.com/wiki/Berserk_(2016_Anime)?oldid=96421"
     ]
    },
    "rel": {
     "date": "2016-07-01",
     "end": "2016-09-16",
     "src": "Berserk (2016 TV series)",
     "note": "Wikipedia: Infobox: first_aired {{Start date|2016|7|1}}, last_aired {{End date|2017|6|23}}; \"It aired from July to September 2016.\" Episodes 1-12 aired 2016-07-01 to 2016-09-16."
    }
   },
   {
    "key": "s2",
    "rank": 8,
    "label": "Season 2 (2017)",
    "season": 2,
    "episodes": 12,
    "iu": {
     "label": "first half of the Millennium Falcon Arc, after season 1",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Wikipedia] \"A second season covering the first half of the Hawk of the Millennium Empire story arc aired from April to June 2017.\" Berserk has no calendar year: the Berserk Wiki Timeline counts \"relative to “Before the Birth of Guts” (BG), “Before the Eclipse” (BE), and the “Age of Darkness” (AD)\", so no year is given. Follows season 1 in story order.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Berserk_(2016_TV_series)&oldid=1381425374"
     ]
    },
    "rel": {
     "date": "2017-04-07",
     "end": "2017-06-23",
     "src": "Berserk (2016 TV series)",
     "note": "Wikipedia: \"A second season covering the first half of the Hawk of the Millennium Empire story arc aired from April to June 2017.\" Episodes 13-24 aired 2017-04-07 to 2017-06-23."
    }
   }
  ]
 }
];

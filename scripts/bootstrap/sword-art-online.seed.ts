// Sword Art Online seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "sword-art-online-light-novel",
  "title": "Sword Art Online",
  "type": "novel",
  "wiki": "Sword Art Online",
  "continuity": "sao-ln",
  "studio": "reki-kawahara",
  "platform": "dengeki-bunko",
  "chars": [],
  "notes": "The web novel (2002-2008, self-published) is the origin (Wikipedia). Volumes 1-29; the series is ongoing. Progressive, Alternative, Material Edition and other side novels are not in this unit. Arc-by-volume segments are in the arcs file.",
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Light novel (main series)",
    "iu": {
     "y": 2022,
     "y2": 2026,
     "label": "2022 to 2026",
     "precision": "range",
     "confidence": "stated",
     "note": "Wikipedia (Sword Art Online): \"In 2022, a virtual reality massively multiplayer online role-playing game (VRMMORPG) called Sword Art Online (SAO) was released. ... On November 6, 10,000 players log into SAO's mainframe cyberspace for the first time\" Sword Art Online Wiki (Alicization): \"Begin = June 26, 2026\"; Timeline: \"Beginning of the Unital Ring Arc.\" (September 2026) Aincrad starts November 6, 2022 (Wikipedia; Sword Art Online Wiki Aincrad infobox: Begin = November 6, 2022). Fairy Dance 2025, Phantom Bullet 2025, Mother's Rosario 2026, Alicization from June 26, 2026, Unital Ring from September 2026 (Sword Art Online Wiki arc infoboxes and Timeline). Unital Ring is still running. The wiki notes web-novel-only dates need 10 years added; the light novel years are used.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Sword_Art_Online&oldid=1386048705",
      "https://swordartonline.fandom.com/wiki/Sword_Art_Online_Timeline?oldid=196930"
     ]
    },
    "rel": {
     "date": "2009-04-10",
     "end": null,
     "src": "Sword Art Online",
     "note": "Wikipedia: Infobox (light novel): imprint = Dengeki Bunko; first = April 10, 2009; last = (blank, ongoing); volumes = 29. Volume list: volume 1 RelDate = April 10, 2009; volume 29 = April 10, 2026."
    }
   }
  ]
 },
 {
  "id": "sword-art-online-anime",
  "title": "Sword Art Online (anime)",
  "type": "animated-series",
  "wiki": "Sword Art Online (TV series)",
  "continuity": "sao-anime",
  "studio": "a-1-pictures",
  "platform": "tokyo-mx",
  "chars": [],
  "notes": "Wikipedia counts the series as three seasons (Season 3 = Alicization, 24 episodes, plus War of Underworld, 23 episodes, shown as separate sections with their own dates), so War of Underworld is listed here as its own season unit, as requested. Season 3's date quote notes a September 15, 2018 world premiere. Recap specials are left out.",
  "links": [
   {
    "to": "sword-art-online-light-novel",
    "kind": "adapts",
    "note": "Adapts volumes 1-8 and 9-18."
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 2,
    "label": "Season 1: Sword Art Online",
    "season": 1,
    "episodes": 25,
    "iu": {
     "y": 2022,
     "y2": 2025,
     "label": "2022 to 2025",
     "precision": "range",
     "confidence": "stated",
     "note": "Sword Art Online Wiki (Aincrad): \"Begin = November 6, 2022 / End = November 7, 2024\". (Fairy Dance): \"Begin = January 19, 2025 / End = May 17, 2025\". Anime main page: episodes 1-14 are the Aincrad arc, 15-25 the Fairy Dance arc. Aincrad (episodes 1-14) and Fairy Dance (15-25). Wikipedia (TV series): \"The anime is adapted from the first four novels and parts of volume 8.\"",
     "src": [
      "https://swordartonline.fandom.com/wiki/Aincrad_(story_arc)?oldid=190499",
      "https://swordartonline.fandom.com/wiki/Fairy_Dance_(story_arc)?oldid=190500",
      "https://swordartonline.fandom.com/wiki/Sword_Art_Online_Anime_Main_Page?oldid=197532"
     ]
    },
    "rel": {
     "date": "2012-07-08",
     "end": "2012-12-23",
     "src": "Sword Art Online (TV series)",
     "note": "Wikipedia: Series overview: episodes1 = 25; start1 = 2012-07-08; end1 = 2012-12-23."
    }
   },
   {
    "key": "s2",
    "rank": 4,
    "label": "Season 2: II",
    "season": 2,
    "episodes": 24,
    "iu": {
     "y": 2025,
     "y2": 2026,
     "label": "2025 to 2026",
     "precision": "range",
     "confidence": "stated",
     "note": "Sword Art Online Wiki (Phantom Bullet): \"Begin = November 9, 2025 / End = December 16, 2025\". Timeline: \"Beginning of \"Mother's Rosario\".\" (January 2026) ... \"End of \"Mother's Rosario\".\" (April 2026). Wikipedia: \"The first 14 episodes of the second season are an adaptation of volumes 5 and 6 ... Phantom Bullet arc. Episodes 15 to 17 cover the Calibur arc ... episodes 18 to 24 ... Mother's Rosario arc.\" Phantom Bullet (Nov-Dec 2025), Calibur (December 2025, Timeline) and Mother's Rosario (January-April 2026, Timeline).",
     "src": [
      "https://swordartonline.fandom.com/wiki/Phantom_Bullet_(story_arc)?oldid=190508",
      "https://swordartonline.fandom.com/wiki/Sword_Art_Online_Timeline?oldid=196930",
      "https://en.wikipedia.org/w/index.php?title=Sword_Art_Online_(TV_series)&oldid=1386845847"
     ]
    },
    "rel": {
     "date": "2014-07-05",
     "end": "2014-12-20",
     "src": "Sword Art Online (TV series)",
     "note": "Wikipedia: Series overview: episodes2 = 24; start2 = 2014-07-05; end2 = 2014-12-20."
    }
   },
   {
    "key": "s3",
    "rank": 6,
    "label": "Season 3: Alicization",
    "season": 3,
    "episodes": 24,
    "iu": {
     "y": 2026,
     "y2": 2026,
     "label": "2026",
     "precision": "year",
     "confidence": "stated",
     "note": "Sword Art Online Wiki (Alicization): \"By June, 2026, Kirigaya Kazuto (Kirito) was offered a job at a private enterprise, named Rath\"; infobox \"Begin = June 26, 2026 / End = August, 2026\". Alicization Beginning to Alicization Uniting (episodes 50-73). The Underworld uses its own calendar (Human Era, 372-380 HE in Timeline); the real-world year is 2026.",
     "src": [
      "https://swordartonline.fandom.com/wiki/Alicization_(story_arc)?oldid=194474"
     ]
    },
    "rel": {
     "date": "2018-10-07",
     "end": "2019-03-31",
     "src": "Sword Art Online (TV series)",
     "note": "Wikipedia: Wikipedia: \"The first half of Sword Art Online: Alicization aired from October 7, 2018, through March 31, 2019.\" (Episode list: 24 episodes, 2018-10-07 to 2019-03-31; a one-hour world premiere aired September 15, 2018.)"
    }
   },
   {
    "key": "s4",
    "rank": 7,
    "label": "Season 4: Alicization – War of Underworld",
    "season": 4,
    "episodes": 23,
    "iu": {
     "y": 2026,
     "y2": 2026,
     "label": "2026",
     "precision": "year",
     "confidence": "stated",
     "note": "Sword Art Online Wiki (Alicization): \"After Chapter 16, the New Chapter (latter part) of the story is titled War of the Underworld\"; infobox \"Begin = June 26, 2026 / End = August, 2026\". Alicization Invading to Alicization Lasting (episodes 74-96), July-August 2026.",
     "src": [
      "https://swordartonline.fandom.com/wiki/Alicization_(story_arc)?oldid=194474"
     ]
    },
    "rel": {
     "date": "2019-10-13",
     "end": "2020-09-20",
     "src": "Sword Art Online (TV series)",
     "note": "Wikipedia: Wikipedia (episode list): the War of Underworld section runs 23 episodes (series overview start3B = 2019-10-13; end3C = 2020-09-20; parts of 12 and 11 episodes)."
    }
   }
  ]
 },
 {
  "id": "sword-art-online-extra-edition",
  "title": "Sword Art Online: Extra Edition",
  "type": "special",
  "wiki": "Sword Art Online (TV series)",
  "continuity": "sao-anime",
  "studio": "a-1-pictures",
  "platform": "tokyo-mx",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "sword-art-online-anime",
    "kind": "references",
    "note": "Recap special after season 1."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 3,
    "label": "Special",
    "iu": {
     "y": 2025,
     "y2": 2025,
     "label": "July 2025",
     "precision": "year",
     "confidence": "stated",
     "note": "Sword Art Online Wiki (Timeline), July 2025: \"Sword Art Online Extra Edition takes place.\" Wikipedia: it \"recounts the events of the original Sword Art Online anime, told in retrospect by the series characters and features new footage\"; the wiki timeline dates it to July 2025.",
     "src": [
      "https://swordartonline.fandom.com/wiki/Sword_Art_Online_Timeline?oldid=196930"
     ]
    },
    "rel": {
     "date": "2013-12-31",
     "end": null,
     "src": "Sword Art Online (TV series)",
     "note": "Wikipedia: Wikipedia (season 1 page): \"Sword Art Online: Extra Edition is a special anime episode which was simulcast worldwide on December 31, 2013.\""
    }
   }
  ]
 },
 {
  "id": "sword-art-online-ordinal-scale",
  "title": "Sword Art Online the Movie: Ordinal Scale",
  "type": "animated-film",
  "wiki": "Sword Art Online the Movie: Ordinal Scale",
  "continuity": "sao-anime",
  "studio": "a-1-pictures",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "sword-art-online-anime",
    "kind": "sequel",
    "note": "Follows season 2."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 5,
    "label": "Film",
    "iu": {
     "y": 2026,
     "y2": 2026,
     "label": "2026",
     "precision": "year",
     "confidence": "stated",
     "note": "Wikipedia (plot): \"In the year 2026, the Augma is released to the public as an alternative system to the AmuSphere\". Sword Art Online Wiki (Timeline): \"Beginning of \"Ordinal Scale\"\" (April 2026) ... \"End of \"Ordinal Scale\"\" (May 2026). Between season 2 and Alicization (Wikipedia: \"The events of the film take place between the second and third seasons\").",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Sword_Art_Online_the_Movie:_Ordinal_Scale&oldid=1380582699",
      "https://swordartonline.fandom.com/wiki/Sword_Art_Online_Timeline?oldid=196930"
     ]
    },
    "rel": {
     "date": "2017-02-18",
     "end": null,
     "src": "Sword Art Online the Movie: Ordinal Scale",
     "note": "Wikipedia: Wikipedia: \"It was released in Japan, Southeast Asia, and Germany on February 18, 2017\"; infobox: released = 2017-02-18."
    }
   }
  ]
 },
 {
  "id": "sword-art-online-integral-domain",
  "title": "Sword Art Online the Movie: Integral Domain",
  "type": "animated-film",
  "wiki": "Sword Art Online the Movie -Integral Domain-",
  "continuity": "sao-anime",
  "studio": "a-1-pictures",
  "platform": "theatrical",
  "chars": [],
  "notes": "Announced film with a year only (2028); the exact date is not given. Sourced from the Sword Art Online Wiki only; the Wikipedia pages fetched do not cover it, so the wiki_url shown is the TV series article.",
  "links": [
   {
    "to": "sword-art-online-anime",
    "kind": "sequel",
    "note": "Follows the Alicization story (wiki: \"Previous: Alicization Episode 47 (timeline)\")."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 8,
    "label": "Film",
    "iu": {
     "label": "After Alicization (relative)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Sword Art Online Wiki (Integral Domain): infobox Previous = \"Alicization Episode 47 (timeline)\"; blurb: \"depicting what lies beyond the \"Alicization\" arc.\" The wiki places it after Alicization episode 47 but gives no year.",
     "src": [
      "https://swordartonline.fandom.com/wiki/Sword_Art_Online_the_Movie_-Integral_Domain-?oldid=197752"
     ]
    },
    "rel": {
     "date": "2028",
     "end": null,
     "src": "Sword Art Online the Movie -Integral Domain-",
     "note": "Wikipedia: Sword Art Online Wiki (Integral Domain): \"It is scheduled for release in 2028.\" (infobox: Air Date = 2028 (Japan))"
    }
   }
  ]
 },
 {
  "id": "sword-art-online-progressive-aria-of-a-starless-night",
  "title": "Sword Art Online Progressive: Aria of a Starless Night",
  "type": "animated-film",
  "wiki": "Sword Art Online Progressive: Aria of a Starless Night",
  "continuity": "sao-progressive",
  "studio": "a-1-pictures",
  "platform": "theatrical",
  "chars": [],
  "notes": "",
  "units": [
   {
    "key": "",
    "rank": 9,
    "label": "Film",
    "iu": {
     "y": 2022,
     "y2": 2022,
     "label": "December 2022",
     "precision": "year",
     "confidence": "stated",
     "note": "Wikipedia: \"In 2022, Akihiko Kayaba creates a virtual reality massively multiplayer online role-playing game (VRMMORPG) named Sword Art Online (SAO).\" Sword Art Online Wiki (Timeline), December 2022: \"Beginning of Progressive Volume 1, Aria of a Starless Night\" (December 2nd) ... \"End\" (December 4th). The first-floor boss fight, December 2-4, 2022 per the wiki timeline.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Sword_Art_Online_Progressive:_Aria_of_a_Starless_Night&oldid=1379471395",
      "https://swordartonline.fandom.com/wiki/Sword_Art_Online_Timeline?oldid=196930"
     ]
    },
    "rel": {
     "date": "2021-10-30",
     "end": null,
     "src": "Sword Art Online Progressive: Aria of a Starless Night",
     "note": "Wikipedia: Wikipedia: \"The film premiered in Japan on October 30, 2021.\"; infobox released = 2021-10-30."
    }
   }
  ]
 },
 {
  "id": "sword-art-online-progressive-scherzo-of-deep-night",
  "title": "Sword Art Online Progressive: Scherzo of Deep Night",
  "type": "animated-film",
  "wiki": "Sword Art Online Progressive: Scherzo of Deep Night",
  "continuity": "sao-progressive",
  "studio": "a-1-pictures",
  "platform": "theatrical",
  "chars": [],
  "notes": "Wikipedia's lead says the film \"was released on July 14, 2023\" while its infobox and body give October 22, 2022 for Japan (the lead date matches no Japanese release); the infobox date is used.",
  "links": [
   {
    "to": "sword-art-online-progressive-aria-of-a-starless-night",
    "kind": "sequel",
    "note": "Sequel to Aria of a Starless Night."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 10,
    "label": "Film",
    "iu": {
     "y": 2022,
     "y2": 2023,
     "label": "December 2022 to January 2023",
     "precision": "range",
     "confidence": "stated",
     "note": "Wikipedia (plot): \"In December 2022, the two lead guilds ALS and DKB, along with a few other players, defeat the 4th floor boss.\" Sword Art Online Wiki (Timeline): \"Beginning of Progressive Volume 4, Scherzo of Deep Night.\" (December 2022); \"End of Progressive Volume 4, Scherzo of Deep Night.\" (January 2023). Covers the 5th-floor story.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Sword_Art_Online_Progressive:_Scherzo_of_Deep_Night&oldid=1379553958",
      "https://swordartonline.fandom.com/wiki/Sword_Art_Online_Timeline?oldid=196930"
     ]
    },
    "rel": {
     "date": "2022-10-22",
     "end": null,
     "src": "Sword Art Online Progressive: Scherzo of Deep Night",
     "note": "Wikipedia: Wikipedia: infobox released = 2022-10-22; \"However, the release was delayed to October 22 due to the COVID-19 pandemic in Japan.\""
    }
   }
  ]
 },
 {
  "id": "sword-art-online-alternative-ggo-light-novel",
  "title": "Sword Art Online Alternative: Gun Gale Online",
  "type": "novel",
  "wiki": "Sword Art Online Alternative: Gun Gale Online",
  "continuity": "sao-ggo-ln",
  "studio": "keiichi-sigsawa",
  "platform": "dengeki-bunko",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "sword-art-online-light-novel",
    "kind": "references",
    "note": "Spin-off set in the same virtual-reality world; the wiki timeline interleaves it with the main story."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 11,
    "label": "Light novel",
    "iu": {
     "y": 2026,
     "y2": 2026,
     "label": "2026",
     "precision": "year",
     "confidence": "inferred",
     "note": "Sword Art Online Wiki (Timeline), January 2026: \"Beginning of Gun Gale Online Volume 1 - Prologue and SECT.3\"; September 2026: \"13:00 JST: The fifth Squad Jam starts.\" The wiki timeline places volumes 1-13 (Squad Jam 1-5) from January to September 2026 (Karen starts GGO in August 2025). Volume 14 is not placed on the timeline, so only 2026 is given, as inferred.",
     "src": [
      "https://swordartonline.fandom.com/wiki/Sword_Art_Online_Timeline?oldid=196930"
     ]
    },
    "rel": {
     "date": "2014-12-10",
     "end": null,
     "src": "Sword Art Online Alternative: Gun Gale Online",
     "note": "Wikipedia: Infobox (light novel): imprint = Dengeki Bunko; first = December 10, 2014; last = (blank, ongoing); volumes = 14. Volume list: volume 14 RelDate = October 10, 2024."
    }
   }
  ]
 },
 {
  "id": "sword-art-online-alternative-ggo-anime",
  "title": "Sword Art Online Alternative: Gun Gale Online (anime)",
  "type": "animated-series",
  "wiki": "Sword Art Online Alternative: Gun Gale Online",
  "continuity": "sao-ggo-anime",
  "studio": "3hz",
  "platform": "tokyo-mx",
  "chars": [],
  "notes": "The Wikipedia article text says season 1 ran April 8 to June 30 while the episode list says 2018-07-01 (a JST-midnight convention); the list dates are used.",
  "links": [
   {
    "to": "sword-art-online-alternative-ggo-light-novel",
    "kind": "adapts",
    "note": "Adapts volumes 1-6."
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 12,
    "label": "Season 1",
    "season": 1,
    "episodes": 12,
    "iu": {
     "y": 2026,
     "y2": 2026,
     "label": "2026",
     "precision": "year",
     "confidence": "inferred",
     "note": "Wikipedia (episode 1): \"a girl with the username LLENN participates in a team-based Squad Jam event\". Sword Art Online Wiki (Timeline): first Squad Jam \"14:00 JST: The first Squad Jam starts.\" (February 2026); second Squad Jam \"13:00 JST: The second Squad Jam starts.\" (April 2026). Season 1 = the Squad Jam and 2nd Squad Jam arcs (Sword Art Online Wiki anime page); both are in 2026 on the timeline.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=List_of_Sword_Art_Online_Alternative:_Gun_Gale_Online_episodes&oldid=1373261708",
      "https://swordartonline.fandom.com/wiki/Sword_Art_Online_Timeline?oldid=196930"
     ]
    },
    "rel": {
     "date": "2018-04-08",
     "end": "2018-07-01",
     "src": "Sword Art Online Alternative: Gun Gale Online",
     "note": "Wikipedia: Episode list: series overview episodes1 = 12; start1 = 2018-04-08; end1 = 2018-07-01 (Wikipedia footnote: Tokyo MX \"April 7, 2018 at 24:00, which is effectively April 8 at midnight JST\"; the Wikipedia article text says April 8 to June 30)."
    }
   },
   {
    "key": "s2",
    "rank": 13,
    "label": "Season 2",
    "season": 2,
    "episodes": 12,
    "iu": {
     "y": 2026,
     "y2": 2026,
     "label": "2026",
     "precision": "year",
     "confidence": "inferred",
     "note": "Wikipedia (episode 13 summary): \"With the Third Squad Jam beginning\". Sword Art Online Wiki (Timeline), July 2026: \"12:00 JST: The third Squad Jam starts.\" Season 2 = the 3rd Squad Jam: Betrayers' Choice and One Summer Day arcs (Sword Art Online Wiki anime page).",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=List_of_Sword_Art_Online_Alternative:_Gun_Gale_Online_episodes&oldid=1373261708",
      "https://swordartonline.fandom.com/wiki/Sword_Art_Online_Timeline?oldid=196930"
     ]
    },
    "rel": {
     "date": "2024-10-05",
     "end": "2024-12-21",
     "src": "Sword Art Online Alternative: Gun Gale Online",
     "note": "Wikipedia: Episode list: series overview episodes2 = 12; start2 = 2024-10-05; end2 = 2024-12-21."
    }
   }
  ]
 }
];

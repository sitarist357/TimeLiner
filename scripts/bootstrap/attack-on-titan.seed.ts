// Attack on Titan seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "attack-on-titan-manga",
  "title": "Attack on Titan",
  "type": "comic",
  "wiki": "Attack on Titan",
  "continuity": "aot-manga",
  "studio": "hajime-isayama",
  "platform": "print-magazine-serial",
  "chars": [],
  "notes": "Volumes come from the volumes file (34 volumes, chapters 1-139, no gaps).",
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Manga (139 chapters, 34 volumes)",
    "iu": {
     "y": 845,
     "y2": 857,
     "label": "Year 845 to Year 854 (epilogue Year 857)",
     "precision": "range",
     "confidence": "stated",
     "note": "[Wikipedia] In the year 845, the first wall, Wall Maria, is breached by two new types of Titans … [AoT Wiki, Timeline] Year 845: The Fall of Wall Maria … Year 850: The Battle of Trost … Year 854: The Raid on Liberio … 857 … Flashbacks reach back to Year 806 (Grisha's birth) and earlier; a closing montage runs an unspecified time past 857.",
     "src": [
      "https://attackontitan.fandom.com/wiki/Timeline?oldid=351099"
     ]
    },
    "rel": {
     "date": "2009-09-09",
     "end": "2021-04-09",
     "src": "Attack on Titan",
     "note": "Wikipedia: The series began in the first-ever issue of Kodansha's monthly publication Bessatsu Shōnen Magazine, released on September 9, 2009. The manga was finished after an eleven-year publication run with the release of its 139th chapter on April 9, 2021."
    }
   }
  ]
 },
 {
  "id": "attack-on-titan-anime",
  "title": "Attack on Titan",
  "type": "animated-series",
  "wiki": "Attack on Titan (TV series)",
  "continuity": "aot-anime",
  "studio": "wit-studio",
  "platform": "mbs",
  "chars": [],
  "notes": "Overall episode numbering follows Wikipedia (1-94, with the two Final Chapters specials counted as episodes 88-94). The recap episode 13.5 \"Since That Day\" and the compilation films Crimson Bow and Arrow, Wings of Freedom, The Roar of Awakening and Chronicle are not included. Season 1-2 aired on MBS, seasons 3-4 on NHK General TV.",
  "links": [
   {
    "to": "attack-on-titan-manga",
    "kind": "adapts",
    "note": ""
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
     "y": 845,
     "y2": 850,
     "label": "Year 845; Year 847-850",
     "precision": "range",
     "confidence": "stated",
     "note": "[AoT Wiki, Timeline/Anime] 845: The Fall of Wall Maria … The Colossal Titan breaches the outer gate of Shiganshina District {{ref|e = 1}} … 847: The 104th Cadet Corps … begins {{ref|e = 2}} … Year 850: The Struggle For Trost … The Colossal Titan breaches the outer gate of Trost District, starting a Titan invasion for the first time in 5 years. {{ref|e = 4}} Episodes 1-2 are 845; episodes 3-4 cover training (847-850); episodes 5-25 are 850.",
     "src": [
      "https://attackontitan.fandom.com/wiki/Timeline/Anime?oldid=351275"
     ]
    },
    "rel": {
     "date": "2013-04-07",
     "end": "2013-09-29",
     "src": "Attack on Titan (TV series)",
     "note": "Wikipedia: episodes1 = 25 | start1 = {{Start date|2013|4|7}} | end1 = {{End date|2013|9|29}}"
    }
   },
   {
    "key": "s2",
    "rank": 8,
    "label": "Season 2",
    "season": 2,
    "episodes": 12,
    "iu": {
     "y": 850,
     "label": "Year 850",
     "precision": "year",
     "confidence": "inferred",
     "note": "[AoT Wiki, Timeline/Anime] Year 850: The Struggle For Trost … 1 Month: … 1 Day: Scout Regiment recruits from the 104th Cadet Corps are sent into Wall Rose under the supervision of Miche Zacharius. {{ref|e = 26}} The wiki lists season 2's events (from episode 26) as days after the 57th expedition, inside its Year 850 section, which runs from the Struggle for Trost (850) to the Battle of Shiganshina District (also headed \"Year 850\"). So 850, between two stated anchors.",
     "src": [
      "https://attackontitan.fandom.com/wiki/Timeline/Anime?oldid=351275"
     ]
    },
    "rel": {
     "date": "2017-04-01",
     "end": "2017-06-17",
     "src": "Attack on Titan (TV series)",
     "note": "Wikipedia: episodes2 = 12 | start2 = {{Start date|2017|4|1}} | end2 = {{End date|2017|6|17}}"
    }
   },
   {
    "key": "s3a",
    "rank": 9,
    "label": "Season 3 Part 1",
    "season": 3,
    "episodes": 12,
    "iu": {
     "y": 850,
     "label": "Year 850",
     "precision": "year",
     "confidence": "inferred",
     "note": "[AoT Wiki, Timeline/Anime] 1 Day: Hange learns about Nick's death … {{Ref|e = 38}} … 2 Months: The Scout Regiment departs for Shiganshina District from Trost {{ref|e = 49}} … Year 850: The Battle of Shiganshina District Events of episodes 38-49 fall between season 2 (850) and the Battle of Shiganshina District, which the wiki heads \"Year 850\".",
     "src": [
      "https://attackontitan.fandom.com/wiki/Timeline/Anime?oldid=351275"
     ]
    },
    "rel": {
     "date": "2018-07-23",
     "end": "2018-10-15",
     "src": "Attack on Titan (TV series)",
     "note": "Wikipedia: episodes3A = 12 | start3A = {{Start date|2018|7|23}} | end3A = {{End date|2018|10|15}}"
    }
   },
   {
    "key": "s3b",
    "rank": 10,
    "label": "Season 3 Part 2",
    "season": 3,
    "episodes": 10,
    "iu": {
     "y": 850,
     "y2": 851,
     "label": "Year 850 (ends Year 851)",
     "precision": "range",
     "confidence": "stated",
     "note": "[AoT Wiki, Timeline/Anime] Year 850: The Battle of Shiganshina District: Erwin Smith leads over one hundred soldiers of the Scout Regiment on an expedition to Shiganshina … 851: One year after the Battle of Trost, Eldian citizens begin to repopulate Shiganshina District. The Scout Regiment sets out beyond Wall Maria for the first time in six years, reaching … the shores of the ocean. {{ref|e = 59}} Episodes 56-58 are mostly flashbacks through Grisha's memories (from 817).",
     "src": [
      "https://attackontitan.fandom.com/wiki/Timeline/Anime?oldid=351275"
     ]
    },
    "rel": {
     "date": "2019-04-29",
     "end": "2019-07-01",
     "src": "Attack on Titan (TV series)",
     "note": "Wikipedia: episodes3B = 10 | start3B = {{Start date|2019|4|29}} | end3B = {{End date|2019|7|1}}"
    }
   },
   {
    "key": "s4a",
    "rank": 11,
    "label": "The Final Season Part 1",
    "season": 4,
    "episodes": 16,
    "iu": {
     "y": 854,
     "label": "Year 854",
     "precision": "year",
     "confidence": "stated",
     "note": "[AoT Wiki, Timeline/Anime] Time After the End of the Marley Mid-East War / Event - Year 854 … One Day Before The Raid on Liberio … {{ref|e = 63}} … Year 854: The Raid on Liberio. [Wikipedia] The fourth season … takes place four years after the Battle of Shiganshina District. Flashbacks (episodes 69-70) cover 851-853.",
     "src": [
      "https://attackontitan.fandom.com/wiki/Timeline/Anime?oldid=351275"
     ]
    },
    "rel": {
     "date": "2020-12-07",
     "end": "2021-03-29",
     "src": "Attack on Titan (TV series)",
     "note": "Wikipedia: episodes4A = 16 | start4A = {{Start date|2020|12|7}} | end4A = {{End date|2021|3|29}}"
    }
   },
   {
    "key": "s4b",
    "rank": 12,
    "label": "The Final Season Part 2",
    "season": 4,
    "episodes": 12,
    "iu": {
     "y": 854,
     "label": "Year 854",
     "precision": "year",
     "confidence": "stated",
     "note": "[AoT Wiki, Timeline/Anime] Year 854: Paradis Island Surprise Attack: Marley initiates its attack on Paradis Island.",
     "src": [
      "https://attackontitan.fandom.com/wiki/Timeline/Anime?oldid=351275"
     ]
    },
    "rel": {
     "date": "2022-01-10",
     "end": "2022-04-04",
     "src": "Attack on Titan (TV series)",
     "note": "Wikipedia: episodes4B = 12 | start4B = {{Start date|2022|1|10}} | end4B = {{End date|2022|4|4}}"
    }
   },
   {
    "key": "s4c",
    "rank": 13,
    "label": "The Final Chapters Special 1",
    "season": 4,
    "episodes": 3,
    "iu": {
     "y": 854,
     "label": "Year 854",
     "precision": "year",
     "confidence": "inferred",
     "note": "[AoT Wiki, Timeline/Anime] 5th Day-Battle of Heaven and Earth: Having been holding onto the boat the whole time, Floch reveals himself … {{ref|e = sp1}} The wiki lists the special's events as days 1-5 after the Paradis Island Surprise Attack, inside its Year 854 section.",
     "src": [
      "https://attackontitan.fandom.com/wiki/Timeline/Anime?oldid=351275"
     ]
    },
    "rel": {
     "date": "2023-03-04",
     "end": "2023-03-04",
     "src": "Attack on Titan (TV series)",
     "note": "Wikipedia: The third and fourth parts initially aired as two television specials; the first premiered on March 4, 2023 … Episodes 88–90, which compile the first special, began streaming on November 5, 2023"
    }
   },
   {
    "key": "s4d",
    "rank": 14,
    "label": "The Final Chapters Special 2",
    "season": 4,
    "episodes": 4,
    "iu": {
     "y": 854,
     "y2": 857,
     "label": "Year 854; epilogue Year 857",
     "precision": "range",
     "confidence": "stated",
     "note": "[AoT Wiki, Timeline/Anime] 857: 3 years after the Battle of Heaven and Earth. Paradis Island is controlled by the Jaegerists and Historia celebrates her child's third birthday. Ambassadors head for Paradis Island to engage in peace talks. Mikasa sits by Erens grave awaiting the ambassadors' visit. {{ref|e = sp2}} 854 for the Battle of Heaven and Earth is inferred (Year 854 section); 857 is stated. A post-credits montage runs an unspecified time later.",
     "src": [
      "https://attackontitan.fandom.com/wiki/Timeline/Anime?oldid=351275"
     ]
    },
    "rel": {
     "date": "2023-11-05",
     "end": "2023-11-05",
     "src": "Attack on Titan (TV series)",
     "note": "Wikipedia: the second premiered on November 5 of that same year … Episodes 91–94, compiling the second special, began streaming on November 19, 2023."
    }
   }
  ]
 },
 {
  "id": "attack-on-titan-oads",
  "title": "Attack on Titan OADs",
  "type": "special",
  "wiki": "List of Attack on Titan episodes",
  "continuity": "aot-anime",
  "studio": "wit-studio",
  "platform": "home-media",
  "chars": [],
  "notes": "Three OADs released with limited-edition manga volumes. Ilse's Notebook adapts the side story in manga volume 5.",
  "links": [
   {
    "to": "attack-on-titan-anime",
    "kind": "spinoff",
    "note": "bonus OADs bundled with manga volumes 12-14"
   }
  ],
  "units": [
   {
    "key": "oad1",
    "rank": 6,
    "label": "Ilse's Notebook: Memoirs of a Scout Regiment Member",
    "iu": {
     "y": 850,
     "label": "Year 850 (flashback to 849)",
     "precision": "year",
     "confidence": "disputed",
     "note": "[Wikipedia] In the year 850, whilst Eren and the others are in training, the Scout Regiment goes on a mission … [AoT Wiki, Timeline/Anime] 849: On the 34th Exterior Scouting Mission, Ilse Langnar encounters a Titan … {{ref|o = 1}} … Event - Year 850: Around Half a Year Before the Struggle for Trost: Ilse Langnar's journal is recovered by Captain Levi and Section Commander Hange Zoë during the 49th Exterior Scouting Mission. {{ref|o = 1}} Both sources put the journal's recovery (the OAD's present) in 850, and the anime timeline puts Ilse's own expedition in 849. The manga timeline disagrees (848 for Ilse, 849 for the recovery), so this is marked disputed.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=List_of_Attack_on_Titan_episodes&oldid=1372217757"
     ]
    },
    "rel": {
     "date": "2013-12-09",
     "end": null,
     "src": "List of Attack on Titan episodes",
     "note": "Wikipedia: The first one, \"Ilse's Notebook,\" … was postponed and included with a limited edition of volume 12, released on December 9, 2013, instead."
    }
   },
   {
    "key": "oad2",
    "rank": 5,
    "label": "The Sudden Visitor: The Torturous Curse of Youth",
    "iu": {
     "y": 849,
     "label": "Year 849",
     "precision": "year",
     "confidence": "stated",
     "note": "[Wikipedia] In the year 849, Jean returns home after two years in training. [AoT Wiki, Timeline/Anime] 849: … Garrison Commander Dot Pyxis hosts a cook-off. {{ref|o = 2}}",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=List_of_Attack_on_Titan_episodes&oldid=1372217757"
     ]
    },
    "rel": {
     "date": "2014-04-09",
     "end": null,
     "src": "List of Attack on Titan episodes",
     "note": "Wikipedia: A second OAD was released on April 9, 2014, bundled with the 13th volume of the series"
    }
   },
   {
    "key": "oad3",
    "rank": 4,
    "label": "Distress",
    "iu": {
     "y": 848,
     "label": "Year 848",
     "precision": "year",
     "confidence": "stated",
     "note": "[Wikipedia] In the year 848, the recruits are split into two groups for a wilderness exercise … [AoT Wiki, Timeline/Anime] 848: During a wilderness training exercise, Christa is nearly captured by bandits. {{ref|o = 3}}",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=List_of_Attack_on_Titan_episodes&oldid=1372217757"
     ]
    },
    "rel": {
     "date": "2014-08-08",
     "end": null,
     "src": "List of Attack on Titan episodes",
     "note": "Wikipedia: The third OAD, \"Distress,\" about a 104th Training Corps wilderness exercise, was released on August 8, 2014, bundled with the 14th volume of the series."
    }
   }
  ]
 },
 {
  "id": "attack-on-titan-no-regrets-oad",
  "title": "Attack on Titan: No Regrets",
  "type": "special",
  "wiki": "Attack on Titan: No Regrets",
  "continuity": "aot-anime",
  "studio": "wit-studio",
  "platform": "home-media",
  "chars": [],
  "notes": "Placed in the anime continuity because the AoT Wiki's anime timeline cites these OADs (o = 4, 5) as anime events.",
  "links": [
   {
    "to": "attack-on-titan-no-regrets-manga",
    "kind": "adapts",
    "note": ""
   },
   {
    "to": "attack-on-titan-anime",
    "kind": "spinoff",
    "note": "prequel about Levi"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 2,
    "label": "OAD (2 episodes)",
    "episodes": 2,
    "iu": {
     "y": 844,
     "label": "Year 844",
     "precision": "year",
     "confidence": "stated",
     "note": "[AoT Wiki, Timeline/Anime] 844: Nicholas Lovof tasks Levi, Furlan Church, and Isabel Magnolia to find incriminating files … Erwin Smith encounters Levi in the Underground and offers to pardon his crimes if he joins the Scout Regiment. {{ref|o = 4}} … Erwin convinces Levi to fight for the Scout Regiment after Levi nearly takes Erwin's life. {{ref|o = 5}}",
     "src": [
      "https://attackontitan.fandom.com/wiki/Timeline/Anime?oldid=351275"
     ]
    },
    "rel": {
     "date": "2014-12-09",
     "end": "2015-04-09",
     "src": "Attack on Titan: No Regrets",
     "note": "Wikipedia: The first episode was included with the 15th volume of Attack on Titan on December 9, 2014, and the second episode was included with the 16th volume on April 9, 2015."
    }
   }
  ]
 },
 {
  "id": "attack-on-titan-lost-girls-oad",
  "title": "Attack on Titan: Lost Girls",
  "type": "special",
  "wiki": "Attack on Titan: Lost Girls",
  "continuity": "aot-anime",
  "studio": "wit-studio",
  "platform": "home-media",
  "chars": [],
  "notes": "Placed in the anime continuity because the AoT Wiki's anime timeline cites these OADs (o = 6-8).",
  "links": [
   {
    "to": "attack-on-titan-lost-girls-novel",
    "kind": "adapts",
    "note": ""
   },
   {
    "to": "attack-on-titan-anime",
    "kind": "spinoff",
    "note": "side stories about Annie and Mikasa"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 7,
    "label": "OAD (3 episodes)",
    "episodes": 3,
    "iu": {
     "y": 850,
     "label": "Year 850",
     "precision": "year",
     "confidence": "inferred",
     "note": "[AoT Wiki, Timeline/Anime] On the day before the 57th Exterior Scouting Mission, Annie distracts herself from her anxiety by searching for Carly Stratmann … The wiki places Wall Sina, Goodbye (episodes 1-2) inside its Year 850 section, the day before the 57th expedition. Episode 3, Lost in the cruel world, is Mikasa imagining an alternate life and is not dated separately.",
     "src": [
      "https://attackontitan.fandom.com/wiki/Timeline/Anime?oldid=351275"
     ]
    },
    "rel": {
     "date": "2017-12-08",
     "end": "2018-08-09",
     "src": "Attack on Titan: Lost Girls",
     "note": "Wikipedia: A three-part original animation DVD adaptation was released on December 8, 2017, April 9, 2018, and August 9, 2018, with the 24th, 25th, and 26th limited edition volumes of the original manga, respectively."
    }
   }
  ]
 },
 {
  "id": "attack-on-titan-the-last-attack",
  "title": "Attack on Titan: The Last Attack",
  "type": "animated-film",
  "wiki": "Attack on Titan (TV series)",
  "continuity": "aot-anime",
  "studio": "mappa",
  "platform": "theatrical",
  "chars": [],
  "notes": "No article of its own; the redirect \"Attack on Titan: The Last Attack\" leads to the TV series article.",
  "links": [
   {
    "to": "attack-on-titan-anime",
    "kind": "continues",
    "note": "compiles the two Final Chapters specials"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 15,
    "label": "Film",
    "iu": {
     "y": 854,
     "y2": 857,
     "label": "Year 854; epilogue Year 857",
     "precision": "range",
     "confidence": "inferred",
     "note": "Compilation of The Final Chapters specials (episodes 88-94), so it takes their years: 854 (Battle of Heaven and Earth) and the stated 857 epilogue. The post-credits scene is from the alternate-universe Attack on School Castes and has no year.",
     "src": [
      "https://attackontitan.fandom.com/wiki/Timeline/Anime?oldid=351275"
     ]
    },
    "rel": {
     "date": "2024-11-08",
     "end": null,
     "src": "Attack on Titan (TV series)",
     "note": "Wikipedia: A fifth and final compilation film, covering the finale of the anime series and titled Attack on Titan: The Last Attack, was released on November 8, 2024; it features a new post-credits scene based on the last chapter of the alternative-universe short manga Attack on School Castes"
    }
   }
  ]
 },
 {
  "id": "attack-on-titan-before-the-fall-novels",
  "title": "Attack on Titan: Before the Fall",
  "type": "novel",
  "wiki": "Attack on Titan: Before the Fall",
  "continuity": "aot-btf-novels",
  "studio": "ryo-suzukaze",
  "platform": "print-paperback",
  "chars": [],
  "notes": "Release dates from the volume list. The franchise article says the series \"began on April 1, 2011\", which conflicts with the volume list (December 2, 2011) and the infobox; the volume list is used. Volume titles from the article: \"first volume is named Attack on Titan: Before the Fall, second volume is Marching Giants and the third volume is Kuklo Unbound\".",
  "links": [
   {
    "to": "attack-on-titan-manga",
    "kind": "references",
    "note": "prequel set about 70 years before the main story"
   }
  ],
  "units": [
   {
    "key": "novel-1",
    "rank": 16,
    "label": "Before the Fall",
    "iu": {
     "y": 778,
     "label": "Year 778",
     "precision": "year",
     "confidence": "stated",
     "note": "[AoT Wiki, Timeline/Spinoffs] 778: Attack on Titan: Before the Fall 1 / Gate to Shingashina is opened. Mammon kills over 5000 civilians. Kuklo is born.",
     "src": [
      "https://attackontitan.fandom.com/wiki/Timeline/Spinoffs?oldid=322901"
     ]
    },
    "rel": {
     "date": "2011-12-02",
     "end": null,
     "src": "Attack on Titan: Before the Fall",
     "note": "Wikipedia: {{Graphic novel list | VolumeNumber = 1 | RelDate = December 2, 2011"
    }
   },
   {
    "key": "novel-2",
    "rank": 17,
    "label": "Marching Giants",
    "iu": {
     "label": "between novels 1 and 3",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No source dates volume 2. Its story follows Kuklo, born in 778 (stated); the wiki dates his purchase by Dario Inocencio to 791 and the third volume to 793.",
     "src": [
      "https://attackontitan.fandom.com/wiki/Timeline/Spinoffs?oldid=322901"
     ]
    },
    "rel": {
     "date": "2012-03-30",
     "end": null,
     "src": "Attack on Titan: Before the Fall",
     "note": "Wikipedia: {{Graphic novel list | VolumeNumber = 2 | RelDate = March 30, 2012"
    }
   },
   {
    "key": "novel-3",
    "rank": 18,
    "label": "Kuklo Unbound",
    "iu": {
     "y": 793,
     "label": "Year 793",
     "precision": "year",
     "confidence": "stated",
     "note": "[AoT Wiki, Timeline/Spinoffs] 793: Attack on Titan: Kuklo Unbound",
     "src": [
      "https://attackontitan.fandom.com/wiki/Timeline/Spinoffs?oldid=322901"
     ]
    },
    "rel": {
     "date": "2012-06-29",
     "end": null,
     "src": "Attack on Titan: Before the Fall",
     "note": "Wikipedia: {{Graphic novel list | VolumeNumber = 3 | RelDate = June 29, 2012"
    }
   }
  ]
 },
 {
  "id": "attack-on-titan-before-the-fall-manga",
  "title": "Attack on Titan: Before the Fall",
  "type": "comic",
  "wiki": "Attack on Titan: Before the Fall",
  "continuity": "aot-btf-manga",
  "studio": "ryo-suzukaze",
  "platform": "print-magazine-serial",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "attack-on-titan-before-the-fall-novels",
    "kind": "adapts",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 19,
    "label": "Manga (64 chapters, 17 volumes)",
    "iu": {
     "y": 778,
     "y2": 793,
     "label": "Year 778 to about Year 793",
     "precision": "range",
     "confidence": "inferred",
     "note": "[AoT Wiki, Timeline/Spinoffs] 778: … Kuklo is born. {{ref|bf = 1|p = 48-51}} … 791: Kuklo is purchased from a freak show in Mitras by the nobleman Dario Inocencio. {{ref|bf = 2|p = 4 - 11}} … 793: Attack on Titan: Kuklo Unbound Start 778 is cited to manga chapter 1 by the wiki. The end is inferred: the wiki dates the Kuklo Unbound story (the novel this manga adapts) to 793; no source dates the manga's last chapters.",
     "src": [
      "https://attackontitan.fandom.com/wiki/Timeline/Spinoffs?oldid=322901"
     ]
    },
    "rel": {
     "date": "2013-08-26",
     "end": "2019-03-26",
     "src": "Attack on Titan: Before the Fall",
     "note": "Wikipedia: A manga adaptation, written by Suzukaze and illustrated by Satoshi Shiki, was published in Kodansha's Monthly Shōnen Sirius magazine from August 26, 2013 to March 26, 2019, and was collected in seventeen volumes."
    }
   }
  ]
 },
 {
  "id": "attack-on-titan-no-regrets-manga",
  "title": "Attack on Titan: No Regrets",
  "type": "comic",
  "wiki": "Attack on Titan: No Regrets",
  "continuity": "aot-no-regrets-manga",
  "studio": "gun-snark",
  "platform": "print-magazine-serial",
  "chars": [],
  "notes": "Based on the Nitroplus visual novel A Choice with No Regrets (2013), which is not listed as its own title.",
  "links": [
   {
    "to": "attack-on-titan-manga",
    "kind": "references",
    "note": "prequel about Levi"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 20,
    "label": "Manga (8 chapters, 2 volumes)",
    "iu": {
     "y": 844,
     "label": "Year 844",
     "precision": "year",
     "confidence": "inferred",
     "note": "[AoT Wiki, Timeline/Spinoffs] 844: A Choice with No Regrets (Visual Novel) [AoT Wiki, Timeline] 844: Erwin Smith convinces Levi Ackerman to fight for the Survey Corps after Levi nearly takes Erwin's life. The wiki dates the visual novel this manga is based on (and the event it ends with) to 844; it does not cite the manga itself.",
     "src": [
      "https://attackontitan.fandom.com/wiki/Timeline/Spinoffs?oldid=322901"
     ]
    },
    "rel": {
     "date": "2013-09-28",
     "end": "2014-06-28",
     "src": "Attack on Titan: No Regrets",
     "note": "Wikipedia: A prologue chapter was published in the November 2013 issue of Kodansha's shojo manga magazine Aria on September 28, 2013. … The series ended in the August 2014 issue on June 28, 2014."
    }
   }
  ]
 },
 {
  "id": "attack-on-titan-lost-girls-novel",
  "title": "Attack on Titan: Lost Girls",
  "type": "novel",
  "wiki": "Attack on Titan: Lost Girls",
  "continuity": "aot-lost-girls-novel",
  "studio": "hiroshi-seko",
  "platform": "print-paperback",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "attack-on-titan-manga",
    "kind": "references",
    "note": "side stories about Mikasa and Annie"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 21,
    "label": "Novel",
    "iu": {
     "y": 850,
     "label": "Year 850",
     "precision": "year",
     "confidence": "inferred",
     "note": "[AoT Wiki, Timeline/Spinoffs] 850: Garrison Girl / Lost in the Cruel World / Wall Sina, Goodbye The wiki dates the two visual novels that became the first two stories to 850. The third story, \"Lost Girls\", covers the girls' training and the reconnaissance mission and is not dated separately.",
     "src": [
      "https://attackontitan.fandom.com/wiki/Timeline/Spinoffs?oldid=322901"
     ]
    },
    "rel": {
     "date": "2014-12-09",
     "end": null,
     "src": "Attack on Titan: Lost Girls",
     "note": "Wikipedia: A novel titled Attack on Titan: Lost Girls, written by Hiroshi Seko, was published on December 9, 2014."
    }
   }
  ]
 },
 {
  "id": "attack-on-titan-lost-girls-manga",
  "title": "Attack on Titan: Lost Girls",
  "type": "comic",
  "wiki": "Attack on Titan: Lost Girls",
  "continuity": "aot-lost-girls-manga",
  "studio": "ryo-suke-fuji",
  "platform": "print-magazine-serial",
  "chars": [],
  "notes": "",
  "links": [
   {
    "to": "attack-on-titan-lost-girls-novel",
    "kind": "adapts",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 22,
    "label": "Manga (2 volumes)",
    "iu": {
     "y": 850,
     "label": "Year 850",
     "precision": "year",
     "confidence": "inferred",
     "note": "[AoT Wiki, Timeline/Spinoffs] 850: … Lost in the Cruel World / Wall Sina, Goodbye Adapts the novel's stories, which the wiki dates to 850 (via the visual novels).",
     "src": [
      "https://attackontitan.fandom.com/wiki/Timeline/Spinoffs?oldid=322901"
     ]
    },
    "rel": {
     "date": "2015-08-09",
     "end": "2016-05-09",
     "src": "Attack on Titan: Lost Girls",
     "note": "Wikipedia: A manga adaptation by Ryōsuke Fuji began serialization in Kodansha's magazine Bessatsu Shōnen Magazine on August 9, 2015. The series ended in the June 2016 issue of the magazine on May 9, 2016."
    }
   }
  ]
 },
 {
  "id": "attack-on-titan-junior-high-manga",
  "title": "Attack on Titan: Junior High",
  "type": "comic",
  "wiki": "Attack on Titan: Junior High",
  "continuity": "aot-junior-high-manga",
  "studio": "saki-nakagawa",
  "platform": "print-magazine-serial",
  "chars": [],
  "notes": "Non-canon parody. The six-chapter sequel Attack on Titan: High School (2018) is not listed.",
  "links": [
   {
    "to": "attack-on-titan-manga",
    "kind": "references",
    "note": "parody"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 23,
    "label": "Manga (11 volumes)",
    "iu": {
     "label": "school year (no calendar)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Parody set during the characters' first year at Attack Junior High School; no in-world year.",
     "src": []
    },
    "rel": {
     "date": "2012-04-09",
     "end": "2016-07-09",
     "src": "Attack on Titan: Junior High",
     "note": "Wikipedia: | magazine = Bessatsu Shōnen Magazine | first = April 9, 2012 | last = July 9, 2016 | volumes = 11"
    }
   }
  ]
 },
 {
  "id": "attack-on-titan-junior-high-anime",
  "title": "Attack on Titan: Junior High",
  "type": "animated-series",
  "wiki": "Attack on Titan: Junior High",
  "continuity": "aot-junior-high-anime",
  "studio": "production-ig",
  "platform": "mbs",
  "chars": [],
  "notes": "Non-canon parody.",
  "links": [
   {
    "to": "attack-on-titan-junior-high-manga",
    "kind": "adapts",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 24,
    "label": "Season 1",
    "episodes": 12,
    "iu": {
     "label": "school year (no calendar)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Parody; no in-world year.",
     "src": []
    },
    "rel": {
     "date": "2015-10-04",
     "end": "2015-12-20",
     "src": "Attack on Titan: Junior High",
     "note": "Wikipedia: | studio = Production I.G | first = October 4, 2015 | last = December 20, 2015 | episodes = 12"
    }
   }
  ]
 },
 {
  "id": "attack-on-titan-counter-rockets",
  "title": "Attack on Titan: Counter Rockets",
  "type": "series",
  "wiki": "Attack on Titan: Counter Rockets",
  "continuity": "aot-live-action",
  "studio": "toho",
  "platform": "dtv",
  "chars": [],
  "notes": "dTV is NTT Docomo's streaming service (now Lemino).",
  "links": [
   {
    "to": "attack-on-titan-2015-film",
    "kind": "spinoff",
    "note": "prequel with the same cast"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 25,
    "label": "Miniseries",
    "episodes": 3,
    "iu": {
     "label": "before the film",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Prequel; no year given. \"It serves as a prequel to the 2015 live-action Attack on Titan film.\"",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Attack_on_Titan:_Counter_Rockets&oldid=1373469903"
     ]
    },
    "rel": {
     "date": "2015-08-15",
     "end": "2015-08-29",
     "src": "Attack on Titan: Counter Rockets",
     "note": "Wikipedia: | network = dTV | first_aired = {{Start date|2015|08|15}} | last_aired = {{End date|2015|08|29}}"
    }
   }
  ]
 },
 {
  "id": "attack-on-titan-2015-film",
  "title": "Attack on Titan",
  "type": "film",
  "wiki": "Attack on Titan (film)",
  "continuity": "aot-live-action",
  "studio": "toho-pictures",
  "platform": "theatrical",
  "chars": [],
  "notes": "Part 1 premiered at the Egyptian Theatre (Los Angeles) on 14 July 2015; the Japanese release is used.",
  "links": [
   {
    "to": "attack-on-titan-manga",
    "kind": "adapts",
    "note": "loose adaptation"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 26,
    "label": "Film (Part 1)",
    "iu": {
     "label": "\"present day\", two years after the Titan attack on Monzen",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No year. Plot: \"One hundred years ago, the Titans appeared … Two years later, Eren and Armin enter the Scout Regiment\".",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Attack_on_Titan_(film)&oldid=1387402797"
     ]
    },
    "rel": {
     "date": "2015-08-01",
     "end": null,
     "src": "Attack on Titan (film)",
     "note": "Wikipedia: The film is split into two parts, with the first part released in Japan on 1 August 2015 and the second part (subtitled End of the World) released on 19 September that year."
    }
   }
  ]
 },
 {
  "id": "attack-on-titan-end-of-the-world",
  "title": "Attack on Titan: End of the World",
  "type": "film",
  "wiki": "Attack on Titan (film)",
  "continuity": "aot-live-action",
  "studio": "toho-pictures",
  "platform": "theatrical",
  "chars": [],
  "notes": "Covered by the same article as Part 1 (\"Attack on Titan: End of the World\" redirects there).",
  "links": [
   {
    "to": "attack-on-titan-2015-film",
    "kind": "sequel",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 27,
    "label": "Film (Part 2)",
    "iu": {
     "label": "directly after Part 1",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No year; continues Part 1 directly (\"In the present, Eren is captured by Kubal\").",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Attack_on_Titan_(film)&oldid=1387402797"
     ]
    },
    "rel": {
     "date": "2015-09-19",
     "end": null,
     "src": "Attack on Titan (film)",
     "note": "Wikipedia: the second part (subtitled End of the World) released on 19 September that year."
    }
   }
  ]
 }
];

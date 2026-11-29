// The Office seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "the-office-uk",
  "title": "The Office (UK)",
  "type": "series",
  "wiki": "The Office (British TV series)",
  "continuity": "office-uk",
  "studio": "capital-united-nations-entertainment",
  "platform": "bbc-two",
  "chars": [],
  "notes": "Series count per Wikipedia: \"Two six-episode series were made, followed by a two-part Christmas special\" (14 episodes). Later UK-set follow-ups (The Return of Brent 2013, David Brent: Life on the Road 2016) are not included here. The US adaptation is a separate continuity.",
  "units": [
   {
    "key": "s1",
    "rank": 1,
    "label": "Series 1",
    "season": 1,
    "episodes": 6,
    "iu": {
     "label": "Undated (series 1)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Wikipedia (The Office British TV series; List of episodes) gives no in-universe year for series 1: it only describes \"the day-to-day lives of office employees in the Slough branch of the fictional Wernham Hogg paper company\".",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=The_Office_%28British_TV_series%29&oldid=1387296431"
     ]
    },
    "rel": {
     "date": "2001-07-09",
     "end": "2001-08-20",
     "src": "The Office (British TV series)",
     "note": "Wikipedia: start1 = {{Start date|2001|07|09|df=y}}; end1 = {{End date|2001|08|20|df=y}} | \"the first aired from July to August 2001\"; \"Two six-episode series were made\" (series article)"
    }
   },
   {
    "key": "s2",
    "rank": 2,
    "label": "Series 2",
    "season": 2,
    "episodes": 6,
    "iu": {
     "label": "Undated (series 2)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No in-universe year found for series 2 (Wikipedia). Follows series 1 directly.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=The_Office_%28British_TV_series%29&oldid=1387296431"
     ]
    },
    "rel": {
     "date": "2002-09-30",
     "end": "2002-11-04",
     "src": "The Office (British TV series)",
     "note": "Wikipedia: start2 = {{Start date|2002|09|30|df=y}}; end2 = {{End date|2002|11|04|df=y}} | \"the second from September to November 2002\""
    }
   },
   {
    "key": "s3",
    "rank": 3,
    "label": "Christmas specials",
    "season": 3,
    "episodes": 2,
    "iu": {
     "label": "Three years after the original documentary",
     "precision": "relative",
     "confidence": "inferred",
     "note": "The Office Christmas specials (Wikipedia): \"Three years after the filming of the original documentary, its makers revisit the office to see what the staff members are doing now.\" No calendar year is stated for the original documentary, so the specials stay relative.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=The_Office_Christmas_specials&oldid=1354495688"
     ]
    },
    "rel": {
     "date": "2003-12-26",
     "end": "2003-12-27",
     "src": "The Office (British TV series)",
     "note": "Wikipedia: A two-part Christmas special aired on 26 and 27 December 2003. (start 2003|12|26, end 2003|12|27 in the overview table)"
    }
   }
  ]
 },
 {
  "id": "the-office-us",
  "title": "The Office (US)",
  "type": "series",
  "wiki": "The Office (American TV series)",
  "continuity": "office-us",
  "studio": "deedle-dee-productions",
  "platform": "nbc",
  "chars": [],
  "notes": "Episode counts are the Wikipedia season-infobox counts (201 in total; the season articles count \"super-sized\" and hour-long episodes as extra half-hours of material in some seasons). In-universe years come only from the fan Timeline page, derived from the episodes; Wikipedia states none.",
  "links": [
   {
    "to": "the-office-uk",
    "kind": "adapts",
    "note": "American adaptation of the BBC series; separate continuity"
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 4,
    "label": "Season 1",
    "season": 1,
    "episodes": 6,
    "iu": {
     "y": 2005,
     "y2": 2005,
     "label": "Spring 2005",
     "precision": "year",
     "confidence": "inferred",
     "note": "Spring: The documentary crew arrives at the office. Ryan Howard is hired at the Scranton branch as a temporary employee. [Pilot]; May: Michael challenges the warehouse workers to a basketball game [Basketball]. The Office Wiki (Timeline of The Office, a fan wiki). Derived from the dated entries under each season heading (episode names in square brackets are the wiki's own citations); quotes are lightly trimmed. Wiki timeline section \"Season 1\" lists only 2005 (Spring to May). Year(s) are the wiki's, not a statement in the show or on Wikipedia.",
     "src": [
      "https://theoffice.fandom.com/wiki/Timeline_of_The_Office?oldid=125435"
     ]
    },
    "rel": {
     "date": "2005-03-24",
     "end": "2005-04-26",
     "src": "The Office (American TV series)",
     "note": "Wikipedia: infobox first_aired = {{Start date|2005|3|24}}; last_aired = {{End date|2005|4|26}}; num_episodes = 6 | The first season of the American television comedy The Office premiered in the United States on NBC on March 24, 2005, concluded on April 26, 2005, and consists of six episodes. The Office is an American adaptation of the British TV series, and is presented in a mockumentary format, portraying t"
    }
   },
   {
    "key": "s2",
    "rank": 5,
    "label": "Season 2",
    "season": 2,
    "episodes": 22,
    "iu": {
     "y": 2005,
     "y2": 2006,
     "label": "Autumn 2005 to May 2006",
     "precision": "range",
     "confidence": "inferred",
     "note": "2005 - September: Ryan accidentally sets a cheese pita on fire in the kitchen [The Fire]; 2006 - May: Jim and Pam share a kiss ... Jim is offered and accepts a promotion at the Stamford branch [Casino Night]. The Office Wiki (Timeline of The Office, a fan wiki). Derived from the dated entries under each season heading (episode names in square brackets are the wiki's own citations); quotes are lightly trimmed. Wiki timeline section \"Season 2\" runs from the 8th Dundies (2005) to May 2006. Year(s) are the wiki's, not a statement in the show or on Wikipedia.",
     "src": [
      "https://theoffice.fandom.com/wiki/Timeline_of_The_Office?oldid=125435"
     ]
    },
    "rel": {
     "date": "2005-09-20",
     "end": "2006-05-11",
     "src": "The Office (American TV series)",
     "note": "Wikipedia: infobox first_aired = {{Start date|2005|9|20}}; last_aired = {{End date|2006|5|11}}; num_episodes = 22 | The second season of the American situation comedy television series, The Office, premiered in the United States on NBC on September 20, 2005, and ended on May 11, 2006. The season had 22 episodes, including its first 40-minute \"super-sized\" episode. The Office is an American adaptation of the "
    }
   },
   {
    "key": "s3",
    "rank": 6,
    "label": "Season 3",
    "season": 3,
    "episodes": 25,
    "iu": {
     "y": 2006,
     "y2": 2007,
     "label": "Summer 2006 to May 2007",
     "precision": "range",
     "confidence": "inferred",
     "note": "2006 - Summer: Pam calls off her wedding with Roy. Jim transfers to Stamford [Gay Witch Hunt]; 2007 - May: David Wallace recruits Michael for Jan's job [Beach Games]; Jim and Pam begin dating secretly [The Job]. The Office Wiki (Timeline of The Office, a fan wiki). Derived from the dated entries under each season heading (episode names in square brackets are the wiki's own citations); quotes are lightly trimmed. Wiki timeline section \"Season 3\" runs from Summer 2006 to May 2007. Year(s) are the wiki's, not a statement in the show or on Wikipedia.",
     "src": [
      "https://theoffice.fandom.com/wiki/Timeline_of_The_Office?oldid=125435"
     ]
    },
    "rel": {
     "date": "2006-09-21",
     "end": "2007-05-17",
     "src": "The Office (American TV series)",
     "note": "Wikipedia: infobox first_aired = {{Start date|2006|9|21}}; last_aired = {{End date|2007|5|17}}; num_episodes = 25 | The third season of the American sitcom The Office premiered in the United States on NBC on September 21, 2006, and concluded on May 17, 2007. The season had a total of 25 half-hours of material, divided into 16 half-hour episodes, five 40-minute \"super-sized\" episodes, and two one-hour episode"
    }
   },
   {
    "key": "s4",
    "rank": 7,
    "label": "Season 4",
    "season": 4,
    "episodes": 19,
    "iu": {
     "y": 2007,
     "y2": 2008,
     "label": "September 2007 to spring 2008",
     "precision": "range",
     "confidence": "inferred",
     "note": "2007 - September: Jim and Pam go public with their relationship [Dunder Mifflin Infinity]; 2008 - April: Dunder Mifflin Infinity is in trouble [Night Out]. The Office Wiki (Timeline of The Office, a fan wiki). Derived from the dated entries under each season heading (episode names in square brackets are the wiki's own citations); quotes are lightly trimmed. Wiki timeline section \"Season 4\" runs from September 2007 to April 2008. Year(s) are the wiki's, not a statement in the show or on Wikipedia.",
     "src": [
      "https://theoffice.fandom.com/wiki/Timeline_of_The_Office?oldid=125435"
     ]
    },
    "rel": {
     "date": "2007-09-27",
     "end": "2008-05-15",
     "src": "The Office (American TV series)",
     "note": "Wikipedia: infobox first_aired = {{Start date|2007|9|27}}; last_aired = {{End date|2008|5|15}}; num_episodes = 19 | The fourth season of the American television comedy The Office premiered in the United States on NBC on September 27, 2007, and concluded on May 15, 2008. The season consisted of 9 half-hour episodes, and 5 hour-long episodes to comprise the 19 total episodes of material created. The Office is "
    }
   },
   {
    "key": "s5",
    "rank": 8,
    "label": "Season 5",
    "season": 5,
    "episodes": 28,
    "iu": {
     "y": 2008,
     "y2": 2009,
     "label": "Summer 2008 to summer 2009",
     "precision": "range",
     "confidence": "inferred",
     "note": "2008 - July: Pam leaves for art school ... August: Jim proposes to Pam [Weight Loss]; 2009 - May: Pam finds out she is pregnant after a volleyball injury at the company picnic [Company Picnic]. The Office Wiki (Timeline of The Office, a fan wiki). Derived from the dated entries under each season heading (episode names in square brackets are the wiki's own citations); quotes are lightly trimmed. Wiki timeline section \"Season 5\" runs from May 2008 to summer 2009. Year(s) are the wiki's, not a statement in the show or on Wikipedia.",
     "src": [
      "https://theoffice.fandom.com/wiki/Timeline_of_The_Office?oldid=125435"
     ]
    },
    "rel": {
     "date": "2008-09-25",
     "end": "2009-05-14",
     "src": "The Office (American TV series)",
     "note": "Wikipedia: infobox first_aired = {{Start date|2008|9|25}}; last_aired = {{End date|2009|5|14}}; num_episodes = 28 | The fifth season of the American television comedy The Office premiered in the United States in the 2008–2009 television season on NBC on September 25, 2008 and concluded on May 14, 2009. The fifth season consisted of 28 half-hours of material, divided into 24 half-hour episodes and two hour-lo"
    }
   },
   {
    "key": "s6",
    "rank": 9,
    "label": "Season 6",
    "season": 6,
    "episodes": 26,
    "iu": {
     "y": 2009,
     "y2": 2010,
     "label": "September 2009 to spring 2010",
     "precision": "range",
     "confidence": "inferred",
     "note": "2009 - September: Most of the Scranton office discovers that Pam is pregnant [Gossip]; 2010 - March: Pam gives birth to Cecelia Halpert and goes on maternity leave [The Delivery]. The Office Wiki (Timeline of The Office, a fan wiki). Derived from the dated entries under each season heading (episode names in square brackets are the wiki's own citations); quotes are lightly trimmed. Wiki timeline section \"Season 6\" runs from September 2009 to April 2010. Year(s) are the wiki's, not a statement in the show or on Wikipedia.",
     "src": [
      "https://theoffice.fandom.com/wiki/Timeline_of_The_Office?oldid=125435"
     ]
    },
    "rel": {
     "date": "2009-09-17",
     "end": "2010-05-20",
     "src": "The Office (American TV series)",
     "note": "Wikipedia: infobox first_aired = {{Start date|2009|9|17}}; last_aired = {{End date|2010|5|20}}; num_episodes = 26 | The sixth season of the American television comedy The Office premiered in the United States on NBC on September 17, 2009, and concluded on May 20, 2010. The season consisted of 22 half-hour episodes, and 2 hour-long episodes to comprise the 26 total episodes of material created. The Office is "
    }
   },
   {
    "key": "s7",
    "rank": 10,
    "label": "Season 7",
    "season": 7,
    "episodes": 26,
    "iu": {
     "y": 2010,
     "y2": 2011,
     "label": "Summer 2010 to spring 2011",
     "precision": "range",
     "confidence": "inferred",
     "note": "2010 - Summer: Michael hires his nephew [Nepotism]; 2011 - February: Michael Scott becomes engaged to Holly Flax and moves to Boulder, Colorado [Goodbye, Michael]. The Office Wiki (Timeline of The Office, a fan wiki). Derived from the dated entries under each season heading (episode names in square brackets are the wiki's own citations); quotes are lightly trimmed. Wiki timeline section \"Season 7\" runs from Summer 2010 to spring 2011. Year(s) are the wiki's, not a statement in the show or on Wikipedia.",
     "src": [
      "https://theoffice.fandom.com/wiki/Timeline_of_The_Office?oldid=125435"
     ]
    },
    "rel": {
     "date": "2010-09-23",
     "end": "2011-05-19",
     "src": "The Office (American TV series)",
     "note": "Wikipedia: infobox first_aired = {{Start date|2010|9|23}}; last_aired = {{End date|2011|5|19}}; num_episodes = 26 | The seventh season of the American television comedy The Office premiered on September 23, 2010, and concluded on May 19, 2011, on NBC. The season consisted of 26 half-hours of material, divided into 22 half-hour episodes and two hour-long episodes. The seventh season aired on Thursdays at 9:00"
    }
   },
   {
    "key": "s8",
    "rank": 11,
    "label": "Season 8",
    "season": 8,
    "episodes": 24,
    "iu": {
     "y": 2011,
     "y2": 2012,
     "label": "August 2011 to spring 2012",
     "precision": "range",
     "confidence": "inferred",
     "note": "2011 - August: The warehouse crew of the Scranton Branch win the lottery and quit [Lotto]; 2012 - Spring: Robert California accidentally closes the Binghamton branch [Turf War]. The Office Wiki (Timeline of The Office, a fan wiki). Derived from the dated entries under each season heading (episode names in square brackets are the wiki's own citations); quotes are lightly trimmed. Wiki timeline section \"Season 8\" runs from August 2011 to spring 2012. Year(s) are the wiki's, not a statement in the show or on Wikipedia.",
     "src": [
      "https://theoffice.fandom.com/wiki/Timeline_of_The_Office?oldid=125435"
     ]
    },
    "rel": {
     "date": "2011-09-22",
     "end": "2012-05-10",
     "src": "The Office (American TV series)",
     "note": "Wikipedia: infobox first_aired = {{Start date|2011|9|22}}; last_aired = {{End date|2012|5|10}}; num_episodes = 24 | The eighth season of the American television comedy The Office commenced airing on NBC in the United States on September 22, 2011, and concluded on May 10, 2012, consisting of 24 episodes. The series is an American adaptation of the British comedy series of the same name, and is presented in a "
    }
   },
   {
    "key": "s9",
    "rank": 12,
    "label": "Season 9",
    "season": 9,
    "episodes": 25,
    "iu": {
     "y": 2012,
     "y2": 2013,
     "label": "Summer 2012 to May 2013",
     "precision": "range",
     "confidence": "inferred",
     "note": "2012 - Summer: Kelly Kapoor quits and moves to Ohio, Ryan follows her [New Guys]; 2013 - May: ... The documentary crew conclude their 8-year filming period with Dunder Mifflin and premieres The Office: An American Workplace on PBS [A.A.R.M.]. The Office Wiki (Timeline of The Office, a fan wiki). Derived from the dated entries under each season heading (episode names in square brackets are the wiki's own citations); quotes are lightly trimmed. Wiki timeline section \"Season 9\" runs from Summer 2012 to May 2013; the same page also lists Dwight and Angela marrying on June 14, 2014, after the season. Year(s) are the wiki's, not a statement in the show or on Wikipedia.",
     "src": [
      "https://theoffice.fandom.com/wiki/Timeline_of_The_Office?oldid=125435"
     ]
    },
    "rel": {
     "date": "2012-09-20",
     "end": "2013-05-16",
     "src": "The Office (American TV series)",
     "note": "Wikipedia: infobox first_aired = {{Start date|2012|9|20}}; last_aired = {{End date|2013|5|16}}; num_episodes = 25 | The ninth and final season of the American television comedy The Office premiered on NBC on September 20, 2012, and concluded on May 16, 2013, consisting of 25 episodes. The Office is an American adaptation of the British comedy series, and is presented in a mockumentary format, portraying the "
    }
   }
  ]
 },
 {
  "id": "the-paper",
  "title": "The Paper",
  "type": "series",
  "wiki": "The Paper (2025 TV series)",
  "continuity": "office-us",
  "studio": "deedle-dee-productions",
  "platform": "peacock",
  "chars": [],
  "notes": "Whether all episodes of a season dropped on one day is not stated beyond the episode table; release_end repeats the premiere date for that reason.",
  "links": [
   {
    "to": "the-office-us",
    "kind": "spinoff",
    "note": "\"a follow-up to and spin-off of the American mockumentary series The Office\"; Oscar Martinez and Bob Vance reprise their roles"
   }
  ],
  "units": [
   {
    "key": "s1",
    "rank": 13,
    "label": "Season 1",
    "season": 1,
    "episodes": 10,
    "iu": {
     "label": "After 2019 (Toledo Truth Teller)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Wikipedia (The Paper, S1 E1 summary): \"Dunder Mifflin has gone out of business and its trademark was sold in 2019 to Enervate\". The Office Wiki timeline likewise has \"Dunder Mifflin is purchased in 2019 by the Toledo, Ohio based Enervate corporation\". No year is given for the show itself, so it stays relative (after 2019).",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=The_Paper_%282025_TV_series%29&oldid=1388232578"
     ]
    },
    "rel": {
     "date": "2025-09-04",
     "end": "2025-09-04",
     "src": "The Paper (2025 TV series)",
     "note": "Wikipedia: Series overview: released1 = {{Start date|2025|09|4}}; episodes1 = 10 | \"premiered on Peacock on September 4, 2025, with its ten-episode first season\" (the episode table lists every episode at this date)"
    }
   },
   {
    "key": "s2",
    "rank": 14,
    "label": "Season 2",
    "season": 2,
    "episodes": 10,
    "iu": {
     "label": "After season 1",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No in-universe year found; follows season 1.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=The_Paper_%282025_TV_series%29&oldid=1388232578"
     ]
    },
    "rel": {
     "date": "2026-09-09",
     "end": "2026-09-09",
     "src": "The Paper (2025 TV series)",
     "note": "Wikipedia: Series overview: released2 = {{Start date|2026|09|09}}; episodes2 = 10 | \"the series was renewed for a second season which premiered on September 9, 2026\" (the episode table lists every episode at this date)"
    }
   }
  ]
 }
];

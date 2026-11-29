// Steins;Gate seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "steins-gate-vn",
  "title": "Steins;Gate (visual novel)",
  "type": "video-game",
  "wiki": "Steins;Gate",
  "continuity": "sg-main",
  "studio": "5pb",
  "platform": "xbox-360",
  "chars": [],
  "notes": "The original game. The fan disc My Darling's Embrace and Variant Space Octet are non-canon; Linear Bounded Phenogram offers alternative stories \"that vary in terms of canon\"; Steins;Gate Elite (2018-19) and the 2026 RE:BOOT remake re-present the same story. None are included.",
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Game",
    "iu": {
     "y": 2010,
     "label": "Summer 2010",
     "precision": "year",
     "confidence": "stated",
     "note": "[Wikipedia] \"Steins;Gate is set in the summer of 2010, approximately one year after the events that took place in Chaos;Head, in Akihabara.\" \"On July 28, 2010, Okabe Rintaro and his friend Shiina Mayuri head towards the Radio Kaikan building\" [Wikipedia category] Video games set in 2010. Stated by Wikipedia. The story runs from July 28, 2010 (the first D-Mail day); the Steins Gate world line it reaches is the one the 2011 film follows.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Steins;Gate&oldid=1387236076"
     ]
    },
    "rel": {
     "date": "2009-10-15",
     "end": null,
     "src": "Steins;Gate",
     "note": "Wikipedia: Wikipedia: \"Steins;Gate was released in Japan for the Xbox 360 in October 2009 ... released in both limited and regular editions on October 15, 2009.\" Infobox (Xbox 360): JP October 15, 2009."
    }
   }
  ]
 },
 {
  "id": "steins-gate-anime",
  "title": "Steins;Gate (TV series)",
  "type": "animated-series",
  "wiki": "Steins;Gate (TV series)",
  "continuity": "sg-main",
  "studio": "white-fox",
  "platform": "tokyo-mx",
  "chars": [],
  "notes": "One 24-episode season plus the 23β alternate ending and an OVA (episode 25), which are not separate units.",
  "links": [
   {
    "to": "steins-gate-vn",
    "kind": "adapts",
    "note": "anime adaptation of the visual novel (same continuity)"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 2,
    "label": "Season 1 (24 episodes)",
    "episodes": 24,
    "iu": {
     "y": 2010,
     "label": "2010",
     "precision": "year",
     "confidence": "stated",
     "note": "[Wikipedia] \"The series aired for 24 episodes, from April to September 2011. It is set in 2010 and follows 18-year-old Rintaro Okabe\"; \"It is set in 2010 in Akihabara, Tokyo, and each segment takes place in a different 'worldline'\" [Wikipedia category] Television series set in 2010. Stated by Wikipedia. Episode 23β (aired 2015-12-02) is an alternate ending that leads into Steins;Gate 0 (Wikipedia, visual novel article); it is part of this unit, not a separate one.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Steins;Gate_(TV_series)&oldid=1388369361"
     ]
    },
    "rel": {
     "date": "2011-04-06",
     "end": "2011-09-14",
     "src": "Steins;Gate (TV series)",
     "note": "Wikipedia: Infobox: first_aired = April 6, 2011, last_aired = September 14, 2011, num_episodes = 24 (\"Twenty-four episodes, plus an alternative version of episode 23 titled 23β, plus one OVA\")."
    }
   }
  ]
 },
 {
  "id": "steins-gate-load-region",
  "title": "Steins;Gate: The Movie - Load Region of Déjà Vu",
  "type": "animated-film",
  "wiki": "Steins;Gate: The Movie − Load Region of Déjà Vu",
  "continuity": "sg-main",
  "studio": "white-fox",
  "platform": "theatrical",
  "chars": [],
  "notes": "Anime-original sequel to the 2011 series.",
  "links": [
   {
    "to": "steins-gate-anime",
    "kind": "sequel",
    "note": "anime-original film sequel, one year later"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 3,
    "label": "Film",
    "iu": {
     "y": 2011,
     "label": "August 2011",
     "precision": "year",
     "confidence": "stated",
     "note": "[Wikipedia] \"The film takes place in August 2011, one year after the events of the anime series.\" Stated by Wikipedia: August 2011, set on the Steins Gate world line.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Steins;Gate:_The_Movie_%E2%88%92_Load_Region_of_D%C3%A9j%C3%A0_Vu&oldid=1374848788"
     ]
    },
    "rel": {
     "date": "2013-04-20",
     "end": null,
     "src": "Steins;Gate: The Movie − Load Region of Déjà Vu",
     "note": "Wikipedia: Infobox: released = April 20, 2013. \"The film premiered in Japanese theaters on April 20, 2013.\""
    }
   }
  ]
 },
 {
  "id": "steins-gate-0-vn",
  "title": "Steins;Gate 0 (visual novel)",
  "type": "video-game",
  "wiki": "Steins;Gate 0",
  "continuity": "sg-zero",
  "studio": "5pb",
  "platform": "playstation-3",
  "chars": [],
  "notes": "Marketed as a \"true sequel\" to Steins;Gate (Steins;Gate Wiki); the fan wiki calls it an interquel. Spin-off manga and the Epigraph Trilogy light novels are not included.",
  "links": [
   {
    "to": "steins-gate-vn",
    "kind": "continues",
    "note": "interquel: begins at the end scene of Steins;Gate and ends by setting up its true-end world line; a different world line, so a link, not shared ordering"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 4,
    "label": "Game",
    "iu": {
     "y": 2010,
     "y2": 2011,
     "label": "2010-2011 (Beta world line)",
     "precision": "range",
     "confidence": "inferred",
     "note": "[Wikipedia] \"is set in the period of the 2009 game Steins;Gate\"; \"The game begins with a scene similar to Steins;Gate's ending, where Suzuha traveled to August 21, 2010 ... he accidentally kills Kurisu himself\"; \"Daru circumvented it by implanting 2011 memory data\". [Steins;Gate Wiki, S;G0 (anime), on the same story] ep. 3 \"Mayuri Shiina prepares for a Christmas party\"; ep. 6-7 \"New Years with a shrine visit and party\"; ep. 21 \"to return to 2011 with a time leap\". Inferred, not stated as a range anywhere: it begins at the August 21, 2010 end scene of Steins;Gate (Wikipedia), runs through the following winter (Christmas and New Year episodes in the fan wiki's anime summaries) and into 2011. Some endings reach 2025 and 2036 (time-travel sequences; the \"Milky-way Crossing\" ending is \"set in 2025\"); those are not counted here. Sources: https://en.wikipedia.org/w/index.php?title=Steins;Gate_0&oldid=1377208808 ; https://steins-gate.fandom.com/wiki/Steins;Gate_0_(anime)?oldid=41036",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Steins;Gate_0&oldid=1377208808"
     ]
    },
    "rel": {
     "date": "2015-12-10",
     "end": null,
     "src": "Steins;Gate 0",
     "note": "Wikipedia: Infobox (PS3, PS4, PS Vita): JP December 10, 2015. \"It was originally scheduled to be released in Japan on November 19, 2015, but was delayed and released on December 10, 2015.\""
    }
   }
  ]
 },
 {
  "id": "steins-gate-0-anime",
  "title": "Steins;Gate 0 (TV series)",
  "type": "animated-series",
  "wiki": "Steins;Gate 0 (TV series)",
  "continuity": "sg-zero",
  "studio": "white-fox",
  "platform": "tokyo-mx",
  "chars": [],
  "notes": "The final iteration of the Steins;Gate 0 story (Wikipedia). Alternate ending 23β of the 2011 anime (aired 2015) leads into this story.",
  "links": [
   {
    "to": "steins-gate-0-vn",
    "kind": "adapts",
    "note": "reconstructs the visual novel's routes into one story; the fan wiki says it takes place on separate world lines from the visual novel"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 5,
    "label": "Season 1 (23 episodes + OVA)",
    "episodes": 23,
    "iu": {
     "y": 2010,
     "y2": 2011,
     "label": "2010-2011 (Beta world line)",
     "precision": "range",
     "confidence": "inferred",
     "note": "[Wikipedia] \"Airing from April to September 2018, it is set in an alternative future where the university student Rintaro Okabe, traumatized after his experiences with time travel, meets the neuroscientists Maho Hiyajo and Alexis Leskinen\"; \"After several months have passed, Rintaro meets Maho Hiyajo and Alexis Leskinen\". [Steins;Gate Wiki] ep. 1 \"Six months have passed since Rintaro Okabe, unwilling to change the past, chose to stay in a timeline where Kurisu Makise ...\"; ep. 3 \"Christmas party\"; ep. 21 \"to return to 2011\". Inferred, not stated: the series follows the visual novel's story from the aftermath of July-August 2010 (the same period as Steins;Gate) through the winter into 2011, with no year written out in the Wikipedia article. The 23-episode run plus a Valentine's special OVA (2018-12-21) is one unit. Sources: https://en.wikipedia.org/w/index.php?title=Steins;Gate_0_(TV_series)&oldid=1373374833 ; https://steins-gate.fandom.com/wiki/Steins;Gate_0_(anime)?oldid=41036",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Steins;Gate_0_(TV_series)&oldid=1373374833"
     ]
    },
    "rel": {
     "date": "2018-04-12",
     "end": "2018-09-27",
     "src": "Steins;Gate 0 (TV series)",
     "note": "Wikipedia: Infobox: first = April 12, 2018, last = September 27, 2018, episodes = 23 + OVA. \"The 23-episode series aired in Japan between April 12 and September 27, 2018.\""
    }
   }
  ]
 }
];

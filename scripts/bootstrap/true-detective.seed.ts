// True Detective seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "true-detective",
  "title": "True Detective",
  "type": "series",
  "wiki": "True Detective",
  "continuity": "td-main",
  "studio": "hbo-entertainment",
  "platform": "hbo",
  "chars": [],
  "notes": "Infobox: 4 seasons, 30 episodes (8, 8, 8, 6), first aired 2014-01-12. Season 5 is in development (production set to begin 2027 per Wikipedia), so it has no release date and is excluded.",
  "units": [
   {
    "key": "s1",
    "rank": 2,
    "label": "Season 1",
    "season": 1,
    "episodes": 8,
    "iu": {
     "y": 1995,
     "y2": 2012,
     "label": "1995 - 2002, with 2012 interviews",
     "precision": "range",
     "confidence": "stated",
     "note": "Wikipedia (season 1): \"explores Cohle and Hart's recollection of their investigation of the murder of Dora Lange from 1995 to 2002. They must revisit the investigation ten years later\"; episode 1: \"On January 3, 1995 ... In May 2012, Marty and Rust are separately questioned\" The True Detective Wiki Timeline lists 1995, 2002, 2010 and 2012 for these characters.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=True_Detective_season_1&oldid=1388606923"
     ]
    },
    "rel": {
     "date": "2014-01-12",
     "end": "2014-03-09",
     "src": "True Detective",
     "note": "Wikipedia: {{Start date|2014|01|12}} first_aired; {{End date|2014|03|09}} last_aired; num_episodes = 8 (infobox of True Detective season 1)"
    }
   },
   {
    "key": "s2",
    "rank": 3,
    "label": "Season 2",
    "season": 2,
    "episodes": 8,
    "iu": {
     "label": "Year not stated (California)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No source read gives a year: the Wikipedia season page and the True Detective Wiki season page give only the setting (California) and \"Two months later\" jumps. Year left null. A 2014 setting was suggested to me but no fetched page says so and a web search found nothing. Needs a cited year before it can be placed.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=True_Detective_season_2&oldid=1388639984"
     ]
    },
    "rel": {
     "date": "2015-06-21",
     "end": "2015-08-09",
     "src": "True Detective",
     "note": "Wikipedia: {{Start date|2015|06|21}} first_aired; {{End date|2015|08|09}} last_aired; num_episodes = 8 (infobox of True Detective season 2)"
    }
   },
   {
    "key": "s3",
    "rank": 1,
    "label": "Season 3",
    "season": 3,
    "episodes": 8,
    "iu": {
     "y": 1980,
     "y2": 2015,
     "label": "1980, 1990 and 2015",
     "precision": "range",
     "confidence": "stated",
     "note": "Wikipedia (season 3, episode 1): \"The narrative alternates between three time periods: 1980, 1990, and 2015.\" The True Detective Wiki Timeline lists 1980, 1990 and 2015 for Hays and West.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=True_Detective_season_3&oldid=1382909589"
     ]
    },
    "rel": {
     "date": "2019-01-13",
     "end": "2019-02-24",
     "src": "True Detective",
     "note": "Wikipedia: {{Start date|2019|01|13}} first_aired; {{End date|2019|02|24}} last_aired; num_episodes = 8 (infobox of True Detective season 3)"
    }
   },
   {
    "key": "s4",
    "rank": 4,
    "label": "Season 4: Night Country",
    "season": 4,
    "episodes": 6,
    "iu": {
     "label": "Year not stated; begins 17 December",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No year found: Wikipedia says only that the season is \"set in the fictional town of Ennis, Alaska ... during polar night\"; The Cinemaholic (not a wiki, the only place found): \"no particular year is designated to the events in the show\" and \"the story begins on the seventeenth of December\". Year left null. A 2023/24 setting was suggested to me but nothing fetched states it.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=True_Detective_season_4&oldid=1388640281"
     ]
    },
    "rel": {
     "date": "2024-01-14",
     "end": "2024-02-18",
     "src": "True Detective",
     "note": "Wikipedia: {{Start date|2024|01|14}} first_aired; {{End date|2024|02|18}} last_aired; num_episodes = 6 (infobox of True Detective season 4)"
    }
   }
  ]
 }
];

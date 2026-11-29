// Cars seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "cars-1",
  "title": "Cars",
  "type": "film",
  "wiki": "Cars (film)",
  "continuity": "cars-main",
  "studio": "pixar-animation-studios",
  "platform": "theatrical",
  "chars": [],
  "notes": "The first film of the franchise.",
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Film",
    "iu": {
     "label": "in-universe date not stated",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No in-universe year in the source.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Cars_%28film%29&oldid=1388587888"
     ]
    },
    "rel": {
     "date": "2006-06-09",
     "end": null,
     "src": "Cars (film)",
     "note": "Wikipedia: premiered at Lowe's Motor Speedway in Concord, North Carolina, on May 26, 2006, and was theatrically released in the United States on June 9"
    }
   }
  ]
 },
 {
  "id": "cars-2",
  "title": "Cars 2",
  "type": "film",
  "wiki": "Cars 2",
  "continuity": "cars-main",
  "studio": "pixar-animation-studios",
  "platform": "theatrical",
  "chars": [],
  "notes": "Sequel to Cars.",
  "links": [
   {
    "to": "cars-1",
    "kind": "sequel",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 3,
    "label": "Film",
    "iu": {
     "label": "in-universe date not stated",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No in-universe year in the source.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Cars_2&oldid=1388464938"
     ]
    },
    "rel": {
     "date": "2011-06-24",
     "end": null,
     "src": "Cars 2",
     "note": "Wikipedia: premiered at the El Capitan Theatre in Los Angeles on June 18, 2011, and was released in the United States on June 24"
    }
   }
  ]
 },
 {
  "id": "cars-3",
  "title": "Cars 3",
  "type": "film",
  "wiki": "Cars 3",
  "continuity": "cars-main",
  "studio": "pixar-animation-studios",
  "platform": "theatrical",
  "chars": [],
  "notes": "Sequel to Cars 2.",
  "links": [
   {
    "to": "cars-2",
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
     "label": "in-universe date not stated",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No in-universe year in the source.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Cars_3&oldid=1385639936"
     ]
    },
    "rel": {
     "date": "2017-06-16",
     "end": null,
     "src": "Cars 3",
     "note": "Wikipedia: was released in theaters on June 16, 2017, in the United States"
    }
   }
  ]
 },
 {
  "id": "planes",
  "title": "Planes",
  "type": "animated-film",
  "wiki": "Planes (film)",
  "continuity": "cars-main",
  "studio": "disneytoon-studios",
  "platform": "theatrical",
  "chars": [],
  "notes": "Spin-off in the Cars world, kept in the Cars continuity. Placed after the Cars films by a judgement call; no source gives its placement.",
  "links": [
   {
    "to": "cars-1",
    "kind": "spinoff",
    "note": "spin-off of Pixar's Cars franchise, per the Planes article"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 7,
    "label": "Film",
    "iu": {
     "label": "in-universe date not stated",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Spin-off in the same world (franchise article); no in-universe year.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Planes_%28film%29&oldid=1388103562"
     ]
    },
    "rel": {
     "date": "2013-08-09",
     "end": null,
     "src": "Planes (film)",
     "note": "Wikipedia: premiered at EAA AirVenture Oshkosh on August 2, 2013, and was released theatrically on August 9, 2013."
    }
   }
  ]
 },
 {
  "id": "planes-fire-and-rescue",
  "title": "Planes: Fire & Rescue",
  "type": "animated-film",
  "wiki": "Planes: Fire & Rescue",
  "continuity": "cars-main",
  "studio": "studio-not-stated",
  "platform": "theatrical",
  "chars": [],
  "notes": "Sequel to Planes. Studio not checked.",
  "links": [
   {
    "to": "planes",
    "kind": "sequel",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 8,
    "label": "Film",
    "iu": {
     "label": "in-universe date not stated",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No in-universe year in the source.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Planes%3A_Fire_%26_Rescue&oldid=1387546005"
     ]
    },
    "rel": {
     "date": "2014-07-18",
     "end": null,
     "src": "Planes: Fire & Rescue",
     "note": "Wikipedia: premiered at the El Capitan Theatre in Los Angeles on July 15, 2014, and was theatrically released on July 18, 2014"
    }
   }
  ]
 },
 {
  "id": "cars-toons",
  "title": "Cars Toons",
  "type": "animated-series",
  "wiki": "Cars Toons",
  "continuity": "cars-main",
  "studio": "studio-not-stated",
  "platform": "disney-channel",
  "chars": [],
  "notes": "Two sub-series with different settings, kept as units of one title. Studio not checked. Canonical to the films per the article.",
  "links": [
   {
    "to": "cars-2",
    "kind": "references",
    "note": "shorts set between Cars 2 and Cars 3"
   },
   {
    "to": "cars-1",
    "kind": "references",
    "note": "canonical to the films; set between Cars and Cars 2 per the Mater's Tall Tales section"
   }
  ],
  "units": [
   {
    "key": "mater-tall-tales",
    "rank": 2,
    "label": "Mater's Tall Tales (2008-2012)",
    "iu": {
     "label": "presumably between Cars and Cars 2",
     "precision": "relative",
     "confidence": "inferred",
     "note": "The series presumably takes place between the events of Cars and Cars 2 (sometime after Mater and the Ghostlight) Wikipedia says 'presumably', so this is an inference, not a stated date. Its sub-series heading gives 2008-2012.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Cars_Toons&oldid=1386391645"
     ]
    },
    "rel": {
     "date": "2008-10-27",
     "end": null,
     "src": "Cars Toons",
     "note": "Wikipedia: The series premiered on October 27, 2008, with \"Rescue Squad Mater\" on Disney Channel, Toon Disney and ABC Family."
    }
   },
   {
    "key": "tales-radiator-springs",
    "rank": 4,
    "label": "Tales from Radiator Springs (2013-2014)",
    "iu": {
     "label": "between Cars 2 and Cars 3",
     "precision": "relative",
     "confidence": "inferred",
     "note": "the shorts are set between the events of Cars 2 and Cars 3. Set between Cars 2 and Cars 3 per the source. No exact premiere date is quoted for this sub-series.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Cars_Toons&oldid=1386391645"
     ]
    },
    "rel": {
     "date": "2014-05",
     "end": null,
     "src": "Cars Toons",
     "note": "Wikipedia: Section heading: Tales from Radiator Springs (2013-2014). The series ended on May 20, 2014, with \"The Radiator Springs 500\"."
    }
   }
  ]
 },
 {
  "id": "cars-on-the-road",
  "title": "Cars on the Road",
  "type": "animated-series",
  "wiki": "Cars on the Road",
  "continuity": "cars-main",
  "studio": "pixar-animation-studios",
  "platform": "disney",
  "chars": [],
  "notes": "Single season (9 episodes). Release end date not stated in the source, so left null.",
  "links": [
   {
    "to": "cars-3",
    "kind": "continues",
    "note": "some time after Cars 3"
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 6,
    "label": "Season 1",
    "episodes": 9,
    "iu": {
     "label": "after Cars 3",
     "precision": "relative",
     "confidence": "inferred",
     "note": "Some time after the events of Cars 3 (2017), Lightning McQueen & Mater embark on a cross-country road trip Source gives only a relative anchor.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Cars_on_the_Road&oldid=1387197444"
     ]
    },
    "rel": {
     "date": "2022-09-08",
     "end": null,
     "src": "Cars on the Road",
     "note": "Wikipedia: premiered on September 8, 2022, on Disney+, part of Disney+ Day and consists of nine episodes."
    }
   }
  ]
 }
];

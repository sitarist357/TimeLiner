// Steins;Gate: Two continuities (a judgement call; the sources support both readings, see DECISIONS). (1) sg-main: the visual novel, the 2011 anime and the film are one story 
// Generated from research (w7/research-steins-gate.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'steins-gate', name: "Steins;Gate", short_name: "Steins;Gate", order: 286, enabled: true,
  accent: { primary: '#F28C28', secondary: '#2B2D42' }, default_continuity: 'sg-main', data_dir: 'steins-gate', last_verified: null,
  description: "The Science Adventure time-travel thriller about Rintaro Okabe and the Future Gadget Lab: the 2009 visual novel, the 2011 anime and 2013 film, and the Steins;Gate 0 visual novel and anime on the Beta world line.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "sg-main",
  "universe": "steins-gate",
  "name": "Steins;Gate (visual novel, anime and film)",
  "short_name": "Steins;Gate",
  "order": 1,
  "kind": "shared",
  "calendar": {
   "kind": "gregorian"
  },
  "branches": [
   {
    "id": "main",
    "label": "Main",
    "marker": "dot",
    "description": "",
    "placeable": true,
    "parent": null,
    "diverges_at": null,
    "merges_into": null,
    "is_main": true
   }
  ],
  "grouping_schemes": [],
  "alt_orders": [],
  "description": "The 2009 visual novel, its 2011 anime adaptation and the 2013 anime-original film: the story of the summer of 2010 that ends on the Steins Gate world line, and its aftermath in August 2011. Wikipedia: \"[Wikipedia, anime] \"Steins;Gate is an adaptation of the visual novel of the same name. It is set in 2010 in Akihabara, Tokyo\"; [Wikipedia, film] \"It is a follow-up to the 2011 anime television series Steins;Gate ... The film takes place in August 2011, one year after the events of the anime series.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Steins;Gate_(TV_series)&oldid=1388369361",
   "https://en.wikipedia.org/w/index.php?title=Steins;Gate&oldid=1387236076",
   "https://en.wikipedia.org/w/index.php?title=Steins;Gate:_The_Movie_%E2%88%92_Load_Region_of_D%C3%A9j%C3%A0_Vu&oldid=1374848788"
  ],
  "notes": ""
 },
 {
  "id": "sg-zero",
  "universe": "steins-gate",
  "name": "Steins;Gate 0 (visual novel and anime, the Beta world line)",
  "short_name": "Steins;Gate 0",
  "order": 2,
  "kind": "shared",
  "calendar": {
   "kind": "gregorian"
  },
  "branches": [
   {
    "id": "main",
    "label": "Main",
    "marker": "dot",
    "description": "",
    "placeable": true,
    "parent": null,
    "diverges_at": null,
    "merges_into": null,
    "is_main": true
   }
  ],
  "grouping_schemes": [],
  "alt_orders": [],
  "description": "The 2015 visual novel and 2018 anime set on a world line where Okabe fails to save Kurisu. Wikipedia: \"[Wikipedia, Steins;Gate 0 anime] \"It takes place in an alternative world line from the original Steins;Gate where Rintaro Okabe fails to save Kurisu Makise and doesn't receive any guidance from his future self nor encouragement from Mayuri Shiina.\" [Wikipedia] \"The series is a final iteration of Rintaro Okabe's experiences in the beta world line after the iterations depicted in the Steins;Gate 0 v\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Steins;Gate_0_(TV_series)&oldid=1373374833",
   "https://en.wikipedia.org/w/index.php?title=Steins;Gate_0&oldid=1377208808",
   "https://steins-gate.fandom.com/wiki/Steins;Gate_0_(anime)?oldid=41036"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "5pb",
  "label": "5pb",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "white-fox",
  "label": "White Fox",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 }
];
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["sg-main","sg-zero"];

// Toy Story: Specials are placed in the films' timeline by their own articles: Toy Story of Terror! "is set after the events of Toy Story 3 and before Toy Story Toons"; That
// Generated from research (w7/research-toy-story.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'toy-story', name: "Toy Story", short_name: "Toy Story", order: 155, enabled: true,
  accent: { primary: '#2E86DE', secondary: '#F2C230' }, default_continuity: 'toy-story-main', data_dir: 'toy-story', last_verified: null,
  description: "Pixar's Toy Story films, the Toy Story Toons shorts and ABC specials, plus Lightyear as the in-universe film the characters watch.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "toy-story-main",
  "universe": "toy-story",
  "name": "Toy Story (films, Toons shorts and TV specials)",
  "short_name": "Toy Story",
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
  "description": "The theatrical films, the Toy Story Toons shorts and the ABC specials. The sources place the specials in the films' own timeline. Wikipedia: \"Toy Story of Terror! \"It is set after the events of Toy Story 3 and before Toy Story Toons.\" Toy Story That Time Forgot: \"taking place after the events Toy Story Toons and months before the events of Toy Story 4 (2019).\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Toy_Story_%28franchise%29&oldid=1387618277",
   "https://en.wikipedia.org/w/index.php?title=Toy_Story_of_Terror%21&oldid=1380747078",
   "https://en.wikipedia.org/w/index.php?title=Toy_Story_That_Time_Forgot&oldid=1380114267"
  ],
  "notes": ""
 },
 {
  "id": "toy-story-lightyear",
  "universe": "toy-story",
  "name": "Lightyear (in-universe film)",
  "short_name": "Lightyear",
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
  "description": "Lightyear is a film inside the Toy Story world. The source calls it a fiction within a fiction, so it is kept as its own continuity. Wikipedia: \"The concept of a human Buzz Lightyear, who exists in a fictional universe within a fictional universe, was first introduced in the 2000 direct-to-video film Buzz Lightyear of Star Command\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Lightyear_%28film%29&oldid=1387161201"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "pixar-animation-studios",
  "label": "Pixar Animation Studios",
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
export const SORT_BY_YEAR = ["toy-story-main","toy-story-lightyear"];

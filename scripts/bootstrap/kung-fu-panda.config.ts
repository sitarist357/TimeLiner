// Kung Fu Panda: One continuity. The sources place every TV series in the film timeline and do not say any of them is separate: Legends of Awesomeness is "set between the first 
// Generated from research (w7/research-kung-fu-panda.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'kung-fu-panda', name: "Kung Fu Panda", short_name: "Kung Fu Panda", order: 161, enabled: true,
  accent: { primary: '#D9782D', secondary: '#1F4E79' }, default_continuity: 'kfp-main', data_dir: 'kung-fu-panda', last_verified: null,
  description: "DreamWorks Animation films (2008-2024), the Legends of Awesomeness, The Paws of Destiny and The Dragon Knight series, and the shorts.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "kfp-main",
  "universe": "kung-fu-panda",
  "name": "Kung Fu Panda (films, TV series and shorts)",
  "short_name": "Kung Fu Panda",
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
  "description": "The four DreamWorks Animation films, the three TV series and the shorts, in one timeline. Wikipedia: \"Kung Fu Panda: The Dragon Knight \"serves as a bridge between the third and fourth films\"; The Paws of Destiny is \"set after the events of Kung Fu Panda 3 (2016) and before The Dragon Knight\"; Legends of Awesomeness is \"set between the first two films\".\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Kung_Fu_Panda_%28franchise%29&oldid=1388380188",
   "https://en.wikipedia.org/w/index.php?title=Kung_Fu_Panda%3A_Legends_of_Awesomeness&oldid=1388653511",
   "https://en.wikipedia.org/w/index.php?title=Kung_Fu_Panda%3A_The_Paws_of_Destiny&oldid=1387228793",
   "https://en.wikipedia.org/w/index.php?title=Kung_Fu_Panda%3A_The_Dragon_Knight&oldid=1387228779"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "dreamworks-animation",
  "label": "Dreamworks Animation",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 }
];
export const PLATFORMS: Platform[] = [
 {
  "id": "amazon-prime-video",
  "label": "Amazon Prime Video",
  "kind": "streaming",
  "note": ""
 },
 {
  "id": "companion-dvd",
  "label": "companion DVD",
  "kind": "home-media",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["kfp-main"];

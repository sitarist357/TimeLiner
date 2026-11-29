// The Exorcist: Five continuities. The TV series "ignores the film's various sequels and prequels" (TV article). Believer "does not acknowledge the events of the other four fil
// Generated from research (w7/research-the-exorcist.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'the-exorcist', name: "The Exorcist", short_name: "Exorcist", order: 168, enabled: true,
  accent: { primary: '#4A3F2F', secondary: '#D8C8A4' }, default_continuity: 'exorcist-classic', data_dir: 'the-exorcist', last_verified: null,
  description: "The Exorcist (1973), II, III, the TV series, Believer and the two prequel versions (Exorcist: The Beginning and Dominion).", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "exorcist-classic",
  "universe": "the-exorcist",
  "name": "The Exorcist (1973 film, II, III)",
  "short_name": "The Exorcist",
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
  "description": "The 1973 film with its direct sequels II and III. The article does not say III ignores II, so they are kept together. Wikipedia: \"It is the third installment in The Exorcist film series and a direct sequel to The Exorcist (1973).\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Exorcist_III&oldid=1387055264",
   "https://en.wikipedia.org/w/index.php?title=Exorcist_II:_The_Heretic&oldid=1385264542",
   "https://en.wikipedia.org/w/index.php?title=The_Exorcist_%28franchise%29&oldid=1388611561"
  ],
  "notes": ""
 },
 {
  "id": "exorcist-believer",
  "universe": "the-exorcist",
  "name": "The Exorcist: Believer (2023)",
  "short_name": "The Exorcist: Believer",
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
  "description": "Direct sequel to the 1973 film that ignores the other four films. Wikipedia: \"The film is a direct sequel to The Exorcist and the story does not acknowledge the events of the other four films in the franchise.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Exorcist:_Believer&oldid=1381916757"
  ],
  "notes": ""
 },
 {
  "id": "exorcist-tv",
  "universe": "the-exorcist",
  "name": "The Exorcist (TV series, 2016-2017)",
  "short_name": "The Exorcist",
  "order": 3,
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
  "description": "Continuation of the 1973 film that ignores its sequels and prequels. Wikipedia: \"the series serves as a direct sequel to the original 1973 film and ignores the film's various sequels and prequels\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Exorcist_%28TV_series%29&oldid=1387208345"
  ],
  "notes": ""
 },
 {
  "id": "exorcist-beginning",
  "universe": "the-exorcist",
  "name": "Exorcist: The Beginning (2004)",
  "short_name": "Exorcist: The Beginning",
  "order": 4,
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
  "description": "Prequel; one of two versions of the same prequel, kept apart from Dominion. Wikipedia: \"such that two versions were ultimately released\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Exorcist:_The_Beginning&oldid=1387886971",
   "https://en.wikipedia.org/w/index.php?title=The_Exorcist_%28franchise%29&oldid=1388611561"
  ],
  "notes": ""
 },
 {
  "id": "exorcist-dominion",
  "universe": "the-exorcist",
  "name": "Dominion: Prequel to the Exorcist (2005)",
  "short_name": "Dominion: Prequel to the Exorcist",
  "order": 5,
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
  "description": "Prequel; the other version of the prequel, kept apart from The Beginning. Wikipedia: \"such that two versions were ultimately released\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Dominion:_Prequel_to_the_Exorcist&oldid=1388589832",
   "https://en.wikipedia.org/w/index.php?title=The_Exorcist_%28franchise%29&oldid=1388611561"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "studio-not-stated",
  "label": "Studio Not Stated",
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
  "id": "television",
  "label": "television",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["exorcist-classic","exorcist-believer","exorcist-tv","exorcist-beginning","exorcist-dominion"];

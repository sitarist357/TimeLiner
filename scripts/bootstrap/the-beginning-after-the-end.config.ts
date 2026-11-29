// The Beginning After the End: Novel, webtoon and anime are kept as three continuities (adaptations of one story, never merged). Wikipedia: the novel "began serialization on Tapas in January 
// Generated from research (w7/research-the-beginning-after-the-end.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'the-beginning-after-the-end', name: "The Beginning After the End", short_name: "TBATE", order: 136, enabled: true,
  accent: { primary: '#1F3AAD', secondary: '#C9A227' }, default_continuity: 'tbate-novel', data_dir: 'the-beginning-after-the-end', last_verified: null,
  description: "TurtleMe's web novel about King Grey, reborn as Arthur Leywin in the magical continent of Dicathen, with its Tapas webtoon and the 2025 Studio A-Cat anime.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "tbate-novel",
  "universe": "the-beginning-after-the-end",
  "name": "The Beginning After the End (web novel)",
  "short_name": "The Beginning After the End",
  "order": 1,
  "kind": "shared",
  "calendar": {
   "kind": "ordered-only"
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
  "description": "TurtleMe's web novel (RoyalRoad 2015, Tapas 2017–2025) in 12 volumes, plus the Tapas novella Amongst the Fallen. Wikipedia: \"It began serialization on the web fiction platform Royalroad on October 28, 2015 to August 24, 2025 before migrating to Tapas in January 2017. The series concluded on November 7, 2025.\"",
  "source_urls": [
   "https://tbate.fandom.com/wiki/TBATE_Novel?oldid=22724",
   "https://en.wikipedia.org/w/index.php?title=The_Beginning_After_the_End&oldid=1383621999"
  ],
  "notes": ""
 },
 {
  "id": "tbate-webtoon",
  "universe": "the-beginning-after-the-end",
  "name": "The Beginning After the End (webtoon)",
  "short_name": "The Beginning After the End",
  "order": 2,
  "kind": "shared",
  "calendar": {
   "kind": "ordered-only"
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
  "description": "The Tapas webtoon adaptation (2018–), seven seasons so far, and its side story Jasmine: Wind-Borne. Wikipedia: \"A webtoon adaptation of the web novel, also illustrated by Fuyuki23, began serialization on Tapas on July 7, 2018.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Beginning_After_the_End&oldid=1383621999",
   "https://tbate.fandom.com/wiki/Comic_Chapters?oldid=22839"
  ],
  "notes": ""
 },
 {
  "id": "tbate-anime",
  "universe": "the-beginning-after-the-end",
  "name": "The Beginning After the End (anime)",
  "short_name": "The Beginning After the End",
  "order": 3,
  "kind": "shared",
  "calendar": {
   "kind": "ordered-only"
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
  "description": "The Studio A-Cat TV anime (2025–2026), two seasons. Wikipedia: \"An anime television series adaptation was announced at New York Comic Con on October 19, 2024. It is produced by Studio A-Cat\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Beginning_After_the_End&oldid=1383621999",
   "https://tbate.fandom.com/wiki/TBATE_Anime?oldid=22597"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "turtleme",
  "label": "Turtleme",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "tapas-entertainment",
  "label": "Tapas Entertainment",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "studio-a-cat",
  "label": "Studio A Cat",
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
  "id": "tapas",
  "label": "tapas",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["tbate-novel","tbate-webtoon","tbate-anime"];

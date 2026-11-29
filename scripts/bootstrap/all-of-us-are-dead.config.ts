// All of Us Are Dead: Webtoon and Netflix series are separate continuities: Wikipedia calls the series an adaptation "based on the webtoon". No source gives in-universe years, so eac
// Generated from research (w7/research-all-of-us-are-dead.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'all-of-us-are-dead', name: "All of Us Are Dead", short_name: "All of Us Are Dead", order: 224, enabled: true,
  accent: { primary: '#B71C1C', secondary: '#0F0F14' }, default_continuity: 'aoad-netflix', data_dir: 'all-of-us-are-dead', last_verified: null,
  description: "Joo Dong-geun's zombie-outbreak school webtoon Now at Our School (2009-2011) and the Netflix series (2022).", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "aoad-webtoon",
  "universe": "all-of-us-are-dead",
  "name": "Now at Our School (webtoon)",
  "short_name": "Now at Our School",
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
  "description": "Joo Dong-geun's original webtoon. Wikipedia: \"Wikipedia: \"a South Korean manhwa series written and illustrated by Joo Dong-geun\"; \"Adapted into the live-action series\".\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=All_of_Us_Are_Dead_(webtoon)&oldid=1388180192"
  ],
  "notes": ""
 },
 {
  "id": "aoad-netflix",
  "universe": "all-of-us-are-dead",
  "name": "All of Us Are Dead (Netflix series)",
  "short_name": "All of Us Are Dead",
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
  "description": "The Netflix live-action adaptation, its own continuity. Wikipedia: \"Wikipedia: the series is \"based on the webtoon of the same name\"; kept separate as an adaptation.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=All_of_Us_Are_Dead&oldid=1386789068"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "joo-dong-geun",
  "label": "Joo Dong Geun",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "film-monster",
  "label": "Film Monster",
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
export const SORT_BY_YEAR = ["aoad-webtoon","aoad-netflix"];

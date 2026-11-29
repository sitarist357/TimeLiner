// The Expendables: One continuity: four direct sequels (franchise article: "The series consists of the films The Expendables (2010), The Expendables 2 (2012), The Expendables 3 (2
// Generated from research (w7/research-the-expendables.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'the-expendables', name: "The Expendables", short_name: "Expendables", order: 100, enabled: true,
  accent: { primary: '#7A5C3A', secondary: '#2B2B2B' }, default_continuity: 'expendables-films', data_dir: 'the-expendables', last_verified: null,
  description: "Sylvester Stallone's ensemble mercenary films, a tribute to 1980s and 1990s action cinema: four films (2010–2023).", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "expendables-films",
  "universe": "the-expendables",
  "name": "The Expendables (films)",
  "short_name": "The Expendables",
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
  "description": "The four ensemble mercenary films (2010–2023). Contemporary settings; no source gives in-universe years, so the order is by sequel. Wikipedia: \"The series consists of the films The Expendables (2010), The Expendables 2 (2012), The Expendables 3 (2014), Expend4bles (2023), and the addition of the comic series The Expendables Go to Hell (2021).\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Expendables_(franchise)&oldid=1388484786"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "millennium-films",
  "label": "Millennium Films",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "millennium-media",
  "label": "Millennium Media",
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
export const SORT_BY_YEAR = ["expendables-films"];

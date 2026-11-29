// Fukrey: One continuity: each film is a sequel ("Fukrey Returns ... is a sequel to the 2013 film Fukrey"; "Fukrey 3 ... the sequel to Fukrey Returns (2017)").
// Generated from research (w7/research-fukrey.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'fukrey', name: "Fukrey", short_name: "Fukrey", order: 249, enabled: true,
  accent: { primary: '#D32F2F', secondary: '#37474F' }, default_continuity: 'fukrey-main', data_dir: 'fukrey', last_verified: null,
  description: "Mrighdeep Singh Lamba's Hindi comedy-thriller series about four Delhi slackers, produced by Excel Entertainment.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "fukrey-main",
  "universe": "fukrey",
  "name": "Fukrey film series",
  "short_name": "Fukrey film series",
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
  "description": "Fukrey (2013), Fukrey Returns (2017) and Fukrey 3 (2023), one continuous story. Wikipedia: \"The film later spawned two sequels, Fukrey Returns (2017) and Fukrey 3 (2023), making it the first installment in the Fukrey franchise.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Fukrey&oldid=1370433846",
   "https://en.wikipedia.org/w/index.php?title=Fukrey_(film_series)&oldid=1378561401"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "excel-entertainment",
  "label": "Excel Entertainment",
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
export const SORT_BY_YEAR = ["fukrey-main"];

// Money Heist: Berlin is "a prequel to Money Heist" and forms "a shared universe" (Wikipedia), so it shares the Spanish continuity. The Korean remake is its own continuity: "s
// Generated from research (w7/research-money-heist.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'money-heist', name: "Money Heist", short_name: "Money Heist", order: 265, enabled: true,
  accent: { primary: '#A90712', secondary: '#1A1A1A' }, default_continuity: 'mh-main', data_dir: 'money-heist', last_verified: null,
  description: "La casa de papel: the Professor's Royal Mint and Bank of Spain heists, its prequel Berlin, and the Korean remake set on a reunified peninsula.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "mh-main",
  "universe": "money-heist",
  "name": "Money Heist (Spanish series and Berlin)",
  "short_name": "Money Heist",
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
  "description": "The Spanish heist series (5 parts) and its prequel Berlin. No calendar years are given in the sources checked: all placement is relative. Wikipedia: \"[Berlin] A prequel to Money Heist ... before the events of the first two seasons of the original series. [Money Heist] a direct spin-off, Berlin ... forming a shared universe.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Money_Heist&oldid=1381220767",
   "https://en.wikipedia.org/w/index.php?title=Berlin_(Spanish_TV_series)&oldid=1385920380"
  ],
  "notes": ""
 },
 {
  "id": "mh-korea",
  "universe": "money-heist",
  "name": "Money Heist: Korea (remake)",
  "short_name": "Money Heist: Korea",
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
  "description": "The South Korean remake, an alternate universe on a reunified Korean peninsula. Wikipedia: \"A South Korean remake set in an alternate universe, Money Heist: Korea - Joint Economic Area, was released in two parts on 24 June and 9 December 2022\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Money_Heist&oldid=1381220767",
   "https://en.wikipedia.org/w/index.php?title=Money_Heist:_Korea_%E2%80%93_Joint_Economic_Area&oldid=1388143863"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "atresmedia",
  "label": "Atresmedia",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "vancouver-media",
  "label": "Vancouver Media",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "bh-entertainment",
  "label": "Bh Entertainment",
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
export const SORT_BY_YEAR = ["mh-main","mh-korea"];

// BioShock: One continuity, ordered by year. Burial at Sea ties Columbia and Rapture together: "Burial at Sea is set after the events of Infinite, which spanned several alt
// Generated from research (w7/research-bioshock.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'bioshock', name: "BioShock", short_name: "BioShock", order: 227, enabled: true,
  accent: { primary: '#1F6F8B', secondary: '#C9A227' }, default_continuity: 'bs-main', data_dir: 'bioshock', last_verified: null,
  description: "The BioShock series: Rapture (1958-1968), Columbia (1912), and Burial at Sea, which links them.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "bs-main",
  "universe": "bioshock",
  "name": "BioShock",
  "short_name": "BioShock",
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
  "description": "Rapture (1958-1968) and Columbia (1912), linked by Burial at Sea. Wikipedia: \"[Burial at Sea] Burial at Sea is set after the events of Infinite, which spanned several alternate realities. … Comstock was shamed by his actions and had the Lutece twins send him to Rapture, where he lost his memories and reassumed his identity as Booker Dewitt. [Series] BioShock Infinite is not a direct sequel or prequel to the original game\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=BioShock_Infinite:_Burial_at_Sea&oldid=1386934773",
   "https://en.wikipedia.org/w/index.php?title=BioShock_(series)&oldid=1386309239"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "2k-boston",
  "label": "2k Boston",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "2k-marin",
  "label": "2k Marin",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "irrational-games",
  "label": "Irrational Games",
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
export const SORT_BY_YEAR = ["bs-main"];

// Despicable Me: One continuity. The Minions article calls the film "a spin-off and prequel to Despicable Me", so the prequels share the franchise timeline. Sources: https://en.
// Generated from research (w7/research-despicable-me.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'despicable-me', name: "Despicable Me", short_name: "Despicable Me", order: 157, enabled: true,
  accent: { primary: '#F7D117', secondary: '#3B2A1A' }, default_continuity: 'dm-main', data_dir: 'despicable-me', last_verified: null,
  description: "Illumination's Despicable Me films and the two Minions prequels, which share one continuity.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "dm-main",
  "universe": "despicable-me",
  "name": "Despicable Me (films and Minions prequels)",
  "short_name": "Despicable Me",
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
  "description": "The four Despicable Me films and the two Minions films. The Minions films are prequels in the same continuity. Wikipedia: \"Minions \"is a spin-off and prequel to Despicable Me\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Minions_%28film%29&oldid=1386464772",
   "https://en.wikipedia.org/w/index.php?title=Despicable_Me&oldid=1387303050"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "illumination",
  "label": "Illumination",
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
export const SORT_BY_YEAR = ["dm-main"];

// Peaky Blinders: One continuity: the film "is a continuation of the British television series Peaky Blinders (2013–2022)". Wikipedia dates every series ("starting in 1919", "beg
// Generated from research (w7/research-peaky-blinders.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'peaky-blinders', name: "Peaky Blinders", short_name: "Peaky Blinders", order: 272, enabled: true,
  accent: { primary: '#8B1A1A', secondary: '#1C1C1C' }, default_continuity: 'pb-main', data_dir: 'peaky-blinders', last_verified: null,
  description: "Steven Knight's Birmingham crime drama: six series from 1919 to the 1930s and the 2026 film The Immortal Man, set in 1940.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "pb-main",
  "universe": "peaky-blinders",
  "name": "Peaky Blinders (series and film)",
  "short_name": "Peaky Blinders",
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
  "description": "The six BBC/Netflix series (1919 to the 1930s) and the 2026 Netflix film The Immortal Man, which continues the series. Wikipedia: \"Peaky Blinders: The Immortal Man … is a continuation of the British television series Peaky Blinders (2013–2022) … set a few years after the series finale\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Peaky_Blinders:_The_Immortal_Man&oldid=1388228017",
   "https://en.wikipedia.org/w/index.php?title=Peaky_Blinders_(TV_series)&oldid=1387500936"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "caryn-mandabach-productions",
  "label": "Caryn Mandabach Productions",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "netflix",
  "label": "Netflix",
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
  "id": "bbc",
  "label": "BBC",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["pb-main"];

// KPop Demon Hunters: One continuity: the sequel continues the film (Netflix's Dan Lin: "excited to explore what could be the next adventure for Huntrix"). Not included: the short fi
// Generated from research (w7/research-kpop-demon-hunters.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'kpop-demon-hunters', name: "KPop Demon Hunters", short_name: "KPop Demon Hunters", order: 118, enabled: true,
  accent: { primary: '#E5368F', secondary: '#3A2A8C' }, default_continuity: 'kpdh-main', data_dir: 'kpop-demon-hunters', last_verified: null,
  description: "Sony Pictures Animation's Netflix musical about Huntrix, a K-pop girl group who secretly hunt demons, and the rival demon boy band the Saja Boys; plus the announced sequel.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "kpdh-main",
  "universe": "kpop-demon-hunters",
  "name": "KPop Demon Hunters (films)",
  "short_name": "KPop Demon Hunters",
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
  "description": "The 2025 Sony Pictures Animation / Netflix film and its announced sequel. No calendar year is given for the present-day story: ordered only. Wikipedia: \"On November 5, 2025, it was announced that a sequel was planned for release in 2029. … In March 2026, Kang and Appelhans were announced to be returning to write and direct.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=KPop_Demon_Hunters&oldid=1387822610"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "sony-pictures-animation",
  "label": "Sony Pictures Animation",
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
export const SORT_BY_YEAR = ["kpdh-main"];

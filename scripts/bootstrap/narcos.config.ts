// Narcos: One continuity per the sources: Narcos: Mexico "was originally intended to be the fourth season of the Netflix series Narcos, but it was ultimately developed as
// Generated from research (w7/research-narcos.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'narcos', name: "Narcos", short_name: "Narcos", order: 269, enabled: true,
  accent: { primary: '#C8A24A', secondary: '#1A1A1A' }, default_continuity: 'narcos-main', data_dir: 'narcos', last_verified: null,
  description: "Netflix crime dramas about the Colombian and Mexican drug trades: Narcos (3 seasons) and Narcos: Mexico (3 seasons).", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "narcos-main",
  "universe": "narcos",
  "name": "Narcos and Narcos: Mexico",
  "short_name": "Narcos and Narcos: Mexico",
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
  "description": "The Colombian series (Narcos) and its companion series Narcos: Mexico, one continuity. Wikipedia: \"[Narcos: Mexico] It was originally intended to be the fourth season of the Netflix series Narcos, but it was ultimately developed as a companion series. … [Narcos season 3] Narcos was initially renewed for a fourth season, but it instead became Narcos: Mexico, a prequel/sequel companion series. [cast] Alberto Ammann as Hélmer \"Pacho\" Herrera … (reprising his role from Narcos)\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Narcos:_Mexico&oldid=1387992298",
   "https://en.wikipedia.org/w/index.php?title=Narcos_season_3&oldid=1380330169",
   "https://en.wikipedia.org/w/index.php?title=Narcos&oldid=1388621662"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "gaumont-international-television",
  "label": "Gaumont International Television",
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
export const SORT_BY_YEAR = ["narcos-main"];

// Destiny: One continuity: Wikipedia calls Destiny 2 "The sequel to 2014's Destiny and its subsequent expansions", and its plot begins "One year after the SIVA Crisis" (th
// Generated from research (w7/research-destiny.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'destiny', name: "Destiny", short_name: "Destiny", order: 237, enabled: true,
  accent: { primary: '#5B8DB8', secondary: '#1C2230' }, default_continuity: 'destiny-main', data_dir: 'destiny', last_verified: null,
  description: "Bungie's science-fantasy shooter about Guardians defending the last city under the Traveler: Destiny and its expansions, then Destiny 2 and its expansions through The Final Shape and Renegades.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "destiny-main",
  "universe": "destiny",
  "name": "Destiny (Destiny and Destiny 2)",
  "short_name": "Destiny",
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
  "description": "Destiny with its four expansions, then Destiny 2 with its expansions, in one continuing story. Wikipedia: \"[Wikipedia, Destiny 2] The sequel to 2014's Destiny and its subsequent expansions ... Plot: The Red War (2017): One year after the SIVA Crisis, Cabal forces of the Red Legion launch an aerial assault on the Last City. [Destiny] Rise of Iron ... focuses on the Fallen ... in the aftermath of Oryx's defeat.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Destiny_2&oldid=1388626824",
   "https://en.wikipedia.org/w/index.php?title=Destiny_(video_game)&oldid=1386311163"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "bungie",
  "label": "Bungie",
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
export const SORT_BY_YEAR = ["destiny-main"];

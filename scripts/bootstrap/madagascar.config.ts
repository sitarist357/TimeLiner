// Madagascar: Two continuities. The All Hail King Julien article says it "canonically takes place in Madagascar before the events of the first film", so it shares the main ti
// Generated from research (w7/research-madagascar.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'madagascar', name: "Madagascar", short_name: "Madagascar", order: 159, enabled: true,
  accent: { primary: '#F5A623', secondary: '#2F6FB4' }, default_continuity: 'madagascar-main', data_dir: 'madagascar', last_verified: null,
  description: "DreamWorks Animation's Madagascar films, the Merry Madagascar special, the Netflix prequel All Hail King Julien and the Nickelodeon Penguins series.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "madagascar-main",
  "universe": "madagascar",
  "name": "Madagascar (films, Merry Madagascar and All Hail King Julien)",
  "short_name": "Madagascar",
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
  "description": "The four Madagascar films, the Merry Madagascar special and the All Hail King Julien prequel series, which the source places before the first film. Wikipedia: \"All Hail King Julien \"canonically takes place in Madagascar before the events of the first film, making it a prequel.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=All_Hail_King_Julien&oldid=1387187952",
   "https://en.wikipedia.org/w/index.php?title=Madagascar_%28franchise%29&oldid=1388701420"
  ],
  "notes": ""
 },
 {
  "id": "madagascar-penguins-tv",
  "universe": "madagascar",
  "name": "The Penguins of Madagascar (TV series)",
  "short_name": "The Penguins of Madagascar",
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
  "description": "The Nickelodeon series. Its article says it does not take place at a set point in the franchise timeline, so it is kept separate rather than merged into the films. Wikipedia: \"The Penguins of Madagascar aired after Madagascar: Escape 2 Africa was released, but it does not take place at a precise time within the franchise as it is unknown as to how the penguins and lemurs arrived at the zoo without the other\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Penguins_of_Madagascar&oldid=1387243435"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "dreamworks-animation",
  "label": "Dreamworks Animation",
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
export const SORT_BY_YEAR = ["madagascar-main","madagascar-penguins-tv"];

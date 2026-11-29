// Sword Art Online: Adaptations are not merged: the main light novel (sao-ln) and the anime (sao-anime) are separate. The Progressive films adapt the separate Progressive novels an
// Generated from research (w7/research-sword-art-online.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'sword-art-online', name: "Sword Art Online", short_name: "SAO", order: 290, enabled: true,
  accent: { primary: '#1E88E5', secondary: '#14213D' }, default_continuity: 'sao-ln', data_dir: 'sword-art-online', last_verified: null,
  description: "Reki Kawahara's virtual-reality light novels and their anime, set in 2022-2026, with the Progressive films and the Gun Gale Online spin-off.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "sao-ln",
  "universe": "sword-art-online",
  "name": "Sword Art Online (light novel)",
  "short_name": "Sword Art Online",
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
  "description": "Reki Kawahara's main light novel series: Aincrad, Fairy Dance, Phantom Bullet, Mother's Rosario, Alicization and Unital Ring, set in 2022-2026. Wikipedia: \"Wikipedia (Sword Art Online): \"In 2022, a virtual reality massively multiplayer online role-playing game (VRMMORPG) called Sword Art Online (SAO) was released. ... On November 6, 10,000 players log into SAO's mainframe cyberspace for the first time\" Fandom timeline: \"Beginning of the Unital Ring Arc.\" (September 2026)\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Sword_Art_Online&oldid=1386048705",
   "https://swordartonline.fandom.com/wiki/Sword_Art_Online_Timeline?oldid=196930"
  ],
  "notes": ""
 },
 {
  "id": "sao-anime",
  "universe": "sword-art-online",
  "name": "Sword Art Online (anime)",
  "short_name": "Sword Art Online",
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
  "description": "The A-1 Pictures TV seasons (SAO, II, Alicization, War of Underworld), the Extra Edition special, the Ordinal Scale film and the announced Integral Domain film. Wikipedia: \"Wikipedia (Ordinal Scale): \"The events of the film take place between the second and third seasons of the Sword Art Online anime series.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Sword_Art_Online_the_Movie:_Ordinal_Scale&oldid=1380582699",
   "https://en.wikipedia.org/w/index.php?title=List_of_Sword_Art_Online_episodes&oldid=1386288223"
  ],
  "notes": ""
 },
 {
  "id": "sao-progressive",
  "universe": "sword-art-online",
  "name": "Sword Art Online: Progressive (films)",
  "short_name": "Sword Art Online: Progressive",
  "order": 3,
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
  "description": "The two Progressive films, retelling the first floors of Aincrad from the Progressive light novels (Dec 2022 onward). Kept apart from the main anime because they adapt a separate novel series and overlap season 1's span. Wikipedia: \"Wikipedia (Aria of a Starless Night): \"In 2022, Akihiko Kayaba creates a virtual reality massively multiplayer online role-playing game (VRMMORPG) named Sword Art Online (SAO).\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Sword_Art_Online_Progressive:_Aria_of_a_Starless_Night&oldid=1379471395",
   "https://en.wikipedia.org/w/index.php?title=Sword_Art_Online_Progressive:_Scherzo_of_Deep_Night&oldid=1379553958"
  ],
  "notes": ""
 },
 {
  "id": "sao-ggo-ln",
  "universe": "sword-art-online",
  "name": "Sword Art Online Alternative: Gun Gale Online (light novel)",
  "short_name": "Sword Art Online Alternative: Gun Gale Online",
  "order": 4,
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
  "description": "Keiichi Sigsawa's spin-off light novels about Llenn in Gun Gale Online. Wikipedia: \"Wikipedia: \"The series is a spin-off of Reki Kawahara's Sword Art Online series.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Sword_Art_Online_Alternative:_Gun_Gale_Online&oldid=1372288631"
  ],
  "notes": ""
 },
 {
  "id": "sao-ggo-anime",
  "universe": "sword-art-online",
  "name": "Sword Art Online Alternative: Gun Gale Online (anime)",
  "short_name": "Sword Art Online Alternative: Gun Gale Online",
  "order": 5,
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
  "description": "The two anime seasons (3Hz 2018, A-1 Pictures 2024) of the Gun Gale Online spin-off. Wikipedia: \"Wikipedia: \"The series is a spin-off of Reki Kawahara's Sword Art Online series.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Sword_Art_Online_Alternative:_Gun_Gale_Online&oldid=1372288631",
   "https://en.wikipedia.org/w/index.php?title=List_of_Sword_Art_Online_Alternative:_Gun_Gale_Online_episodes&oldid=1373261708"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "reki-kawahara",
  "label": "Reki Kawahara",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "a-1-pictures",
  "label": "A 1 Pictures",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "keiichi-sigsawa",
  "label": "Keiichi Sigsawa",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "3hz",
  "label": "3hz",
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
  "id": "dengeki-bunko",
  "label": "Dengeki Bunko",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["sao-ln","sao-anime","sao-progressive","sao-ggo-ln","sao-ggo-anime"];

// Street Fighter: The mainline games share one story, ordered by the sources: Street Fighter Wiki's Timeline lists "Street Fighter, Street Fighter II, Street Fighter Alpha, Stree
// Generated from research (w7/research-street-fighter.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'street-fighter', name: "Street Fighter", short_name: "Street Fighter", order: 287, enabled: true,
  accent: { primary: '#E4002B', secondary: '#FFD500' }, default_continuity: 'sf-games', data_dir: 'street-fighter', last_verified: null,
  description: "Capcom's fighting-game series, with the mainline games in story order, the live-action films and the animated films.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "sf-games",
  "universe": "street-fighter",
  "name": "Street Fighter (mainline games)",
  "short_name": "Street Fighter",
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
  "description": "The mainline games in story order: Street Fighter, Alpha, II, IV, V, III (New Generation and 3rd Strike), 6. Wikipedia: \"[Wikipedia, Street Fighter IV] Street Fighter IV takes place several months after the events of Street Fighter II and before the events of Street Fighter V (thus is chronologically set before Street Fighter III ...). [Street Fighter 6] World Tour is set several years after the events of Street Fighter III. [Street Fighter Alpha 2] Alpha and Alpha 2 are sub-sequels that are set six months after the\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Street_Fighter_IV&oldid=1386321153",
   "https://en.wikipedia.org/w/index.php?title=Street_Fighter_6&oldid=1385555270",
   "https://en.wikipedia.org/w/index.php?title=Street_Fighter_Alpha_2&oldid=1385486694",
   "https://streetfighter.fandom.com/wiki/Timeline?oldid=319998"
  ],
  "notes": ""
 },
 {
  "id": "sf-film-1994",
  "universe": "street-fighter",
  "name": "Street Fighter (1994 live-action film)",
  "short_name": "Street Fighter",
  "order": 2,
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
  "description": "The 1994 Steven E. de Souza film. Wikipedia: \"[Street Fighter (1994 film)] It was one of two films released in 1994 specifically adapting Street Fighter II, following Street Fighter II: The Animated Movie. [Legend of Chun-Li] the second live-action adaptation in the series following the 1994 film.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Street_Fighter_(1994_film)&oldid=1388565998",
   "https://en.wikipedia.org/w/index.php?title=Street_Fighter:_The_Legend_of_Chun-Li&oldid=1387235641"
  ],
  "notes": ""
 },
 {
  "id": "sf-film-chun-li",
  "universe": "street-fighter",
  "name": "Street Fighter: The Legend of Chun-Li (2009 film)",
  "short_name": "Street Fighter: The Legend of Chun-Li",
  "order": 3,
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
  "description": "The 2009 film, a non-canonical spin-off set before the original game. Wikipedia: \"the film serves as a non-canonical spin-off and theatrical tie-in to Street Fighter IV (2008) and is the second live-action adaptation in the series following the 1994 film. The story follows the quest of Street Fighter character Chun-Li ... before the events of the original Street Fighter.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Street_Fighter:_The_Legend_of_Chun-Li&oldid=1387235641"
  ],
  "notes": ""
 },
 {
  "id": "sf-film-2026",
  "universe": "street-fighter",
  "name": "Street Fighter (2026 film)",
  "short_name": "Street Fighter",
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
  "description": "The 2026 Legendary Entertainment film. Wikipedia: \"[Street Fighter (2026 film)] It is the third live-action feature-length film based on the Street Fighter video game series by Capcom. ... In 1987, Japanese-born Ryu defeats Sagat in the first World Warrior tournament ...\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Street_Fighter_(2026_film)&oldid=1388642346"
  ],
  "notes": ""
 },
 {
  "id": "sf-anime-ii-movie",
  "universe": "street-fighter",
  "name": "Street Fighter II: The Animated Movie (1994)",
  "short_name": "Street Fighter II: The Animated Movie",
  "order": 5,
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
  "description": "The 1994 Group TAC anime film adapting the Super editions of Street Fighter II. Wikipedia: \"[Street Fighter Alpha: The Animation] The film is not a prequel or sequel to either the film Street Fighter II: The Animated Movie (1994) or the series Street Fighter II V (1995), but an independent installment.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Street_Fighter_II:_The_Animated_Movie&oldid=1384312125",
   "https://en.wikipedia.org/w/index.php?title=Street_Fighter_Alpha:_The_Animation&oldid=1356060751"
  ],
  "notes": ""
 },
 {
  "id": "sf-anime-alpha",
  "universe": "street-fighter",
  "name": "Street Fighter Alpha: The Animation (2000)",
  "short_name": "Street Fighter Alpha: The Animation",
  "order": 6,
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
  "description": "The 2000 OVA based on Street Fighter Alpha 2. Wikipedia: \"The film is not a prequel or sequel to either the film Street Fighter II: The Animated Movie (1994) or the series Street Fighter II V (1995), but an independent installment.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Street_Fighter_Alpha:_The_Animation&oldid=1356060751"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "capcom",
  "label": "Capcom",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "dimps",
  "label": "Dimps",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "edward-r-pressman-productions",
  "label": "Edward R Pressman Productions",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "hyde-park-entertainment",
  "label": "Hyde Park Entertainment",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "legendary-pictures",
  "label": "Legendary Pictures",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "group-tac",
  "label": "Group Tac",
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
export const SORT_BY_YEAR = ["sf-games","sf-film-1994","sf-film-chun-li","sf-film-2026","sf-anime-ii-movie","sf-anime-alpha"];

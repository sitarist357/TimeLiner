// Squid Game: One continuity for the three seasons. Squid Game: The Challenge is a reality competition (the hatnote calls it "the Netflix reality competition show") and is re
// Generated from research (w7/research-squid-game.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'squid-game', name: "Squid Game", short_name: "Squid Game", order: 284, enabled: true,
  accent: { primary: '#E5217E', secondary: '#0D6E6E' }, default_continuity: 'sg-main', data_dir: 'squid-game', last_verified: null,
  description: "Hwang Dong-hyuk's Korean survival drama in which 456 players in debt compete in deadly children's games, across three seasons (2021-2025).", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "sg-main",
  "universe": "squid-game",
  "name": "Squid Game",
  "short_name": "Squid Game",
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
  "description": "The Netflix drama, three seasons. Squid Game: The Challenge is a separate reality competition and is left out (see notes). Wikipedia: \"Infobox: related = Squid Game: The Challenge; hatnote: \"the Netflix reality competition show\".\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Squid_Game&oldid=1383799503"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "siren-pictures",
  "label": "Siren Pictures",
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
export const SORT_BY_YEAR = ["sg-main"];

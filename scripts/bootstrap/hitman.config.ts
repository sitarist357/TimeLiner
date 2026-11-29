// Hitman: The games, novels and comic share one continuity: the Hitman Wiki timeline says "The series of games by developer Io-Interactive, as well as the books and comic
// Generated from research (w7/research-hitman.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'hitman', name: "Hitman", short_name: "Hitman", order: 110, enabled: true,
  accent: { primary: '#C8102E', secondary: '#1A1A1A' }, default_continuity: 'hitman-games', data_dir: 'hitman', last_verified: null,
  description: "IO Interactive's stealth-assassination series following Agent 47 from his 1999 escape to the World of Assassination trilogy, with tie-in novels and a comic, plus two separate films.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "hitman-games",
  "universe": "hitman",
  "name": "Hitman (games, novels and comic)",
  "short_name": "Hitman",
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
  "description": "Agent 47's career in the IO Interactive games, from the 1999 escape to the World of Assassination trilogy, with the two novels and the Birth of the Hitman comic. Wikipedia: \"The series of games by developer Io-Interactive, as well as the books and comics, are taken into account. The two films are exempted from this timeline.\"",
  "source_urls": [
   "https://hitman.fandom.com/wiki/Hitman_Timeline?oldid=180283"
  ],
  "notes": ""
 },
 {
  "id": "hitman-2007-film",
  "universe": "hitman",
  "name": "Hitman (2007 film)",
  "short_name": "Hitman",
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
  "description": "The 2007 Timothy Olyphant film, set apart from the games. Wikipedia: \"The film, titled Hitman, is set in a separate continuity from the game series, directed by Xavier Gens and starring Timothy Olyphant as Agent 47.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Hitman_%28franchise%29&oldid=1387316760"
  ],
  "notes": ""
 },
 {
  "id": "hitman-agent-47-film",
  "universe": "hitman",
  "name": "Hitman: Agent 47 (2015 film)",
  "short_name": "Hitman: Agent 47",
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
  "description": "The 2015 Rupert Friend film, a reboot of the 2007 film. Wikipedia: \"It is a reboot of the 2007 film Hitman\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Hitman%3A_Agent_47&oldid=1381668688"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "dynamite-entertainment",
  "label": "Dynamite Entertainment",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "io-interactive",
  "label": "Io Interactive",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "william-c-dietz",
  "label": "William C Dietz",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "raymond-benson",
  "label": "Raymond Benson",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "20th-century-fox",
  "label": "20th Century Fox",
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
export const SORT_BY_YEAR = ["hitman-games","hitman-2007-film","hitman-agent-47-film"];

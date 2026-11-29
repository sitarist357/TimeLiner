// Jumanji: One continuity by the sources' own statements: the franchise article says Zathura was marketed 'as being set within the same fictional universe', and The Next L
// Generated from research (w7/research-jumanji.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'jumanji', name: "Jumanji", short_name: "Jumanji", order: 207, enabled: true,
  accent: { primary: '#2E7D32', secondary: '#8D6E63' }, default_continuity: 'jumanji-main', data_dir: 'jumanji', last_verified: null,
  description: "The cursed board game: the 1995 film with Robin Williams, the 1996-1999 animated series, Zathura (2005), Welcome to the Jungle (2017) and The Next Level (2019).", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "jumanji-main",
  "universe": "jumanji",
  "name": "Jumanji (films and animated series)",
  "short_name": "Jumanji",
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
  "description": "Board-game franchise: Jumanji (1995), Zathura (2005), Welcome to the Jungle (2017), The Next Level (2019) and the animated series (1996-1999). Wikipedia: \"the studio marketed it as being set within the same fictional universe\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Jumanji_(franchise)&oldid=1386523975",
   "https://en.wikipedia.org/w/index.php?title=Jumanji:_The_Next_Level&oldid=1388363234"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "tristar-pictures",
  "label": "Tristar Pictures",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "studio-not-stated",
  "label": "Studio Not Stated",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "columbia-pictures",
  "label": "Columbia Pictures",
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
export const SORT_BY_YEAR = ["jumanji-main"];

// Team Fortress: One continuity. TF Wiki (Storyline): the storyline "has been mostly revealed through comics, Meet the Team videos, and media released in connection with major u
// Generated from research (w7/research-team-fortress.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'team-fortress', name: "Team Fortress", short_name: "Team Fortress", order: 104, enabled: true,
  accent: { primary: '#B8383B', secondary: '#5885A2' }, default_continuity: 'team-fortress-main', data_dir: 'team-fortress', last_verified: null,
  description: "Valve's RED vs. BLU mercenary shooters and the webcomics behind them, from Zepheniah Mann's 1850 will to the end of the Australium hunt in 1972.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "team-fortress-main",
  "universe": "team-fortress",
  "name": "Team Fortress",
  "short_name": "Team Fortress",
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
  "description": "Valve's Team Fortress universe: Team Fortress Classic, Team Fortress 2 and the official webcomics about the Mann family, Australium and the RED/BLU Gravel War. Wikipedia: \"[TF Wiki, Storyline] Although Team Fortress 2 does not have a story mode or single-player campaign, the storyline of the game has been mostly revealed through comics, Meet the Team videos, and media released in connection with major updates, all adding to the official Team Fortress continuity in one way or another. … [TF Wiki, Team Fortress Classic] …Catch-Up comic, confirm that Team Fortress Clas\"",
  "source_urls": [
   "https://wiki.teamfortress.com/w/index.php?title=Storyline&oldid=4278183",
   "https://wiki.teamfortress.com/w/index.php?title=Team_Fortress_Classic&oldid=4171703",
   "https://en.wikipedia.org/w/index.php?title=Team_Fortress_Comics&oldid=1385746526"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "valve",
  "label": "Valve",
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
  "id": "web",
  "label": "web",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["team-fortress-main"];

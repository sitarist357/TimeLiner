// Supernatural: Decision: The Winchesters is a separate continuity, linked to Supernatural as a spin-off but not ordered with it. Wikipedia calls it "set in an alternate univer
// Generated from research (w7/research-supernatural.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'supernatural', name: "Supernatural", short_name: "Supernatural", order: 173, enabled: true,
  accent: { primary: '#B22222', secondary: '#1C1C1C' }, default_continuity: 'spn-main', data_dir: 'supernatural', last_verified: null,
  description: "Eric Kripke's horror-fantasy series about brothers Sam and Dean Winchester hunting monsters (15 seasons, 2005 to 2020) and its 1972-set spin-off The Winchesters.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "spn-main",
  "universe": "supernatural",
  "name": "Supernatural (15 seasons)",
  "short_name": "Supernatural",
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
  "description": "The 327 episodes of the main series in the Winchesters' own universe. Wikipedia: \"[Wikipedia, Supernatural] 15 seasons, 327 episodes, 2005 to 2020. [SuperWiki] Year-to-Season Chart lists seasons 1 to 15 against 2005/06 to 2019/20.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Supernatural_(American_TV_series)&oldid=1388039052",
   "https://supernaturalwiki.com/w/index.php?title=Significant_Dates&oldid=198413"
  ],
  "notes": ""
 },
 {
  "id": "winchesters-alt",
  "universe": "supernatural",
  "name": "The Winchesters (alternate universe)",
  "short_name": "The Winchesters",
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
  "description": "The 1972-set spin-off, in an alternate universe. Wikipedia: \"[Wikipedia, The Winchesters] \"set in an alternate universe within the same multiverse as the parent show\". [Wikipedia, episode 12/13 summary] \"Dean rescues Mary from Joan's portal and reveals that the Monster Club is in an alternate universe to the one he was born in.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Winchesters&oldid=1381146920"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "kripke-enterprises",
  "label": "Kripke Enterprises",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "chaos-machine-productions",
  "label": "Chaos Machine Productions",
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
export const SORT_BY_YEAR = ["spn-main","winchesters-alt"];

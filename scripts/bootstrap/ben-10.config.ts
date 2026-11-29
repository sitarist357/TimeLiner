// Ben 10: The Ben 10 article says: "As of 2024, the five concluded series are split into two continuities: ... the classic continuity, including the original series and i
// Generated from research (w7/research-ben-10.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'ben-10', name: "Ben 10", short_name: "Ben 10", order: 225, enabled: true,
  accent: { primary: '#16A34A', secondary: '#1B3B1B' }, default_continuity: 'b10-classic', data_dir: 'ben-10', last_verified: null,
  description: "Man of Action's Cartoon Network franchise about Ben Tennyson and the Omnitrix: the 2005 original, three sequels, and the 2016 reboot.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "b10-classic",
  "universe": "ben-10",
  "name": "Ben 10 classic continuity (2005–2014)",
  "short_name": "Ben 10 classic continuity",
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
  "description": "The original series and its three sequels, one continuity per the Ben 10 article. Wikipedia: \"the classic continuity, including the original series and its sequels – Ben 10 (2005–2008), Ben 10: Alien Force (2008–2010), Ben 10: Ultimate Alien (2010–2012), and Ben 10: Omniverse (2012–2014), and the reboot continuity of Ben 10 (2016–2021)\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Ben_10&oldid=1388607791"
  ],
  "notes": ""
 },
 {
  "id": "b10-reboot",
  "universe": "ben-10",
  "name": "Ben 10 reboot continuity (2016–2021)",
  "short_name": "Ben 10 reboot continuity",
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
  "description": "The 2016 reboot, its own continuity per the Ben 10 article. Wikipedia: \"the reboot continuity of Ben 10 (2016–2021)\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Ben_10&oldid=1388607791"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "cartoon-network-studios",
  "label": "Cartoon Network Studios",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "man-of-action-entertainment",
  "label": "Man Of Action Entertainment",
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
export const SORT_BY_YEAR = ["b10-classic","b10-reboot"];

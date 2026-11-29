// The Wire: A single continuity: five seasons and nothing else in the franchise. In-universe years come from the Wire Wiki Timeline, which dates each season from on-screen 
// Generated from research (w7/research-the-wire.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'the-wire', name: "The Wire", short_name: "The Wire", order: 171, enabled: true,
  accent: { primary: '#1F3A5F', secondary: '#0B0B0B' }, default_continuity: 'the-wire', data_dir: 'the-wire', last_verified: null,
  description: "David Simon's HBO drama about Baltimore's drugs trade, ports, politics, schools and press, one season per institution (2002 to 2008).", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "the-wire",
  "universe": "the-wire",
  "name": "The Wire",
  "short_name": "The Wire",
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
  "description": "The five seasons of the HBO series, set in Baltimore. Wikipedia: \"[The Wire Wiki, Timeline] \"Although there are minor contradictions or inaccuracies, there is a fairly accurate timeline that can be deduced from The Wire.\" Single series, no spin-offs, films or alternate versions.\"",
  "source_urls": [
   "https://thewire.fandom.com/wiki/Timeline?oldid=16830"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "blown-deadline-productions",
  "label": "Blown Deadline Productions",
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
export const SORT_BY_YEAR = ["the-wire"];

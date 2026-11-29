// The Transporter: Three continuities. Films 1-3 are the original trilogy ('the final installment of the original trilogy'). The Transporter Refueled is 'a reboot and the fourth i
// Generated from research (w7/research-the-transporter.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'the-transporter', name: "The Transporter", short_name: "Transporter", order: 203, enabled: true,
  accent: { primary: '#F2B705', secondary: '#111111' }, default_continuity: 'transporter-films', data_dir: 'the-transporter', last_verified: null,
  description: "Frank Martin, the professional driver: the Statham films (2002-2008), the Ed Skrein reboot (2015) and the Chris Vance TV series (2012-2014).", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "transporter-films",
  "universe": "the-transporter",
  "name": "Transporter films (2002-2008)",
  "short_name": "Transporter films",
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
  "description": "Original trilogy: The Transporter, Transporter 2, Transporter 3 (Jason Statham as Frank Martin). Wikipedia: \"the final installment of the original trilogy\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Transporter_3&oldid=1387554182",
   "https://en.wikipedia.org/w/index.php?title=Transporter_(franchise)&oldid=1386769486"
  ],
  "notes": ""
 },
 {
  "id": "transporter-reboot",
  "universe": "the-transporter",
  "name": "Transporter reboot (The Transporter Refueled)",
  "short_name": "Transporter reboot",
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
  "description": "Reboot with Ed Skrein; no returning cast from the first three films. Wikipedia: \"It serves as a reboot and the fourth installment in the Transporter film series.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Transporter_Refueled&oldid=1387314372",
   "https://en.wikipedia.org/w/index.php?title=Transporter_(franchise)&oldid=1386769486"
  ],
  "notes": ""
 },
 {
  "id": "transporter-tv",
  "universe": "the-transporter",
  "name": "Transporter: The Series (TV)",
  "short_name": "Transporter: The Series",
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
  "description": "Spinoff TV series with Chris Vance as Frank Martin. Kept separate: the sources call it a spinoff and state no canon link to the films. Wikipedia: \"Transporter: The Series ... is an action-thriller television series, a spinoff of the Transporter film series\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Transporter:_The_Series&oldid=1387315385",
   "https://en.wikipedia.org/w/index.php?title=Transporter_(franchise)&oldid=1386769486"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "europacorp",
  "label": "Europacorp",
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
 }
];
export const PLATFORMS: Platform[] = [
 {
  "id": "tv",
  "label": "TV",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["transporter-films","transporter-reboot","transporter-tv"];

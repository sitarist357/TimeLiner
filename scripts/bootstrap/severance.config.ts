// Severance: One continuity. The Lexington Letter is included as canon: the Severance Wiki calls it "a free ebook by the creators of Severance … Considered canonical", and W
// Generated from research (w7/research-severance.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'severance', name: "Severance", short_name: "Severance", order: 148, enabled: true,
  accent: { primary: '#2B6F8A', secondary: '#D9E4E8' }, default_continuity: 'severance-main', data_dir: 'severance', last_verified: null,
  description: "Dan Erickson's Apple TV series about Lumon Industries workers whose work and home memories are surgically split, with the tie-in e-book The Lexington Letter.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "severance-main",
  "universe": "severance",
  "name": "Severance",
  "short_name": "Severance",
  "order": 1,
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
  "description": "The Apple TV series (2022–) and its canon tie-in e-book, The Lexington Letter. Wikipedia: \"[Severance Wiki] The Lexington Letter is a free ebook by the creators of Severance, supplementing and fleshing out the world of the show. Considered canonical, it offers many clues to in-universe mysteries\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Severance_(TV_series)&oldid=1387249381",
   "https://severance-tv.fandom.com/wiki/The_Lexington_Letter?oldid=3238"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "red-hour-productions",
  "label": "Red Hour Productions",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "apple-books",
  "label": "Apple Books",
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
  "id": "apple-books",
  "label": "apple-books",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["severance-main"];

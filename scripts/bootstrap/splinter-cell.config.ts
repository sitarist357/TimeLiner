// Tom Clancy's Splinter Cell: One continuity. Wikipedia (Deathwatch): Derek Kolstad "wrote the story such that the history behind the games was canon for the show", and the show follows Fish
// Generated from research (w7/research-splinter-cell.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'splinter-cell', name: "Tom Clancy's Splinter Cell", short_name: "Splinter Cell", order: 109, enabled: true,
  accent: { primary: '#7BC043', secondary: '#1F2A1F' }, default_continuity: 'splinter-cell-main', data_dir: 'splinter-cell', last_verified: null,
  description: "Ubisoft's stealth-espionage series: Sam Fisher of the NSA's Third Echelon, and later Fourth Echelon, from 2004 to the 2025 Netflix series Deathwatch, with the tie-in novels.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "splinter-cell-main",
  "universe": "splinter-cell",
  "name": "Splinter Cell (games, novels and Deathwatch)",
  "short_name": "Splinter Cell",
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
  "description": "Sam Fisher and the Echelon programs, from the 2004 Georgian crisis to Deathwatch: the games, the tie-in novels and the Netflix series in one dated timeline. Wikipedia: \"he wrote the story such that the history behind the games was canon for the show.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Splinter_Cell%3A_Deathwatch&oldid=1387252226",
   "https://splintercell.fandom.com/wiki/Timeline?oldid=58380"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "grant-blackwood",
  "label": "Grant Blackwood",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "ubisoft-montreal",
  "label": "Ubisoft Montreal",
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
  "id": "ubisoft-milan",
  "label": "Ubisoft Milan",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "peter-telep",
  "label": "Peter Telep",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "ubisoft-toronto",
  "label": "Ubisoft Toronto",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "james-swallow",
  "label": "James Swallow",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "ubisoft-film-television",
  "label": "Ubisoft Film Television",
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
export const SORT_BY_YEAR = ["splinter-cell-main"];

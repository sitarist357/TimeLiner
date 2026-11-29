// Red Dead: Three continuities. Redemption, Redemption 2 and Online share one: "The game's main story is set in 1899, 12 years before Red Dead Redemption" and Online is "Se
// Generated from research (w7/research-red-dead-redemption.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'red-dead-redemption', name: "Red Dead", short_name: "Red Dead", order: 277, enabled: true,
  accent: { primary: '#8B0000', secondary: '#C9A227' }, default_continuity: 'rdr-main', data_dir: 'red-dead-redemption', last_verified: null,
  description: "Rockstar's Wild West series: Red Dead Revolver (1880s), Red Dead Redemption (1911) with its zombie expansion, and its prequel Red Dead Redemption 2 (1899) with Red Dead Online.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "rdr-main",
  "universe": "red-dead-redemption",
  "name": "Red Dead Redemption (Redemption, Redemption 2 and Online)",
  "short_name": "Red Dead Redemption",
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
  "description": "Red Dead Redemption (1911), its prequel Red Dead Redemption 2 (1899, epilogue 1907) and Red Dead Online (1898). Wikipedia: \"[Red Dead Redemption] A prequel, Red Dead Redemption 2, was released in October 2018. … The game's main story is set in 1899, 12 years before Red Dead Redemption. [Red Dead Online] Set one year before the single-player story, in 1898\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Red_Dead_Redemption&oldid=1387985081",
   "https://en.wikipedia.org/w/index.php?title=Red_Dead_Redemption_2&oldid=1387449252",
   "https://en.wikipedia.org/w/index.php?title=Red_Dead_Online&oldid=1384343890"
  ],
  "notes": ""
 },
 {
  "id": "rdr-revolver",
  "universe": "red-dead-redemption",
  "name": "Red Dead Revolver",
  "short_name": "Red Dead Revolver",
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
  "description": "The 2004 game, set in the 1880s. Kept apart from the Redemption games. Wikipedia: \"[Wikipedia, Red Dead (series)] In terms of canonicity to the Redemption followup series, Dan Houser suggested that Revolver is set in a separate universe, but a version of the events in the plot could still have taken place due to the nature of legends told in the Red Dead games' world. [Red Dead Wiki, Timeline] The events of Red Dead Revolver and Undead Nightmare are considered separate canons.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Red_Dead_(series)&oldid=1386319677",
   "https://reddead.fandom.com/wiki/Timeline?oldid=477760"
  ],
  "notes": ""
 },
 {
  "id": "rdr-undead",
  "universe": "red-dead-redemption",
  "name": "Red Dead Redemption: Undead Nightmare",
  "short_name": "Red Dead Redemption: Undead Nightmare",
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
  "description": "The non-canon zombie expansion, an alternate timeline of the 1911 game. Wikipedia: \"[Wikipedia, Undead Nightmare] adds a non-canonical, horror–themed single-player campaign … Set in an alternate timeline from the base game's story. [Red Dead (series)] Undead Nightmare is a non-canonical expansion to Red Dead Redemption\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Red_Dead_Redemption:_Undead_Nightmare&oldid=1382910263",
   "https://en.wikipedia.org/w/index.php?title=Red_Dead_(series)&oldid=1386319677"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "rockstar-san-diego",
  "label": "Rockstar San Diego",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "rockstar-games",
  "label": "Rockstar Games",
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
export const SORT_BY_YEAR = ["rdr-main","rdr-revolver","rdr-undead"];

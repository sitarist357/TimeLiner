// Die Hard: Films: one continuity of direct sequels. The novel Nothing Lasts Forever is its own continuity: it has a different hero ("detective Joseph Leland"), it is "a se
// Generated from research (w7/research-die-hard.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'die-hard', name: "Die Hard", short_name: "Die Hard", order: 98, enabled: true,
  accent: { primary: '#C1440E', secondary: '#1C1C1C' }, default_continuity: 'die-hard-films', data_dir: 'die-hard', last_verified: null,
  description: "NYPD detective John McClane against terrorists and thieves in five films (1988–2013), plus Roderick Thorp's 1979 source novel Nothing Lasts Forever.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "die-hard-films",
  "universe": "die-hard",
  "name": "Die Hard (films)",
  "short_name": "Die Hard",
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
  "description": "The five John McClane films (1988–2013). Real-world calendar. Wikipedia: \"[Die Hard Wiki, Die Hard] On Christmas Eve of 1988, John McClane sits on a flight headed towards Los Angeles … [Die Hard 2] The story begins on Christmas Eve 1990, two years after the Nakatomi Plaza incident.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Die_Hard_(franchise)&oldid=1387500141",
   "https://diehard.fandom.com/wiki/Die_Hard?oldid=26676",
   "https://diehard.fandom.com/wiki/Die_Hard_2?oldid=26677"
  ],
  "notes": ""
 },
 {
  "id": "die-hard-novel",
  "universe": "die-hard",
  "name": "Nothing Lasts Forever (novel)",
  "short_name": "Nothing Lasts Forever",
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
  "description": "Roderick Thorp's 1979 novel, the basis for Die Hard. Different hero (retired detective Joe Leland), building and ending, and a sequel to Thorp's The Detective (1966), so it is kept apart. Wikipedia: \"Nothing Lasts Forever is a 1979 action thriller novel by American author Roderick Thorp, a sequel to his 1966 novel The Detective. It continues the story of detective Joseph Leland … The novel is mostly known through its 1988 film adaptation Die Hard\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Nothing_Lasts_Forever_(Thorp_novel)&oldid=1388274107"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "roderick-thorp",
  "label": "Roderick Thorp",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "gordon-company",
  "label": "Gordon Company",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "cinergi-pictures",
  "label": "Cinergi Pictures",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "cheyenne-enterprises",
  "label": "Cheyenne Enterprises",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "giant-pictures",
  "label": "Giant Pictures",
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
export const SORT_BY_YEAR = ["die-hard-films","die-hard-novel"];

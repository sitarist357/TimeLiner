// Arcane: One continuity: the two seasons of Arcane. The series is "set in Riot's League of Legends universe", but the League of Legends Wiki treats it as a universe of i
// Generated from research (w7/research-arcane.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'arcane', name: "Arcane", short_name: "Arcane", order: 149, enabled: true,
  accent: { primary: '#5BC0EB', secondary: '#E6458B' }, default_continuity: 'arcane-main', data_dir: 'arcane', last_verified: null,
  description: "Riot Games and Fortiche's animated Netflix series about the sisters Vi and Jinx, caught between the cities of Piltover and Zaun.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "arcane-main",
  "universe": "arcane",
  "name": "Arcane",
  "short_name": "Arcane",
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
  "description": "Riot Games and Fortiche's animated Netflix series (2021–2024), set in Piltover and Zaun. Wikipedia: \"[Wikipedia] Set in Riot's League of Legends universe … [League of Legends Wiki] Arcane is a series of alternate universe skins in League of Legends that tells the story of Arcane.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Arcane_(TV_series)&oldid=1387190091",
   "https://leagueoflegends.fandom.com/wiki/Arcane_(Universe)?oldid=3748902",
   "https://leagueoflegends.fandom.com/wiki/Canonical_inconsistencies?oldid=3749279"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "fortiche",
  "label": "Fortiche",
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
export const SORT_BY_YEAR = ["arcane-main"];

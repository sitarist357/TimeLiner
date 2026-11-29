// The Sopranos: One continuity. The film is a prequel to the series: Wikipedia calls it "prequel to David Chase's HBO series The Sopranos", and the Sopranos Wiki keeps one chro
// Generated from research (w7/research-the-sopranos.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'the-sopranos', name: "The Sopranos", short_name: "The Sopranos", order: 170, enabled: true,
  accent: { primary: '#8B1A1A', secondary: '#1A1A1A' }, default_continuity: 'sopranos', data_dir: 'the-sopranos', last_verified: null,
  description: "David Chase's HBO crime drama about New Jersey mob boss Tony Soprano (six seasons, 1999 to 2007) and its 2021 prequel film The Many Saints of Newark, set in 1967 to 1972.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "sopranos",
  "universe": "the-sopranos",
  "name": "The Sopranos (series and prequel film)",
  "short_name": "The Sopranos",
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
  "description": "The six seasons of the HBO series and the prequel film The Many Saints of Newark, which shares its characters and its calendar. Wikipedia: \"[Wikipedia] \"The Many Saints of Newark (marketed with the subtitle A Sopranos Story) is a 2021 American crime drama film serving as prequel to David Chase's HBO series The Sopranos (1999–2007).\" [Sopranos Wiki, Timeline] \"This article is about the complete chronology of the universe of The Sopranos and The Many Saints of Newark.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Many_Saints_of_Newark&oldid=1382307472",
   "https://sopranos.fandom.com/wiki/Timeline?oldid=44597"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "chase-films",
  "label": "Chase Films",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "new-line-cinema",
  "label": "New Line Cinema",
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
export const SORT_BY_YEAR = ["sopranos"];

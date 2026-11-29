// The Last Kingdom: The series and film are one continuity (the film "is the sequel and conclusion to the television series"). The novels are their own continuity: Wikipedia says s
// Generated from research (w7/research-the-last-kingdom.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'the-last-kingdom', name: "The Last Kingdom", short_name: "Last Kingdom", order: 293, enabled: true,
  accent: { primary: '#4A5A3C', secondary: '#1D1F24' }, default_continuity: 'tlk-screen', data_dir: 'the-last-kingdom', last_verified: null,
  description: "Uhtred of Bebbanburg's life across the making of England, from the Great Heathen Army in 866 to Brunanburh in 937, as a BBC/Netflix series and film and as Bernard Cornwell's Saxon Stories novels.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "tlk-screen",
  "universe": "the-last-kingdom",
  "name": "The Last Kingdom (series and film)",
  "short_name": "The Last Kingdom",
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
  "description": "The BBC/Netflix series (5 series) and the 2023 film Seven Kings Must Die. Wikipedia: \"[Film] It is the sequel and conclusion to the television series The Last Kingdom. [Series] The series covers the years 866-878 ... 917-920.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Last_Kingdom_(TV_series)&oldid=1388262123",
   "https://en.wikipedia.org/w/index.php?title=The_Last_Kingdom:_Seven_Kings_Must_Die&oldid=1369240232"
  ],
  "notes": ""
 },
 {
  "id": "tlk-novels",
  "universe": "the-last-kingdom",
  "name": "The Saxon Stories (novels)",
  "short_name": "The Saxon Stories",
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
  "description": "Bernard Cornwell's 13 Saxon Stories novels, kept apart from the screen adaptation. Wikipedia: \"Series 3-5 \"adapts Cornwell's ... novels, although there are significant plot changes from the novels compared to the previous two series\" (Wikipedia, series article). The Saxon Stories timeline table gives each novel's period.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Saxon_Stories&oldid=1370364516",
   "https://en.wikipedia.org/w/index.php?title=The_Last_Kingdom_(TV_series)&oldid=1388262123"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "carnival-film-television",
  "label": "Carnival Film Television",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "bernard-cornwell",
  "label": "Bernard Cornwell",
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
export const SORT_BY_YEAR = ["tlk-screen","tlk-novels"];

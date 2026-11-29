// A Nightmare on Elm Street: Four continuities. The 2010 film is a remake, kept apart. New Nightmare is kept apart as "non-canonical" ("followed by the non-canonical Wes Craven's New Nightm
// Generated from research (w7/research-a-nightmare-on-elm-street.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'a-nightmare-on-elm-street', name: "A Nightmare on Elm Street", short_name: "Elm Street", order: 166, enabled: true,
  accent: { primary: '#8B0000', secondary: '#1A1A1A' }, default_continuity: 'elm-main', data_dir: 'a-nightmare-on-elm-street', last_verified: null,
  description: "Freddy Krueger films: the 1984 original and its sequels, the 2010 remake, Wes Craven's New Nightmare and the Freddy's Nightmares TV series.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "elm-main",
  "universe": "a-nightmare-on-elm-street",
  "name": "A Nightmare on Elm Street (films 1984-2003)",
  "short_name": "A Nightmare on Elm Street",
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
  "description": "The original line: the 1984 film, its sequels to Freddy's Dead, and Freddy vs. Jason (a crossover shared with Friday the 13th, noted only). Wikipedia: \"A series of sequels produced by the independent film company New Line Cinema followed.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=A_Nightmare_on_Elm_Street_%28franchise%29&oldid=1387793241"
  ],
  "notes": ""
 },
 {
  "id": "elm-2010",
  "universe": "a-nightmare-on-elm-street",
  "name": "A Nightmare on Elm Street (2010 remake)",
  "short_name": "A Nightmare on Elm Street",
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
  "description": "Platinum Dunes remake, its own continuity. Wikipedia: \"it is a remake of Wes Craven's 1984 film of the same name\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=A_Nightmare_on_Elm_Street_%282010_film%29&oldid=1388461758"
  ],
  "notes": ""
 },
 {
  "id": "elm-meta",
  "universe": "a-nightmare-on-elm-street",
  "name": "Wes Craven's New Nightmare (meta)",
  "short_name": "Wes Craven's New Nightmare",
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
  "description": "Non-canonical meta film, per the Freddy's Dead article. Wikipedia: \"followed by the non-canonical Wes Craven's New Nightmare in 1994\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Freddy's_Dead:_The_Final_Nightmare&oldid=1386190797",
   "https://en.wikipedia.org/w/index.php?title=Wes_Craven's_New_Nightmare&oldid=1386442223"
  ],
  "notes": ""
 },
 {
  "id": "elm-tv",
  "universe": "a-nightmare-on-elm-street",
  "name": "Freddy's Nightmares (TV anthology)",
  "short_name": "Freddy's Nightmares",
  "order": 4,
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
  "description": "Anthology series, kept apart from the films. Wikipedia: \"Beginning on October 8, 1988, Freddy's Nightmares was an anthology series, in the vein of The Twilight Zone, which featured different horror stories each week.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=A_Nightmare_on_Elm_Street_%28franchise%29&oldid=1387793241"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "new-line-cinema",
  "label": "New Line Cinema",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "platinum-dunes",
  "label": "Platinum Dunes",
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
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["elm-main","elm-2010","elm-meta","elm-tv"];

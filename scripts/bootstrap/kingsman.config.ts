// Kingsman: Films (The Secret Service, The Golden Circle, The King's Man) are one continuity: the franchise table groups them and calls The King's Man 'Prequel film'. The c
// Generated from research (w7/research-kingsman.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'kingsman', name: "Kingsman", short_name: "Kingsman", order: 204, enabled: true,
  accent: { primary: '#1F3A5F', secondary: '#C9A227' }, default_continuity: 'kingsman-films', data_dir: 'kingsman', last_verified: null,
  description: "Eggsy Unwin and the Kingsman spy agency: the Matthew Vaughn films (2014-2021) and the Millarworld comics that started them.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "kingsman-films",
  "universe": "kingsman",
  "name": "Kingsman films",
  "short_name": "Kingsman films",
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
  "description": "Film series: The Secret Service (2014), The Golden Circle (2017) and the prequel The King's Man (2021). Wikipedia: \"it is a prequel to Kingsman: The Secret Service (2014) and Kingsman: The Golden Circle (2017)\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_King%27s_Man&oldid=1388129834",
   "https://en.wikipedia.org/w/index.php?title=Kingsman_(franchise)&oldid=1387222199"
  ],
  "notes": ""
 },
 {
  "id": "kingsman-comics",
  "universe": "kingsman",
  "name": "Kingsman comics",
  "short_name": "Kingsman comics",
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
  "description": "Mark Millar and Dave Gibbons comics (2012-2018) and one-shots, kept separate from the films. Wikipedia: \"Kingsman is an American comic book series that debuted in 2012 with the first graphic novel, subtitled The Secret Service\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Kingsman_(comics)&oldid=1383575692"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "studio-not-stated",
  "label": "Studio Not Stated",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "marvel-comics",
  "label": "Marvel Comics",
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
  "id": "comic",
  "label": "comic",
  "kind": "broadcast",
  "note": ""
 },
 {
  "id": "comic-annual",
  "label": "comic annual",
  "kind": "broadcast",
  "note": ""
 },
 {
  "id": "playboy-magazine",
  "label": "Playboy Magazine",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["kingsman-films","kingsman-comics"];

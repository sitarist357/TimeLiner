// The Equalizer: Three separate continuities, per the franchise article: "It originated with a CBS television series from 1985 to 1989 starring Edward Woodward. The concept was 
// Generated from research (w7/research-the-equalizer.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'the-equalizer', name: "The Equalizer", short_name: "Equalizer", order: 99, enabled: true,
  accent: { primary: '#2E3A46', secondary: '#B08D57' }, default_continuity: 'equalizer-films', data_dir: 'the-equalizer', last_verified: null,
  description: "A former intelligence agent who helps people with nowhere else to turn: the 1985 Edward Woodward series, the Denzel Washington films and the 2021 Queen Latifah series.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "equalizer-1985",
  "universe": "the-equalizer",
  "name": "The Equalizer (1985 TV series)",
  "short_name": "The Equalizer",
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
  "description": "The original CBS series (1985–1989) starring Edward Woodward as Robert McCall, a retired intelligence agent in New York City. Wikipedia: \"It originated with a CBS television series from 1985 to 1989 starring Edward Woodward. The concept was thereafter rebooted twice with a trilogy of movies … starring Denzel Washington and a re-imagined 2021 television series\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Equalizer&oldid=1387207708",
   "https://en.wikipedia.org/w/index.php?title=The_Equalizer_(1985_TV_series)&oldid=1387207692"
  ],
  "notes": ""
 },
 {
  "id": "equalizer-films",
  "universe": "the-equalizer",
  "name": "The Equalizer (films)",
  "short_name": "The Equalizer",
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
  "description": "The Antoine Fuqua / Denzel Washington trilogy (2014–2023), a reboot based on the 1985 series. Wikipedia: \"The concept was thereafter rebooted twice with a trilogy of movies (The Equalizer in 2014, The Equalizer 2 in 2018, and The Equalizer 3 in 2023) starring Denzel Washington\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Equalizer&oldid=1387207708",
   "https://en.wikipedia.org/w/index.php?title=The_Equalizer_(film)&oldid=1379670118"
  ],
  "notes": ""
 },
 {
  "id": "equalizer-2021",
  "universe": "the-equalizer",
  "name": "The Equalizer (2021 TV series)",
  "short_name": "The Equalizer",
  "order": 3,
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
  "description": "The CBS reboot (2021–2025) starring Queen Latifah as Robyn McCall. Wikipedia: \"It is the reboot of the original series of the same name created by Michael Sloan and Richard Lindheim.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Equalizer_(2021_TV_series)&oldid=1388003364",
   "https://en.wikipedia.org/w/index.php?title=The_Equalizer&oldid=1387207708"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "universal-television",
  "label": "Universal Television",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "columbia-pictures",
  "label": "Columbia Pictures",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "davis-entertainment",
  "label": "Davis Entertainment",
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
export const SORT_BY_YEAR = ["equalizer-1985","equalizer-films","equalizer-2021"];

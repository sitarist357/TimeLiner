// The Simpsons: One continuity: the film is a feature of the series. Wikipedia: "The series uses a floating timeline in which episodes generally take place in the year the epis
// Generated from research (w7/research-the-simpsons.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'the-simpsons', name: "The Simpsons", short_name: "The Simpsons", order: 181, enabled: true,
  accent: { primary: '#FED90F', secondary: '#1F75FE' }, default_continuity: 'simpsons-main', data_dir: 'the-simpsons', last_verified: null,
  description: "Matt Groening's animated sitcom on Fox, now past 38 seasons, and The Simpsons Movie. The timeline floats, so nothing is dated by year.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "simpsons-main",
  "universe": "the-simpsons",
  "name": "The Simpsons (series and film)",
  "short_name": "The Simpsons",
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
  "description": "The Fox series (38 seasons so far) and The Simpsons Movie, on a floating timeline. Wikipedia: \"The series uses a floating timeline in which episodes generally take place in the year the episode is produced. Flashbacks and flashforwards do occasionally depict the characters at other points in their lives, with the timeline of these depictions also generally floating\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Simpsons&oldid=1388644556",
   "https://en.wikipedia.org/w/index.php?title=The_Simpsons_Movie&oldid=1387337555"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "gracie-films",
  "label": "Gracie Films",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "20th-century-fox-animation",
  "label": "20th Century Fox Animation",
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
export const SORT_BY_YEAR = ["simpsons-main"];

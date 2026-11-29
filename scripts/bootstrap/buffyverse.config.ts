// Buffyverse: The TV series and the 1992 film are separate: Wikipedia says the show "is based on the 1992 film written by Whedon, although they are separate and distinct prod
// Generated from research (w7/research-buffyverse.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'buffyverse', name: "Buffyverse", short_name: "Buffyverse", order: 232, enabled: true,
  accent: { primary: '#8B0000', secondary: '#1A1A2E' }, default_continuity: 'buffy-main', data_dir: 'buffyverse', last_verified: null,
  description: "Joss Whedon's Buffy the Vampire Slayer and its spin-off Angel, the Season 8 to 12 comics that continue them, and the separate 1992 film.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "buffy-main",
  "universe": "buffyverse",
  "name": "Buffyverse (TV series and canon comics)",
  "short_name": "Buffyverse",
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
  "description": "Buffy the Vampire Slayer (TV), Angel (TV) and the Dark Horse and IDW comics that continue them. Wikipedia: \"\"The show's concept is based on the 1992 film written by Whedon, although they are separate and distinct productions.\" (Buffy, Wikipedia). Season Eight \"serves as a canonical continuation of the television series\"; Angel: After the Fall is \"a canonical continuation of the Angel television series\".\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Buffy_the_Vampire_Slayer&oldid=1387196225",
   "https://en.wikipedia.org/w/index.php?title=Buffy_the_Vampire_Slayer_Season_Eight&oldid=1387280690",
   "https://en.wikipedia.org/w/index.php?title=Angel:_After_the_Fall&oldid=1380309051",
   "https://buffy.fandom.com/wiki/Chronology?oldid=310262"
  ],
  "notes": ""
 },
 {
  "id": "buffy-film",
  "universe": "buffyverse",
  "name": "Buffy the Vampire Slayer (1992 film)",
  "short_name": "Buffy the Vampire Slayer",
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
  "description": "The 1992 film, which the TV series treats as a separate production. Wikipedia: \"\"…although they are separate and distinct productions.\" The Buffy Wiki Chronology marks the film with an asterisk: \"The stories which type is marked with an asterisk (*) are those from dubious or non-canon sources.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Buffy_the_Vampire_Slayer&oldid=1387196225",
   "https://buffy.fandom.com/wiki/Chronology?oldid=310262"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "mutant-enemy-productions",
  "label": "Mutant Enemy Productions",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "joss-whedon",
  "label": "Joss Whedon",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "brian-lynch",
  "label": "Brian Lynch",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "christos-gage",
  "label": "Christos Gage",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "kuzui-enterprises",
  "label": "Kuzui Enterprises",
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
export const SORT_BY_YEAR = ["buffy-main","buffy-film"];

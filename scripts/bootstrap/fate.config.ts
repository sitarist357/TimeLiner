// Fate: The visual novel and each route adaptation are separate continuities (the 2006 anime, the 2010 UBW film, the 2014 UBW TV series and the Heaven's Feel films), be
// Generated from research (w7/research-fate.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'fate', name: "Fate", short_name: "Fate", order: 246, enabled: true,
  accent: { primary: '#B8860B', secondary: '#8B0000' }, default_continuity: 'fate-vn', data_dir: 'fate', last_verified: null,
  description: "Type-Moon's Fate series: the Fate/stay night visual novel and its route adaptations, the Fourth Holy Grail War (Fate/Zero, 1994), Apocrypha, Extra, Grand Order, Prisma Illya, the Case Files and strange Fake.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "fate-vn",
  "universe": "fate",
  "name": "Fate/stay night (visual novel)",
  "short_name": "Fate/stay night",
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
  "description": "The Fate/stay night visual novel with its three routes (Fate, Unlimited Blade Works, Heaven's Feel). Wikipedia: \"[Wikipedia] \"The story takes place through three distinct routes: Fate, Unlimited Blade Works, and Heaven's Feel.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Fate/Stay_Night&oldid=1385421442"
  ],
  "notes": ""
 },
 {
  "id": "fate-sn-2006",
  "universe": "fate",
  "name": "Fate/stay night (2006 anime)",
  "short_name": "Fate/stay night",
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
  "description": "Studio Deen's 2006 TV series, based on the Fate route. Wikipedia: \"[Wikipedia] \"a 24-episode anime series by Studio Deen, based on the Fate route.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Fate/Stay_Night&oldid=1385421442"
  ],
  "notes": ""
 },
 {
  "id": "fate-ubw-film",
  "universe": "fate",
  "name": "Fate/stay night: Unlimited Blade Works (2010 film)",
  "short_name": "Fate/stay night: Unlimited Blade Works",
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
  "description": "Studio Deen's 2010 film of the Unlimited Blade Works route. Wikipedia: \"[Wikipedia] \"Unlimited Blade Works covers the events of the second route of the visual novel\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Fate/Stay_Night:_Unlimited_Blade_Works_(film)&oldid=1383385765"
  ],
  "notes": ""
 },
 {
  "id": "fate-ubw-tv",
  "universe": "fate",
  "name": "Fate/stay night: Unlimited Blade Works (2014 TV series)",
  "short_name": "Fate/stay night: Unlimited Blade Works",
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
  "description": "Ufotable's 2014-2015 TV series, primarily based on the Unlimited Blade Works route. Wikipedia: \"[Wikipedia] \"The narrative is primarily based on the Unlimited Blade Works story route from the visual novel\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Fate/Stay_Night:_Unlimited_Blade_Works_(TV_series)&oldid=1383385191"
  ],
  "notes": ""
 },
 {
  "id": "fate-hf",
  "universe": "fate",
  "name": "Fate/stay night: Heaven's Feel (film trilogy)",
  "short_name": "Fate/stay night: Heaven's Feel",
  "order": 5,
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
  "description": "Ufotable's film trilogy adapting the Heaven's Feel route. Wikipedia: \"[Wikipedia] \"The trilogy adapts Heaven's Feel, the third and final route of the Fate/Stay Night visual novel.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Fate/Stay_Night:_Heaven's_Feel&oldid=1383385968"
  ],
  "notes": ""
 },
 {
  "id": "fate-zero",
  "universe": "fate",
  "name": "Fate/Zero",
  "short_name": "Fate/Zero",
  "order": 6,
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
  "description": "The prequel novels and Ufotable anime about the Fourth Holy Grail War (1994). Wikipedia: \"[Wikipedia] \"It serves as a prequel to all routes in the Fate/stay night visual novel.\" [TYPE-MOON Wiki, Timeline] \"While presented as a prequel to Fate/stay night, it is actually a subtly different Parallel World.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Fate/Zero&oldid=1382565598",
   "https://typemoon.fandom.com/wiki/Timeline?oldid=414274"
  ],
  "notes": ""
 },
 {
  "id": "fate-apocrypha",
  "universe": "fate",
  "name": "Fate/Apocrypha",
  "short_name": "Fate/Apocrypha",
  "order": 7,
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
  "description": "The Great Holy Grail War world: a parallel world to Fate/stay night where the Greater Grail was removed from Fuyuki after the Third War. Wikipedia: \"[TYPE-MOON Wiki, Fate/Apocrypha] \"The setting of Fate/Apocrypha is a parallel world to Fate/stay night and its prequel Fate/Zero where the Greater Grail was removed from Fuyuki after the Third Holy Grail War\"\"",
  "source_urls": [
   "https://typemoon.fandom.com/wiki/Fate/Apocrypha?oldid=413688"
  ],
  "notes": ""
 },
 {
  "id": "fate-extra",
  "universe": "fate",
  "name": "Fate/Extra (game)",
  "short_name": "Fate/Extra",
  "order": 8,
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
  "description": "The Moon Cell world of the Fate/Extra game. Wikipedia: \"[Wikipedia] \"The Fate/Extra storyline is set in one of the multiverses (alternate histories) of the Fate universe, and as such, it is not the same world as that of Fate/Stay Night.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Fate/Extra&oldid=1386312420"
  ],
  "notes": ""
 },
 {
  "id": "fate-extra-last-encore",
  "universe": "fate",
  "name": "Fate/Extra Last Encore (anime)",
  "short_name": "Fate/Extra Last Encore",
  "order": 9,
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
  "description": "Shaft's anime, an alternate-history continuation of the game. Wikipedia: \"[Wikipedia] \"it is not a faithful adaptation but rather an alternate-history continuation that diverges near the end of the game's narrative and follows a different continuity within the Fate/Extra setting.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Fate/Extra_Last_Encore&oldid=1388266133"
  ],
  "notes": ""
 },
 {
  "id": "fate-fgo",
  "universe": "fate",
  "name": "Fate/Grand Order",
  "short_name": "Fate/Grand Order",
  "order": 10,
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
  "description": "The mobile game and its anime adaptations (First Order, Camelot, Babylonia, Solomon). Wikipedia: \"[TYPE-MOON Wiki, Timeline] \"Fate/Grand Order is Lostbelt Zero, a Lostbelt that diverged from a Singularity set in 2004.\" ... \"it is a different World Line/Parallel World than the 'Case Files'\"\"",
  "source_urls": [
   "https://typemoon.fandom.com/wiki/Timeline?oldid=414274",
   "https://en.wikipedia.org/w/index.php?title=Fate/Grand_Order&oldid=1385718765"
  ],
  "notes": ""
 },
 {
  "id": "fate-prisma",
  "universe": "fate",
  "name": "Fate/kaleid liner Prisma Illya",
  "short_name": "Fate/kaleid liner Prisma Illya",
  "order": 11,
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
  "description": "The Prisma Illya manga and anime, an alternate-universe spin-off. Wikipedia: \"[Wikipedia] \"It is an alternate universe spin-off series of the Fate/stay night visual novel by Type-Moon, with Illyasviel von Einzbern being the protagonist.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Fate/kaleid_liner_Prisma_Illya&oldid=1387814482"
  ],
  "notes": ""
 },
 {
  "id": "fate-case-files",
  "universe": "fate",
  "name": "Lord El-Melloi II Case Files",
  "short_name": "Lord El-Melloi II Case Files",
  "order": 12,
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
  "description": "The Case Files novels and Rail Zeppelin anime, set after Fate/Zero and before Fate/stay night. Wikipedia: \"[Wikipedia] \"The novels are set between the events of Fate/Zero and Fate/stay night\" [TYPE-MOON Wiki, Timeline] Case Files \"takes place in the same world as stay night\" per Nasu, and is \"a different World Line/Parallel World\" from Grand Order.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Case_Files_of_Lord_El-Melloi_II&oldid=1383674302",
   "https://typemoon.fandom.com/wiki/Timeline?oldid=414274"
  ],
  "notes": ""
 },
 {
  "id": "fate-fake",
  "universe": "fate",
  "name": "Fate/strange Fake",
  "short_name": "Fate/strange Fake",
  "order": 13,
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
  "description": "Ryohgo Narita's novels and the A-1 Pictures anime, a Grail War in the western United States. Wikipedia: \"[TYPE-MOON Wiki, Timeline] \"World of Fate/strange Fake ... A future possibility ... somehow completely different despite having the same terms and reaching the same conclusion as Fate/stay night.\"\"",
  "source_urls": [
   "https://typemoon.fandom.com/wiki/Timeline?oldid=414274",
   "https://typemoon.fandom.com/wiki/Fate/strange_Fake?oldid=420334"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "type-moon",
  "label": "Type Moon",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "studio-deen",
  "label": "Studio Deen",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "ufotable",
  "label": "Ufotable",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "a-1-pictures",
  "label": "A 1 Pictures",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "shaft",
  "label": "Shaft",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "lasengle",
  "label": "Lasengle",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "lay-duce",
  "label": "Lay Duce",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "production-ig",
  "label": "Production Ig",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "cloverworks",
  "label": "Cloverworks",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "hiroshi-hiroyama",
  "label": "Hiroshi Hiroyama",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "silver-link",
  "label": "Silver Link",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "troyca",
  "label": "Troyca",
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
export const SORT_BY_YEAR = ["fate-vn","fate-sn-2006","fate-ubw-film","fate-ubw-tv","fate-hf","fate-zero","fate-apocrypha","fate-extra","fate-extra-last-encore","fate-fgo","fate-prisma","fate-case-files","fate-fake"];

// Gears of War: One continuity: Wikipedia says of the novels "The books expand on the games and detail events which occur in between installments", and its main chronology list
// Generated from research (w7/research-gears-of-war.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'gears-of-war', name: "Gears of War", short_name: "Gears of War", order: 250, enabled: true,
  accent: { primary: '#B3282D', secondary: '#2A2A2E' }, default_continuity: 'gow-main', data_dir: 'gears-of-war', last_verified: null,
  description: "Humanity's war against the Locust Horde on the planet Sera, from Emergence Day to the Swarm: the games, their story expansions and the tie-in novels, counted in years After Emergence.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "gow-main",
  "universe": "gears-of-war",
  "name": "Gears of War (games and novels)",
  "short_name": "Gears of War",
  "order": 1,
  "kind": "shared",
  "calendar": {
   "kind": "era",
   "before_label": "B.E.",
   "after_label": "A.E.",
   "has_year_zero": true,
   "label_position": "after",
   "pad": 0,
   "note": "Years are counted from Emergence Day (E-Day), when the Locust emerged: 0 A.E. is the year of E-Day, B.E. is before it. Wikipedia's chronology gives the games in years A.E. (\"Gears of War (14 years A.E.)\"); the Gears of War Wiki's Seran Calendar page explains that E-Day is 7 Fall 5992 on the older Seran calendar."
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
  "description": "The games, their story expansions and the tie-in novels, which Wikipedia says fill the gaps between the games. Years count from Emergence Day (A.E.). Wikipedia: \"[Wikipedia] A series of novels based on the Gears of War series were written by Karen Traviss. The books expand on the games and detail events which occur in between installments. [Gears Wiki, Seran Calendar] Years were designated to Before Emergence (B.E.) and After Emergence (A.E.), with 0 B.E./A.E. being year zero in this new calendar system.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Gears_of_War&oldid=1386854358",
   "https://gearsofwar.fandom.com/wiki/Seran_Calendar?oldid=179707"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "the-coalition",
  "label": "The Coalition",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "people-can-fly",
  "label": "People Can Fly",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "splash-damage",
  "label": "Splash Damage",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "epic-games",
  "label": "Epic Games",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "karen-traviss",
  "label": "Karen Traviss",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "michael-a-stackpole",
  "label": "Michael A Stackpole",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "jason-m-hough",
  "label": "Jason M Hough",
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
  "id": "xbox-series-x",
  "label": "Xbox Series X",
  "kind": "game-platform",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["gow-main"];

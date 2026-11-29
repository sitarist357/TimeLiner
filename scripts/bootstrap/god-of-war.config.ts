// God of War: One continuity for the games and the tie-in comics, because they tell one life of Kratos: the 2018 game article says the Norse game takes place "at least 150 ye
// Generated from research (w7/research-god-of-war.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'god-of-war', name: "God of War", short_name: "God of War", order: 108, enabled: true,
  accent: { primary: '#FF7207', secondary: '#4D86BB' }, default_continuity: 'god-of-war-main', data_dir: 'god-of-war', last_verified: null,
  description: "Santa Monica Studio's mythological action saga: Kratos from his Spartan youth and the Greek gods to the Norse realms, with Faye's story in Laufey, plus tie-in comics and novelizations.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "god-of-war-main",
  "universe": "god-of-war",
  "name": "God of War (games and comics)",
  "short_name": "God of War",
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
  "description": "Kratos's story from his Spartan youth through the Greek era to the Norse era, in the games and the tie-in comics. There are no calendar years; order is relative. Wikipedia: \"While the first seven games were loosely based on Greek mythology, this installment is loosely inspired by Norse mythology, taking place at least 150 years after God of War III (2010).\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=God_of_War_%282018_video_game%29&oldid=1385829487",
   "https://godofwar.fandom.com/wiki/God_of_War_%28series%29?oldid=194519"
  ],
  "notes": ""
 },
 {
  "id": "god-of-war-novels",
  "universe": "god-of-war",
  "name": "God of War novelizations",
  "short_name": "God of War novelizations",
  "order": 2,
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
  "description": "The three official novelizations, kept apart from the games they retell and linked to them with adapts. Wikipedia: \"The God of War novels recount the events of the games and offer deeper insights into their stories.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=God_of_War_%28franchise%29&oldid=1386313611"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "mega-cat-studios",
  "label": "Mega Cat Studios",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "santa-monica-studio",
  "label": "Santa Monica Studio",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "ready-at-dawn",
  "label": "Ready At Dawn",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "wildstorm",
  "label": "Wildstorm",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "javaground",
  "label": "Javaground",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "dark-horse-comics",
  "label": "Dark Horse Comics",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "matthew-stover",
  "label": "Matthew Stover",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "robert-e-vardeman",
  "label": "Robert E Vardeman",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "james-m-barlog",
  "label": "James M Barlog",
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
  "id": "facebook-messenger",
  "label": "facebook-messenger",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["god-of-war-main","god-of-war-novels"];

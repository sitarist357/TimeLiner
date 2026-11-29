// Mass Effect: One continuity. Wikipedia presents the trilogy, Andromeda, the novels, comics and Paragon Lost as one franchise on one calendar, and the Mass Effect Wiki's sing
// Generated from research (w7/research-mass-effect.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'mass-effect', name: "Mass Effect", short_name: "Mass Effect", order: 196, enabled: true,
  accent: { primary: '#1F6FEB', secondary: '#0B1020' }, default_continuity: 'me-main', data_dir: 'mass-effect', last_verified: null,
  description: "BioWare's space-opera RPG series: the Shepard trilogy (2183-2186), Andromeda (2819), the tie-in novels and comics, and the anime film Paragon Lost.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "me-main",
  "universe": "mass-effect",
  "name": "Mass Effect (games, novels, comics and film)",
  "short_name": "Mass Effect",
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
  "description": "The BioWare trilogy and Andromeda, the tie-in novels and comics, and the anime film Paragon Lost, all dated in Common Era years. Wikipedia: \"Wikipedia (Mass Effect): \"The fourth game takes place in the Heleus Cluster of the Andromeda galaxy, 634 years after the events of its predecessor. In the midst of events of the first three games, the combined races of the Milky Way sent a number of ships to Andromeda\". Mass Effect Wiki, Timeline: \"Numerous events are backdated ... 2183 to 2186 CE for the Shepard trilogy, 2819 CE for Mass Effect: \"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Mass_Effect&oldid=1386788298",
   "https://masseffect.fandom.com/wiki/Timeline?oldid=562065",
   "https://en.wikipedia.org/w/index.php?title=List_of_Mass_Effect_media&oldid=1386229806"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "bioware",
  "label": "Bioware",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "ironmonkey-studios",
  "label": "Ironmonkey Studios",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "drew-karpyshyn",
  "label": "Drew Karpyshyn",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "william-c-dietz",
  "label": "William C Dietz",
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
 },
 {
  "id": "n-k-jemisin",
  "label": "N K Jemisin",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "catherynne-m-valente",
  "label": "Catherynne M Valente",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "mac-walters",
  "label": "Mac Walters",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "jeremy-barlow",
  "label": "Jeremy Barlow",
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
 }
];
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["me-main"];

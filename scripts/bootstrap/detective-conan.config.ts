// Detective Conan: Manga, TV anime and films are separate continuities (project rule: nothing is merged). Detective Conan Wiki (Canon, oldid 413038): "In the Detective Conan fando
// Generated from research (w7/research-detective-conan.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'detective-conan', name: "Detective Conan", short_name: "Detective Conan", order: 238, enabled: true,
  accent: { primary: '#1F4E9E', secondary: '#C8102E' }, default_continuity: 'detective-conan-manga', data_dir: 'detective-conan', last_verified: null,
  description: "Gosho Aoyama's detective manga (known as Case Closed in North America), its long-running TV anime and the annual films.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "detective-conan-manga",
  "universe": "detective-conan",
  "name": "Detective Conan (manga)",
  "short_name": "Detective Conan",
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
  "description": "Gosho Aoyama's ongoing manga in Weekly Shōnen Sunday (since 1994). Wikipedia: \"Detective Conan canon is defined as the information, storylines, settings, and characters found in the manga and information given by Aoyama Gosho in interviews.\"",
  "source_urls": [
   "https://www.detectiveconanworld.com/wiki/Canon?oldid=413038",
   "https://en.wikipedia.org/w/index.php?title=Case_Closed&oldid=1387821375"
  ],
  "notes": ""
 },
 {
  "id": "detective-conan-anime",
  "universe": "detective-conan",
  "name": "Detective Conan (TV anime)",
  "short_name": "Detective Conan",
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
  "description": "The TMS Entertainment / ytv TV series, 33 seasons so far, with anime-original cases. Wikipedia: \"Other material is considered to be \"non-canon\", \"extended canon\", \"anime/movie only\", or \"fanon\".\"",
  "source_urls": [
   "https://www.detectiveconanworld.com/wiki/Canon?oldid=413038",
   "https://en.wikipedia.org/w/index.php?title=Case_Closed_%28TV_series%29&oldid=1388400840"
  ],
  "notes": ""
 },
 {
  "id": "detective-conan-films",
  "universe": "detective-conan",
  "name": "Detective Conan (films and specials)",
  "short_name": "Detective Conan",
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
  "description": "The annual April films (1997-2026), the Lupin III crossover film and the Episode One TV special: original stories, each outside the manga story. Wikipedia: \"Each film features an original plotline rather than being an adaptation of the manga's story.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=List_of_Case_Closed_films&oldid=1388668115"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "gosho-aoyama",
  "label": "Gosho Aoyama",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "tms-entertainment",
  "label": "Tms Entertainment",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "tms-kyokuichi",
  "label": "Tms Kyokuichi",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "tms",
  "label": "Tms",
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
export const PLATFORMS: Platform[] = [
 {
  "id": "nns",
  "label": "NNS",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["detective-conan-manga","detective-conan-anime","detective-conan-films"];

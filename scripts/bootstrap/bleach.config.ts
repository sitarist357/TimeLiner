// Bleach: Anime and manga are separate continuities (house rule). The 2004 series and Thousand-Year Blood War share the anime continuity: Wikipedia calls TYBW "a follow-u
// Generated from research (w7/research-bleach.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'bleach', name: "Bleach", short_name: "Bleach", order: 111, enabled: true,
  accent: { primary: '#F47B20', secondary: '#1C1C1C' }, default_continuity: 'bleach-anime', data_dir: 'bleach', last_verified: null,
  description: "Tite Kubo's manga about Soul Reaper Ichigo Kurosaki, its 2004 anime and the Thousand-Year Blood War sequel, four non-canon animated films and a 2018 live-action film.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "bleach-anime",
  "universe": "bleach",
  "name": "Bleach (anime)",
  "short_name": "Bleach",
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
  "description": "The 2004–2012 TV series (366 episodes, with anime-only arcs) and its sequel Bleach: Thousand-Year Blood War (2022–2026). Wikipedia: \"[Bleach (TV series)] Bleach: Thousand-Year Blood War, a follow-up series covering the manga's final story arc … [Bleach Wiki canon policy] The first 366 episodes of the anime are canon insofar … The Thousand-Year Blood War anime adaptation is considered canon due to its unique nature among the anime arcs as having extensive oversight by Tite Kubo\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Bleach_(TV_series)&oldid=1388244006",
   "https://bleach.fandom.com/wiki/Bleach_Wiki:Canon_Policy?oldid=597231"
  ],
  "notes": ""
 },
 {
  "id": "bleach-manga",
  "universe": "bleach",
  "name": "Bleach (manga)",
  "short_name": "Bleach",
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
  "description": "Tite Kubo's manga, serialized in Weekly Shōnen Jump 2001–2016 (74 volumes). Wikipedia: \"Bleach was serialized for 15 years in Shueisha's shōnen manga magazine Weekly Shōnen Jump from August 7, 2001, to August 22, 2016\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Bleach_(manga)&oldid=1387067876"
  ],
  "notes": ""
 },
 {
  "id": "bleach-anime-films-noncanon",
  "universe": "bleach",
  "name": "Bleach (animated films)",
  "short_name": "Bleach",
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
  "description": "The four Studio Pierrot films (2006–2010), which sit outside the story. Wikipedia: \"[Bleach Wiki canon policy] The Bleach movies are not considered to be canon. … [Memories of Nobody] The film exists outside of the main Bleach continuity, and is not intended to fit into the existing storyline\"",
  "source_urls": [
   "https://bleach.fandom.com/wiki/Bleach_Wiki:Canon_Policy?oldid=597231",
   "https://bleach.fandom.com/wiki/Bleach:_Memories_of_Nobody?oldid=607713"
  ],
  "notes": ""
 },
 {
  "id": "bleach-live-action",
  "universe": "bleach",
  "name": "Bleach (2018 live-action film)",
  "short_name": "Bleach",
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
  "description": "Shinsuke Sato's live-action adaptation of the first arc. Wikipedia: \"Bleach (also known onscreen as Bleach: The Soul Reaper Agent Arc) is a 2018 Japanese urban fantasy action film directed by Shinsuke Sato, and based on Tite Kubo's manga series Bleach.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Bleach_(2018_film)&oldid=1384984106"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "studio-pierrot",
  "label": "Studio Pierrot",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "tite-kubo",
  "label": "Tite Kubo",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "warner-bros-pictures-japan",
  "label": "Warner Bros Pictures Japan",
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
  "id": "weekly-sho-nen-jump",
  "label": "Weekly Shōnen Jump",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["bleach-anime","bleach-manga","bleach-anime-films-noncanon","bleach-live-action"];

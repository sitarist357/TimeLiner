// Fullmetal Alchemist: The 2003 anime is its own continuity because it diverges from the manga: Wikipedia calls it "a loose anime adaptation with a mostly original story" and its film
// Generated from research (w7/research-fullmetal-alchemist.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'fullmetal-alchemist', name: "Fullmetal Alchemist", short_name: "Fullmetal Alchemist", order: 186, enabled: true,
  accent: { primary: '#B3282D', secondary: '#C8A24A' }, default_continuity: 'fma-manga', data_dir: 'fullmetal-alchemist', last_verified: null,
  description: "Hiromu Arakawa's alchemy adventure: the manga, the faithful Brotherhood anime and Sacred Star of Milos, the separate 2003 anime and Conqueror of Shamballa, and the live-action films.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "fma-manga",
  "universe": "fullmetal-alchemist",
  "name": "Fullmetal Alchemist (manga and Brotherhood)",
  "short_name": "Fullmetal Alchemist",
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
  "description": "Arakawa's manga, the faithful 2009 anime Fullmetal Alchemist: Brotherhood, and the Brotherhood-era film The Sacred Star of Milos. Years are Amestrian calendar years as given by the FMA Wiki (1914-1915). Wikipedia: \"Fullmetal Alchemist: Brotherhood \"was conceived to create a faithful adaptation that directly follows the entire story from the original manga\" (Wikipedia). The FMA Wiki's timeline page is titled \"Timeline (Manga / 2009 Anime)\" and covers both. The Sacred Star of Milos is \"featuring an original story set during the time period of Brotherhood\" (Wikipedia, Fullmetal Alchemist).\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Fullmetal_Alchemist&oldid=1388650709",
   "https://en.wikipedia.org/w/index.php?title=Fullmetal_Alchemist%3A_Brotherhood&oldid=1386752224",
   "https://fma.fandom.com/wiki/Timeline/Manga?oldid=77660"
  ],
  "notes": ""
 },
 {
  "id": "fma-2003",
  "universe": "fullmetal-alchemist",
  "name": "Fullmetal Alchemist (2003 anime)",
  "short_name": "Fullmetal Alchemist",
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
  "description": "The 2003 Bones anime, which leaves the manga's plot part-way and tells its own ending, and its sequel film Conqueror of Shamballa. Separate from the manga continuity. Years are Amestrian calendar years from the FMA Wiki's 2003 Anime timeline. Wikipedia: \"\"a loose anime adaptation with a mostly original story, titled Fullmetal Alchemist, aired from 2003 to 2004, and the second adaptation, which faithfully adapts the original story of the manga, titled Fullmetal Alchemist: Brotherhood\" (Wikipedia, Fullmetal Alchemist); the film is \"a sequel and conclusion to the 2003 series\".\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Fullmetal_Alchemist&oldid=1388650709",
   "https://en.wikipedia.org/w/index.php?title=Fullmetal_Alchemist_%28TV_series%29&oldid=1386589004",
   "https://fma.fandom.com/wiki/Timeline/2003_Anime?oldid=77990"
  ],
  "notes": ""
 },
 {
  "id": "fma-live-action",
  "universe": "fullmetal-alchemist",
  "name": "Fullmetal Alchemist (live-action films)",
  "short_name": "Fullmetal Alchemist",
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
  "description": "The three Japanese live-action films (2017, and two in 2022), which retell the manga's story with their own continuity. No source gives calendar years: ordered only. Wikipedia: \"\"Two sequels were released in 2022: Fullmetal Alchemist: The Revenge of Scar and Fullmetal Alchemist: The Final Alchemy\" (Wikipedia, Fullmetal Alchemist (film)). The 2017 film is \"based on the manga series ... covering the first four volumes of the original storyline\".\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Fullmetal_Alchemist_%28film%29&oldid=1374270492"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "hiromu-arakawa",
  "label": "Hiromu Arakawa",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "bones",
  "label": "Bones",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "square-enix",
  "label": "Square Enix",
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
  "id": "monthly-sho-nen-gangan",
  "label": "Monthly Shōnen Gangan",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["fma-manga","fma-2003","fma-live-action"];

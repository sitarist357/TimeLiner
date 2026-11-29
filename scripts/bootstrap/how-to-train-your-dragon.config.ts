// How to Train Your Dragon: Five continuities. (1) httyd-main: the animated films and DreamWorks Dragons series and shorts. The article says the series is "Taking place between How to Trai
// Generated from research (w7/research-how-to-train-your-dragon.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'how-to-train-your-dragon', name: "How to Train Your Dragon", short_name: "How to Train Your Dragon", order: 160, enabled: true,
  accent: { primary: '#2C7BB6', secondary: '#0E2A47' }, default_continuity: 'httyd-main', data_dir: 'how-to-train-your-dragon', last_verified: null,
  description: "Cressida Cowell novels, DreamWorks Animation films (2010, 2014, 2019), the DreamWorks Dragons TV series and shorts, the 2025 live-action remake and the announced 2027 remake of the second film.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "httyd-main",
  "universe": "how-to-train-your-dragon",
  "name": "How to Train Your Dragon (films 1-3, DreamWorks Dragons series, shorts)",
  "short_name": "How to Train Your Dragon",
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
  "description": "DreamWorks Animation films 1-3, the DreamWorks Dragons series (Riders of Berk, Defenders of Berk, Race to the Edge) and the shorts/specials, in one shared timeline. Wikipedia: \"The series takes place between How to Train Your Dragon and How to Train Your Dragon 2 (DreamWorks Dragons article); How to Train Your Dragon 2 is set five years after the first film; Dawn of the Dragon Racers \"takes place three years before the events of the sequel, in between the events of Defenders of Berk and Race to the Edge.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=DreamWorks_Dragons&oldid=1387205852",
   "https://en.wikipedia.org/w/index.php?title=How_to_Train_Your_Dragon_2&oldid=1387392414",
   "https://en.wikipedia.org/w/index.php?title=Dawn_of_the_Dragon_Racers&oldid=1370079659"
  ],
  "notes": ""
 },
 {
  "id": "httyd-nine-realms",
  "universe": "how-to-train-your-dragon",
  "name": "DreamWorks Dragons: The Nine Realms",
  "short_name": "DreamWorks Dragons: The Nine Realms",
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
  "description": "Modern-day series set 1,300 years after The Hidden World, with a new cast. Wikipedia: \"The series is set in the modern world, 1,300 years after the events of How to Train Your Dragon: The Hidden World (2019).\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=DreamWorks_Dragons%3A_The_Nine_Realms&oldid=1387205868"
  ],
  "notes": ""
 },
 {
  "id": "httyd-rescue-riders",
  "universe": "how-to-train-your-dragon",
  "name": "DreamWorks Dragons: Rescue Riders",
  "short_name": "DreamWorks Dragons: Rescue Riders",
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
  "description": "Preschool series in the same universe with a new cast and locale; placement in the timeline is not stated. Wikipedia: \"It features a completely new cast of characters and locale compared to the original films and series, but is set in the same universe.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=How_to_Train_Your_Dragon_%28franchise%29&oldid=1388697517"
  ],
  "notes": ""
 },
 {
  "id": "httyd-live-action",
  "universe": "how-to-train-your-dragon",
  "name": "Live-action remakes (2025 film and 2027 sequel)",
  "short_name": "Live-action remakes",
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
  "description": "Live-action remake of the first film and announced remake of the second film. Wikipedia: \"How to Train Your Dragon is a 2025 fantasy film and a live-action remake of the 2010 animated film by DreamWorks Animation\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=How_to_Train_Your_Dragon_%282025_film%29&oldid=1387580393",
   "https://en.wikipedia.org/w/index.php?title=How_to_Train_Your_Dragon_%28franchise%29&oldid=1388697517"
  ],
  "notes": ""
 },
 {
  "id": "httyd-books",
  "universe": "how-to-train-your-dragon",
  "name": "Cressida Cowell novel series",
  "short_name": "Cressida Cowell novel series",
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
  "description": "The twelve novels plus the two School midquels, kept separate from the films and series. Wikipedia: \"Cowell has published twelve full novels, based around the adventures of a young Viking named Hiccup Horrendous Haddock the Third.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=How_to_Train_Your_Dragon_%28novel_series%29&oldid=1373555664"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "dreamworks-animation",
  "label": "Dreamworks Animation",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "cressida-cowell",
  "label": "Cressida Cowell",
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
export const SORT_BY_YEAR = ["httyd-main","httyd-nine-realms","httyd-rescue-riders","httyd-live-action","httyd-books"];

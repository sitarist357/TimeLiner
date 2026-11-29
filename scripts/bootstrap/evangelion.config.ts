// Neon Genesis Evangelion: Three continuities. (1) The TV series, Death & Rebirth and The End of Evangelion are one: Wikipedia says the film "serves as an ending to the anime television s
// Generated from research (w7/research-evangelion.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'evangelion', name: "Neon Genesis Evangelion", short_name: "Evangelion", order: 191, enabled: true,
  accent: { primary: '#6B2FA0', secondary: '#F28C28' }, default_continuity: 'eva-tv', data_dir: 'evangelion', last_verified: null,
  description: "Hideaki Anno's mecha series about Shinji Ikari and the Angels: the 1995 TV anime and its two 1997 films, Studio Khara's Rebuild of Evangelion films, and Yoshiyuki Sadamoto's manga.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "eva-tv",
  "universe": "evangelion",
  "name": "Neon Genesis Evangelion (TV series and films)",
  "short_name": "Neon Genesis Evangelion",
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
  "description": "The 1995-96 TV series with Death & Rebirth and The End of Evangelion, which the sources treat as the same story: the film is the alternate ending of the last two episodes. Wikipedia: \"[Wikipedia, The End of Evangelion] It serves as an ending to the anime television series Neon Genesis Evangelion … Taking place after the twenty-fourth episode of the series … both a remake of the final two episodes and an alternative ending to the original series. [Evangelion Wiki, What Is Canon?] \"In case of direct conflicts between first-tier sources, … End of Evangelion over the two ending epi\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Neon_Genesis_Evangelion&oldid=1388626651",
   "https://en.wikipedia.org/w/index.php?title=The_End_of_Evangelion&oldid=1387136105",
   "https://en.wikipedia.org/w/index.php?title=Neon_Genesis_Evangelion:_Death_%26_Rebirth&oldid=1377641355",
   "https://evangelion.fandom.com/wiki/What_Is_Canon%3F?oldid=92811"
  ],
  "notes": ""
 },
 {
  "id": "eva-rebuild",
  "universe": "evangelion",
  "name": "Rebuild of Evangelion",
  "short_name": "Rebuild of Evangelion",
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
  "description": "Studio Khara's four-film reboot (2007-2021), which retells the TV series and then breaks away from it. Wikipedia: \"[Wikipedia, Rebuild of Evangelion] a Japanese animated film series and a reboot of the original Neon Genesis Evangelion anime series … Evangelion: 3.0 You Can (Not) Redo is the first film to completely break from the original continuity and tell a completely new story.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Rebuild_of_Evangelion&oldid=1387908989",
   "https://evangelion.fandom.com/wiki/Timeline?oldid=92352"
  ],
  "notes": ""
 },
 {
  "id": "eva-manga",
  "universe": "evangelion",
  "name": "Neon Genesis Evangelion (Sadamoto manga)",
  "short_name": "Neon Genesis Evangelion",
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
  "description": "Yoshiyuki Sadamoto's manga (1994-2013, 14 volumes), a separate telling that differs from the anime in many events. Wikipedia: \"[Evangelion Wiki, What Is Canon?] \"The Manga, which is actually its own continuity. At best it can be used to support the anime when they are in explicit agreement; it should never be used to contradict the anime.\" [Wikipedia, manga] The plot, however, features numerous small differences from the plot of the anime, including Toji Suzuhara's death, the omission of five Angels, and an earlier introd\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Neon_Genesis_Evangelion_(manga)&oldid=1384185853",
   "https://evangelion.fandom.com/wiki/What_Is_Canon%3F?oldid=92811"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "gainax",
  "label": "Gainax",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "studio-khara",
  "label": "Studio Khara",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "yoshiyuki-sadamoto",
  "label": "Yoshiyuki Sadamoto",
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
  "id": "monthly-sho-nen-ace",
  "label": "Monthly Shōnen Ace",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["eva-tv","eva-rebuild","eva-manga"];

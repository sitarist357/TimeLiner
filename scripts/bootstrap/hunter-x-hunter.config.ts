// Hunter × Hunter: Anime and manga are separate continuities (house rule). The 1999 series and its three OVA series are one continuity: Wikipedia says the OVAs "carried the plot f
// Generated from research (w7/research-hunter-x-hunter.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'hunter-x-hunter', name: "Hunter × Hunter", short_name: "Hunter × Hunter", order: 112, enabled: true,
  accent: { primary: '#2E8B57', secondary: '#F2C14E' }, default_continuity: 'hxh-anime-2011', data_dir: 'hunter-x-hunter', last_verified: null,
  description: "Yoshihiro Togashi's manga about Gon Freecss's search for his Hunter father, the 1999 anime with its OVAs, the 2011 Madhouse reboot and two 2013 films.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "hxh-anime-1999",
  "universe": "hunter-x-hunter",
  "name": "Hunter × Hunter (1999 anime and OVAs)",
  "short_name": "Hunter × Hunter",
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
  "description": "Nippon Animation's 62-episode TV series and the three OVA series that finish Yorknew City and cover Greed Island. Wikipedia: \"Due to fans' unsatisfied reactions to the conclusion of the television series, three subsequent original video animations (OVAs) were produced by Nippon Animation. These carried the plot from where the broadcast left off during the Yorknew City arc and covered the Greed Island arc.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Hunter_%C3%97_Hunter_(1999_TV_series)&oldid=1385626170"
  ],
  "notes": ""
 },
 {
  "id": "hxh-anime-2011",
  "universe": "hunter-x-hunter",
  "name": "Hunter × Hunter (2011 anime)",
  "short_name": "Hunter × Hunter",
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
  "description": "Madhouse's 148-episode reboot, from the Hunter Exam to the Chairman Election. Wikipedia: \"It is a complete reboot starting from the beginning of the original manga, with no connection to the first anime television series from 1999.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Hunter_%C3%97_Hunter_(2011_TV_series)&oldid=1385626158"
  ],
  "notes": ""
 },
 {
  "id": "hxh-manga",
  "universe": "hunter-x-hunter",
  "name": "Hunter × Hunter (manga)",
  "short_name": "Hunter × Hunter",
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
  "description": "Yoshihiro Togashi's manga, serialized in Weekly Shōnen Jump since 1998 with long hiatuses. Wikipedia: \"It has been serialized in Shueisha's shōnen manga magazine Weekly Shōnen Jump since March 1998, although the manga has frequently gone on extended hiatuses since 2006.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Hunter_%C3%97_Hunter&oldid=1381097044"
  ],
  "notes": ""
 },
 {
  "id": "hxh-anime-films-noncanon",
  "universe": "hunter-x-hunter",
  "name": "Hunter × Hunter (animated films)",
  "short_name": "Hunter × Hunter",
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
  "description": "The two 2013 Madhouse films with original stories. Wikipedia: \"[Phantom Rouge] Note: The plot of the Hunter × Hunter: Phantom Rouge movie is not a part of the canon storyline … [The Last Mission] may or may not be a part of the canon storyline due to lack of official statements\"",
  "source_urls": [
   "https://hunterxhunter.fandom.com/wiki/Hunter_%C3%97_Hunter:_Phantom_Rouge?oldid=423544",
   "https://hunterxhunter.fandom.com/wiki/Hunter_%C3%97_Hunter:_The_Last_Mission?oldid=423545"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "nippon-animation",
  "label": "Nippon Animation",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "madhouse",
  "label": "Madhouse",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "yoshihiro-togashi",
  "label": "Yoshihiro Togashi",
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
export const SORT_BY_YEAR = ["hxh-anime-1999","hxh-anime-2011","hxh-manga","hxh-anime-films-noncanon"];

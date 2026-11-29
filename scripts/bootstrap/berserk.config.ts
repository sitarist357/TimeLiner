// Berserk: Three continuities. (1) The manga, a separate continuity from every anime (house rule); Miura died in May 2021 and the series "resumed in June 2022, under the s
// Generated from research (w7/research-berserk.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'berserk', name: "Berserk", short_name: "Berserk", order: 226, enabled: true,
  accent: { primary: '#8B0000', secondary: '#111111' }, default_continuity: 'berserk-manga', data_dir: 'berserk', last_verified: null,
  description: "Kentaro Miura's dark-fantasy manga about the mercenary Guts and the Band of the Falcon, continued by Studio Gaga after Miura's death in 2021, with its 1997 anime, the Golden Age Arc films and the 2016-17 series.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "berserk-manga",
  "universe": "berserk",
  "name": "Berserk (manga)",
  "short_name": "Berserk",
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
  "description": "Kentaro Miura's manga (1989-), continued after his death in May 2021 under Kouji Mori with Studio Gaga. No calendar: the wiki dates events relative to the Eclipse. Wikipedia: \"Following Miura's death in May 2021, the final chapter that he worked on was published posthumously in September of that same year; the series resumed in June 2022, under the supervision of Miura's fellow manga artist and childhood friend Kouji Mori and Miura's group of assistants and apprentices from Studio Gaga.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Berserk_(manga)&oldid=1388653595"
  ],
  "notes": ""
 },
 {
  "id": "berserk-1997-anime",
  "universe": "berserk",
  "name": "Berserk (1997 anime)",
  "short_name": "Berserk",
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
  "description": "The 25-episode 1997 series that adapts part of the Black Swordsman arc and the Golden Age Arc. Ordered only. Wikipedia: \"The series begins with the original manga's Black Swordsman arc, continuing through the Golden Age arc, covering twelve volumes (and part of the thirteenth volume) of the manga.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Berserk_(1997_TV_series)&oldid=1388483529"
  ],
  "notes": ""
 },
 {
  "id": "berserk-2012-anime",
  "universe": "berserk",
  "name": "Berserk (2012 films and 2016 series)",
  "short_name": "Berserk",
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
  "description": "The Golden Age Arc film trilogy (2012-13), its 2022 Memorial Edition TV re-edit, and the 2016-17 TV series that continues from the films. Ordered only. Wikipedia: \"Wikipedia (2016 series): \"It continues on from the Golden Age Arc animated film trilogy.\" Berserk Wiki (Golden Age Arc films): \"serve as a prequel to the 2016 anime\".\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Berserk_(2016_TV_series)&oldid=1381425374",
   "https://en.wikipedia.org/w/index.php?title=Berserk:_The_Golden_Age_Arc&oldid=1388632624",
   "https://berserk.fandom.com/wiki/Berserk:_The_Golden_Age_Arc?oldid=100070"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "kentaro-miura",
  "label": "Kentaro Miura",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "olm-team-iguchi",
  "label": "Olm Team Iguchi",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "studio-4-c",
  "label": "Studio 4 C",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "liden-films",
  "label": "Liden Films",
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
  "id": "young-animal",
  "label": "Young Animal",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["berserk-manga","berserk-1997-anime","berserk-2012-anime"];

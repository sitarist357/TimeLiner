// Mob Psycho 100: Three continuities. The manga (with the spin-off Reigen) is one: ONE's web release on Ura Sunday and the print volumes are the same work (Wikipedia: "a Japanese
// Generated from research (w7/research-mob-psycho-100.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'mob-psycho-100', name: "Mob Psycho 100", short_name: "Mob Psycho 100", order: 190, enabled: true,
  accent: { primary: '#F2C230', secondary: '#7B4FD1' }, default_continuity: 'mp100-manga', data_dir: 'mob-psycho-100', last_verified: null,
  description: "ONE's comedy about the psychic middle-schooler Mob and his con-man mentor Reigen: the web manga with its Reigen spin-off, the Bones anime with its OVAs, and the live-action drama.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "mp100-manga",
  "universe": "mob-psycho-100",
  "name": "Mob Psycho 100 (ONE's web manga)",
  "short_name": "Mob Psycho 100",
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
  "description": "ONE's manga, published online on Ura Sunday and MangaONE (2012-2017) and collected in 16 volumes, with the one-volume spin-off Reigen. The web release and the print volumes are the same work. Wikipedia: \"[Wikipedia] Mob Psycho 100 is a Japanese web manga series written and illustrated by One. It was serialized on Shogakukan's Ura Sunday website from April 2012 to December 2017. … Shogakukan compiled its chapters in 16 tankōbon volumes. [Wikipedia, Media] A spin-off manga series titled Reigen was serialized online in Ura Sunday website and in the MangaONE mobile app starting on March 19, 2018.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Mob_Psycho_100&oldid=1380373905",
   "https://mob-psycho-100.fandom.com/wiki/Chapters?oldid=18915"
  ],
  "notes": ""
 },
 {
  "id": "mp100-anime",
  "universe": "mob-psycho-100",
  "name": "Mob Psycho 100 (anime)",
  "short_name": "Mob Psycho 100",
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
  "description": "The Bones TV anime (three seasons, 37 episodes) and its two OVAs. Wikipedia: \"[Wikipedia, List of Mob Psycho 100 episodes] Mob Psycho 100 is a Japanese anime series based on the manga series created by One. The anime adaptation was produced by Bones and directed by Yuzuru Tachikawa.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=List_of_Mob_Psycho_100_episodes&oldid=1373429137"
  ],
  "notes": ""
 },
 {
  "id": "mp100-live-action",
  "universe": "mob-psycho-100",
  "name": "Mob Psycho 100 (live-action drama)",
  "short_name": "Mob Psycho 100",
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
  "description": "The 12-episode Japanese live-action TV drama (TV Tokyo / Netflix, 2018), a separate adaptation. Wikipedia: \"[Wikipedia] A 12-episode Japanese television drama premiered on Netflix on January 12, 2018, and was broadcast on TV Tokyo's MokuDora 25 timeslot from January 18 to April 5 of that same year. [Mob Psycho 100 Wiki, Live-Action] Mob Psycho 100 is a live-action TV series of 12 episodes distributed by Netflix.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Mob_Psycho_100&oldid=1380373905",
   "https://mob-psycho-100.fandom.com/wiki/Live-Action?oldid=18841"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "one",
  "label": "One",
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
  "id": "tv-tokyo",
  "label": "Tv Tokyo",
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
  "id": "ura-sunday",
  "label": "Ura Sunday",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["mp100-manga","mp100-anime","mp100-live-action"];

// Ghost in the Shell: Six continuities, as the sources split them. Wikipedia's franchise article calls it "a Japanese cyberpunk military science fiction media franchise that began wi
// Generated from research (w7/research-ghost-in-the-shell.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'ghost-in-the-shell', name: "Ghost in the Shell", short_name: "Ghost in the Shell", order: 251, enabled: true,
  accent: { primary: '#0E8F8F', secondary: '#1B1F3B' }, default_continuity: 'gits-sac', data_dir: 'ghost-in-the-shell', last_verified: null,
  description: "Masamune Shirow's cyberpunk manga about Public Security Section 9 and Major Kusanagi, and its separate film, TV and live-action adaptations.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "gits-manga",
  "universe": "ghost-in-the-shell",
  "name": "Shirow's manga",
  "short_name": "Shirow's manga",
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
  "description": "Masamune Shirow's original Ghost in the Shell manga (1989-90) and its sequels. Wikipedia: \"[Wikipedia, Ghost in the Shell (manga)] Ghost in the Shell begins in 2029, and features Section 9, led by Chief Daisuke Aramaki and Major Motoko Kusanagi ... Set in the mid-21st century, the manga tells the story of the fictional counter-cyberterrorist organization Public Security Section 9 ...\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Ghost_in_the_Shell_(manga)&oldid=1378640958",
   "https://en.wikipedia.org/w/index.php?title=Ghost_in_the_Shell&oldid=1387099080"
  ],
  "notes": ""
 },
 {
  "id": "gits-oshii",
  "universe": "ghost-in-the-shell",
  "name": "Oshii films",
  "short_name": "Oshii films",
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
  "description": "Mamoru Oshii's two films: Ghost in the Shell (1995) and its sequel Innocence (2004). Wikipedia: \"[Wikipedia, Innocence] The film serves as a standalone sequel to Ghost in the Shell (1995), and is based on the 1989-91 manga ... In 2032, three years after Major Motoko Kusanagi disappeared ... [Wikipedia, 1995 film] Set in 2029 in the fictional New Port City ...\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Ghost_in_the_Shell_(1995_film)&oldid=1384667373",
   "https://en.wikipedia.org/w/index.php?title=Ghost_in_the_Shell_2:_Innocence&oldid=1384501191"
  ],
  "notes": ""
 },
 {
  "id": "gits-sac",
  "universe": "ghost-in-the-shell",
  "name": "Stand Alone Complex",
  "short_name": "Stand Alone Complex",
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
  "description": "The Kenji Kamiyama TV series (2002-05), the Solid State Society TV film (2006) and the SAC_2045 net series (2020-22). Wikipedia: \"[Wikipedia, SAC_2045] ... set in the Stand Alone Complex sub-continuity. [Wikipedia, Stand Alone Complex] Solid State Society, a TV-film sequel to the Stand Alone Complex series ... [Solid State Society] The film is set in 2034, two years after the events of 2nd GIG.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Ghost_in_the_Shell:_Stand_Alone_Complex&oldid=1384638973",
   "https://en.wikipedia.org/w/index.php?title=Ghost_in_the_Shell:_Stand_Alone_Complex_%E2%80%93_Solid_State_Society&oldid=1374964028",
   "https://en.wikipedia.org/w/index.php?title=Ghost_in_the_Shell:_SAC_2045&oldid=1386274004"
  ],
  "notes": ""
 },
 {
  "id": "gits-arise",
  "universe": "ghost-in-the-shell",
  "name": "Arise and The New Movie",
  "short_name": "Arise and The New Movie",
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
  "description": "The Arise OVA series (2013-15), an origin story of Section 9, and its film sequel The New Movie (2015). Wikipedia: \"[Wikipedia, Arise] Masamune Shirow ... provided a plot as the basic idea for this alternate-universe origin-story ... The series takes place in the year 2027 ... [Wikipedia, The New Movie] A continuation of the Ghost in the Shell: Arise original video animation ... The film is a continuation of Pyrophoric Cult (the final episode of Arise).\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Ghost_in_the_Shell:_Arise&oldid=1382492680",
   "https://en.wikipedia.org/w/index.php?title=Ghost_in_the_Shell:_The_New_Movie&oldid=1372194463"
  ],
  "notes": ""
 },
 {
  "id": "gits-2017",
  "universe": "ghost-in-the-shell",
  "name": "2017 live-action film",
  "short_name": "2017 live-action film",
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
  "description": "The American live-action film starring Scarlett Johansson. Wikipedia: \"[Wikipedia, Ghost in the Shell (2017 film)] ... an American-produced live-action adaptation based on the Japanese Ghost in the Shell franchise envisioned by Masamune Shirow ... Set in an ultramodern near future ...\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Ghost_in_the_Shell_(2017_film)&oldid=1388600012"
  ],
  "notes": ""
 },
 {
  "id": "gits-saru",
  "universe": "ghost-in-the-shell",
  "name": "The Ghost in the Shell (2026 anime)",
  "short_name": "The Ghost in the Shell",
  "order": 6,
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
  "description": "Science Saru's 2026 TV anime, a fresh adaptation of Shirow's manga. Wikipedia: \"[Wikipedia, The Ghost in the Shell (2026 TV series)] ... a Japanese anime television series produced by Science Saru, based on the 1989-1990 manga of the same name by Masamune Shirow in its entirety ... Set in Japan in 2029 ...\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Ghost_in_the_Shell_(2026_TV_series)&oldid=1382669868",
   "https://en.wikipedia.org/w/index.php?title=Ghost_in_the_Shell&oldid=1387099080"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "masamune-shirow",
  "label": "Masamune Shirow",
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
 },
 {
  "id": "paramount-pictures",
  "label": "Paramount Pictures",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "science-saru",
  "label": "Science Saru",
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
  "id": "young-magazine-zo-kan-kaizokuban",
  "label": "Young Magazine Zōkan Kaizokuban",
  "kind": "broadcast",
  "note": ""
 },
 {
  "id": "skyperfectv",
  "label": "skyperfectv",
  "kind": "broadcast",
  "note": ""
 },
 {
  "id": "tv-film",
  "label": "tv-film",
  "kind": "broadcast",
  "note": ""
 },
 {
  "id": "kansai-tv",
  "label": "kansai-tv",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["gits-manga","gits-oshii","gits-sac","gits-arise","gits-2017","gits-saru"];

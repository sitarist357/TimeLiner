// Overgeared: Four continuities, never merged: the novel; the 2017 webtoon (Overgeared Wiki: "This webtoon has two versions. The first lasted from July 13, 2017 to September 
// Generated from research (w7/research-overgeared.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'overgeared', name: "Overgeared", short_name: "Overgeared", order: 138, enabled: true,
  accent: { primary: '#B03A2E', secondary: '#D4AF37' }, default_continuity: 'overgeared-novel', data_dir: 'overgeared', last_verified: null,
  description: "Park Saenal's Korean web novel 템빨 (Overgeared), about Grid, an unlucky player of the VR game Satisfy who becomes Pagma's Successor, with its two webtoons (2017 and 2020) and the 2026 J.C.Staff anime.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "overgeared-novel",
  "universe": "overgeared",
  "name": "Overgeared (web novel)",
  "short_name": "Overgeared",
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
  "description": "Park Saenal's KakaoPage web novel (2014–2024). Wikipedia: \"It was serialized on Kakao's web novel platform KakaoPage from November 2014 to April 2024.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Overgeared&oldid=1388689448",
   "https://overgeared.fandom.com/wiki/Overgeared_Novel?oldid=43566"
  ],
  "notes": ""
 },
 {
  "id": "overgeared-webtoon-2017",
  "universe": "overgeared",
  "name": "Overgeared (2017 webtoon)",
  "short_name": "Overgeared",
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
  "description": "The first, cancelled webtoon version (24 chapters), which changed much of the novel. Wikipedia: \"This webtoon has two versions. The first lasted from July 13, 2017 to September 28, 2017. … In the 2017 webtoon, there were many changes made.\"",
  "source_urls": [
   "https://overgeared.fandom.com/wiki/Overgeared_Webtoon?oldid=44184"
  ],
  "notes": ""
 },
 {
  "id": "overgeared-webtoon",
  "universe": "overgeared",
  "name": "Overgeared (2020 webtoon)",
  "short_name": "Overgeared",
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
  "description": "The 2020 KakaoPage / Tapas webtoon by Redice Studio and Team Argo. Wikipedia: \"The second began in 2020 and has been ongoing ever since. … The newer 2020 webtoon is mostly faithful to the novel\"",
  "source_urls": [
   "https://overgeared.fandom.com/wiki/Overgeared_Webtoon?oldid=44184",
   "https://en.wikipedia.org/w/index.php?title=Overgeared&oldid=1388689448"
  ],
  "notes": ""
 },
 {
  "id": "overgeared-anime",
  "universe": "overgeared",
  "name": "Overgeared (anime)",
  "short_name": "Overgeared",
  "order": 4,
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
  "description": "The 2026 J.C.Staff TV anime, based on the 2020 webtoon. Wikipedia: \"Overgeared is an anime based on the webtoon of the same name.\"",
  "source_urls": [
   "https://overgeared.fandom.com/wiki/Overgeared_Anime?oldid=44060",
   "https://en.wikipedia.org/w/index.php?title=Overgeared&oldid=1388689448"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "park-saenal",
  "label": "Park Saenal",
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
 },
 {
  "id": "redice-studio",
  "label": "Redice Studio",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "jcstaff",
  "label": "Jcstaff",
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
export const SORT_BY_YEAR = ["overgeared-novel","overgeared-webtoon-2017","overgeared-webtoon","overgeared-anime"];

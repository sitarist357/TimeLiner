// Omniscient Reader's Viewpoint: Three continuities. The web novel (main story and side story) is one. The webtoon is separate: the ORV Wiki says it "is following the events of the physical ver
// Generated from research (w7/research-omniscient-reader.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'omniscient-reader', name: "Omniscient Reader's Viewpoint", short_name: "Omniscient Reader", order: 135, enabled: true,
  accent: { primary: '#1B2A49', secondary: '#E0B33A' }, default_continuity: 'orv-novel', data_dir: 'omniscient-reader', last_verified: null,
  description: "sing N song's web novel about Kim Dokja, the only reader of a web novel that becomes real; Redice Studio's Naver webtoon adaptation; and the 2025 live-action film Omniscient Reader: The Prophecy.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "orv-novel",
  "universe": "omniscient-reader",
  "name": "Omniscient Reader's Viewpoint (web novel)",
  "short_name": "Omniscient Reader's Viewpoint",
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
  "description": "sing N song's Munpia web novel (main story 2018-2020, 551 chapters) and its ongoing side story (2023-). Wikipedia: \"It was first published on January 6, 2018, on the platform Munpia, and ended on February 2, 2020. … [Korean Wikipedia] 총 551화로 외전을 제외한 본편이 완결되었다. … 2023년 2월 15일부터 문피아에서 외전이 연재되고 있다.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Omniscient_Reader%27s_Viewpoint&oldid=1384228095",
   "https://ko.wikipedia.org/w/index.php?title=%EC%A0%84%EC%A7%80%EC%A0%81_%EB%8F%85%EC%9E%90_%EC%8B%9C%EC%A0%90&oldid=42898812"
  ],
  "notes": ""
 },
 {
  "id": "orv-webtoon",
  "universe": "omniscient-reader",
  "name": "Omniscient Reader (webtoon)",
  "short_name": "Omniscient Reader",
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
  "description": "Redice Studio's Naver Webtoon adaptation (2020-), which follows the revised e-book rather than the original web novel. Wikipedia: \"It is following the events of the physical versions of the Ebook, not the original webnovel. … SingShong have confirmed that they revised some parts of the novel for the ebook … both versions are equally \"correct\" and likened to conflicting memories of the same events.\"",
  "source_urls": [
   "https://omniscient-readers-viewpoint.fandom.com/wiki/Omniscient_Reader_Webtoon?oldid=21443",
   "https://omniscient-readers-viewpoint.fandom.com/wiki/Omniscient_Reader%27s_Viewpoint?oldid=20545"
  ],
  "notes": ""
 },
 {
  "id": "orv-film",
  "universe": "omniscient-reader",
  "name": "Omniscient Reader: The Prophecy (film)",
  "short_name": "Omniscient Reader: The Prophecy",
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
  "description": "The 2025 Korean live-action film, a separate continuity. Wikipedia: \"Omniscient Reader: The Prophecy … is a 2025 South Korean action fantasy film directed by Kim Byung-woo … It is adapted from the best-selling web novel Omniscient Reader's Viewpoint by Sing Shong.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Omniscient_Reader%3A_The_Prophecy&oldid=1386063270"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "sing-n-song",
  "label": "Sing N Song",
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
  "id": "realies-pictures",
  "label": "Realies Pictures",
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
  "id": "munpia",
  "label": "munpia",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["orv-novel","orv-webtoon","orv-film"];

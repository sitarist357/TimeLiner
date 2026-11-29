// Kang Full Universe: English Wikipedia (Kang Full): "The 'Kang Full Universe' is a shared continuity encompassing many of Kang's supernatural and action webtoons serialized on Daum 
// Generated from research (w7/research-kang-full-universe.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'kang-full-universe', name: "Kang Full Universe", short_name: "Kang Full", order: 221, enabled: true,
  accent: { primary: '#FFB400', secondary: '#0B3D91' }, default_continuity: 'kfu-webtoons', data_dir: 'kang-full-universe', last_verified: null,
  description: "Kang Full's linked supernatural webtoons (Timing, Again, Light Shop, Moving, Bridge, and Apartment) and the Disney+ series Moving (2023) and Light Shop (2024).", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "kfu-webtoons",
  "universe": "kang-full-universe",
  "name": "Kang Full Universe (webtoons)",
  "short_name": "Kang Full Universe",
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
  "description": "Kang Full's supernatural webtoons that Wikipedia says share a continuity: Apartment, Timing, Again, Light Shop, Moving, Bridge. Wikipedia: \"[Wikipedia, Kang Full] \"The 'Kang Full Universe' is a shared continuity encompassing many of Kang's supernatural and action webtoons serialized on Daum. ... the universe began with the horror-thriller Apartment (2004) and expanded through Timing (2005), Again (2009), Light Shop (2011), Moving (2015), and Bridge (2017).\" [Bridge] \"a major crossover event that united the physically superhuman charac\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Kang_Full&oldid=1377441442",
   "https://ko.wikipedia.org/w/index.php?title=%EA%B0%95%ED%92%80&oldid=42052175"
  ],
  "notes": ""
 },
 {
  "id": "kfu-drama",
  "universe": "kang-full-universe",
  "name": "Kang Full Universe (Disney+ series)",
  "short_name": "Kang Full Universe",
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
  "description": "The Moving (2023) and Light Shop (2024) Disney+ series, both written by Kang Full. Wikipedia: \"[Wikipedia, Kang Full] \"Kang has indicated that his work on the Disney+ series has allowed him to expand the 'Kang Full Universe' beyond the constraints of the original webtoon format.\" [Light Shop] \"trailing only Moving - both series created by webtoon artist Kang Full.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Kang_Full&oldid=1377441442",
   "https://en.wikipedia.org/w/index.php?title=Light_Shop&oldid=1386789146",
   "https://en.wikipedia.org/w/index.php?title=Moving_(South_Korean_TV_series)&oldid=1384601425"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "kang-full",
  "label": "Kang Full",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "studio-new",
  "label": "Studio New",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "mr-romance",
  "label": "Mr Romance",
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
  "id": "daum-webtoon",
  "label": "daum-webtoon",
  "kind": "broadcast",
  "note": ""
 },
 {
  "id": "kakao-webtoon",
  "label": "kakao-webtoon",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["kfu-webtoons","kfu-drama"];

// Wind Breaker: Only one work is included, so one continuity. The Japanese manga Wind Breaker is a separate unrelated work (Wikipedia hatnote: "For the 2021 Japanese manga seri
// Generated from research (w7/research-wind-breaker.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'wind-breaker', name: "Wind Breaker", short_name: "Wind Breaker", order: 304, enabled: true,
  accent: { primary: '#1E88E5', secondary: '#0D1B2A' }, default_continuity: 'wind-breaker-webtoon', data_dir: 'wind-breaker', last_verified: null,
  description: "Yongseok Jo's Korean fixed-gear cycling webtoon, serialized on Naver Webtoon from 2013 until it was suspended in 2025.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "wind-breaker-webtoon",
  "universe": "wind-breaker",
  "name": "Wind Breaker (Korean webtoon)",
  "short_name": "Wind Breaker",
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
  "description": "The Naver Webtoon cycling series by Yongseok Jo (Jo Yongseuk), not the Japanese manga of the same name. Wikipedia: \"Wikipedia: \"Wind Breaker is a South Korean manhwa released as a webtoon written and illustrated by Yongseok Jo.\" Hatnote: \"For the 2021 Japanese manga series, see Wind Breaker (manga).\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Wind_Breaker_(manhwa)&oldid=1363164377"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "yongseok-jo",
  "label": "Yongseok Jo",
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
export const SORT_BY_YEAR = ["wind-breaker-webtoon"];

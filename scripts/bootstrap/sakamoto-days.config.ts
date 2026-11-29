// Sakamoto Days: Anime, manga and the live-action film are three separate continuities (adaptations in different media; Wikipedia lists the anime as a "television series adaptat
// Generated from research (w7/research-sakamoto-days.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'sakamoto-days', name: "Sakamoto Days", short_name: "Sakamoto Days", order: 123, enabled: true,
  accent: { primary: '#C10107', secondary: '#F2C94C' }, default_continuity: 'sd-anime', data_dir: 'sakamoto-days', last_verified: null,
  description: "Yuto Suzuki's action-comedy manga about a retired legendary hitman turned convenience-store owner, with TMS Entertainment's anime and a 2026 live-action film.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "sd-anime",
  "universe": "sakamoto-days",
  "name": "Sakamoto Days anime",
  "short_name": "Sakamoto Days anime",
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
  "description": "TMS Entertainment's TV series (Netflix worldwide). Wikipedia: \"An anime television series adaptation produced by TMS Entertainment aired from January to March 2025, with a second cours aired from July to September of the same year. A second season is set to premiere in January 2027.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Sakamoto_Days&oldid=1387371753"
  ],
  "notes": ""
 },
 {
  "id": "sd-manga",
  "universe": "sakamoto-days",
  "name": "Sakamoto Days manga",
  "short_name": "Sakamoto Days manga",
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
  "description": "Yuto Suzuki's manga (Weekly Shōnen Jump, 2020–2026). Wikipedia: \"It was serialized in Shueisha's shōnen manga magazine Weekly Shōnen Jump from November 2020 to November 2026, with its chapters collected in 29 tankōbon volumes as of November 2026.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Sakamoto_Days&oldid=1387371753"
  ],
  "notes": ""
 },
 {
  "id": "sd-live-action",
  "universe": "sakamoto-days",
  "name": "Sakamoto Days live-action film",
  "short_name": "Sakamoto Days live-action film",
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
  "description": "Yūichi Fukuda's 2026 live-action film adaptation. Wikipedia: \"A live-action film adaptation premiered in Japan in April 2026.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Sakamoto_Days&oldid=1387371753"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "tms-entertainment",
  "label": "Tms Entertainment",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "yuto-suzuki",
  "label": "Yuto Suzuki",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "credeus",
  "label": "Credeus",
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
export const SORT_BY_YEAR = ["sd-anime","sd-manga","sd-live-action"];

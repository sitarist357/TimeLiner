// The 100: One TV series. The books by Kass Morgan are only "loosely based" sources (Wikipedia) and are not included, so there is no second continuity. Years come from The
// Generated from research (w7/research-the-100.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'the-100', name: "The 100", short_name: "The 100", order: 291, enabled: true,
  accent: { primary: '#D6402B', secondary: '#101820' }, default_continuity: 'the-100-main', data_dir: 'the-100', last_verified: null,
  description: "The CW post-apocalyptic series that follows the first people to return to Earth from the Ark in 2149, 97 years after the nuclear apocalypse.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "the-100-main",
  "universe": "the-100",
  "name": "The 100",
  "short_name": "The 100",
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
  "description": "The CW series The 100, set 97 years after the 2052 nuclear apocalypse. Wikipedia: \"Wikipedia: the series \"follows descendants of post-apocalyptic survivors from a space habitat, the Ark, who return to Earth nearly a century after a devastating nuclear apocalypse\"; \"The prequel series was to show the events 97 years before the original series, beginning with the nuclear apocalypse\".\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_100_(TV_series)&oldid=1388656376",
   "https://the100.fandom.com/wiki/Timeline?oldid=243618"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "warner-bros-television",
  "label": "Warner Bros. Television",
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
export const SORT_BY_YEAR = ["the-100-main"];

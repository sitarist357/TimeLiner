// Re:Zero − Starting Life in Another World: The light novel and the anime are separate continuities (adaptations are not merged). Neither has a calendar: the Re:Zero Wiki (World Timeline) says "the unit B
// Generated from research (w7/research-re-zero.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 're-zero', name: "Re:Zero − Starting Life in Another World", short_name: "Re:Zero", order: 276, enabled: true,
  accent: { primary: '#7A6AD0', secondary: '#E9E6F7' }, default_continuity: 'rez-ln', data_dir: 're-zero', last_verified: null,
  description: "Tappei Nagatsuki's light novel series about Subaru Natsuki and Return by Death, with White Fox's four anime seasons and two OVA films.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "rez-ln",
  "universe": "re-zero",
  "name": "Re:Zero (light novel)",
  "short_name": "Re:Zero",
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
  "description": "Tappei Nagatsuki's light novel series (MF Bunko J), in the world of the Kingdom of Lugunica. No calendar year is given; events are placed only relative to Subaru's arrival. Wikipedia: \"Re:Zero Wiki (World Timeline): \"The characters within the story rarely describe historical events within helpful context, so the unit BA, “Before Arrival”, and AA, “After Arrival”, will be used to place moments in time with the best available knowledge. ... Also, note that the units are not official.\"\"",
  "source_urls": [
   "https://rezero.fandom.com/wiki/World_Timeline?oldid=184478",
   "https://en.wikipedia.org/w/index.php?title=Re:Zero&oldid=1385661532"
  ],
  "notes": ""
 },
 {
  "id": "rez-anime",
  "universe": "re-zero",
  "name": "Re:Zero (anime)",
  "short_name": "Re:Zero",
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
  "description": "White Fox's TV seasons 1-4 and the two OVA films, adapting the light novels. Kept separate from the novels (adaptations are not merged). Wikipedia: \"Wikipedia: \"A fourth season aired from April to September 2026. A fifth season has been announced.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Re:Zero&oldid=1385661532",
   "https://en.wikipedia.org/w/index.php?title=Re:Zero_(TV_series)&oldid=1388687685"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "tappei-nagatsuki",
  "label": "Tappei Nagatsuki",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "white-fox",
  "label": "White Fox",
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
  "id": "mf-bunko-j",
  "label": "MF Bunko J",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["rez-ln","rez-anime"];

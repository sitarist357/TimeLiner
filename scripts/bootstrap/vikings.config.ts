// Vikings: Valhalla "serves as a sequel to Vikings" and is "set more than 100 years after the events of Vikings" (Wikipedia, Vikings: Valhalla), so both share one continui
// Generated from research (w7/research-vikings.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'vikings', name: "Vikings", short_name: "Vikings", order: 299, enabled: true,
  accent: { primary: '#7A1F1F', secondary: '#1C2B36' }, default_continuity: 'vikings-main', data_dir: 'vikings', last_verified: null,
  description: "Michael Hirst's History Channel drama following Ragnar Lothbrok and his sons from the Lindisfarne raid in 793, and its Netflix sequel Valhalla, set a century or more later.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "vikings-main",
  "universe": "vikings",
  "name": "Vikings and Vikings: Valhalla",
  "short_name": "Vikings and Vikings: Valhalla",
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
  "description": "Vikings (793-c. 821 in the show) and its Netflix sequel Valhalla, set about a century later, in one continuity. Wikipedia: \"[Valhalla] serves as a sequel to Vikings ... Set more than 100 years after the events of Vikings; in England, tensions between the descendants of the Vikings (Norse or \"Danes\") and native English reach a bloody breaking point.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Vikings:_Valhalla&oldid=1379172028",
   "https://en.wikipedia.org/w/index.php?title=Vikings_(TV_series)&oldid=1386632435"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "take-5-productions",
  "label": "Take 5 Productions",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "mgm-television",
  "label": "Mgm Television",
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
  "id": "history",
  "label": "history",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["vikings-main"];

// Dhamaal: Dhamaal (film series): "Double Dhamaal ... was a direct sequel to the first film installment; Total Dhamaal (2019) was released on 22 February 2019". Total Dham
// Generated from research (w7/research-dhamaal.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'dhamaal', name: "Dhamaal", short_name: "Dhamaal", order: 240, enabled: true,
  accent: { primary: '#DC2626', secondary: '#FACC15' }, default_continuity: 'dhamaal-main', data_dir: 'dhamaal', last_verified: null,
  description: "The Indra Kumar comedy series: Dhamaal (2007), Double Dhamaal (2011), Total Dhamaal (2019), and the standalone Dhamaal 4 (2026).", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "dhamaal-main",
  "universe": "dhamaal",
  "name": "Dhamaal (2007), Double Dhamaal (2011), Total Dhamaal (2019)",
  "short_name": "Dhamaal",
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
  "description": "The first three films, which the series article presents as one line of sequels. Wikipedia: \"[Dhamaal (film series)] \"The film spawned three sequels: Double Dhamaal (2011) ... which was a direct sequel to the first film installment; Total Dhamaal (2019) ...\" [Double Dhamaal] \"It is a sequel to the 2007 film Dhamaal, and the second installment of the Dhamaal film series.\" [Total Dhamaal] \"The film is the third installment of Dhamaal series.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Dhamaal_(film_series)&oldid=1371235803",
   "https://en.wikipedia.org/w/index.php?title=Dhamaal&oldid=1388000296",
   "https://en.wikipedia.org/w/index.php?title=Double_Dhamaal&oldid=1387214991",
   "https://en.wikipedia.org/w/index.php?title=Total_Dhamaal&oldid=1372832134"
  ],
  "notes": ""
 },
 {
  "id": "dhamaal-4",
  "universe": "dhamaal",
  "name": "Dhamaal 4 (2026, standalone sequel)",
  "short_name": "Dhamaal 4",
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
  "description": "The sources describe Dhamaal 4 as a standalone sequel, so it is kept apart from the first three films. Wikipedia: \"[Dhamaal 4] \"It is the fourth installment of the Dhamaal film series and a standalone sequel to Dhamaal (2007), Double Dhamaal (2011) and Total Dhamaal (2019).\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Dhamaal_4&oldid=1388333730"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "maruti-international",
  "label": "Maruti International",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "maruti-pictures",
  "label": "Maruti Pictures",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "ajay-devgn-ffilms",
  "label": "Ajay Devgn Ffilms",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "t-series-films",
  "label": "T Series Films",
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
export const SORT_BY_YEAR = ["dhamaal-main","dhamaal-4"];

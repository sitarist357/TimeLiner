// Dexter: The TV series, Original Sin ("A prequel to the television series Dexter"), New Blood ("A continuation of the television series Dexter") and Resurrection are one
// Generated from research (w7/research-dexter.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'dexter', name: "Dexter", short_name: "Dexter", order: 172, enabled: true,
  accent: { primary: '#B5121B', secondary: '#0E0E0E' }, default_continuity: 'dexter-tv', data_dir: 'dexter', last_verified: null,
  description: "Showtime's drama about Miami forensic analyst and vigilante serial killer Dexter Morgan: eight seasons (2006 to 2013), the 1991 prequel Original Sin, the New Blood revival and Resurrection, plus Jeff Lindsay's source novels as a separate continuity.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "dexter-tv",
  "universe": "dexter",
  "name": "Dexter (TV series, prequel, revival and sequels)",
  "short_name": "Dexter",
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
  "description": "Dexter (8 seasons), the 1991 prequel Original Sin, the New Blood revival and Resurrection. Wikipedia: \"[Wikipedia] Original Sin: \"A prequel to the television series Dexter (2006–2013)…\"; New Blood: \"A continuation of the television series Dexter\"; Resurrection: related to Dexter and New Blood. All share one Dexter Wiki series timeline.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Dexter_(TV_series)&oldid=1388464042",
   "https://dexter.fandom.com/wiki/Timeline_of_Events?oldid=172986"
  ],
  "notes": ""
 },
 {
  "id": "dexter-novels",
  "universe": "dexter",
  "name": "Dexter (Jeff Lindsay novels)",
  "short_name": "Dexter",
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
  "description": "The eight Jeff Lindsay novels. Kept apart from the TV series, which diverges from them (for example the novels' later plots are not the show's). Wikipedia: \"[Wikipedia, Dexter's Final Cut] \"The plot-point of Rita being murdered and Dexter returning home to find her was previously shown in the Dexter television series as the fourth season finale several years before this book was published.\" Cross-continuity relation is a link only.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Dexter's_Final_Cut&oldid=1384390168"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "the-colleton-company",
  "label": "The Colleton Company",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "clyde-phillips-productions",
  "label": "Clyde Phillips Productions",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "jeff-lindsay",
  "label": "Jeff Lindsay",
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
export const SORT_BY_YEAR = ["dexter-tv","dexter-novels"];

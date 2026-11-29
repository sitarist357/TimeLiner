// Lost: A single continuity: one six-season series. Lostpedia's Timeline page treats pre-crash, post-crash, time-shift, post-return and flash-sideways timelines as part
// Generated from research (w7/research-lost.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'lost', name: "Lost", short_name: "Lost", order: 215, enabled: true,
  accent: { primary: '#0F5C7A', secondary: '#E8C170' }, default_continuity: 'lost-main', data_dir: 'lost', last_verified: null,
  description: "The ABC series about the survivors of Oceanic Flight 815, from the 2004 crash through time shifts, flash-forwards and a flash-sideways afterlife.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "lost-main",
  "universe": "lost",
  "name": "Lost (TV series)",
  "short_name": "Lost",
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
  "description": "The six seasons of the ABC series about the survivors of Oceanic Flight 815. Wikipedia: \"Lostpedia (Timeline): \"On September 22, 2004, Oceanic Airlines Flight 815 departed from Kingsford Smith International Airport in Sydney, Australia, bound for Los Angeles, California.\" Wikipedia: six seasons, 121 episodes.\"",
  "source_urls": [
   "https://lostpedia.fandom.com/wiki/Timeline?oldid=1133015",
   "https://en.wikipedia.org/w/index.php?title=Lost_(TV_series)&oldid=1388196915"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "grass-skirt-productions",
  "label": "Grass Skirt Productions",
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
export const SORT_BY_YEAR = ["lost-main"];

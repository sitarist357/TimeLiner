// Final Destination: Films form one continuity dated with real years from the Final Destination Wiki Timeline ("both films take place in 1999 … Final Destination 2 … in 2000 … Final
// Generated from research (w7/research-final-destination.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'final-destination', name: "Final Destination", short_name: "Final Destination", order: 94, enabled: true,
  accent: { primary: '#C1121F', secondary: '#2B2D42' }, default_continuity: 'fd-films', data_dir: 'final-destination', last_verified: null,
  description: "New Line Cinema's supernatural horror series in which survivors of a foreseen disaster are hunted by Death: seven films (one upcoming), plus Black Flame tie-in novels and Zenescope comics.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "fd-films",
  "universe": "final-destination",
  "name": "Final Destination (films)",
  "short_name": "Final Destination",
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
  "description": "The seven-film series (six released, a seventh scheduled for 2028). Dated with the real-world calendar; Final Destination 5 is a prequel that ends at the Flight 180 explosion. Wikipedia: \"In the films, the premonition of the Sky View Tower collapse depicted in the opening scene of Final Destination Bloodlines is the earliest event, taking place in 1969. The North Bay Bridge collapse from Final Destination 5 occurs next, leading directly into the Flight 180 explosion from Final Destination, as both films take place in 1999. The Route 23 pileup from Final Destination 2 is the next ev\"",
  "source_urls": [
   "https://finaldestination.fandom.com/wiki/Timeline?oldid=138012",
   "https://en.wikipedia.org/w/index.php?title=Final_Destination&oldid=1388508671"
  ],
  "notes": ""
 },
 {
  "id": "fd-books",
  "universe": "final-destination",
  "name": "Final Destination (novels and comics)",
  "short_name": "Final Destination",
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
  "description": "Black Flame tie-in novels (2005–2006) with original stories, and the Zenescope comics (2006). Kept apart from the films: no source calls them film canon, and the Final Destination Wiki dates them separately and loosely. Wikipedia: \"[Wikipedia] Throughout 2005, publishing company Black Flame released a series of Final Destination books which faithfully follow the premise of the films … Their first five novels all featured original stories … [Final Destination Wiki, Timeline] In the novels and comics, the dates of their respective events are often not accurately identified.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Final_Destination&oldid=1388508671",
   "https://finaldestination.fandom.com/wiki/Timeline?oldid=138012"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "new-line-cinema",
  "label": "New Line Cinema",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "zide",
  "label": "Zide",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "hard-eight-pictures",
  "label": "Hard Eight Pictures",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "andy-mcdermott",
  "label": "Andy Mcdermott",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "natasha-rhodes",
  "label": "Natasha Rhodes",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "david-mcintee",
  "label": "David Mcintee",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "rebecca-levene",
  "label": "Rebecca Levene",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "steven-a-roman",
  "label": "Steven A Roman",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "nancy-a-collins",
  "label": "Nancy A Collins",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "mike-kalvoda",
  "label": "Mike Kalvoda",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "ralph-tedesco",
  "label": "Ralph Tedesco",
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
export const SORT_BY_YEAR = ["fd-films","fd-books"];

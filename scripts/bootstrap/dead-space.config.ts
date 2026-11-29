// Dead Space: One continuity: Wikipedia says "each installment in the Dead Space franchise is a continuation or addition to a continuing storyline" and the Dead Space Wiki's 
// Generated from research (w7/research-dead-space.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'dead-space', name: "Dead Space", short_name: "Dead Space", order: 194, enabled: true,
  accent: { primary: '#2E8FD0', secondary: '#0A1520' }, default_continuity: 'ds-main', data_dir: 'dead-space', last_verified: null,
  description: "Visceral's sci-fi survival horror series set from 2214 to 2514: Necromorphs, the Markers and Isaac Clarke, across games, animated films, comics and novels.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "ds-main",
  "universe": "dead-space",
  "name": "Dead Space",
  "short_name": "Dead Space",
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
  "description": "All Dead Space games, animated films, comics and novels, in one story told out of order. Wikipedia: \"[Wikipedia, Dead Space] The franchise's chronology is not presented in a linear format; each installment in the Dead Space franchise is a continuation or addition to a continuing storyline, with sections of the storyline presented in prequels or sequels, sometimes presented in other media from the originating video game series. [Dead Space Wiki, Timeline] The following page is a timeline providing\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Dead_Space&oldid=1388168317",
   "https://deadspace.fandom.com/wiki/Timeline?oldid=180024"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "b-k-evenson",
  "label": "B K Evenson",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "antony-johnston",
  "label": "Antony Johnston",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "starz-media",
  "label": "Starz Media",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "visceral-games",
  "label": "Visceral Games",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "ea-redwood-shores",
  "label": "Ea Redwood Shores",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "ironmonkey-studios",
  "label": "Ironmonkey Studios",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "ian-edginton",
  "label": "Ian Edginton",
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
  "id": "video",
  "label": "video",
  "kind": "broadcast",
  "note": ""
 },
 {
  "id": "xbox-live-arcade",
  "label": "Xbox Live Arcade",
  "kind": "game-platform",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["ds-main"];

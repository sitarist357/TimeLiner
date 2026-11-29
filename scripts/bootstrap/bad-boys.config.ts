// Bad Boys: One continuity for the four films and L.A.'s Finest. Wikipedia calls L.A.'s Finest "a spin-off of the Bad Boys franchise" and says it features Syd Burnett "from
// Generated from research (w7/research-bad-boys.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'bad-boys', name: "Bad Boys", short_name: "Bad Boys", order: 199, enabled: true,
  accent: { primary: '#E4572E', secondary: '#1B1B1B' }, default_continuity: 'bb-main', data_dir: 'bad-boys', last_verified: null,
  description: "Will Smith and Martin Lawrence as Miami detectives Mike Lowrey and Marcus Burnett, with the Spectrum spin-off L.A.'s Finest.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "bb-main",
  "universe": "bad-boys",
  "name": "Bad Boys (films and L.A.'s Finest)",
  "short_name": "Bad Boys",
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
  "description": "The four films and the Spectrum TV spin-off L.A.'s Finest, which the sources call a spin-off of the franchise and which features Syd Burnett from Bad Boys II. Wikipedia: \"L.A.'s Finest \"is a spin-off of the Bad Boys franchise\"; Gabrielle Union is \"reprising her role of Sydney 'Syd' Burnett from the film Bad Boys II.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=L.A.%27s_Finest&oldid=1387228871",
   "https://en.wikipedia.org/w/index.php?title=Bad_Boys_II&oldid=1388001699"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "don-simpson",
  "label": "Don Simpson",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "jerry-bruckheimer-films",
  "label": "Jerry Bruckheimer Films",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "sony-pictures-television",
  "label": "Sony Pictures Television",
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
  "id": "spectrum",
  "label": "Spectrum",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["bb-main"];

// Futurama: One continuity as asked. Wikipedia: Fry is "cryogenically preserved for 1,000 years and revived on December 31, 2999", and the films were "reconfigured into fou
// Generated from research (w7/research-futurama.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'futurama', name: "Futurama", short_name: "Futurama", order: 183, enabled: true,
  accent: { primary: '#FF6B35', secondary: '#2BB8A5' }, default_continuity: 'fut-main', data_dir: 'futurama', last_verified: null,
  description: "Matt Groening's future-set sitcom: Fox seasons, four films, the Comedy Central run and the Hulu revival. Starts 31 December 2999.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "fut-main",
  "universe": "futurama",
  "name": "Futurama (series and films)",
  "short_name": "Futurama",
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
  "description": "The Fox, Comedy Central and Hulu seasons and the four direct-to-DVD films, one continuity. Wikipedia: \"The series follows Philip J. Fry, a young man who is cryogenically preserved for 1,000 years and revived on December 31, 2999. [Futurama, lead] Starting in 2007, 20th Century Fox Television released four straight-to-DVD Futurama films. These films were subsequently reconfigured into four episodes each and were broadcast ... as a fifth season.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Futurama&oldid=1388538049",
   "https://en.wikipedia.org/w/index.php?title=List_of_Futurama_episodes&oldid=1386659275"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "the-curiosity-company",
  "label": "The Curiosity Company",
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
export const SORT_BY_YEAR = ["fut-main"];

// The Big Bang Theory: One continuity. Wikipedia: Young Sheldon "is a spin-off prequel to The Big Bang Theory"; the franchise article calls Georgie & Mandy's First Marriage "a sequel 
// Generated from research (w7/research-big-bang-theory.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'big-bang-theory', name: "The Big Bang Theory", short_name: "Big Bang Theory", order: 176, enabled: true,
  accent: { primary: '#F2B600', secondary: '#1F3A5F' }, default_continuity: 'tbbt-main', data_dir: 'big-bang-theory', last_verified: null,
  description: "The CBS sitcom about Caltech physicists in Pasadena, its prequel Young Sheldon (1989-1994) and the Young Sheldon sequel Georgie & Mandy's First Marriage.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "tbbt-main",
  "universe": "big-bang-theory",
  "name": "The Big Bang Theory (series, prequel and sequel)",
  "short_name": "The Big Bang Theory",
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
  "description": "The Big Bang Theory (2007-2019), its prequel Young Sheldon (1989-1994) and Young Sheldon's sequel Georgie & Mandy's First Marriage (mid-1990s). Wikipedia: \"[Young Sheldon] The series is a spin-off prequel to The Big Bang Theory that takes place during the late 1980s and early-to-mid-1990s. … [The Big Bang Theory] A prequel series focusing on Parsons' character Sheldon Cooper, Young Sheldon, aired from 2017 to 2024, with Parsons narrating as the adult Sheldon. The third series in the franchise, a sequel to Young Sheldon titled Georgie & Mandy's First \"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Young_Sheldon&oldid=1387263168",
   "https://en.wikipedia.org/w/index.php?title=The_Big_Bang_Theory&oldid=1388100146",
   "https://en.wikipedia.org/w/index.php?title=Georgie_%26_Mandy's_First_Marriage&oldid=1388228976"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "chuck-lorre-productions",
  "label": "Chuck Lorre Productions",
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
export const SORT_BY_YEAR = ["tbbt-main"];

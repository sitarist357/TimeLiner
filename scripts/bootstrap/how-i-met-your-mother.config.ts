// How I Met Your Mother: One continuity: Wikipedia calls How I Met Your Father "a spin-off of the television series How I Met Your Mother" and the show reveals the lead characters' apar
// Generated from research (w7/research-how-i-met-your-mother.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'how-i-met-your-mother', name: "How I Met Your Mother", short_name: "HIMYM", order: 178, enabled: true,
  accent: { primary: '#F0A30A', secondary: '#2B4B7A' }, default_continuity: 'himym-main', data_dir: 'how-i-met-your-mother', last_verified: null,
  description: "Ted Mosby tells his kids in 2030 how he met their mother (story September 2005 to May 2013), and the Hulu spin-off How I Met Your Father, set in 2022.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "himym-main",
  "universe": "how-i-met-your-mother",
  "name": "How I Met Your Mother and How I Met Your Father",
  "short_name": "How I Met Your Mother and How I Met Your Father",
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
  "description": "The CBS sitcom (frame story told in 2030) and its Hulu spin-off set in 2022 (frame story told in 2050). Wikipedia: \"[HIMYF] It is a spin-off of the television series How I Met Your Mother (2005-14). … Jesse and Sid's place, revealed to be Ted and Marshall's old place. [Fan wiki] How I Met Your Father … is the standalone sequel to How I Met Your Mother.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=How_I_Met_Your_Father&oldid=1387221639",
   "https://how-i-met-your-mother.fandom.com/wiki/How_I_Met_Your_Father?oldid=183857"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "bays-thomas-productions",
  "label": "Bays Thomas Productions",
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
export const SORT_BY_YEAR = ["himym-main"];

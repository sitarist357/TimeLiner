// Hellraiser: Two continuities. The 2022 film is described as a reboot ("A reboot, also titled Hellraiser and executive produced by Barker, was released in 2022."; franchise 
// Generated from research (w7/research-hellraiser.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'hellraiser', name: "Hellraiser", short_name: "Hellraiser", order: 211, enabled: true,
  accent: { primary: '#7A0C0C', secondary: '#1A1A1A' }, default_continuity: 'hellraiser-classic', data_dir: 'hellraiser', last_verified: null,
  description: "Clive Barker's Cenobites and the Lament Configuration: ten classic films (1987-2018) and a 2022 reboot.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "hellraiser-classic",
  "universe": "hellraiser",
  "name": "Hellraiser (1987-2018 films)",
  "short_name": "Hellraiser",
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
  "description": "The ten films from the 1987 original to Judgment (2018), kept as one continuity per the brief. Wikipedia: \"Franchise article: \"The franchise was rebooted with an eleventh film, which was released on Hulu in 2022\".\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Hellraiser_(franchise)&oldid=1385990293",
   "https://en.wikipedia.org/w/index.php?title=Hellraiser&oldid=1386717806",
   "https://en.wikipedia.org/w/index.php?title=Hellraiser%3A_Judgment&oldid=1381948863"
  ],
  "notes": ""
 },
 {
  "id": "hellraiser-2022",
  "universe": "hellraiser",
  "name": "Hellraiser (2022 reboot)",
  "short_name": "Hellraiser",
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
  "description": "The 2022 reboot, a separate continuity. Wikipedia: \"Hellraiser (film) article: \"A reboot, also titled Hellraiser and executive produced by Barker, was released in 2022.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Hellraiser_(franchise)&oldid=1385990293",
   "https://en.wikipedia.org/w/index.php?title=Hellraiser_(2022_film)&oldid=1388564629"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "new-world-pictures",
  "label": "New World Pictures",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "studio-not-stated",
  "label": "Studio Not Stated",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "spyglass-media-group",
  "label": "Spyglass Media Group",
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
  "id": "video-on-demand",
  "label": "video on demand",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["hellraiser-classic","hellraiser-2022"];

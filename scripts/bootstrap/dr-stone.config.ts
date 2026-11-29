// Dr. Stone: Anime and manga are separate continuities (project rule), each with Gregorian years. Wikipedia states the anchor years: "In June 2019, a mysterious green flash 
// Generated from research (w7/research-dr-stone.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'dr-stone', name: "Dr. Stone", short_name: "Dr. Stone", order: 115, enabled: true,
  accent: { primary: '#3E9B4F', secondary: '#E7B92F' }, default_continuity: 'dr-stone-anime', data_dir: 'dr-stone', last_verified: null,
  description: "Riichiro Inagaki and Boichi's science-adventure manga, in which humanity is petrified in 2019 and Senku Ishigami rebuilds civilisation from 5738, and its TMS anime with the Ryusui special.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "dr-stone-anime",
  "universe": "dr-stone",
  "name": "Dr. Stone (anime)",
  "short_name": "Dr. Stone",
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
  "description": "The TMS Entertainment TV anime (four seasons, 94 episodes) and the TV special Ryusui. Gregorian years: the story starts in 2019 and resumes in 5738. Wikipedia: \"Set 3,700 years after a mysterious light turns every human on the planet into stone, genius boy Senku Ishigami emerges from his petrification into a \"Stone World\" … A television special that takes place between the events of seasons 2 and 3\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=List_of_Dr._Stone_episodes&oldid=1361616710"
  ],
  "notes": ""
 },
 {
  "id": "dr-stone-manga",
  "universe": "dr-stone",
  "name": "Dr. Stone (manga)",
  "short_name": "Dr. Stone",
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
  "description": "Riichiro Inagaki and Boichi's manga (232 chapters, 26 volumes plus a bonus 27th). Gregorian years as in the anime. Wikipedia: \"In June 2019, a mysterious green flash suddenly petrifies ostensibly all humans. The human race is petrified in stone for 3,719 years until in April 5738, when 15-year-old prodigy Senku Ishigami is suddenly revived\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Dr._Stone&oldid=1388523619"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "tms-entertainment",
  "label": "Tms Entertainment",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "riichiro-inagaki",
  "label": "Riichiro Inagaki",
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
export const SORT_BY_YEAR = ["dr-stone-anime","dr-stone-manga"];

// Twilight: The film series and the novels are kept apart as adaptations. The brief asks for the novels, Midnight Sun included, as one continuity. Life and Death is kept se
// Generated from research (w7/research-twilight.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'twilight', name: "Twilight", short_name: "Twilight", order: 297, enabled: true,
  accent: { primary: '#7B1E3A', secondary: '#1C2B3A' }, default_continuity: 'twilight-films', data_dir: 'twilight', last_verified: null,
  description: "Stephenie Meyer's Twilight saga: five films (2008-2012), the novels including Midnight Sun (2020), and a gender-swapped retelling. No source gives an in-universe year.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "twilight-films",
  "universe": "twilight",
  "name": "Twilight films (2008-2012)",
  "short_name": "Twilight films",
  "order": 1,
  "kind": "shared",
  "calendar": {
   "kind": "ordered-only"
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
  "description": "The five Summit Entertainment films: Twilight, New Moon, Eclipse, Breaking Dawn Part 1 and Part 2. Kept apart from the novels as adaptations. Wikipedia: \"[Twilight (2008 film)] Twilight is a 2008 American romantic fantasy film directed by Catherine Hardwicke ... based on the 2005 novel of the same name by Stephenie Meyer. [The Twilight Saga: Eclipse] The film was followed by two sequels, The Twilight Saga: Breaking Dawn – Part 1 (2011) and Part 2 (2012), which conclude the series.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Twilight_(2008_film)&oldid=1388486120",
   "https://en.wikipedia.org/w/index.php?title=The_Twilight_Saga:_Eclipse&oldid=1388485437",
   "https://en.wikipedia.org/w/index.php?title=The_Twilight_Saga:_Breaking_Dawn_–_Part_2&oldid=1387055940"
  ],
  "notes": ""
 },
 {
  "id": "twilight-novels",
  "universe": "twilight",
  "name": "Stephenie Meyer's Twilight novels",
  "short_name": "Stephenie Meyer's Twilight novels",
  "order": 2,
  "kind": "shared",
  "calendar": {
   "kind": "ordered-only"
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
  "description": "The Twilight saga novels, the Eclipse novella (The Short Second Life of Bree Tanner) and the companion Midnight Sun (2020). Kept as one continuity, separate from the films. Wikipedia: \"[Midnight Sun (Meyer novel)] Midnight Sun is a 2020 companion novel to the 2005 book Twilight by author Stephenie Meyer. The work retells the events of Twilight from the perspective of Edward Cullen. [The Short Second Life of Bree Tanner] The Short Second Life of Bree Tanner is a novella in the Twilight series by author Stephenie Meyer.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Twilight_(Meyer_novel)&oldid=1386251454",
   "https://en.wikipedia.org/w/index.php?title=New_Moon_(novel)&oldid=1386251463",
   "https://en.wikipedia.org/w/index.php?title=Eclipse_(Meyer_novel)&oldid=1386800038",
   "https://en.wikipedia.org/w/index.php?title=Breaking_Dawn&oldid=1386251493",
   "https://en.wikipedia.org/w/index.php?title=The_Short_Second_Life_of_Bree_Tanner&oldid=1388485302",
   "https://en.wikipedia.org/w/index.php?title=Midnight_Sun_(Meyer_novel)&oldid=1386251372"
  ],
  "notes": ""
 },
 {
  "id": "twilight-reimagined",
  "universe": "twilight",
  "name": "Life and Death: Twilight Reimagined (2015)",
  "short_name": "Life and Death: Twilight Reimagined",
  "order": 3,
  "kind": "shared",
  "calendar": {
   "kind": "ordered-only"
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
  "description": "A gender-swapped retelling of Twilight (Beau Swan and Edythe Cullen). The article calls it a retelling, not the same story, so it is kept as its own continuity. Wikipedia: \"Mirroring the plot of Twilight, Life and Death: Twilight Reimagined follows 17-year-old Beaufort Swan ... The story is a gender-swapped retelling of the Twilight (Meyer novel)\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Life_and_Death:_Twilight_Reimagined&oldid=1386251622"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "summit-entertainment",
  "label": "Summit Entertainment",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "stephenie-meyer",
  "label": "Stephenie Meyer",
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
export const SORT_BY_YEAR = ["twilight-films","twilight-novels","twilight-reimagined"];

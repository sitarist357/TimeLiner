// Pirates of the Caribbean: One continuity: the five films are direct sequels (Wikipedia: "The film series serves as a major component of the Pirates of the Caribbean media franchise"). Th
// Generated from research (w7/research-pirates-of-the-caribbean.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'pirates-of-the-caribbean', name: "Pirates of the Caribbean", short_name: "Pirates", order: 96, enabled: true,
  accent: { primary: '#8C6A2F', secondary: '#1F3A4D' }, default_continuity: 'potc-films', data_dir: 'pirates-of-the-caribbean', last_verified: null,
  description: "Disney and Jerry Bruckheimer's swashbuckling fantasy films following Captain Jack Sparrow, based on the Disneyland theme-park ride (opened 1967).", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "potc-films",
  "universe": "pirates-of-the-caribbean",
  "name": "Pirates of the Caribbean (films)",
  "short_name": "Pirates of the Caribbean",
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
  "description": "The five Walt Disney Pictures / Jerry Bruckheimer films (2003–2017), one story set in a fictionalised Golden Age of Piracy. Real-world calendar. Based on the Disneyland theme-park ride, which is not a title here. Wikipedia: \"[Wikipedia] Pirates of the Caribbean is an American film series produced by Jerry Bruckheimer and based on Disney's theme park attraction. … The films are set primarily in the Caribbean, based on a fictionalized version of the Golden Age of Piracy (c. 1650–1726) while also leading to the range of a mid-1700s setting.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Pirates_of_the_Caribbean_(film_series)&oldid=1387939874",
   "https://pirates.fandom.com/wiki/Timeline_of_Pirates_of_the_Caribbean_series?oldid=272197"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "walt-disney-pictures",
  "label": "Walt Disney Pictures",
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
export const SORT_BY_YEAR = ["potc-films"];

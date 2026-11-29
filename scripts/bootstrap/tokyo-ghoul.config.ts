// Tokyo Ghoul: Three continuities. (1) The manga: Tokyo Ghoul and its sequel :re share one continuity and one calendar (ASBI, after the Steel Beam Incident, from the Tokyo Gho
// Generated from research (w7/research-tokyo-ghoul.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'tokyo-ghoul', name: "Tokyo Ghoul", short_name: "Tokyo Ghoul", order: 295, enabled: true,
  accent: { primary: '#B71C1C', secondary: '#212121' }, default_continuity: 'tokyo-ghoul-manga', data_dir: 'tokyo-ghoul', last_verified: null,
  description: "Sui Ishida's dark-fantasy manga about the half-ghoul Ken Kaneki and its sequel :re, the Pierrot anime (including the alternate-story √A) and two live-action films.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "tokyo-ghoul-manga",
  "universe": "tokyo-ghoul",
  "name": "Tokyo Ghoul (manga)",
  "short_name": "Tokyo Ghoul",
  "order": 1,
  "kind": "shared",
  "calendar": {
   "kind": "era",
   "before_label": "BSBI",
   "after_label": "ASBI",
   "has_year_zero": true,
   "label_position": "after",
   "pad": 0,
   "note": "The Tokyo Ghoul Wiki Timeline dates events as \"n BSBI\" and \"n ASBI\", with year \"0 ASBI\" holding the Steel Beam Incident (\"0 ASBI | October | Steel Beam Incident\"). The wiki's event pages write the Steel Beam Incident date with the template \"SBI date\" (Steel Beam Incident: \"Early SBI date 0, 10\", the event of chapter 1), so the labels read as before/after the Steel Beam Incident. That expansion is inferred from the template name; no page spells the abbreviation out. Year 0 exists."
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
  "description": "Sui Ishida's Tokyo Ghoul (2011-2014) and its sequel Tokyo Ghoul:re (2014-2018). Years are in the wiki's ASBI calendar (after the Steel Beam Incident). Wikipedia: \"Wikipedia: \"The sequel series Tokyo Ghoul:re follows an amnesiac Kaneki under the new identity of Haise Sasaki\". Tokyo Ghoul Wiki, Timeline: \"0 ASBI | October | Steel Beam Incident\".\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Tokyo_Ghoul&oldid=1386284208",
   "https://tokyoghoul.fandom.com/wiki/Timeline?oldid=493073"
  ],
  "notes": ""
 },
 {
  "id": "tokyo-ghoul-anime",
  "universe": "tokyo-ghoul",
  "name": "Tokyo Ghoul (anime)",
  "short_name": "Tokyo Ghoul",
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
  "description": "The Pierrot anime: season 1 (follows the manga), √A (an alternate anime-only story) and Tokyo Ghoul:re, set \"two years after\" √A. Ordered only. Wikipedia: \"[Tokyo Ghoul Wiki] \"Unlike the first season, which followed the original manga, the second season was advertised as an alternate story spun by Sui Ishida for the anime.\" … \"[:re] takes place two years after the events of Tokyo Ghoul √A.\"\"",
  "source_urls": [
   "https://tokyoghoul.fandom.com/wiki/Tokyo_Ghoul_(anime)?oldid=493011"
  ],
  "notes": ""
 },
 {
  "id": "tokyo-ghoul-live-action",
  "universe": "tokyo-ghoul",
  "name": "Tokyo Ghoul (live-action films)",
  "short_name": "Tokyo Ghoul",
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
  "description": "The two Shochiku live-action films (2017, 2019), each adapting manga arcs. Ordered only. Wikipedia: \"Wikipedia: \"A live-action film based on the manga was released in Japan on July 29, 2017 … A sequel film titled Tokyo Ghoul S was released in Japan on July 19, 2019\".\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Tokyo_Ghoul&oldid=1386284208"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "sui-ishida",
  "label": "Sui Ishida",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "studio-pierrot",
  "label": "Studio Pierrot",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "shochiku",
  "label": "Shochiku",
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
  "id": "weekly-young-jump",
  "label": "Weekly Young Jump",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["tokyo-ghoul-manga","tokyo-ghoul-anime","tokyo-ghoul-live-action"];

// Dragon Age: One continuity. The Dragon Age Wiki's Timeline and Calendar pages put the games and novels on one Chantry calendar, and Wikipedia describes Absolution as set in
// Generated from research (w7/research-dragon-age.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'dragon-age', name: "Dragon Age", short_name: "Dragon Age", order: 197, enabled: true,
  accent: { primary: '#8B1A1A', secondary: '#1A1410' }, default_continuity: 'da-main', data_dir: 'dragon-age', last_verified: null,
  description: "BioWare's dark-fantasy RPG series set in Thedas: the Fifth Blight (Origins, 9:30 Dragon), Kirkwall (II), the Inquisition (9:41) and The Veilguard (9:52), with the Tor novels and the Netflix series Absolution.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "da-main",
  "universe": "dragon-age",
  "name": "Dragon Age (games, novels and Absolution)",
  "short_name": "Dragon Age",
  "order": 1,
  "kind": "shared",
  "calendar": {
   "kind": "ages",
   "ages": [
    {
     "label": "Divine",
     "name": "Divine Age",
     "length": 99
    },
    {
     "label": "Glory",
     "name": "Glory Age",
     "length": 100
    },
    {
     "label": "Towers",
     "name": "Towers Age",
     "length": 100
    },
    {
     "label": "Black",
     "name": "Black Age",
     "length": 100
    },
    {
     "label": "Exalted",
     "name": "Exalted Age",
     "length": 100
    },
    {
     "label": "Steel",
     "name": "Steel Age",
     "length": 100
    },
    {
     "label": "Storm",
     "name": "Storm Age",
     "length": 100
    },
    {
     "label": "Blessed",
     "name": "Blessed Age",
     "length": 100
    },
    {
     "label": "Dragon",
     "name": "Dragon Age",
     "length": null
    }
   ],
   "note": "Chantry calendar of Thedas, written \"age:year Age\" (\"9:30 Dragon\"). Dragon Age Wiki, Timeline: \"Each age lasts one hundred years; the current age is the Dragon Age, the ninth since the founding of the Chantry\". Calendar page: \"Anything prior to 1:01 Divine is known as the Ancient Era and denoted using negative numbers\", and the Divine Age \"only comprises ninety-nine years\" while the other ages run from year 00 to 99. Ages in order: Divine, Glory, Towers, Black, Exalted, Steel, Storm, Blessed, Dragon (Timeline headings). The Ancient Era is not used here. In this file each unit's `year` is the year inside its age and `era` is the age label."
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
  "description": "The BioWare games, the Tor novels and the Netflix series, dated on the Chantry calendar of Thedas. Wikipedia: \"Dragon Age Wiki, Timeline: \"The most common calendar is the Chantry calendar, which measures time in 'Ages.' ... the current age is the Dragon Age, the ninth since the founding of the Chantry\". The Calendar and Timeline pages date the games and novels on this one calendar; Wikipedia (Absolution): \"Set in BioWare's Dragon Age fictional universe\".\"",
  "source_urls": [
   "https://dragonage.fandom.com/wiki/Timeline?oldid=1007493",
   "https://dragonage.fandom.com/wiki/Calendar?oldid=992887",
   "https://en.wikipedia.org/w/index.php?title=Dragon_Age&oldid=1380967391"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "bioware",
  "label": "Bioware",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "david-gaider",
  "label": "David Gaider",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "trick-weekes",
  "label": "Trick Weekes",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "liane-merciel",
  "label": "Liane Merciel",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "various",
  "label": "Various",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "red-dog-culture-house",
  "label": "Red Dog Culture House",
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
export const SORT_BY_YEAR = ["da-main"];

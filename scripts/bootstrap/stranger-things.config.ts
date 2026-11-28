// Stranger Things: The series, Tales from '85 and The First Shadow share one continuity: Wikipedia says "the Duffer Brothers confirmed that the play is canon to the original serie
// Generated from research (w7/research-stranger-things.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'stranger-things', name: "Stranger Things", short_name: "Stranger Things", order: 95, enabled: true,
  accent: { primary: '#E50914', secondary: '#1B1F3B' }, default_continuity: 'st-main', data_dir: 'stranger-things', last_verified: null,
  description: "The Duffer Brothers' Netflix series set in 1980s Hawkins, Indiana, with the animated Tales from '85, the canon stage prequel The First Shadow (1959), an announced 1950s prequel series, and tie-in novels and comics.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "st-main",
  "universe": "stranger-things",
  "name": "Stranger Things (series, animated series and stage play)",
  "short_name": "Stranger Things",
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
  "description": "The Netflix series, the animated spin-off Tales from '85 (set between seasons 2 and 3), the canon stage play The First Shadow (1959) and the announced prequel series Other Worlds. Wikipedia: \"[The First Shadow] In an interview with Variety, the Duffer Brothers confirmed that the play is canon to the original series, with the series finale referencing events of the play. … [Tales from '85] The series takes place between the events of the second and third seasons of Stranger Things … [franchise] Other Worlds: A Stranger Things Adventure … acts as a prequel to the stage play Stranger Thin\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Stranger_Things:_The_First_Shadow&oldid=1387416456",
   "https://en.wikipedia.org/w/index.php?title=Stranger_Things:_Tales_from_'85&oldid=1388001016",
   "https://en.wikipedia.org/w/index.php?title=Stranger_Things_(franchise)&oldid=1387702195"
  ],
  "notes": ""
 },
 {
  "id": "st-books",
  "universe": "stranger-things",
  "name": "Stranger Things (novels and comics)",
  "short_name": "Stranger Things",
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
  "description": "Licensed tie-in novels and Dark Horse comics. Kept apart from the series: the Stranger Things Wiki ranks them below the show and says they often conflict with it. Wikipedia: \"[Stranger Things Wiki, Canon Policy] it has become increasingly clear that the expanded media does not usually factor into the Duffers' creative process. As a result, details from much of the expanded media are in conflict with what the main series presents. … Tier 3: Information originating from officially licensed works without direct involvement from the series' creators and/or creative team - \"",
  "source_urls": [
   "https://strangerthings.fandom.com/wiki/Stranger_Things_Wiki:Canon_Policy?oldid=185332",
   "https://en.wikipedia.org/w/index.php?title=Stranger_Things_(franchise)&oldid=1387702195"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "21-laps-entertainment",
  "label": "21 Laps Entertainment",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "netflix-animation-studios",
  "label": "Netflix Animation Studios",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "sonia-friedman",
  "label": "Sonia Friedman",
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
  "id": "gwenda-bond",
  "label": "Gwenda Bond",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "adam-christopher",
  "label": "Adam Christopher",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "jody-houser",
  "label": "Jody Houser",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "greg-pak",
  "label": "Greg Pak",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "caitlin-schneiderhan",
  "label": "Caitlin Schneiderhan",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "a-r-capetta",
  "label": "A R Capetta",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "brenna-yovanoff",
  "label": "Brenna Yovanoff",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "jennifer-brody",
  "label": "Jennifer Brody",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "suyi-davies-okungbowa",
  "label": "Suyi Davies Okungbowa",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "j-l-damato",
  "label": "J L Damato",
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
  "id": "theatre",
  "label": "Theatre (stage production)",
  "kind": "venue",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["st-main","st-books"];

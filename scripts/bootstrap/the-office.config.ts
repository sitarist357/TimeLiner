// The Office: Two continuities. The UK series and the US series are separate adaptations: the US article says it "is based on the BBC series The Office created by Ricky Gerva
// Generated from research (w7/research-the-office.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'the-office', name: "The Office", short_name: "The Office", order: 175, enabled: true,
  accent: { primary: '#8C5A2B', secondary: '#2E4A62' }, default_continuity: 'office-us', data_dir: 'the-office', last_verified: null,
  description: "The BBC mockumentary and its NBC remake: Wernham Hogg in Slough (UK) and Dunder Mifflin in Scranton (US), plus the US follow-up The Paper.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "office-uk",
  "universe": "the-office",
  "name": "The Office (UK)",
  "short_name": "The Office",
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
  "description": "The original BBC series: two series and the Christmas specials, set at Wernham Hogg in Slough. Wikipedia: \"The Office is a British mockumentary television sitcom first broadcast in the United Kingdom on BBC Two on 9 July 2001. … The American version is a separate adaptation: \"The Office is an American mockumentary sitcom television series. It is based on the BBC series The Office\".\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Office_%28British_TV_series%29&oldid=1387296431",
   "https://en.wikipedia.org/w/index.php?title=The_Office_%28American_TV_series%29&oldid=1387969427"
  ],
  "notes": ""
 },
 {
  "id": "office-us",
  "universe": "the-office",
  "name": "The Office (US)",
  "short_name": "The Office",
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
  "description": "The NBC series set at Dunder Mifflin Scranton and its Peacock follow-up The Paper (same continuity). Wikipedia: \"[The Paper] The series is a follow-up to and spin-off of the American mockumentary series The Office which originally ran on NBC from 2005 to 2013. … Oscar Nunez as Oscar Martinez, an accountant who previously worked at the Scranton, Pennsylvania branch of Dunder Mifflin. Nunez reprises his role from The Office.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Paper_%282025_TV_series%29&oldid=1388232578",
   "https://en.wikipedia.org/w/index.php?title=The_Office_%28American_TV_series%29&oldid=1387969427"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "capital-united-nations-entertainment",
  "label": "Capital United Nations Entertainment",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "deedle-dee-productions",
  "label": "Deedle Dee Productions",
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
  "id": "bbc-two",
  "label": "BBC Two",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["office-uk","office-us"];

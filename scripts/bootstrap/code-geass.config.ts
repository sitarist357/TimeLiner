// Code Geass: Two continuities, both in the Imperial calendar (a.t.b.). (1) cg-tv: the TV series R1 and R2, plus Akito the Exiled, which Wikipedia says is "set in Europe duri
// Generated from research (w7/research-code-geass.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'code-geass', name: "Code Geass", short_name: "Code Geass", order: 233, enabled: true,
  accent: { primary: '#5B2A86', secondary: '#C8102E' }, default_continuity: 'cg-tv', data_dir: 'code-geass', last_verified: null,
  description: "Sunrise's alternate-history mecha series about Lelouch vi Britannia and his Zero rebellion: the TV anime Lelouch of the Rebellion (R1 and R2), the Akito the Exiled OVAs, and the film continuity of the recap trilogy, Re;surrection and Rozé of the Recapture.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "cg-tv",
  "universe": "code-geass",
  "name": "Code Geass: Lelouch of the Rebellion (TV series and Akito the Exiled)",
  "short_name": "Code Geass: Lelouch of the Rebellion",
  "order": 1,
  "kind": "shared",
  "calendar": {
   "kind": "era",
   "before_label": "b.t.b.",
   "after_label": "a.t.b.",
   "has_year_zero": false,
   "label_position": "after",
   "pad": 0,
   "note": "The Imperial (Britannian) calendar, \"Ascension Throne Britannia\", years written \"a.t.b.\" (Code Geass Wiki, World History: \"The Imperial Calendar refers to the date and setting Code Geass uses in the English version, in which years are labeled as 'a.t.b' or 'Ascension Throne Britannia'. ... It functions similarly to the standard Gregorian Calendar ... but starts half a century earlier.\"). Wikipedia: \"the first year of the Britannian Calendar (1 a.t.b, first year of Ascension Throne Britannia, with 55 BC as 1 b.t.b., the first year Before Throne Britannia)\". Story years are given in a.t.b., e.g. Japan is conquered \"on August 10, 2010, a.t.b.\". The later Kowa (\"Light Sun\") era is not used here."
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
  "description": "The original Sunrise TV anime (R1 2006-07, R2 2008) and the Akito the Exiled OVA series set between its two seasons. Wikipedia: \"[Wikipedia, Code Geass] \"a side story anime called Code Geass: Akito the Exiled ... The side story is an OVA series set in Europe during the Britannian invasion of the continent between Lelouch of the Rebellion's two seasons.\" [Wikipedia, Akito the Exiled] \"a spin-off to the main Code Geass series ... The story is set in Europe during the Britannian invasion of the continent between Lelouch of the\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Code_Geass&oldid=1387505485",
   "https://en.wikipedia.org/w/index.php?title=Code_Geass:_Akito_the_Exiled&oldid=1381377887",
   "https://codegeass.fandom.com/wiki/Code_Geass:_Akito_the_Exiled?oldid=93536"
  ],
  "notes": ""
 },
 {
  "id": "cg-films",
  "universe": "code-geass",
  "name": "Code Geass: film continuity (recap trilogy, Re;surrection, Rozé of the Recapture)",
  "short_name": "Code Geass: film continuity",
  "order": 2,
  "kind": "shared",
  "calendar": {
   "kind": "era",
   "before_label": "b.t.b.",
   "after_label": "a.t.b.",
   "has_year_zero": false,
   "label_position": "after",
   "pad": 0,
   "note": "The Imperial (Britannian) calendar, \"Ascension Throne Britannia\", years written \"a.t.b.\" (Code Geass Wiki, World History: \"The Imperial Calendar refers to the date and setting Code Geass uses in the English version, in which years are labeled as 'a.t.b' or 'Ascension Throne Britannia'. ... It functions similarly to the standard Gregorian Calendar ... but starts half a century earlier.\"). Wikipedia: \"the first year of the Britannian Calendar (1 a.t.b, first year of Ascension Throne Britannia, with 55 BC as 1 b.t.b., the first year Before Throne Britannia)\". Story years are given in a.t.b., e.g. Japan is conquered \"on August 10, 2010, a.t.b.\". The later Kowa (\"Light Sun\") era is not used here."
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
  "description": "The alternate continuity set up by the three recap films (2017-18), continued by Lelouch of the Re;surrection (2019) and Rozé of the Recapture (2024). Wikipedia: \"[Wikipedia, Rozé of the Recapture] \"a sequel to Code Geass Lelouch of the Re;surrection (2019), which itself takes place in an alternate continuity established in the three-part compilation film: Initiation, Transgression and Glorification (2017-18).\" [Wikipedia, Re;surrection] \"takes place in the continuation of the series that was first depicted in the three-part compilation film\"; \"Taniguchi an\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Code_Geass:_Roz%C3%A9_of_the_Recapture&oldid=1385523378",
   "https://en.wikipedia.org/w/index.php?title=Code_Geass_Lelouch_of_the_Re%3Bsurrection&oldid=1386496863",
   "https://en.wikipedia.org/w/index.php?title=Code_Geass_Lelouch_of_the_Rebellion&oldid=1385524426",
   "https://codegeass.fandom.com/wiki/Movies?oldid=91329"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "sunrise",
  "label": "Sunrise",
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
  "id": "mbs-tbs",
  "label": "mbs-tbs",
  "kind": "broadcast",
  "note": ""
 },
 {
  "id": "theatrical-ova",
  "label": "theatrical-ova",
  "kind": "theatrical",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["cg-tv","cg-films"];

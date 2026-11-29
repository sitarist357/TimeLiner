// The Greatest Estate Developer: One shared world, confirmed by in-story crossovers that sources describe; split by medium only (novels vs webtoon adaptations, as with manga vs anime elsewhere)
// Generated from research (w7/research-greatest-estate-developer.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'greatest-estate-developer', name: "The Greatest Estate Developer", short_name: "Estate Developer", order: 140, enabled: true,
  accent: { primary: '#00DC64', secondary: '#504D49' }, default_continuity: 'bk-moon-webtoons', data_dir: 'greatest-estate-developer', last_verified: null,
  description: "BK_Moon's shared fantasy world on Naver: The Greatest Estate Developer, the earlier What a Bountiful Harvest, Demon Lord! and I Became the Dragon King's Chef, and the later The Apothecary Prince, as web novels and Naver Webtoon adaptations.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "bk-moon-novels",
  "universe": "greatest-estate-developer",
  "name": "BK_Moon web novels (shared world)",
  "short_name": "BK_Moon web novels",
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
  "description": "BK_Moon's four Naver web novels set in one fantasy world: What a Bountiful Harvest, Demon Lord! (earliest), I Became the Dragon King's Chef, The Greatest Estate Developer and The Apothecary Prince (about three centuries later). Wikipedia: \"[I Became the Dragon King's Chef] Both series are written by the same author and take place in the same universe. … [What a Bountiful Harvest, Demon Lord!] Both series are written by the same author and take place in the same universe. … [The Apothecary Prince] This series tells the story roughly three centuries after the events of The Greatest Estate Developer. … [ko.wikipedia, 역대급 영지 설계사] 심청: 용왕\"",
  "source_urls": [
   "https://the-greatest-estate-developer.fandom.com/wiki/I_Became_the_Dragon_King%27s_Chef?oldid=15914",
   "https://the-greatest-estate-developer.fandom.com/wiki/What_a_Bountiful_Harvest,_Demon_Lord!?oldid=15912",
   "https://the-greatest-estate-developer.fandom.com/wiki/The_Apothecary_Prince?oldid=16828",
   "https://ko.wikipedia.org/w/index.php?title=%EC%97%AD%EB%8C%80%EA%B8%89_%EC%98%81%EC%A7%80_%EC%84%A4%EA%B3%84%EC%82%AC&oldid=39689441",
   "https://the-greatest-estate-developer.fandom.com/wiki/Template:Navbox_Series?oldid=15929"
  ],
  "notes": ""
 },
 {
  "id": "bk-moon-webtoons",
  "universe": "greatest-estate-developer",
  "name": "Naver Webtoon adaptations (shared world)",
  "short_name": "Naver Webtoon adaptations",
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
  "description": "The Naver Webtoon adaptations of the four novels. Kept apart from the novels (adaptation, different chapter structure), but the crossovers are shown in the webtoons too. Wikipedia: \"In the webtoon, Solitas has grown resentful of the dragon king married a human lady and imposed a law called the Dragon Commandments. That dragon king is Verkis and human lady is Cheong Sim. … In both webtoon and webnovel of The Greatest Estate Developer, Marbella Frontera is seen advertising a copy of I Became the Dragon King's Chef as a legendary cookbook\"",
  "source_urls": [
   "https://the-greatest-estate-developer.fandom.com/wiki/I_Became_the_Dragon_King%27s_Chef?oldid=15914",
   "https://the-greatest-estate-developer.fandom.com/wiki/What_a_Bountiful_Harvest,_Demon_Lord!?oldid=15912",
   "https://the-greatest-estate-developer.fandom.com/wiki/The_Apothecary_Prince?oldid=16828"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "bk-moon",
  "label": "Bk Moon",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "karakul",
  "label": "Karakul",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "lee-hyun-min",
  "label": "Lee Hyun Min",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "pass",
  "label": "Pass",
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
export const SORT_BY_YEAR = ["bk-moon-novels","bk-moon-webtoons"];

// Divergent: Books and films are separate continuities (rule: adaptations are linked with `adapts`, never merged). The Sixth Faction is its own continuity because both sourc
// Generated from research (w7/research-divergent.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'divergent', name: "Divergent", short_name: "Divergent", order: 92, enabled: true,
  accent: { primary: '#E07A3F', secondary: '#5DA9C9' }, default_continuity: 'divergent-books', data_dir: 'divergent', last_verified: null,
  description: "Veronica Roth's dystopian Chicago of five factions: the novels, the Four stories, the three films and the 2026 alternate-universe The Sixth Faction.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "divergent-books",
  "universe": "divergent",
  "name": "Divergent (novels)",
  "short_name": "Divergent",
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
  "description": "Veronica Roth's trilogy with the Four prequel collection and the We Can Be Mended epilogue. Order is relative; no source gives a year. Wikipedia: \"The trilogy consists of Divergent (2011), Insurgent (2012), and Allegiant (2013). A related book, Four (2014), presents a series of short stories told from the perspective of one of the trilogy's characters, the male love interest Tobias. A later short story, We Can Be Mended (2018), serves as an epilogue five years after the events of the trilogy\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Divergent_%28novel_series%29&oldid=1380605111"
  ],
  "notes": ""
 },
 {
  "id": "divergent-films",
  "universe": "divergent",
  "name": "The Divergent Series (films)",
  "short_name": "The Divergent Series",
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
  "description": "The three Summit/Lionsgate film adaptations. The fourth film, Ascendant, was cancelled. Wikipedia: \"the series consists of three films set in a dystopian society: Divergent, Insurgent, and Allegiant. … A fourth film, Ascendant, based on the latter half of the Allegiant novel, was initially planned for theatrical release but was redeveloped as a TV movie and a spinoff series before getting ultimately cancelled.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_Divergent_Series&oldid=1387313212"
  ],
  "notes": ""
 },
 {
  "id": "divergent-sixth-faction",
  "universe": "divergent",
  "name": "The Sixth Faction (alternate universe)",
  "short_name": "The Sixth Faction",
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
  "description": "Roth's 2026 alternate-universe duology, in which Beatrice makes a different choice at the Choosing Ceremony. Wikipedia: \"The Sixth Faction: A Divergent AU (Alternate Universe) … the novel presents an alternate-universe storyline in which protagonist Beatrice \"Tris\" Prior chooses a different faction during her Choosing Ceremony\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Divergent_%28novel_series%29&oldid=1380605111",
   "https://divergent.fandom.com/wiki/The_Sixth_Faction?oldid=69285"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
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
  "id": "summit-entertainment",
  "label": "Summit Entertainment",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 }
];
export const PLATFORMS: Platform[] = [
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["divergent-books","divergent-films","divergent-sixth-faction"];

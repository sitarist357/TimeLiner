// Rambo: Three continuities. (1) Films: direct sequels, plus the announced prequel John Rambo ("a prequel to First Blood (1982) and the sixth installment in the Rambo fi
// Generated from research (w7/research-rambo.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'rambo', name: "Rambo", short_name: "Rambo", order: 97, enabled: true,
  accent: { primary: '#5B6B2E', secondary: '#8B1E1E' }, default_continuity: 'rambo-films', data_dir: 'rambo', last_verified: null,
  description: "Sylvester Stallone's Vietnam-veteran action films, from First Blood (1982) to Last Blood (2019) and the 2027 prequel, plus David Morrell's 1972 source novel and the 1986 cartoon.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "rambo-films",
  "universe": "rambo",
  "name": "Rambo (films)",
  "short_name": "Rambo",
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
  "description": "The Sylvester Stallone films (1982–2019) and the announced prequel John Rambo (2027). Real-world calendar. Rambo survives First Blood here, unlike in the novel. Wikipedia: \"[First Blood (1982)] While an ending in which Rambo dies was originally filmed to match the tragic conclusion of the novel, the decision to implement the backup survival footage was an administrative mandate … [John Rambo] It is a prequel to First Blood (1982) and the sixth installment in the Rambo film series\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=First_Blood&oldid=1387216368",
   "https://en.wikipedia.org/w/index.php?title=John_Rambo_(film)&oldid=1387381435"
  ],
  "notes": ""
 },
 {
  "id": "rambo-novel",
  "universe": "rambo",
  "name": "First Blood (novel)",
  "short_name": "First Blood",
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
  "description": "David Morrell's 1972 novel. Set in Madison, Kentucky; Rambo dies at the end, so the films (where he survives) cannot share its continuity. Wikipedia: \"[First Blood (novel)] wages a brutal one-man war against local and state police in Kentucky. … Then, he gets shot in the head by Trautman. Rambo dies, satisfied that he has come to a fitting end.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=First_Blood_(novel)&oldid=1384272048"
  ],
  "notes": ""
 },
 {
  "id": "rambo-force-of-freedom",
  "universe": "rambo",
  "name": "Rambo: The Force of Freedom (animated series)",
  "short_name": "Rambo: The Force of Freedom",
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
  "description": "The 1986 Ruby-Spears children's cartoon, which Wikipedia says is set in a separate universe. Wikipedia: \"The series is set in a separate universe which ignores the events of Rambo III (1988).\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Rambo%3A_The_Force_of_Freedom&oldid=1387612778"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "lionsgate",
  "label": "Lionsgate",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "the-wallis-interactive",
  "label": "The Wallis Interactive",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "carolco-pictures",
  "label": "Carolco Pictures",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "millennium-films",
  "label": "Millennium Films",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "balboa-productions",
  "label": "Balboa Productions",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "david-morrell",
  "label": "David Morrell",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "ruby-spears-enterprises",
  "label": "Ruby Spears Enterprises",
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
  "id": "syndication",
  "label": "syndication",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["rambo-films","rambo-novel","rambo-force-of-freedom"];

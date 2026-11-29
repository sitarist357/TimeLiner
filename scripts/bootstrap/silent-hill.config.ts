// Silent Hill: Three continuities. (1) Games: the main-canon Konami games. Years are rare: only Silent Hill f (1960s), Townfall (1996) and Homecoming (October 2007, fan wiki) 
// Generated from research (w7/research-silent-hill.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'silent-hill', name: "Silent Hill", short_name: "Silent Hill", order: 193, enabled: true,
  accent: { primary: '#8C8F94', secondary: '#25282D' }, default_continuity: 'sh-games', data_dir: 'silent-hill', last_verified: null,
  description: "Konami's psychological horror series (1999 onward), the Christophe Gans films, and the Shattered Memories reimagining.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "sh-games",
  "universe": "silent-hill",
  "name": "Silent Hill (games)",
  "short_name": "Silent Hill",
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
  "description": "The Konami games set in the main Silent Hill universe, including Silent Hill f and Townfall. Wikipedia: \"[Silent Hill Wiki, Shattered Memories] It is set in a different universe from the main canon, including the story, characters, relations, and locations. (Shattered Memories is therefore kept out of this continuity.)\"",
  "source_urls": [
   "https://silenthill.fandom.com/wiki/Silent_Hill:_Shattered_Memories?oldid=245464"
  ],
  "notes": ""
 },
 {
  "id": "sh-films",
  "universe": "silent-hill",
  "name": "Silent Hill (films)",
  "short_name": "Silent Hill",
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
  "description": "The Christophe Gans films: Silent Hill (2006), Revelation (2012) and Return to Silent Hill (2026). Wikipedia: \"[Silent Hill Wiki, Revelation] The film universe is separate from the game universe\"",
  "source_urls": [
   "https://silenthill.fandom.com/wiki/Silent_Hill:_Revelation?oldid=244037",
   "https://en.wikipedia.org/w/index.php?title=Silent_Hill:_Revelation&oldid=1388245110"
  ],
  "notes": ""
 },
 {
  "id": "sh-shattered",
  "universe": "silent-hill",
  "name": "Silent Hill: Shattered Memories (alternate universe)",
  "short_name": "Silent Hill: Shattered Memories",
  "order": 3,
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
  "description": "The Wii reimagining of the first game, in its own universe. Wikipedia: \"[Wikipedia] Shattered Memories is a reimagination of the first game and retains the premise—Harry Mason's quest to find his missing daughter in the fictitious American town of Silent Hill—but is set in a different fictional universe and has a different plot, and altered characters, alongside new ones.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Silent_Hill:_Shattered_Memories&oldid=1383768623"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "konami",
  "label": "Konami",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "climax-studios",
  "label": "Climax Studios",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "screen-burn",
  "label": "Screen Burn",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "the-collective",
  "label": "The Collective",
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
  "id": "konami-digital-entertainment",
  "label": "Konami Digital Entertainment",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "tristar-pictures",
  "label": "Tristar Pictures",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "alliance-films",
  "label": "Alliance Films",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "davis-films",
  "label": "Davis Films",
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
export const SORT_BY_YEAR = ["sh-games","sh-films","sh-shattered"];

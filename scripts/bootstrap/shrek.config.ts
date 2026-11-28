// Shrek: One story continuity for films, specials and the Puss in Boots material, because Wikipedia places each of them relative to the films ("The film follows the orig
// Generated from research (w7/research-shrek.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'shrek', name: "Shrek", short_name: "Shrek", order: 93, enabled: true,
  accent: { primary: '#7BA428', secondary: '#5B3A1E' }, default_continuity: 'shrek-main', data_dir: 'shrek', last_verified: null,
  description: "DreamWorks Animation's fairy-tale franchise: four Shrek films with a fifth due in 2027, the Puss in Boots spin-offs and Netflix series, TV specials, the Shrek 4-D short, film tie-in games and the stage musical.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "shrek-main",
  "universe": "shrek",
  "name": "Shrek (films, specials and Puss in Boots)",
  "short_name": "Shrek",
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
  "description": "The DreamWorks Animation films, TV specials, the Shrek 4-D short, the Puss in Boots spin-off films and the Netflix series The Adventures of Puss in Boots, which Wikipedia places as prequels or sequels inside the same story. Fairy-tale setting with no calendar: ordered only. Wikipedia: \"[Puss in Boots (2011)] The film follows the origin story of Puss in Boots, before the events of ''Shrek 2''. … [The Adventures of Puss in Boots] The series is set before the events of ''Puss in Boots'' (2011) … [The Last Wish] Set after the events of ''Shrek Forever After'' (2010) … [franchise] ''Shrek the Halls'' is a 22-minute Christmas-themed television special, set after the events of ''Shrek \"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Shrek_(franchise)&oldid=1388305330",
   "https://en.wikipedia.org/w/index.php?title=Puss_in_Boots_(2011_film)&oldid=1388481235",
   "https://en.wikipedia.org/w/index.php?title=The_Adventures_of_Puss_in_Boots&oldid=1387187103",
   "https://en.wikipedia.org/w/index.php?title=Puss_in_Boots:_The_Last_Wish&oldid=1387487782"
  ],
  "notes": ""
 },
 {
  "id": "shrek-games",
  "universe": "shrek",
  "name": "Shrek video games (film tie-ins)",
  "short_name": "Shrek video games",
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
  "description": "Activision/TDK film tie-in games. Three retell their films with extra levels; the 2001 Xbox game tells a different story set after the first film. Kept apart because their stories differ from the films. Ordered only. Wikipedia: \"Following a completely different narrative than that of the eponymous film which it is based on, ''Shrek'' is meant to be a \"continuation\" of the story of the film … [Shrek 2 game] storyline follows a similar plot to that of the film. … The game covers things not shown in the film. … [Shrek the Third game] The game consists of 20 levels, some of which branch off from the main story of the movie\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Shrek_(video_game)&oldid=1385057019",
   "https://en.wikipedia.org/w/index.php?title=Shrek_2_(video_game)&oldid=1387534837",
   "https://en.wikipedia.org/w/index.php?title=Shrek_the_Third_(video_game)&oldid=1388294154"
  ],
  "notes": ""
 },
 {
  "id": "shrek-musical",
  "universe": "shrek",
  "name": "Shrek the Musical",
  "short_name": "Shrek the Musical",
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
  "description": "Stage adaptation of the first film with elements of the sequels and of William Steig's book: a separate retelling, not part of the film story. Ordered only. Wikipedia: \"It is based on the 2001 DreamWorks Animation film ''Shrek'', along with elements of its sequels: ''Shrek 2'', ''Shrek Forever After'' and William Steig's 1990 book ''Shrek!''.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Shrek_the_Musical&oldid=1369868760"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "dreamworks-animation",
  "label": "Dreamworks Animation",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "dreamworks-animation-television",
  "label": "Dreamworks Animation Television",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "digital-illusions-canada",
  "label": "Digital Illusions Canada",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "luxoflux",
  "label": "Luxoflux",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "amaze-entertainment",
  "label": "Amaze Entertainment",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "xpec-entertainment",
  "label": "Xpec Entertainment",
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
 }
];
export const PLATFORMS: Platform[] = [
 {
  "id": "theme-park",
  "label": "Theme park attraction",
  "kind": "venue",
  "note": ""
 },
 {
  "id": "theatre",
  "label": "Theatre (stage production)",
  "kind": "venue",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["shrek-main","shrek-games","shrek-musical"];

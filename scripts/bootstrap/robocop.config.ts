// RoboCop: Original trilogy as one continuity: the franchise article lists RoboCop (1987), RoboCop 2 (1990) and RoboCop 3 (1993) under 'Original series', and RoboCop 2 and
// Generated from research (w7/research-robocop.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'robocop', name: "RoboCop", short_name: "RoboCop", order: 279, enabled: true,
  accent: { primary: '#8B1A1A', secondary: '#2B2B2B' }, default_continuity: 'robocop-films', data_dir: 'robocop', last_verified: null,
  description: "The cyberpunk franchise that began with Paul Verhoeven's 1987 film: two sequels, a 2014 remake and reboot, and several TV series that keep their own continuities.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "robocop-films",
  "universe": "robocop",
  "name": "RoboCop films (1987, 1990, 1993)",
  "short_name": "RoboCop films",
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
  "description": "The original trilogy: RoboCop (1987), RoboCop 2 (1990) and RoboCop 3 (1993). The franchise article lists them as the 'Original series'. Wikipedia: \"[RoboCop (franchise)] Original series: RoboCop (1987), RoboCop 2 (1990), RoboCop 3 (1993). Remake: RoboCop (2014). ... [RoboCop 2] It is the sequel to the 1987 film, and pits RoboCop against another cyborg ... [RoboCop 3] It is the sequel to the 1990 film RoboCop 2 and the third installment in the RoboCop franchise.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=RoboCop_(franchise)&oldid=1386413235",
   "https://en.wikipedia.org/w/index.php?title=RoboCop_2&oldid=1387996228",
   "https://en.wikipedia.org/w/index.php?title=RoboCop_3&oldid=1387996239"
  ],
  "notes": ""
 },
 {
  "id": "robocop-2014",
  "universe": "robocop",
  "name": "RoboCop (2014 remake)",
  "short_name": "RoboCop",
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
  "description": "The 2014 film, a remake of the 1987 film and a reboot of the franchise. Kept apart from the original films. Wikipedia: \"[RoboCop (franchise)] A remake of the original film and a reboot of the franchise was released in early 2014. [RoboCop (2014 film)] RoboCop is a 2014 American cyberpunk superhero film that is a remake of the 1987 film and the fourth installment of the RoboCop franchise.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=RoboCop_(franchise)&oldid=1386413235",
   "https://en.wikipedia.org/w/index.php?title=RoboCop_(2014_film)&oldid=1388374081"
  ],
  "notes": ""
 },
 {
  "id": "robocop-animated-tv",
  "universe": "robocop",
  "name": "RoboCop (1988 animated series)",
  "short_name": "RoboCop",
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
  "description": "The 1988 syndicated animated series, which its article places in an alternate continuity to the films. Wikipedia: \"[RoboCop (1988 TV series)] It is set in an alternate continuity where events similar to those shown in the movie happened, excluding the death of Clarence Boddicker, who appears in the last episode.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=RoboCop_(1988_TV_series)&oldid=1386413603"
  ],
  "notes": ""
 },
 {
  "id": "robocop-live-tv",
  "universe": "robocop",
  "name": "RoboCop (1994 live-action series)",
  "short_name": "RoboCop",
  "order": 4,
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
  "description": "The 1994 CTV/syndicated live-action series with Richard Eden. Its article says it ignores the second and third films. Wikipedia: \"[RoboCop (franchise)] The series takes place 4–5 years after the original film and ignores the events of the second and third films.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=RoboCop_(franchise)&oldid=1386413235",
   "https://en.wikipedia.org/w/index.php?title=RoboCop_(1994_TV_series)&oldid=1387996202"
  ],
  "notes": ""
 },
 {
  "id": "robocop-alpha-commando",
  "universe": "robocop",
  "name": "RoboCop: Alpha Commando (1998-1999)",
  "short_name": "RoboCop: Alpha Commando",
  "order": 5,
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
  "description": "The 1998-1999 syndicated animated series set in 2030. No source given here links it to the films or to the other series; kept separate. Wikipedia: \"[RoboCop: Alpha Commando] The series is set in the year 2030 (2020 in the pilot episode), and deals with RoboCop being reactivated after five years offline to assist a federal high-tech group, \"Alpha Division\"...\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=RoboCop:_Alpha_Commando&oldid=1388262130",
   "https://en.wikipedia.org/w/index.php?title=RoboCop_(franchise)&oldid=1386413235"
  ],
  "notes": ""
 },
 {
  "id": "robocop-prime-directives",
  "universe": "robocop",
  "name": "RoboCop: Prime Directives (2001)",
  "short_name": "RoboCop: Prime Directives",
  "order": 6,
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
  "description": "The 2001 Canadian series set ten years after the original film. Its article calls it largely an alternative reality to the films. Wikipedia: \"[RoboCop: Prime Directives] Prime Directives takes place ten years after RoboCop. This series is largely considered an alternative reality to the films as major events of the second and third films and the television series are almost completely ignored.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=RoboCop:_Prime_Directives&oldid=1387996242",
   "https://en.wikipedia.org/w/index.php?title=RoboCop_(franchise)&oldid=1386413235"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "orion-pictures",
  "label": "Orion Pictures",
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
  "id": "ctv",
  "label": "CTV",
  "kind": "broadcast",
  "note": ""
 },
 {
  "id": "space",
  "label": "Space",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["robocop-films","robocop-2014","robocop-animated-tv","robocop-live-tv","robocop-alpha-commando","robocop-prime-directives"];

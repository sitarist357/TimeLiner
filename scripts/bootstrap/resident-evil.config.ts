// Resident Evil: Games and CGI films share one continuity: the Resident Evil Wiki's "Timeline by media" is "a rough timeline of Capcom's main Resident Evil continuity" and lists
// Generated from research (w7/research-resident-evil.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'resident-evil', name: "Resident Evil", short_name: "Resident Evil", order: 192, enabled: true,
  accent: { primary: '#B3121C', secondary: '#1A1A1A' }, default_continuity: 're-games', data_dir: 'resident-evil', last_verified: null,
  description: "Capcom's survival horror series (1996 onward) and its CGI films, plus four separate screen adaptations: Paul W. S. Anderson's films, the 2021 reboot, the 2022 Netflix series and the 2026 reboot.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "re-games",
  "universe": "resident-evil",
  "name": "Resident Evil (games and CGI films)",
  "short_name": "Resident Evil",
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
  "description": "Capcom's main continuity: the story games plus the CGI films and Infinite Darkness set in it. Remakes are noted on the original games. Wikipedia: \"[Resident Evil Wiki, Timeline by media] This page is a rough timeline of Capcom's main Resident Evil continuity by media and some chapters/episodes/game modes as portrayed by those pieces of media. (It lists Resident Evil: Degeneration, Damnation, Vendetta, Death Island and Infinite Darkness.)\"",
  "source_urls": [
   "https://residentevil.fandom.com/wiki/Timeline_by_media?oldid=1067094"
  ],
  "notes": ""
 },
 {
  "id": "re-anderson",
  "universe": "resident-evil",
  "name": "Resident Evil (Paul W. S. Anderson films)",
  "short_name": "Resident Evil",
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
  "description": "The six live-action films of Paul W. S. Anderson's series, starring Alice. Wikipedia: \"[Wikipedia, Resident Evil (film series)] The series includes live-action films based on the franchise, but not animated films. … Anderson continued as writer and producer for Resident Evil: Apocalypse (2004) and Resident Evil: Extinction (2007), and returned as the director for Resident Evil: Afterlife (2010), Resident Evil: Retribution (2012) and Resident Evil: The Final Chapter (2016).\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Resident_Evil_(film_series)&oldid=1384424525"
  ],
  "notes": ""
 },
 {
  "id": "re-wtrc",
  "universe": "resident-evil",
  "name": "Resident Evil: Welcome to Raccoon City (2021)",
  "short_name": "Resident Evil: Welcome to Raccoon City",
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
  "description": "The 2021 reboot film. Wikipedia: \"[Wikipedia] The series was rebooted with Resident Evil: Welcome to Raccoon City (2021), directed by Johannes Roberts.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Resident_Evil_(film_series)&oldid=1384424525"
  ],
  "notes": ""
 },
 {
  "id": "re-netflix",
  "universe": "resident-evil",
  "name": "Resident Evil (Netflix series, 2022)",
  "short_name": "Resident Evil",
  "order": 4,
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
  "description": "The 2022 Netflix series, which has its own backstory. Wikipedia: \"[Wikipedia, Resident Evil (TV series)] After Raccoon City was destroyed by a retroviral bio-weapon called the T-virus in 1998 … Wesker was killed in 2009 and the clones went into the custody of Umbrella. The series' main plot is spread out between two points in time – 2022 and 2036.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Resident_Evil_(TV_series)&oldid=1387246693"
  ],
  "notes": ""
 },
 {
  "id": "re-2026",
  "universe": "resident-evil",
  "name": "Resident Evil (2026 film reboot)",
  "short_name": "Resident Evil",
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
  "description": "Zach Cregger's 2026 reboot film. Wikipedia: \"[Wikipedia] The story takes place concurrently with the events of the Raccoon City outbreak in Resident Evil 2, in an alternative timeline.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Resident_Evil_(2026_film)&oldid=1388567560"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "capcom",
  "label": "Capcom",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "digital-frontier",
  "label": "Digital Frontier",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "tms-entertainment",
  "label": "Tms Entertainment",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "marza-animation-planet",
  "label": "Marza Animation Planet",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "quebico",
  "label": "Quebico",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "constantin-film",
  "label": "Constantin Film",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "screen-gems",
  "label": "Screen Gems",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "constantin-film-international",
  "label": "Constantin Film International",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "amalgamated-nonsense",
  "label": "Amalgamated Nonsense",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "columbia-pictures",
  "label": "Columbia Pictures",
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
export const SORT_BY_YEAR = ["re-games","re-anderson","re-wtrc","re-netflix","re-2026"];

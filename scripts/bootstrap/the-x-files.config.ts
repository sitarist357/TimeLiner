// The X-Files: One continuity, as asked: the series, both films (Fight the Future sits between seasons 5 and 6) and The Lone Gunmen, a spin-off whose story is concluded inside
// Generated from research (w7/research-the-x-files.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'the-x-files', name: "The X-Files", short_name: "The X-Files", order: 174, enabled: true,
  accent: { primary: '#1B4D3E', secondary: '#0A0A0A' }, default_continuity: 'xfiles', data_dir: 'the-x-files', last_verified: null,
  description: "Chris Carter's FBI supernatural-conspiracy series (1993 to 2002, revived 2016 and 2018), the films Fight the Future (1998) and I Want to Believe (2008), and the spin-off The Lone Gunmen (2001).", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "xfiles",
  "universe": "the-x-files",
  "name": "The X-Files (series, films and Lone Gunmen)",
  "short_name": "The X-Files",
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
  "description": "All 11 seasons, both feature films, and the spin-off The Lone Gunmen, which shares the series' events and characters. Wikipedia: \"[Wikipedia, Fight the Future] \"The film takes place between seasons five (episode \"The End\") and six (episode \"The Beginning\") of the television series\". [Wikipedia, The Lone Gunmen] \"It is a spin-off of Carter's science fiction television series The X-Files ... and as such is part of The X-Files franchise\"; its cliffhanger is finished in the X-Files season 9 episode \"Jump the Shark\".\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=The_X-Files:_Fight_the_Future&oldid=1384150333",
   "https://en.wikipedia.org/w/index.php?title=The_Lone_Gunmen_(TV_series)&oldid=1388543732"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "ten-thirteen-productions",
  "label": "Ten Thirteen Productions",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "crying-box-productions",
  "label": "Crying Box Productions",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "millennium-canadian-productions-ltd",
  "label": "Millennium Canadian Productions Ltd",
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
export const SORT_BY_YEAR = ["xfiles"];

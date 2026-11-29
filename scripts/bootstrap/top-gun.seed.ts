// Top Gun seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "top-gun-1986",
  "title": "Top Gun",
  "type": "film",
  "wiki": "Top Gun",
  "continuity": "tg-main",
  "studio": "paramount-pictures",
  "platform": "theatrical",
  "chars": [],
  "notes": "Release: premiere 12 May 1986 in New York City (infobox), US release 16 May 1986.",
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Film",
    "iu": {
     "label": "undated",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No in-universe year is given in the article. Set in the Indian Ocean and San Diego; the article gives no year for the story. Placed by order only.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Top_Gun&oldid=1388668900"
     ]
    },
    "rel": {
     "date": "1986-05-16",
     "end": null,
     "src": "Top Gun",
     "note": "Wikipedia: Top Gun was released in the United States on May 16, 1986."
    }
   }
  ]
 },
 {
  "id": "top-gun-maverick",
  "title": "Top Gun: Maverick",
  "type": "film",
  "wiki": "Top Gun: Maverick",
  "continuity": "tg-main",
  "studio": "paramount-pictures",
  "platform": "theatrical",
  "chars": [],
  "notes": "The article mentions a pitched follow-up (Miles Teller, \"Top Gun: Rooster\", 2022) but gives no date or film. No third film with a date was found, so none is included.",
  "links": [
   {
    "to": "top-gun-1986",
    "kind": "sequel",
    "note": "Lead: \"It is the sequel to the 1986 film Top Gun\"."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 2,
    "label": "Film",
    "iu": {
     "label": "undated",
     "precision": "relative",
     "confidence": "inferred",
     "note": "No year stated. Plot lead: \"More than 30 years after graduating from the Top Gun training school, Captain Pete Mitchell...\" The graduation year is not given, so no year is derived.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Top_Gun:_Maverick&oldid=1388561425"
     ]
    },
    "rel": {
     "date": "2022-05-27",
     "end": null,
     "src": "Top Gun: Maverick",
     "note": "Wikipedia: Top Gun: Maverick premiered at CinemaCon on April 28, 2022, and was theatrically released in the United States on May 27 by Paramount Pictures."
    }
   }
  ]
 }
];

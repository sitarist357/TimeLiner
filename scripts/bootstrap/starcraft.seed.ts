// StarCraft seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "starcraft",
  "title": "StarCraft",
  "type": "video-game",
  "wiki": "StarCraft (video game)",
  "continuity": "sc-main",
  "studio": "blizzard-entertainment",
  "platform": "windows",
  "chars": [],
  "notes": "Includes the expansion Brood War as its own unit (Wikipedia article: StarCraft: Brood War, revision 1381041621). StarCraft: Remastered (2017) is a remaster of both and is not a separate unit. The 1998 Insurrection and Retribution add-ons and the cancelled StarCraft: Ghost are not included.",
  "units": [
   {
    "key": "game",
    "rank": 1,
    "label": "StarCraft",
    "iu": {
     "y": 2499,
     "label": "December 2499",
     "precision": "year",
     "confidence": "stated",
     "note": "[Wikipedia, StarCraft (series)] Centuries before the beginning of StarCraft in 2499 … [Wikipedia, StarCraft (video game)] Just prior to the beginning of the game, in December 2499, an alien race possessing advanced technology and psionic power, the Protoss, makes first contact with humanity by destroying a Confederate colony world without any prior warning. [StarCraft Wiki, 2499] December 12th is explicitly stated as a date in StarCraft Episode I. The campaign begins in 2499. Where it ends is not stated separately; the StarCraft Wiki puts the Brood War in 2500.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=StarCraft_(video_game)&oldid=1386075008"
     ]
    },
    "rel": {
     "date": "1998-03-31",
     "end": null,
     "src": "StarCraft (video game)",
     "note": "Wikipedia: StarCraft, released for Windows on March 31, 1998, is the first video game in the StarCraft series."
    }
   },
   {
    "key": "bw",
    "rank": 2,
    "label": "Brood War",
    "iu": {
     "y": 2500,
     "label": "2500",
     "precision": "year",
     "confidence": "inferred",
     "note": "[StarCraft Wiki, 2505] With the release of the novel StarCraft II: Heaven's Devils however, Blizzard provided a concrete timeline, compressing the events of the Brood War and Great War to end in 2500. … [Wikipedia, StarCraft (video game)] Brood War continues the story of StarCraft from days after its conclusion Heaven's Devils (2010 novel) timeline, as the StarCraft Wiki reports it, ends the Brood War and Great War in 2500; Wikipedia says Brood War continues \"from days after\" StarCraft (2499). The year is therefore derived, not stated for the expansion itself. The wiki notes that an older reading ended the Brood War in 2501 (\"2505 was once used as the basis for the four years after the Brood War standard\").",
     "src": [
      "https://starcraft.fandom.com/wiki/2505?oldid=353913"
     ]
    },
    "rel": {
     "date": "1998-12-18",
     "end": null,
     "src": "StarCraft (video game)",
     "note": "Wikipedia: The expansion was released first in the United States on December 18, 1998."
    }
   }
  ]
 },
 {
  "id": "starcraft-ii",
  "title": "StarCraft II: Wings of Liberty",
  "type": "video-game",
  "wiki": "StarCraft II: Wings of Liberty",
  "continuity": "sc-main",
  "studio": "blizzard-entertainment",
  "platform": "windows",
  "chars": [],
  "notes": "Trilogy plus the Nova Covert Ops mission packs, each as a unit: Heart of the Swarm (Wikipedia revision 1386321028), Legacy of the Void (revision 1388152508) and Nova Covert Ops (revision 1338221921). Novels are not included.",
  "links": [
   {
    "to": "starcraft",
    "kind": "sequel",
    "note": "Wikipedia: \"A sequel to the 1998 video game StarCraft and the Brood War expansion pack\"; the story is \"set four years after the events of 1998's Brood War\"."
   }
  ],
  "units": [
   {
    "key": "wol",
    "rank": 3,
    "label": "Wings of Liberty",
    "iu": {
     "y": 2504,
     "label": "2504",
     "precision": "year",
     "confidence": "stated",
     "note": "[StarCraft Wiki, Timeline] The Second Great War extends from 2504 to 2505. Wings of Liberty and Flashpoint occur in the former year, while Heart of the Swarm takes place in the latter one. [Wikipedia] The game is set four years after the events of 1998's Brood War Brood War ends in 2500 per the Heaven's Devils timeline, which would make \"four years after\" 2504; the wiki says 2504 explicitly.",
     "src": [
      "https://starcraft.fandom.com/wiki/Timeline?oldid=405617"
     ]
    },
    "rel": {
     "date": "2010-07-27",
     "end": null,
     "src": "StarCraft II: Wings of Liberty",
     "note": "Wikipedia: StarCraft II was finally released on July 27, 2010"
    }
   },
   {
    "key": "hots",
    "rank": 4,
    "label": "Heart of the Swarm",
    "iu": {
     "y": 2505,
     "label": "Early 2505",
     "precision": "year",
     "confidence": "stated",
     "note": "[StarCraft Wiki, Timeline] The Second Great War extends from 2504 to 2505. … Heart of the Swarm takes place in the latter one. … The Dominion attack occurred in early 2505.",
     "src": [
      "https://starcraft.fandom.com/wiki/Timeline?oldid=405617"
     ]
    },
    "rel": {
     "date": "2013-03-12",
     "end": null,
     "src": "StarCraft II: Wings of Liberty",
     "note": "Wikipedia: The game was released on March 12, 2013."
    }
   },
   {
    "key": "lotv",
    "rank": 5,
    "label": "Legacy of the Void",
    "iu": {
     "y": 2506,
     "y2": 2508,
     "label": "2506-2508",
     "precision": "range",
     "confidence": "disputed",
     "note": "[StarCraft Wiki, 2506] The End War takes place this year. [StarCraft Wiki, 2508] The Battle in the Void occurs this year. … The timeline of StarCraft: Evolution states that the End War ends this year. [Wikipedia] Two years after Kerrigan's victory over Amon, Emperor Valerian Mengsk and Admiral Matthew Horner have ushered the Terran Dominion into an age of peace and prosperity. The StarCraft Wiki puts the End War in 2506 and its end in 2508 (the final battle in the Void and the epilogue). The two year pages are both quoted: the first at https://starcraft.fandom.com/wiki/2506?oldid=399611, the second at https://starcraft.fandom.com/wiki/2508?oldid=353914. Treated as a range and flagged as disputed because the wiki itself records two end points.",
     "src": [
      "https://starcraft.fandom.com/wiki/2506?oldid=399611"
     ]
    },
    "rel": {
     "date": "2015-11-10",
     "end": null,
     "src": "StarCraft II: Wings of Liberty",
     "note": "Wikipedia: The game was released on November 10, 2015."
    }
   },
   {
    "key": "nova",
    "rank": 6,
    "label": "Nova Covert Ops",
    "iu": {
     "label": "After 2508 (no year given)",
     "precision": "relative",
     "confidence": "inferred",
     "note": "[Wikipedia] set sometime after its conclusion in 2508. [StarCraft Wiki] The campaign takes place a few years after the epilogue of Legacy of the Void (post-2508). Both sources say only that it is after 2508, so no year is given and the unit is ordered after Legacy of the Void.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=StarCraft_II:_Nova_Covert_Ops&oldid=1338221921"
     ]
    },
    "rel": {
     "date": "2016-03-29",
     "end": "2016-11-22",
     "src": "StarCraft II: Wings of Liberty",
     "note": "Wikipedia: The first mission pack was released on March 29, 2016, the second mission pack released on August 2, 2016 and the final mission pack was released on November 22, 2016."
    }
   }
  ]
 }
];

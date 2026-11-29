// Final Fantasy: Final Fantasy is an anthology: "primary installments being standalone role-playing games, each with different settings" and "Successive games are numbered as vo
// Generated from research (w7/research-final-fantasy.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'final-fantasy', name: "Final Fantasy", short_name: "Final Fantasy", order: 107, enabled: true,
  accent: { primary: '#2B6CB0', secondary: '#C9A227' }, default_continuity: 'ff-vii', data_dir: 'final-fantasy', last_verified: null,
  description: "Square Enix's role-playing anthology: each numbered game is its own world, from the 1987 original to XVI, with the VII Compilation and Remake trilogy, Ivalice, the XIII trilogy, the online worlds of XI and XIV, and The Spirits Within.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "ff-i",
  "universe": "final-fantasy",
  "name": "Final Fantasy (world of the first game)",
  "short_name": "Final Fantasy",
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
  "description": "The world of the 1987 original, with its four crystals and the Warriors of Light. Wikipedia: \"''Final Fantasy'' is mostly an [[anthology series]] with primary installments being standalone role-playing games, each with different settings, plots and main characters … Successive games are numbered as volumes rather than sequels; subsequent games have stories unrelated to previous ones.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Final_Fantasy&oldid=1388651466",
   "https://en.wikipedia.org/w/index.php?title=Final_Fantasy_%28video_game%29&oldid=1386679283"
  ],
  "notes": ""
 },
 {
  "id": "ff-i-stranger",
  "universe": "final-fantasy",
  "name": "Stranger of Paradise (alternate Final Fantasy)",
  "short_name": "Stranger of Paradise",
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
  "description": "Team Ninja's dark-fantasy reimagining of the first game's setting. Kept apart because its creators do not tie it to the original. Wikipedia: \"''Stranger of Paradise'' is set in a [[dark fantasy]] interpretation of the setting for the original ''Final Fantasy'' game. … Nomura stated that despite the story using the first Final Fantasy as a basis, it is not necessarily a prequel, sequel, or otherwise directly connected to it. [Final Fantasy (video game):] an alternate universe prequel to the original ''Final Fantasy''\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Stranger_of_Paradise%3A_Final_Fantasy_Origin&oldid=1384348933",
   "https://en.wikipedia.org/w/index.php?title=Final_Fantasy_%28video_game%29&oldid=1386679283"
  ],
  "notes": ""
 },
 {
  "id": "ff-ii",
  "universe": "final-fantasy",
  "name": "Final Fantasy II (world of Palamecia)",
  "short_name": "Final Fantasy II",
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
  "description": "The Palamecian Empire and the rebels of Fynn. Wikipedia: \"''Final Fantasy II'' is set in a fantasy world divided between multiple nations, including the Palamecian Empire and the kingdom of Fynn. … resistance within Square to making the game a numbered sequel due to not continuing the original's world and story.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Final_Fantasy_II&oldid=1386513969"
  ],
  "notes": ""
 },
 {
  "id": "ff-iii",
  "universe": "final-fantasy",
  "name": "Final Fantasy III (world of the four crystals)",
  "short_name": "Final Fantasy III",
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
  "description": "The unnamed world of the Onion Knights. Wikipedia: \"''Final Fantasy III'' is set in an unnamed fantasy world protected by four elemental crystals.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Final_Fantasy_III&oldid=1387509678"
  ],
  "notes": ""
 },
 {
  "id": "ff-iv",
  "universe": "final-fantasy",
  "name": "Final Fantasy IV (the Blue Planet)",
  "short_name": "Final Fantasy IV",
  "order": 5,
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
  "description": "Cecil's world: the original game, Interlude and The After Years. Wikipedia: \"''Final Fantasy IV: The After Years'', the sequel to ''Final Fantasy IV'', is set seventeen years after the events of the original. … a new game, set between the two; ''Final Fantasy IV: Interlude''.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Final_Fantasy_IV&oldid=1382444045"
  ],
  "notes": ""
 },
 {
  "id": "ff-v",
  "universe": "final-fantasy",
  "name": "Final Fantasy V (Planet R)",
  "short_name": "Final Fantasy V",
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
  "description": "Bartz's world, and the 1994 anime set two centuries later. Wikipedia: \"''Legend of the Crystals'' takes place 200 years after the events of ''Final Fantasy V''. … The story takes place in the same world as ''Final Fantasy V'', named Planet R\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Final_Fantasy%3A_Legend_of_the_Crystals&oldid=1372183537",
   "https://finalfantasy.fandom.com/wiki/Final_Fantasy_V_timeline?oldid=4051362"
  ],
  "notes": ""
 },
 {
  "id": "ff-vi",
  "universe": "final-fantasy",
  "name": "Final Fantasy VI (World of Balance and Ruin)",
  "short_name": "Final Fantasy VI",
  "order": 7,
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
  "description": "The world of magic and machinery, a thousand years after the War of the Magi. Wikipedia: \"Set in a world with technology resembling the Second Industrial Revolution … The game alludes to a conflict known as the \"War of the Magi\", which occurred one thousand years prior to the beginning of the game.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Final_Fantasy_VI&oldid=1384474960",
   "https://finalfantasy.fandom.com/wiki/Final_Fantasy_VI_timeline?oldid=4075123"
  ],
  "notes": ""
 },
 {
  "id": "ff-vii",
  "universe": "final-fantasy",
  "name": "Final Fantasy VII and the Compilation",
  "short_name": "Final Fantasy VII and the Compilation",
  "order": 8,
  "kind": "shared",
  "calendar": {
   "kind": "ages",
   "ages": [
    {
     "label": "[μ]-εγλ",
     "name": "μ era",
     "length": 2000
    },
    {
     "label": "[ν]-εγλ",
     "name": "ν era (\"new era\")",
     "length": null
    }
   ],
   "note": "The Planet's two calendar eras. Final Fantasy Wiki: \"The changeover occurs from [ μ ] – εγλ 2000 to [ ν ] – εγλ 0001.\" Years are stored as one running count (μ 2000 = 2000, ν 0007 = 2007)."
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
  "description": "The original 1997 game and the Compilation of Final Fantasy VII: Before Crisis, Crisis Core, Last Order, Advent Children and Dirge of Cerberus. Wikipedia: \"A subseries stemming from the main ''Final Fantasy'' franchise, it is a collection of video games, animated features, and short stories set in the world and continuity of ''Final Fantasy VII'' (1997). [FF Wiki:] Dates in the world of ''Final Fantasy VII'' are stylized as either \"[ μ ] – εγλ\" or \"[ ν ] – εγλ\" … The changeover occurs from [ μ ] – εγλ 2000 to [ ν ] – εγλ 0001.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Compilation_of_Final_Fantasy_VII&oldid=1386310386",
   "https://finalfantasy.fandom.com/wiki/Final_Fantasy_VII_timeline?oldid=4073593"
  ],
  "notes": ""
 },
 {
  "id": "ff-vii-remake",
  "universe": "final-fantasy",
  "name": "Final Fantasy VII Remake trilogy",
  "short_name": "Final Fantasy VII Remake trilogy",
  "order": 9,
  "kind": "shared",
  "calendar": {
   "kind": "ages",
   "ages": [
    {
     "label": "[μ]-εγλ",
     "name": "μ era",
     "length": 2000
    },
    {
     "label": "[ν]-εγλ",
     "name": "ν era (\"new era\")",
     "length": null
    }
   ],
   "note": "Same calendar as Final Fantasy VII (the Remake shows it on wall calendars). Final Fantasy Wiki: \"This calendar format appears on wall calendars in Final Fantasy VII Remake\". Years are stored as one running count (ν 0007 = 2007)."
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
  "description": "Remake, Rebirth and Revelation: a reimagining of the 1997 story in which fate itself is changed, so it is kept apart from the original continuity. Wikipedia: \"''Remake'' is the first in the ''Final Fantasy VII Remake Series'', encompassing a trilogy of games reimagining the story, world and characters of the original game. [Rebirth:] Back in the original timeline, Cloud and his companions rest in Kalm … Sephiroth explains that the destruction of the Arbiter of Fate created countless alternate worlds [FF Wiki timeline has separate sections \"Original cont\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Final_Fantasy_VII_Remake&oldid=1386877599",
   "https://en.wikipedia.org/w/index.php?title=Final_Fantasy_VII_Rebirth&oldid=1386878402",
   "https://finalfantasy.fandom.com/wiki/Final_Fantasy_VII_timeline?oldid=4073593"
  ],
  "notes": ""
 },
 {
  "id": "ff-viii",
  "universe": "final-fantasy",
  "name": "Final Fantasy VIII",
  "short_name": "Final Fantasy VIII",
  "order": 10,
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
  "description": "Squall's world of Gardens and sorceresses. Wikipedia: \"Each game in the main series takes place in a different fictional universe rather than serving as direct sequels to prior games\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=List_of_Final_Fantasy_video_games&oldid=1386315946",
   "https://finalfantasy.fandom.com/wiki/Final_Fantasy_VIII_timeline?oldid=4020601"
  ],
  "notes": ""
 },
 {
  "id": "ff-ix",
  "universe": "final-fantasy",
  "name": "Final Fantasy IX (Gaia)",
  "short_name": "Final Fantasy IX",
  "order": 11,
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
  "description": "Zidane's world, set in the year 1800 of Gaia's calendar. Wikipedia: \"The in-game events take place during the year 1800. … The date system is the same as the Gregorian calendar, with 365 days and 12 months in each year.\"",
  "source_urls": [
   "https://finalfantasy.fandom.com/wiki/Final_Fantasy_IX_timeline?oldid=3918135"
  ],
  "notes": ""
 },
 {
  "id": "ff-x",
  "universe": "final-fantasy",
  "name": "Final Fantasy X and X-2 (Spira)",
  "short_name": "Final Fantasy X and X-2",
  "order": 12,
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
  "description": "Spira: Final Fantasy X and its direct sequel X-2. Wikipedia: \"''Final Fantasy X-2'' takes place two years after ''Final Fantasy X'' and is set in the fictional world of Spira\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Final_Fantasy_X-2&oldid=1380798589",
   "https://finalfantasy.fandom.com/wiki/Final_Fantasy_X_timeline?oldid=3908795"
  ],
  "notes": ""
 },
 {
  "id": "ff-xi",
  "universe": "final-fantasy",
  "name": "Final Fantasy XI (Vana'diel)",
  "short_name": "Final Fantasy XI",
  "order": 13,
  "kind": "shared",
  "calendar": {
   "kind": "era",
   "before_label": "",
   "after_label": "C.E.",
   "has_year_zero": false,
   "label_position": "after",
   "pad": 0,
   "note": "Vana'diel's Crystal Era. Final Fantasy Wiki: Ragnarok \"marked the first year of the the Crystal Era (C.E.)\"; the game starts in 884 C.E."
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
  "description": "The online world of Vana'diel, with its expansion packs as units. Wikipedia: \"The events of the game are set 20 years after the Crystal War … [FF Wiki:] The event, known as Ragnarok, marked the first year of the the Crystal Era (C.E.).\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Final_Fantasy_XI&oldid=1386312785",
   "https://finalfantasy.fandom.com/wiki/Final_Fantasy_XI_timeline?oldid=3969669"
  ],
  "notes": ""
 },
 {
  "id": "ff-ivalice",
  "universe": "final-fantasy",
  "name": "Ivalice (XII, Tactics, Vagrant Story)",
  "short_name": "Ivalice",
  "order": 14,
  "kind": "shared",
  "calendar": {
   "kind": "era",
   "before_label": "",
   "after_label": "Old Valendian",
   "has_year_zero": false,
   "label_position": "before",
   "pad": 0,
   "note": "Final Fantasy XII uses the Old Valendian calendar (Final Fantasy Wiki: \"Final Fantasy XII uses the Old Valendian Calendar\"). Only XII and Revenant Wings have a year, and it is disputed: a published timeline puts XII in 706, but XII's own Sage Knowledge entries add up differently. Tactics and Vagrant Story have no year on this calendar."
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
  "description": "The shared world of Ivalice: Final Fantasy XII and Revenant Wings in its golden age, Tactics A2, then Final Fantasy Tactics and Vagrant Story after the Cataclysm. Wikipedia: \"Unlike many other ''Final Fantasy'' worlds, most games set in Ivalice happen in the same universe, usually at different periods in time. [Wikipedia:] In the world's fictional chronology, ''Final Fantasy XII'' is the earliest entry … Three titles are stated to directly follow ''Final Fantasy XII'' … Following the era of ''Final Fantasy XII'', an unspecified catastrophe strikes Ivalice … ''Final Fan\"",
  "source_urls": [
   "https://finalfantasy.fandom.com/wiki/Ivalice?oldid=3976899",
   "https://en.wikipedia.org/w/index.php?title=Ivalice&oldid=1364395345"
  ],
  "notes": ""
 },
 {
  "id": "ff-tactics-advance",
  "universe": "final-fantasy",
  "name": "Tactics Advance (dream Ivalice)",
  "short_name": "Tactics Advance",
  "order": 15,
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
  "description": "The imaginary Ivalice created by Mewt's wish in St. Ivalice. Kept apart from the real Ivalice. Wikipedia: \"An alternate Ivalice, an imaginary world born from emotions, was the main setting of ''Final Fantasy Tactics Advance'' (2003). [FF Wiki:] It is unknown if St. Ivalice in ''Final Fantasy Tactics Advance'' is a location in the same Ivalice as seen in the other games.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Ivalice&oldid=1364395345",
   "https://finalfantasy.fandom.com/wiki/Ivalice?oldid=3976899"
  ],
  "notes": ""
 },
 {
  "id": "ff-xiii",
  "universe": "final-fantasy",
  "name": "Final Fantasy XIII trilogy (Cocoon and Gran Pulse)",
  "short_name": "Final Fantasy XIII trilogy",
  "order": 16,
  "kind": "shared",
  "calendar": {
   "kind": "era",
   "before_label": "BF",
   "after_label": "AF",
   "has_year_zero": true,
   "label_position": "after",
   "pad": 0,
   "note": "AF (\"After the Fall\") counts from the fall of Cocoon at the end of Final Fantasy XIII, which the Final Fantasy Wiki lists as 0 AF. BF is the wiki's own label for earlier years (\"not a term presented in-game\")."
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
  "description": "XIII, XIII-2 and Lightning Returns. Wikipedia: \"The universes of ''Final Fantasy XIII'', ''Type-0'' and ''Final Fantasy XV'' are unrelated to each other, though common elements and themes are present. [FF Wiki:] the event labeled as the Catastrophe and the start of a new calendar … The \"BF\" stands for \"Before the Fall\" and is not a term presented in-game.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Fabula_Nova_Crystallis_Final_Fantasy&oldid=1387287797",
   "https://finalfantasy.fandom.com/wiki/Final_Fantasy_XIII_timeline?oldid=4063455"
  ],
  "notes": ""
 },
 {
  "id": "ff-type-0",
  "universe": "final-fantasy",
  "name": "Final Fantasy Type-0 (Orience)",
  "short_name": "Final Fantasy Type-0",
  "order": 17,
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
  "description": "Orience and Class Zero. Shares Fabula Nova Crystallis myths with XIII and XV but not their world. Wikipedia: \"The universes of ''Final Fantasy XIII'', ''Type-0'' and ''Final Fantasy XV'' are unrelated to each other, though common elements and themes are present.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Fabula_Nova_Crystallis_Final_Fantasy&oldid=1387287797",
   "https://finalfantasy.fandom.com/wiki/Orience?oldid=3988847"
  ],
  "notes": ""
 },
 {
  "id": "ff-xiv",
  "universe": "final-fantasy",
  "name": "Final Fantasy XIV (Hydaelyn)",
  "short_name": "Final Fantasy XIV",
  "order": 18,
  "kind": "shared",
  "calendar": {
   "kind": "ages",
   "ages": [
    {
     "label": "Sixth Astral Era",
     "name": "Sixth Astral Era",
     "length": 1572
    },
    {
     "label": "Seventh Umbral Era",
     "name": "Seventh Umbral Era",
     "length": null
    }
   ],
   "note": "Eorzean history alternates Astral and Umbral eras. Final Fantasy Wiki: 1.0 is in 1572 of the Sixth Astral Era, and A Realm Reborn in \"Year 5\" of the Seventh Umbral Era, which began with the Calamity of 1572. Later expansions are in the Seventh Astral Era, which has no numbered years (the wiki calls the game's present a \"time bubble\"), so they are ordered only."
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
  "description": "The online world of Eorzea and beyond: the 2010 original, A Realm Reborn and its expansions as units. Wikipedia: \"''Final Fantasy XIV'' is set in the fantasy region of Eorzea, five years after the devastating Seventh Umbral Calamity which ended the original version. [FF Wiki:] Version 1.0 was set at the end of the Sixth Astral Era. Version 2.0 (''A Realm Reborn'') initially begins in the Seventh Umbral Era.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Final_Fantasy_XIV&oldid=1386312816",
   "https://finalfantasy.fandom.com/wiki/Final_Fantasy_XIV_timeline?oldid=4011904"
  ],
  "notes": ""
 },
 {
  "id": "ff-xv",
  "universe": "final-fantasy",
  "name": "Final Fantasy XV (Eos)",
  "short_name": "Final Fantasy XV",
  "order": 19,
  "kind": "shared",
  "calendar": {
   "kind": "era",
   "before_label": "",
   "after_label": "M.E.",
   "has_year_zero": false,
   "label_position": "before",
   "pad": 0,
   "note": "Eos's Modern Era. Final Fantasy Wiki: \"It follows the A.E./M.E. dating system: A.E. stands for \\\"Ancient Era,\\\" while M.E. stands for \\\"Modern Era.\\\"\" The game starts in M.E. 756 and ends in M.E. 766."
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
  "description": "Noctis's world: the game and its Episodes, Kingsglaive and Brotherhood. Wikipedia: \"It follows the A.E./M.E. dating system: A.E. stands for \"Ancient Era,\" while M.E. stands for \"Modern Era.\" [Wikipedia, Kingsglaive:] ''Kingsglaive'' takes place on the Earth-like world of Eos, running parallel to the opening events of ''Final Fantasy XV''.\"",
  "source_urls": [
   "https://finalfantasy.fandom.com/wiki/Final_Fantasy_XV_timeline?oldid=4042241",
   "https://en.wikipedia.org/w/index.php?title=Kingsglaive%3A_Final_Fantasy_XV&oldid=1385749968"
  ],
  "notes": ""
 },
 {
  "id": "ff-xvi",
  "universe": "final-fantasy",
  "name": "Final Fantasy XVI (Valisthea)",
  "short_name": "Final Fantasy XVI",
  "order": 20,
  "kind": "shared",
  "calendar": {
   "kind": "era",
   "before_label": "",
   "after_label": "",
   "has_year_zero": false,
   "label_position": "after",
   "pad": 0,
   "note": "Valisthea's years are given as bare numbers (Final Fantasy Wiki: \"In the year 860 …\"); the calendar has no named era."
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
  "description": "Clive Rosfield's world of Mothercrystals and Eikons, with its two story DLCs. Wikipedia: \"''Final Fantasy XVI'' is set in the fictional world of Valisthea. [FF Wiki:] In the year 860, Clive Rosfield, his younger brother Joshua Rosfield, and ward Jill Warrick reside in the castle of Rosalith\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Final_Fantasy_XVI&oldid=1384325031",
   "https://finalfantasy.fandom.com/wiki/Final_Fantasy_XVI?oldid=4035955"
  ],
  "notes": ""
 },
 {
  "id": "ff-spirits-within",
  "universe": "final-fantasy",
  "name": "The Spirits Within (Earth, 2065)",
  "short_name": "The Spirits Within",
  "order": 21,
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
  "description": "The 2001 CGI film, set on a future Earth unconnected to the games. Wikipedia: \"In 2065, Earth is infested by alien life forms known as Phantoms. … By comparison, ''Final Fantasy'' video games are set in fictional worlds.\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Final_Fantasy%3A_The_Spirits_Within&oldid=1387893902"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "square",
  "label": "Square",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "team-ninja",
  "label": "Team Ninja",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "square-enix",
  "label": "Square Enix",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "matrix-software",
  "label": "Matrix Software",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "madhouse",
  "label": "Madhouse",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "visual-works",
  "label": "Visual Works",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "square-enix-business-division-1",
  "label": "Square Enix Business Division 1",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "square-enix-creative-business-unit-i",
  "label": "Square Enix Creative Business Unit I",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "square-enix-creative-studio-i",
  "label": "Square Enix Creative Studio I",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "square-product-development-division-1",
  "label": "Square Product Development Division 1",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "think-feel",
  "label": "Think Feel",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "square-product-development-division-4",
  "label": "Square Product Development Division 4",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "square-enix-1st-production-department",
  "label": "Square Enix 1st Production Department",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "a-1-pictures",
  "label": "A 1 Pictures",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "square-enix-business-division-2",
  "label": "Square Enix Business Division 2",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "square-enix-creative-business-unit-iii",
  "label": "Square Enix Creative Business Unit Iii",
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
export const PLATFORMS: Platform[] = [
 {
  "id": "famicom",
  "label": "Famicom",
  "kind": "broadcast",
  "note": ""
 },
 {
  "id": "super-famicom",
  "label": "Super Famicom",
  "kind": "broadcast",
  "note": ""
 },
 {
  "id": "mobile-phones",
  "label": "Mobile phones",
  "kind": "game-platform",
  "note": ""
 },
 {
  "id": "ova",
  "label": "OVA",
  "kind": "home-media",
  "note": ""
 },
 {
  "id": "direct-to-video",
  "label": "direct-to-video",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["ff-i","ff-i-stranger","ff-ii","ff-iii","ff-iv","ff-v","ff-vi","ff-vii","ff-vii-remake","ff-viii","ff-ix","ff-x","ff-xi","ff-ivalice","ff-tactics-advance","ff-xiii","ff-type-0","ff-xiv","ff-xv","ff-xvi","ff-spirits-within"];

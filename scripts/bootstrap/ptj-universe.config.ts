// PTJ Universe (Park Tae-jun's webtoons): The Lookism Wiki says "The PTJ Universe, also known as the Park Taejun Universe, PTJ Verse, or Lookism Universe, is a shared fictional universe consisting of we
// Generated from research (w7/research-ptj-universe.json) on 2026-11-27 by the generic generator.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'ptj-universe', name: "PTJ Universe (Park Tae-jun's webtoons)", short_name: "PTJ Universe", order: 220, enabled: true,
  accent: { primary: '#F2B705', secondary: '#1F2A44' }, default_continuity: 'ptj-main', data_dir: 'ptj-universe', last_verified: null,
  description: "The shared world of Park Tae-jun's Lookism, with Viral Hit (How to Fight), Manager Kim, My Life as a Loser, Questism (Quest Supremacy) and Juvenile Offender, plus the Lookism and Viral Hit adaptations.", grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
 {
  "id": "ptj-main",
  "universe": "ptj-universe",
  "name": "PTJ Universe (webtoons)",
  "short_name": "PTJ Universe",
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
  "description": "The webtoons that the Lookism Wiki says share one world: Lookism, My Life as a Loser, Viral Hit, Questism, Manager Kim, Juvenile Offender. Wikipedia: \"[Lookism Wiki, PTJ Universe] \"The PTJ Universe ... is a shared fictional universe consisting of webtoons created, written, or produced by Pak Taejun and the webtoon production company The Grimm Entertainment.\" ... \"Some series contain direct character crossovers, while others contain only minor references or have no confirmed connection to the same fictional continuity.\"\"",
  "source_urls": [
   "https://lookism.fandom.com/wiki/PTJ_Universe?oldid=49242",
   "https://lookism.fandom.com/wiki/References?oldid=51395",
   "https://lookism.fandom.com/wiki/Timeline?oldid=55956"
  ],
  "notes": ""
 },
 {
  "id": "ptj-lookism-anime",
  "universe": "ptj-universe",
  "name": "Lookism (Netflix animated series)",
  "short_name": "Lookism",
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
  "description": "The Studio Mir anime for Netflix (2022), kept apart from the webtoon. Wikipedia: \"[Wikipedia] \"An aeni series adaptation by Studio Mir was released globally in December 2022 on Netflix.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Lookism_(manhwa)&oldid=1383773759"
  ],
  "notes": ""
 },
 {
  "id": "ptj-lookism-cn",
  "universe": "ptj-universe",
  "name": "Lookism (Tencent series)",
  "short_name": "Lookism",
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
  "description": "The 2019 Chinese series, kept apart from the webtoon. Wikipedia: \"[Wikipedia] \"Tencent produced ... a 38-episode Chinese television series based on Lookism, in 2019.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Lookism_(manhwa)&oldid=1383773759"
  ],
  "notes": ""
 },
 {
  "id": "ptj-viral-hit-anime",
  "universe": "ptj-universe",
  "name": "Viral Hit (anime)",
  "short_name": "Viral Hit",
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
  "description": "The 2024 Fuji TV anime, kept apart from the webtoon. Wikipedia: \"[Wikipedia] \"An anime television series adaptation produced by Okuruto Noboru aired from April to June 2024 on Fuji TV's +Ultra programming block.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Viral_Hit&oldid=1388244989"
  ],
  "notes": ""
 },
 {
  "id": "ptj-viral-hit-live",
  "universe": "ptj-universe",
  "name": "Viral Hit (Japanese live-action series)",
  "short_name": "Viral Hit",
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
  "description": "The 2026 Japanese Netflix series, kept apart from the webtoon. Wikipedia: \"[Wikipedia] \"Viral Hit is a 2026 Japanese live-action television series based on the South Korean webtoon of the same name.\"\"",
  "source_urls": [
   "https://en.wikipedia.org/w/index.php?title=Viral_Hit_(TV_series)&oldid=1384919018"
  ],
  "notes": ""
 }
];
export const STUDIOS: Studio[] = [
 {
  "id": "taejun-pak",
  "label": "Taejun Pak",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "studio-mir",
  "label": "Studio Mir",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "tencent",
  "label": "Tencent",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "okuruto-noboru",
  "label": "Okuruto Noboru",
  "kind": "studio",
  "short_label": null,
  "parent": null,
  "group": null,
  "active": null,
  "note": ""
 },
 {
  "id": "myriagon-studio",
  "label": "Myriagon Studio",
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
  "id": "tencent",
  "label": "tencent",
  "kind": "broadcast",
  "note": ""
 }
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ["ptj-main","ptj-lookism-anime","ptj-lookism-cn","ptj-viral-hit-anime","ptj-viral-hit-live"];

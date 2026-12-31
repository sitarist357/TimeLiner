# TODO

## Stage 0: Plan
- [x] Inspect reference image and repo
- [x] Draft PLAN.md (stack, schema, continuities)
- [x] CHECKPOINT 0 approved 2026-11-26

## Stage 1: Marvel data
- [x] Scaffold (TS, zod schema, tsx scripts)
- [x] Fetchers: Wikipedia, Wikidata, MCU Fandom; cached in data/sources/ with revision ids
- [x] Parsers → data/candidates/marvel.json
- [x] Curate Marvel dataset (seed + bootstrap → data/marvel/*.json)
- [x] Reconcile against reference image (reference/mcu_timeline_current.json + verify diff)
- [x] scripts/verify-data.ts (schema, dupes, ref integrity, drift, --refetch)
- [x] data/DATA_NOTES.md
- [x] CHECKPOINT 1 reviewed; follow-ups applied (Marvel TV split, TAS seasons, adjacent placements)

## Stage 2: Marvel app
- [x] Vite + React + TS + Tailwind v4 + shadcn/ui (radix-nova), dark navy/gold/red theme, per-universe accent
- [x] Domain transforms for all 9 views (src/domain/views.ts) + URL codec + filters, unit-tested
- [x] Views: in-universe spine, release (lanes), platform, studio, phase/saga, characters, continuities, dual axis, connections
- [x] Detail drawer, legend (shape-coded), search (⌘K), watched tracking + export/import + progress + what's next
- [x] Playwright smoke (desktop + mobile) incl. axe WCAG 2.1 AA
- [x] README, CLAUDE.md, CI + Pages deploy workflow, weekly data-drift workflow
- [ ] update:propose script (auto PR for mechanical drift fixes)
- [x] Release view renders long lists in batches with "Show more" (all-universe release went from ~16 s to ~5 s)
- [ ] All universes: initial data load is ~5 s for 42 universes (lazy per-universe chunks; consider an index-only first paint)
- [x] CHECKPOINT 2 delivered (continuing to Stage 3 per R-10)

## Stage 3: DC data
- [x] 39 DC sources cached; candidates via scripts/build/dc.ts; Wikidata film dates
- [x] In-universe research (Wikipedia first, Fandom only as inferred), DC seed + bootstrap
- [x] Schema additions: Branch.merges_into, episode-level crossover constituents (backward compatible)
- [x] DATA_NOTES DC section; verify-data drift for DC
- [x] CHECKPOINT 3 delivered (continuing per R-10)
- [x] Mister Miracle added (2028, year only)
- [ ] Split Arrowverse mid-season Earth switches if per-episode dates are added

## Stage 4: DC in app
- [x] DC enabled (blue accent, continuity picker, Arrowverse Earth markers, crossover episodes in detail panel)
- [x] Combined Marvel + DC release order with per-universe lanes
- [x] DC unit tests + e2e (switch, Arrowverse, crossover panel, combined lanes, axe)
- [x] CHECKPOINT 4 delivered

## Later stages (proposed, each with a data checkpoint)
- [x] Stage 5: Godzilla & Kong (MonsterVerse + Toho eras)
- [x] Stage 6: Star Wars (Canon / Legends / Visions / LEGO, BBY/ABY calendar)
- [x] Stage 7: Star Trek (Prime / Kelvin / non-canon)
- [x] Stage 8: Terminator, Halloween (branching / reboot timelines)
- [x] Stage 9: Wizarding World (Middle-earth done)
- [x] Stage 10 (2026-11-28): Indian universes (YRF Spy, LCU, Maddock Horror Comedy, Cop Universe)
- [x] Stage 11 (2026-11-28): Hollywood batch: Alien & Predator, Conjuring, Jurassic, Apes, John Wick, Ghostbusters, Indiana Jones, Rocky/Creed, Matrix, Mad Max, Avatar (F&F, M:I, Bond, Transformers were already in)
- [x] Stage 12 (2026-11-28): other superhero (The Boys, Spider-Verse, Invincible, Hellboy)
- [x] Stage 13 (2026-11-28): horror (Scream, Saw, Evil Dead, Friday the 13th, Texas Chain Saw, Universal Monsters)
- [x] Later: anime / tokusatsu (Gundam, Ultraman, Kamen Rider, Dragon Ball)

## Books (PLAN.md §8.1–8.2): needs the schema changes approved first (D-16)
- [x] Schema/app: book types, publishers, pages, `adapts` links, "Done" wording, Books toggle, spoiler-safe mode
- [x] B1: A Song of Ice and Fire + HBO Game of Thrones universe (AC calendar)
- [x] B2: The Wheel of Time (NE calendar) + Amazon series
- [x] B3: Rick Riordan books + films + Disney+ series
- [x] B4+: Cosmere, Narnia, Dune, Witcher, Hunger Games, Shadowhunters, Discworld, Expanse, Dark Tower

## Combined decisions follow-ups (2026-11-27)
- [x] D-1 Marvel Television labels; D-4 bundle (no runtime Zod in prod, lazy views, current-universe first paint)
- [x] D-7 leak audit (e2e, 4 viewport shapes); decision codes kept out of UI text
- [x] D-14 recommended order for new viewers (MCU); essentials-only switch
- [x] D-14 recommended orders for Star Wars, Star Trek, DCU, DCEU, MonsterVerse, HBO Westeros (+ official StarWars.com / StarTrek.com)
- [x] D-15/D-30 Marvel Specials with Origin filter; D-19/D-32 Toho US re-edits
- [x] D-11 DC deferred titles (55)
- [x] D-16 word counts (WoT, ASOIAF 1–5) + reading time; spoiler-safe covers connection notes
- [x] D-21/D-22 calendar notes in the Key
- [x] D-29 cast & crew from Wikidata (top-billed cast, crew, authors) in the detail panel, search, and a Cast & crew filter
- [x] UI batch: pickers (width, full list, colour swatches, layering), phone layout, [year] titles, URL defaults

## Queue (user go-ahead 2026-11-27): work through in waves, decisions batched
- [x] Media: audio, stage, games (types, wording, quick filters)
- [x] Games: earliest release per platform from Wikipedia infoboxes (R-52); 138 of 182 games. Open: D-66 (one date for several platforms)
- [x] Films: runtime, budget, box office from Wikidata / Wikipedia infobox (R-56); 408 / 281 / 276 films. Open: D-67
- [x] TV: viewers per episode and season from Wikipedia episode tables (R-56); 236 seasons in 64 series. Streaming-only series have no published figures. Open: D-68, D-69
- [x] No browser-native hover text: runtime e2e check over pages and the drawer (R-55)
- [x] Wave 2: 19 universes added 2026-11-27 (procedurals, TWD, Yellowstone, Breaking Bad, Twin Peaks, Narnia, Hunger Games, Shadowhunters, Outlander, Dark Tower, Discworld, Cosmere, Stargate, BSG, Expanse, Dune) with credits
- [x] Wave 1 (researching): Wizarding World; radio/stage + Riordan extras; watch orders (Arrowverse, Riordan, Middle-earth, Bond, F&F, WoT); Terminator + Halloween; games for existing universes; GTA / Assassin's Creed / Halo / Fallout / The Last of Us / The Witcher; LEGO; Doctor Who; Gundam
- [x] Wave 2: The Walking Dead, Yellowstone (Sheridan), Stargate, Battlestar Galactica, Breaking Bad/BCS, Law & Order / NCIS / CSI / One Chicago, Twin Peaks, Dune, Narnia, Hunger Games, Shadowhunters, The Expanse, Outlander, The Dark Tower, Discworld, Cosmere
- [x] Wave 3: Sherlock Holmes (D-51), Jack Ryan, Bourne, Mission: Impossible, Dragon Ball, Naruto/Boruto, One Piece, Pokémon, Ultraman, Kamen Rider, Super Sentai / Power Rangers, Avatar: The Last Airbender, Transformers, TMNT
- [ ] Wave 4: Indian (YRF Spy, LCU, Maddock, Cop Universe, Baahubali, KGF/Salaar, Dhoom, Krrish, Golmaal, Bhool Bhulaiyaa, Housefull, Drishyam), Jin Yong's Condor Trilogy; Hollywood batch; other superhero; horror batch
- [ ] Wave 5 (suggested 2026-11-27):
  - Games-led: Resident Evil (games, Anderson films, CG films and Netflix kept separate), Metal Gear, Kingdom Hearts (official order), Final Fantasy VII compilation, Zelda (official three-branch timeline), Mass Effect, Tomb Raider, Uncharted, Mortal Kombat, Sonic, Persona.
  - Screen: Alien/Predator, Planet of the Apes, Jurassic Park, Indiana Jones, Conjuring Universe, Evil Dead, X-Men (Fox), Spider-Verse, Pirates of the Caribbean, Toy Story/Pixar, Ghostbusters, Rocky/Creed, John Wick, The Boys, Westworld, Dexter.
  - Books-led: Stephen King (links to The Dark Tower), Asimov Foundation/Robots, Earthsea.
  - Anime: Evangelion (Rebuild separate), Fate (route branches), Attack on Titan, JoJo, Macross, Ghost in the Shell.
- [ ] LEGO tie-ins for universes not in the app yet (Jurassic, Indiana Jones, Horizon, Fortnite) once those universes exist.

## Previously deferred (now unpaused)
- [x] New media types: radio / audio drama, live theatre (stage plays, musicals), and others needed (R-48). Then add:
  BBC LOTR radio (1955, 1981), The Hobbit radio (1968), The Lightning Thief musical, Harry Potter and the Cursed Child, etc.
- [x] Riordan "include all" (R-46): Demigods of Olympus, graphic novels, companions, musical, per-story Demigod Files/Diaries.
- [x] Middle-earth: state the Age convention in tooltips/notes where it matters (R-47).
- [x] Wizarding World (Harry Potter books, films, Fantastic Beasts, Cursed Child, the HBO series).
- [ ] Stage 8 Terminator / Halloween; Stage 10 Indian universes; Stage 11 Hollywood batch (Alien & Predator, Conjuring,
  Jurassic, Apes, M:I, John Wick, Transformers, Ghostbusters, Indiana Jones, Rocky/Creed, Matrix, Mad Max, Avatar);
  Stage 12 superhero (The Boys, Spider-Verse, Invincible, Hellboy); Stage 13 horror; anime/tokusatsu; books B4+.
- [x] Recommended watch orders for the newer universes (Riordan, Middle-earth, Bond, F&F, Arrowverse, Wheel of Time).
- [ ] Bond continuation novels beyond Licence Renewed / Carte Blanche (D-45).
- [x] Per-season split for Guardians of the Galaxy (2015) and Spider-Man (2017) animated (2026-12-11; per-episode viewership still empty).
- [ ] TV cameos at episode level (fan wikis record them on episode pages).
- [ ] Cameo-only characters from fan wikis in the Characters picker (they have no Wikidata id yet).
- [ ] DC not yet researched: motion comics, small web series, unaired pilots.
- [x] Wheel of Time short stories: added 2026-12-12 (see below).
- [x] Layout audit to cover every universe (currently Marvel, ASOIAF, Star Wars).
- [x] CI: move workflow actions off deprecated Node 20.

## Revision workflow (see PLAN.md §9)
- [x] verify-data --refetch produces a drift report (new titles / date / status / revid changes)
- [x] `aliases` map in schema for watched-state migration
- [x] Scheduled GitHub Action (weekly + manual) opening a "Data drift report" issue
- [ ] update:propose script → PR for mechanical fields only

## Maps (R-64)
- [x] Atlas (R-71): button by the logo, grouped searchable map picker, deep-zoom tiles (`scripts/build/import-maps.ts`, manifests in `data/sources/maps/`), removal-on-request credits
- [x] A Song of Ice and Fire: 118 maps (Atlas of Ice and Fire + the two ImgBB maps)
- [x] ASOIAF place pins: 56 on the Known World 2019 map, 42 on Westeros 2019; cited links (`scripts/build/pin-places.ts`)
- [x] Map viewer: fit width by default, fit height / whole map / full screen, seamless tiles at fractional zoom and DPR
- [ ] Pins on the other ASOIAF maps (regional, history and journey maps) and map captions/periods verified at full resolution
- [ ] More Atlas of Ice and Fire worlds: Wheel of Time (Westlands, nations, city and journey maps), The Witcher, Dune (Arrakis, Imperium star maps), Avatar: The Last Airbender, Fallout, Battlestar Galactica, Star Trek (Bajor)
- [x] Galaxy maps drawn from data (`kind: "galaxy"`, `scripts/build/galaxy-map.ts`): Star Wars canon (78 worlds on the Standard Galactic Grid, Wookieepedia), Foundation (6 worlds on centre/Periphery rings, Asimov Wiki + Wikipedia)
- [ ] R-72: add a credited fan galaxy map image (Star Wars) as a second map beside the drawn one
- [x] Fan-wiki years (wave 7, R-74): TWD, One Piece (+ sagas), Dragon Ball, NCIS, Doctor Who, Matrix, Mad Max, M:I, TMNT, Kamen Rider, Stargate, Cosmere, Expanse, Discworld, Dark Tower; Naruto/Pokémon groupings
- [x] New universes: Metal Gear, Divergent, Shrek, Final Destination, Stranger Things
- [ ] Undated still (no source found): CSI, One Chicago, Lego, Hunger Games (Games numbers only), John Wick, Bourne, Super Sentai, most Kamen Rider; Kamen Rider/Super Sentai only sampled
- [ ] Galaxy maps: Star Wars Legends; more Foundation worlds if a source names their region; Star Trek (quadrants are already an image map), Dune (Imperium), The Expanse (Sol system), Halo, Mass-Effect-style settings in the dataset
- [ ] Atlas for Star Trek, Marvel, DC: find fan maps (credited, removed on request) per R-70
- [x] Map places: hover previews the card, click pins it until a click outside or Esc
- [x] Charts (dual axis, connections, branch graph): hover summary, click pins a card with its links; branch diagram is now an interactive graph of titles along each branch
- [x] "All continuities" in the continuity picker: each continuity's timeline (and dual-axis chart) in its own card
- [ ] ASOIAF houses layer with CC BY-SA 3.0 coats of arms (Hielo y Fuego wiki), each with its licence
- [x] Leaflet Maps view (lazy chunk), `maps.json` schema + integrity, credits panel
- [x] Image maps: Narnia, Star Trek quadrants, One Piece (Commons, PD / CC BY-SA)
- [x] Wikidata narrative-location maps: wizarding-world, outlander, sherlock-holmes, james-bond, marvel, mission-impossible, bourne, jack-ryan, breaking-bad, fast-furious
- [ ] Schematic maps from facts (topology + cited relative positions, no tracing): Middle-earth, Westeros/Essos, Panem, Wheel of Time, The Witcher, Dune, Star Wars galaxy
- [ ] Narnia: larger CC BY-SA 4.0 "Narnian world map" (David Bedell, VRT ticket) as a second map
- [ ] Run narrative-locations for more universes (DC, Doctor Who, Law & Order, NCIS, Yellowstone, Twin Peaks, ...)
- [ ] `verify --refetch`: compare stored map licences with Commons extmetadata and flag `{{delete}}` templates
- [ ] Filter Wikidata locations whose item is a fictional entity, if any slip through with coordinates
- [ ] R-65: replace live OSM tiles with a downloaded base map served from `public/` (Natural Earth vector, public domain; no bulk tile downloads, per OSM policy), plus an offline check in e2e that the Maps view makes no third-party requests

## Open follow-ups
- [ ] Re-check Avengers: Doomsday + Born Again S3 placement after release (Doomsday: 2026-12-18)
- [x] Windows: run vitest from `C:\` (documented in README/CLAUDE.md)
- [x] Story arcs as segments (R-75): One Piece anime + manga, Naruto/Boruto, Dragon Ball; eras for Kamen Rider, Super Sentai, Ultraman; Doctor Who story arcs
- [ ] Maybe later: per-arc watched state; a "hide filler" toggle (filler is per segment, units are seasons)
- [x] Continuity picker applies to every list view (R-76)
- [x] One Piece manga by volume with chapters; story events; reading map (R-77)
- [x] One Piece Atlas: places explorer (102 cited places), 6 Commons place maps with drill-down and back, link to the Library of Ohara map (D-87)
- [x] Library of Ohara map embedded with credit (R-78)
- [ ] More island maps of our own need a licence (ask the Library of Ohara, or find free ones)
- [ ] Volumes + events for other manga (Naruto, Dragon Ball has no manga units yet)
- [x] Wave 11 universes: all suggestions added (305 universes in total)
- [x] Details panel: full-window mode and keyboard shortcuts with a shortcuts dialog (R-82)
- [x] Feedback dialog + GitHub issue forms (R-83)
- [ ] Feedback: set FORM_ID once the Formspree form exists (needs the owner's account)
- [x] Cast & crew (npm run credits) for the wave 10/11 universes (full run 2026-12-03)
- [ ] Volumes + events for more manga; arcs where fan wikis add ranges
- [x] R-85 Marvel and DC comics: 216 events and 93 flagship series (642 units), imprints as labels
- [x] R-86 comics: own Comics category; story-order timelines headed by era with the sliding timescale explained; Marvel Chronology Project years for 13 events
- [x] R-87 Star Wars comics: 95 series on the BBY/ABY timelines
- [x] R-90 batch A comics: Hellboy, The Boys, Invincible, TWD, TMNT
- [x] R-90 batch B comics: Transformers, Godzilla, Star Trek, Doctor Who, Alien/Predator
- [x] R-92 screen gaps: 96 titles (non-MCU Marvel, Scooby-Doo films, Doctor Who specials, Young Indy re-edit, Kamen Rider films, TWD web series)
- [x] Cast & crew for the R-92 titles (full run 2026-12-03); rerun the audit after the next universes
- [ ] (done above) Screen gaps from the Wikidata audit (`tsx scripts/fetch/missing-titles.ts`, results in data/sources/research/missing-titles-2026-12-02.json): non-MCU Marvel films (Blade, Fox Fantastic Four, Ghost Rider, Daredevil/Elektra, Punisher, Hulk 2003, 1970s Spider-Man and Hulk TV), Scooby-Doo direct-to-video films (~45), Doctor Who 50th-anniversary specials, Young Indiana Jones TV films, Showa Kamen Rider films, TWD webisodes. The audit only finds what Wikidata groups under a franchise the site already covers.
- [x] R-91 comics accuracy: continuity moves, DC pre-Crisis Earths, sourced story-order relations, 57 missing series
- [ ] Comics story order from a reading-order source (Marvel Chronology Project character lists or CMRO; DC Database), so flashback and period stories sit where they happen
- [ ] Comics follow-ups: Doctor Who (per-Doctor Titan runs, DWM stories, IDW dates), WildC.A.T.s #21–50, What If? vol. 5+; Hellboy, Transformers, Godzilla, Star Trek, Doctor Who, Alien/Predator, TMNT, The Boys, Invincible, The Walking Dead (one entry each now)
- [ ] Marvel Time years beyond the MCP 2008 calendar (character chronologies on chronologyproject.com; History of the Marvel Universe 2019)
- [x] R-88 Marvel comics gaps: 70 series incl. 2099, MC2, New Universe, 1602, Earth X
- [x] R-89 DC comics gaps: 93 series incl. Justice League, Injustice, DCeased, WildStorm, Vertigo, Kingdom Come
- [ ] Comics gaps: series with no dated Wikipedia source (list in DATA_NOTES, "Marvel and DC comics"); adaptation links comics ↔ screen
- [ ] Studios still not stated: 9 titles (reasons in data/sources/research/studio-fill-2026-12-12b.json "unresolved": no company named anywhere, or only unverifiable candidates such as Alma Productions for Paris enquêtes criminelles)

## Data audits (R-93, R-94; 2026-12-02)
- [x] R-93 type filter opens a continuity that has that type; dropdowns wrap; `npm run lint:order`
- [x] R-94 audit layers: lint on every push (--strict, data/lint-accepted.json), weekly source drift, monthly reference lists + Wikidata (issue, artifacts, audit-reports branch), optional LLM review
- [ ] Reference coverage: 4 of 305 universes have a reference list. Add entries to data/references.json (`npm run check:refs -- --suggest 40` lists candidate pages; `-- --inspect "<page>"` shows a page's tables), starting with the universes outside reviewers flagged
- [ ] Work through the remaining reference findings (`npm run check:refs`): Marvel 2099 one-shots, annuals and specials; Secret Wars 2099 and Timestorm 2009/2099 placement; event dates (Annihilation, Dark Reign, Avengers vs. X-Men, Batman: War Games: list vs infobox conventions differ); Fleming order vs Griswold (Diamonds Are Forever, On Her Majesty's Secret Service); Star Wars canon comics done 2026-12-03 (4 added, the rest minor or already present)
- [x] D-96 major entries: 102 added (Marvel 52, DC 16, Bond 34), 233 minor ones in data/reference-ignore.json
- [x] D-97 / R-96 films dated by first release anywhere (77 changed); D-99 open on festivals
- [x] D-95 / R-97 LLM review free by default (Ollama on the runner); not yet run on GitHub
- [x] D-90 screen tie-in comics (MCU 29, Arrowverse 7, Smallville 7; DCAU comics moved into the DCAU continuity)
- [x] D-89 checked: no source states the Ultimate Universe's year; left undated with the quotes in a note
- [x] D-98 new universes: Voltron, Robotech, Macross, Masters of the Universe, ThunderCats, G.I. Joe; Power Rangers gaps added to Super Sentai (10 titles, studios corrected)
- [x] R-99 Upcoming cards: announced/in-production entries kept off timelines, shown with known / not known yet
- [x] R-103: 23 more universes (games, tabletop, books, films, Japanese, Indian/British) and 4 Star Wars canon comic series
- [x] Browser tests run on GitHub Actions (`npm run e2e:gh`, R-102)
- [x] Cast and crew fetched for the 29 new universes and the universes that gained titles; shared-article rule now keeps credits on the owning series
- [x] Full `npm run credits` run across all universes (2026-12-03), so the shared-article rule applies everywhere
- [x] D-101: the 16 accidentally-written universes rebuilt with Wikidata (ids, runtimes); His Dark Materials enabled
- [x] Wikipedia disambiguators like "(1997)" or "(2016 film)" stripped from 166 titles (the app adds [year]); same-year and same-continuity pairs kept (DATA_NOTES)
- [x] Cross-universe links from the 2026-12-03 research: Lupin III/Conan, Spawn/Batman, MK11/Spawn, Doctor Who/Bridgerton, Street Fighter X Tekken (game added); the rest have no title on the other side (DATA_NOTES)
- [ ] Frieren: Betsutan was due 2026-12-02: confirm it started, then mark it released (verify warns status-stale)
- [ ] Power Rangers: RPM as an alternate reality, and the Turbo movie's continuity (defaults kept, see DATA_NOTES)
- [ ] LEGO Movie shorts: find month dates so their place within 2014 and 2017 is sourced (accepted in data/lint-accepted.json until then)
- [x] Community links per universe (subreddits, Discord servers, fan wikis) behind a Community button (2026-12-04)
- [x] Community research ran out of web searches: replaced by discovery by name (scripts/fetch/community-discover.ts: Reddit archive prefix lookup and Fandom search), no web searches needed
- [x] Community links go stale: scripts/check-community.ts reports bad links in the monthly data audit; refresh with scripts/fetch/community*.ts then scripts/build/apply-community.ts

## Credit scenes and events (R-112, design: docs/superpowers/specs/2026-12-10-credit-scenes-events-design.md)
- [x] A: `credit_scenes` on units, integrity, drawer section, "stay for the credits" marker, spoiler hiding, tab order
- [x] B (start): MCU films and specials
- [x] B (2026-12-11): Marvel Disney+ series, Sonic, Ghostbusters, Kingsman, Toho Godzilla, horror franchises, Illumination/DreamWorks/Pixar films (136 units in all)
- [ ] B (next): films whose Wikipedia pages are silent (Fox X-Men, Raimi Spider-Man, DCU Superman/Peacemaker, Transformers, MIB, TMNT); needs another source (fan wikis or a curated list)
- [x] C: Events & scenes tab (story order, filters by kind/character/text, hidden summaries, "followed up in" and "set up by" links)
- [ ] C follow-up: "still waiting" list (needs a sourced payoff status per scene: followed up / not yet / dropped); threads in the Connections view
- [x] D (batch 1): events for Star Wars, The Witcher, Middle-earth, A Song of Ice and Fire, Wizarding World, MCU, Star Trek, Halo, Dune, Avatar (700 events; `shown_in` links events to the films and series that show them)
- [x] D (batch 2): Fallout, Mass Effect, MonsterVerse, Terminator, Alien/Predator, Assassin's Creed, Elder Scrolls, Resident Evil, Metal Gear, Gundam UC, Doctor Who (621 events)
- [x] D (deepen, 2026-12-11): Halo 126, Doctor Who 73, MonsterVerse 55, Fate 51, Cosmere 58
- [ ] D (next): MCU Phase 5-6 years; Hellboy (6) needs a dated source
- [x] D (batch 3): Dragon Ball, FMA, Attack on Titan, JoJo, Castlevania, Vinland Saga, Outlander, Kingdom, Cosmere, Final Fantasy, Transformers, Hellboy (669 events)
- [x] D (batch 4): Bleach, Jujutsu Kaisen, Planet of the Apes, Matrix, Jurassic Park, Dr. Stone, Riordanverse, Sherlock Holmes, Fate, Hunter x Hunter (556 events)
- [x] D (batch 5): DC (Arrowverse, Smallville, Watchmen HBO/2009, Dark Knight trilogy), Godzilla Toho eras, Tokyo Ghoul (304 events)
- [ ] Events: The Batman (Reeves) has no stated year anywhere (left empty on purpose). TMNT and Demon Slayer added 2026-12-12. Digimon, Jack Ryan, Dark Tower done 2026-12-12; DCEU, DCU, Sailor Moon 2026-12-11
- [x] Jurassic Park: The Lost World novel 1993 vs 1995, now disputed with both sources (2026-12-11)
- [x] JoJo: manga volumes placed per part; Stardust Crusaders disputed (1987 vs the 1988 retcon) (2026-12-11)
- [x] Branch-scoped events (Terminator's Judgment Day dates per branch) (2026-12-11)
- [x] Blade Runner: community links (r/bladerunner, Off-world wiki; 2026-12-11)
- [x] Wheel of Time short works: River of Souls and The Strike at Shayol Ghul added; the 1998 New Spring novella is the first form of New Spring (2026-12-12). Winter Dragon dated 2015-02-09
- [x] Unaired DC pilots (R-114): "unaired" status, kept off timelines (2026-12-11)
- [x] Viewers for the new Guardians (S1–2) and Spider-Man (S2–3) seasons; Guardians S3 has no figures and Spider-Man S1 mixes in the Origins shorts (2026-12-12)
- [x] Header on one row unless the screen is narrow: pickers as wide as the current choice; Atlas, Community and Feedback icon only (2026-12-14)
- [x] Search dialog: 80% of the window, 10% margin on every side (2026-12-14)
- [x] Timeline graphic on the In-universe view: branch graph for branched continuities (Fox X-Men), story strip by era for continuities without a calendar (comics' sliding timescale) (2026-12-14)
- [x] Directors & producers view (header clapperboard button): person picker, then their series (D-109, D-110 defaults) (2026-12-14)
- [x] Full filmographies, major directors at $50M / ₹50 crore in 2025 money or record breakers, box office with inflation-adjusted amounts and records, Actors view (main cast: top 10 billed plus Wikipedia "Starring") (R-115–R-119) (2026-12-15)
- [x] Re-fetch the 2025 US price index from BLS (replaced the hand-entered 321.943; same value, no rebuild needed) (2026-12-17)
- [ ] Refresh `inflation.json` each January (BLS annual averages) and re-run major-films, creator-extra and both creator-works builds

## Viewer features (2026-12-31)
- [x] Include / exclude filters everywhere; multi-select type buttons
- [x] Presets, saved filter sets, type shortcuts, planner, mark section done, notes & ratings, more like this, where to watch (D-114), compare orders, upcoming .ics, share progress picture, copy link
- [x] Install/offline, continue strip, watch-party list, year in review, spoiler shield for suggestions, new since last visit, episode ticking, printable checklist, timeline zoom, display settings
- [x] Short watch-list links (codes; R-121) and data safety instead of accounts (IndexedDB copy, backup file, footer data dialog; R-122)
- [ ] More runtimes (R-123): merge the TVmaze / Wikidata runtime work; D-120 open

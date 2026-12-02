# Decisions log

Work continues stage to stage without stopping (user instruction, 2026-11-26). Open questions are collected here, each with the default I'm using until you answer. Defaults are chosen to be easy to reverse.

## Open: waiting on you

Defaults are in use until you answer. Answered items are under Resolved.

| # | Question | Default being used |
|---|---|---|
| D-89 | Ultimate Universe (Earth-6160): the Marvel Database says the Maker's barrier spans 1963–2024, which would put the line in 2024. Not checked against the comics. | Not dated; left in publication order. |
| D-90 | Official screen tie-in comics (MCU prelude comics, Batman: The Animated Series / DCAU comics, Arrowverse comics, Smallville Season 11): add them to their screen continuity, flagged as tie-ins? | Left out for now; comics waves cover the comics lines only. |
| D-91 | The Sandman and Hellblazer: Wikipedia sets The Sandman in the DC Universe but publishes it apart (Vertigo). Keep them in their own Vertigo continuity, or put them in the DC main line? | Own Vertigo continuity (with the Sandman Universe books). |
| D-92 | Old Man Logan (2016–2018) is set after he reaches Earth-616: keep it in the Earth-616 line, or with Old Man Logan? | Earth-616 line. |
| D-93 | Milestone Returns / Earth-M (2020–): same continuity as the 1993–97 Milestone books? No source says. | Grouped with them. |
| D-94 | Scooby-Doo direct-to-video films (1998–2023): one continuity, or several? Wikipedia treats them as one release series but says nothing about shared story continuity. | One continuity. |

## Resolved

| # | Stage | Decision | Answer |
|---|---|---|---|
| R-1 | 0 | MCU as one continuity with branches | Yes |
| R-2 | 0 | Marvel scope: MCU, Fox X-Men, SSU, Raimi, Webb, X-Men TAS/'97 | Yes |
| R-3 | 0 | Netflix shows `core`; ABC/Hulu/Freeform `adjacent` | Yes |
| R-4 | 0 | TMDB skipped (no key); Wikidata for ids | Yes |
| R-5 | 0 | Data licence CC BY-SA 4.0 | Yes |
| R-6 | 0 | UI library | shadcn/ui |
| R-7 | 0 | Hosting | GitHub Pages (Vercel later dropped, R-22) |
| R-8 | 1 | Two "Marvel Television"s: keep separate | Yes. Ids `marvel-television-division` and `marvel-television-banner`, plus `group`, `short_label` and `active` years (migration 2026-11-26) |
| R-9 | 1 | X-Men: The Animated Series | Split into seasons 1–5 from Wikipedia's episode list. The old combined id is aliased so watched progress carries over. |
| R-11 | 1 | ABC/Hulu/Freeform placement | Researched: 14 seasons placed from Wikipedia tie-ins and MCU Fandom year pages (inferred/disputed, quoted in DATA_NOTES §5). Tier stays `adjacent`. |
| R-10 | 1 | Workflow | Don't stop at checkpoints; batch decisions here |
| R-13 | 2 | Default filter | Every tier is shown by default, including non-placeable (Loki, What If…?) and adjacent; the tier checkboxes narrow it (user: "each and every TV series to be there"). Replaces D-2. |
| R-14 | 2 | Missing series | Added 21 (migration `2026-11-26-add-remaining-marvel-series`): *Slingshot*, *Legion*, *The Gifted*, *M.O.D.O.K.*, *Hit-Monkey*, the Disney XD shows, the Marvel Anime series, *Spidey*, *Iron Man and His Awesome Friends*, *Moon Girl*, *EMH*, *Super Hero Squad*, *Armored Adventures*, *Wolverine and the X-Men*. Unaired pilots (*Marvel's Most Wanted*, *New Warriors*) are excluded. |
| R-15 | 2 | Sidebar | Sort and a Characters & teams picker in the filter sidebar; active-filter chips above the results; themed scrollbars; readable Disney+ order with period headings and #positions. |
| R-16 | 3–4 | DC | Applied defaults D-6–D-11 (schema additions, Peacemaker split, launch scope). DC enabled in the app. *The People v. Gorilla Grodd* added (dated 2027). |
| R-17 | 5 | Godzilla & Kong | Built and enabled (60 titles, 11 continuities, Toho eras as a grouping). |
| R-18 | B1 | Books pilot | Book support built with the D-16 defaults; A Song of Ice and Fire / Game of Thrones built and enabled (19 titles). Separate book and HBO continuities (D-20), AC calendar without a year 0 (D-21). |
| R-19 | B2 | The Wheel of Time | Built and enabled (books, Amazon series, Winter Dragon). |
| R-12 | 2 | UI look | The user's shadcn preset (`b3JSApUsds`, style **radix-lyra**, base **mauve**, Roboto + JetBrains Mono). It owns surfaces, cards, colours, fonts and radius. Universe accents (Marvel gold/red, DC blue) are used only for timeline chrome: spine, year headings and the main-branch marker. Root font size is 112.5% for readability. The header and filters are sticky, the top of the page is dashboard-style stat cards, and charts have tooltip cards. |
| R-20 | 1 | D-1 Marvel Television naming | "Marvel Television (2010–2019)" and "Marvel Television (Marvel Studios)" (migration 2026-11-26-marvel-tv-labels). |
| R-21 | 2 | D-4 bundle size | Done: Zod validation skipped in production (CI and dev still validate), secondary views lazy-loaded. Main chunk 206 → 174 KB gzip. First paint loads only the current universe. |
| R-22 | 2 | D-5 Pages | Already enabled. Hosting is GitHub Pages only; Vercel dropped (user, 2026-11-26). |
| R-23 | 2 | D-7 crossover episode keys | OK, on condition nothing internal leaks to the UI. Added an e2e audit that fails on raw ids, "#e8"-style keys, "undefined", "NaN" or "[object Object]" in any view at four screen sizes. |
| R-24 | 3 | D-8, D-9, D-10, D-13, D-17, D-18, D-20, D-21, D-23 | Approved as proposed. |
| R-25 | 2 | D-14 watch order | Add a recommended order for new viewers, collated from several guides. Built for the MCU from six guides (Popverse, SuperHeroHype, JustWatch, Screen Rant ×2, Rotten Tomatoes): release order, with essentials vs optional and an "Essentials only" switch. |
| R-26 | 2 | D-15 specials | Add them under a Specials category with a filter for their origin (LEGO, Marvel Knights, etc.). See D-30. |
| R-27 | B | D-16 books | Approved. Also: word counts (D-31), and spoiler-safe mode applies site-wide. "GoT" means the HBO shows: Game of Thrones, House of the Dragon and A Knight of the Seven Kingdoms are all in (others get added once they have release dates). |
| R-28 | 5 | D-19 US re-edits | Add them, properly categorised by what they are. See D-32. |
| R-29 | B | D-21, D-22 calendars without a year 0 | OK, and say so clearly in the UI (shown in the Key and on the continuity). |
| R-30 | 2 | D-3 "Marvel Television" toggle | Agreed: it isn't a canon tier. Covered by the Studio filter, the tier checkboxes and the Animated button. |
| R-31 | 3 | D-6 branch merges | Done: each continuity shows a branch map (merging branches converge into their target), with the same facts in words. Every branch box now has a dashed border. |
| R-32 | 3 | D-11 deferred DC titles | Done: the first 55, then 21 more (14 DC Showcase shorts, Lobo, Gotham Girls, Mister Miracle, DC Super Hero Girls ×2, Batman: Caped Crusader, My Adventures with Superman). |
| R-33 | 2 | D-12 Disney XD shows | Two continuities, per Wikipedia citing writer Harrison Wilcox: Ultimate Spider-Man + S.M.A.S.H. + Avengers Assemble S1–4, and Guardians + Spider-Man (2017) + Black Panther's Quest (Avengers Assemble S5). All split per season (D-13 too). |
| R-34 | 6 | D-24 years from Lucasfilm books | Stated. The confidence badge tooltip now shows the source note (this applies everywhere). |
| R-35 | 6 | D-25, D-26, D-27, D-30, D-32 | Approved as proposed. Dubs are not re-edits. |
| R-36 | 3 | D-28 Constantine | Approved. Its placement ("Before Arrow season 4") and the quote are shown on the entry and in its tooltip. |
| R-37 | all | D-29 cast & crew | Full cast (not capped), with a Cameos section. Characters from cast lists, including cameos, are in the Characters picker and match across universes. "All universes" with a person or character shows an Appearances list instead of a timeline. |
| R-38 | B | D-31 word counts | Wikipedia-style [n] citations next to word counts. Added The Wheel of Time Companion (about 350,000, editor's figure). Fan-wiki counts are noted where they differ. ReadingLength "guesses" are not used. |
| R-39 | 7 | D-33, D-34 Star Trek | Contradictions are marked disputed, with both values shown in the badge tooltip. StarTrek.com's official chronological order is added. StarWars.com's official order is also added. |
| R-40 | all | Watch orders (D-14 follow-up) | Recommended orders for Star Wars, Star Trek (Prime, Kelvin), DCU, DCEU, MonsterVerse and HBO Westeros, each showing its criteria and, per entry, which guides support it. |
| R-41 | all | D-36, D-38, D-39 | Approved as proposed. |
| R-42 | all | D-37 later seasons | A later season of an essential series is essential too, as a general rule (guides written before a season came out can't list it). This applies to House of the Dragon S3, Strange New Worlds S4 and Monarch S2. |
| R-43 | DC | Continuity dropdown too long | Replaced with a searchable picker, grouped automatically (shared universes, animated, live-action films & series, collections), showing each continuity's title count and years. |
| R-44 | all | D-35 cameo sources | Fan wikis checked. Only Marvel Database, DC Database and Gojipedia mark cameos explicitly; those markers are used along with Wikipedia, and each cameo cites its source (page revision). |
| R-45 | B3 | D-40 Riordan calendar | Approved: story order only, fan years shown as "(fan-dated)". |
| R-46 | B3 | D-41 Riordan scope | **Include everything**: Demigods of Olympus, the graphic novels, The Ultimate Guide, the Kane Survival Guide and the other companions, the musical (theatre), and Demigod Files / Diaries split into one entry per story. *Deferred until the user says go.* |
| R-47 | 9 | D-42 Ages calendar | Approved. The Age convention must be stated wherever it matters (the Key already does this; also add it to Middle-earth tooltips and notes). |
| R-48 | all | D-43 media | **Add radio, live / theatre and other needed media** (stage musicals and plays, audio dramas, podcasts if relevant). *Deferred until the user says go.* |
| R-49 | all | D-44–D-48 | Approved as proposed (Spy Racers separate; Bond continuation novels later; inferred DC groupings; DC imprints included; disputed DC placements adjacent and linked). |
| R-50 | all | Games, LEGO, more franchises | User: add the suggested franchises, games (incl. GTA), and LEGO films. Games are now a medium ("played"). |
| R-51 | all | D-49, D-51, D-55–D-65 | Approved as proposed. |
| R-52 | games | D-50 | **Changed:** record the earliest release on **every** platform (e.g. GTA V on PS3/360 2013, PS4/Xbox One/PC 2014–15, PS5/Series X 2022), not one date per game. |
| R-53 | Terminator | D-52, D-53 | Approved, but the reasoning and sources must be shown in the app wherever they apply. |
| R-54 | Halloween | D-54 | Approved; the branch and its sources must be visible in the app (the current layout is fine). |
| R-55 | UI | Popovers | Never use the browser's native hover text anywhere; use the app's own tooltips and popovers. |
| R-56 | data | Film and TV stats | Films: runtime, budget and box office. TV: viewers per episode and per season. |
| R-57 | games | D-66 | Confirm shared dates from the article text and name the platforms each date applies to. Done for 31 games (102 entries); 13 games have no text tying dates to platforms and stay empty. |
| R-58 | data | D-67, D-69, D-70, D-71, D-72, D-73, D-74, D-76 | Approved as proposed. |
| R-59 | TV | D-68 | Map specials' viewer figures. Done by air date for 8 Doctor Who / Sarah Jane specials; the other Christmas specials are not in the parsed tables yet (TODO). |
| R-60 | anime | D-75 | Approved. Non-canon anime material to be placed using the Library of Ohara timeline, credited. |
| R-61 | UI | Release order | Release order must be grouped by year everywhere (the timeline's Release toggle was flat; fixed). Undated timelines show their own in-universe labels as headings. |
| R-62 | data | Riordanverse | Year markers like other universes: Riordan Wiki years used (inferred). |
| R-63 | anime | D-77 | Approved: keep the current One Piece film positions (disputed), with the Library of Ohara's canon statements credited. |
| R-64 | UI | D-78 | Approved: interactive maps. Licensed maps as zoomable images, schematic maps where nothing is licensed, OpenStreetMap for real-world places, all with credits. |
| R-65 | maps | D-79 | Don't stream tiles from `tile.openstreetmap.org`: download the base map once and serve the downloaded copy with the site. Note: OSM's tile usage policy forbids bulk-downloading its tiles, so the plan is to bundle an open vector base map (Natural Earth, public domain; OSM-derived extracts only where the licence allows) under `public/`, rendered by Leaflet with no third-party requests. Queued until development resumes. |
| R-66 | maps | D-80 | Approved: keep countries and regions, noted as shown at their centre. |
| R-67 | data | D-81 | Approved: Alien, Predator and AVP stay separate continuities; Badlands has a crossover link. |
| R-68 | data | D-82 | Approved: La Llorona stays in the main Conjuring continuity, noted. |
| R-69 | data | D-83 | Approved: Scream TV season 3 is its own continuity. |
| R-70 | maps | D-84 | Use the fan maps with full credit even without a licence, and remove any map whose maker asks (the user's call; permission requests not needed). Sources: Adam Whitehead's Atlas of Ice and Fire maps (his own maps only: the posts' character art, castle paintings and HBO stills are left out), and two uncredited ImgBB uploads the user supplied (one apparently based on HBO's map). Openly licensed extras (e.g. CC BY-SA coats of arms) may be added with their licences. |
| R-71 | UI | Atlas | An Atlas button next to the TimeLiner logo opens the universe's maps (grouped, searchable, deep zoom), in the style of westerosatlas.com; to be extended to Dune, Foundation, Star Wars, Star Trek, Marvel, DC and the other worlds. |
| R-72 | maps | D-85 | OK, and both: keep the galaxy maps drawn from data, and also add a credited fan galaxy map image (per R-70) as a second map. |
| R-73 | UI | D-86 | Approved: "All continuities" cards, watch orders hidden there. |
| R-74 | data | dates | Fan wikis (Fandom, Coppermind, TARDIS Data Core, Bulbapedia, Narutopedia) are allowed sources for in-universe years, quoted with revision links; years worked out from a wiki's own day counts are `inferred`, fan placements that conflict with other sources are `disputed`. |
| R-75 | model | arcs | Story arcs are cited `segments` inside a unit (episode or chapter ranges), not new units: anime seasons stay as they are and keep their ids, and an arc crossing a season boundary is one segment in each season. Arc → saga (or part) is a grouping-scheme parent link, any depth. Filler (anime-original) is flagged per segment as the fan wiki states. Eras for whole series (Kamen Rider, Super Sentai, Ultraman) are plain groupings. Gundam needs none: its timelines are already continuities. Pokémon needs none: its seasons are its arcs. |
| R-76 | UI | continuity | The continuity picker applies to every view except the universe-wide ones (Continuities overview, Maps). Connections for one continuity also show the titles it links to elsewhere (e.g. the anime's link to the manga). It used to apply only to the Timeline and Dual-axis views. |
| R-77 | model | print | A whole-run manga unit is split into one unit per collected volume (plus one for chapters not yet collected), each with its cited chapter list and its arcs; the old id is an alias of all volumes, so read progress carries over. Story events (`events.json`, generic) are dated in-universe events shown at their year on each continuity's timeline, with the chapter/episode that shows them; spoiler-safe mode hides an event until that volume or season is done. Print continuities get a chapter-axis reading map (sagas, arcs, volumes, events). |
| R-78 | maps | D-87 | Library of Ohara map | Embed with credit: their interactive One Piece map is shown in the Atlas in a frame, loaded only when picked, with a credit line and a link to their site. Nothing of theirs is copied into TimeLiner. |
| R-79 | data | dates | A year sourced only to a Wikipedia "set in <year>" category is `inferred`, not `stated`; null release dates are filled only from the cited quote, otherwise the title is left out. |
| R-80 | agents | cost | Research subagents run on Sonnet (sourced research) or Haiku (simple film lists); Opus only for hard calls (your instruction, 2026-11-29). |
| R-81 | data | integrity | Data files must contain every field the schema defaults (production reads the JSON without the schema); verify fails on a missing one. Ids are unique across all universes. |
| R-82 | UI | details | The details panel can expand to the full window (button, or F), with two columns on wide screens; the choice is in the link (`full=1`/`full=0`) and remembered in this browser. Keyboard shortcuts (? lists them in a dialog with a 10% margin on each side; header button hidden on phones). Shortcuts never fire while typing. |
| R-83 | UI | feedback | Visitors send feedback from a dialog (header button, footer, and "Report a problem with this entry" in every details panel), in five kinds: feature, franchise/universe request, data problem, bug, other. Two ways out: a pre-filled public GitHub issue form (`.github/ISSUE_TEMPLATE/`, labelled), and, once a Formspree form id is set in `src/domain/feedback.ts` (`FORM_ID`), a no-account Send with an optional email that never goes to GitHub. Formspree rather than Tally because it takes a plain POST, so the form stays native to the app. **Open:** create the Formspree form and supply its id; until then only the GitHub path shows. |
| R-84 | data | D-88 | Titles carry every label they are released under (`also_labels` after the main `label`). The DC Universe Animated Original Movies are also DC Elseworlds, as are Merry Little Batman and Bat-Fam (the DCU article lists them; its "better source needed" tag is overridden by you). The Punisher: One Last Kill is both a Marvel Television title and a Special Presentation. Filters and the details panel use all labels; lanes group by the main one. |
| R-85 | data | comics | Marvel and DC comics (your call): line-wide events and flagship series (one unit per volume), plus imprints as labels. They sit inside the Marvel and DC universes as their own continuities, never merged with the screen ones. Marvel: Earth-616, Ultimate Marvel (1610), Ultimate Universe (6160), 2099, MC2, standalone. DC: one main line with a "Comics era" grouping (Golden Age … All In; the flagship series run across the reboots), plus Absolute Universe, Earth One and standalone (Elseworlds, Black Label). Comics use a sliding timescale, so story order is publication order (`inferred`, noted) and no in-universe years are set. |
| R-86 | data | comics timeline | Comics now have a real story-order timeline instead of one flat "Publication order" block. Marvel and DC comics have no in-universe calendar (sliding timescale: the Fantastic Four's origin is always about 15 years ago, per Tom Brevoort, 2025), so timelines are headed by era (Marvel: Golden/Silver/Bronze/Modern Age, from Wikipedia; DC: its reboot eras), a note above each timeline explains the sliding timescale with sources, and the few in-universe placements sources give are shown (Marvel Chronology Project "Marvel Time, Year 20–24" for 13 events of the 2000s; DC's missing year (52), Zero Year, The Long Halloween, DC One Million). All fan-sourced, so `inferred`; no calendar dates. Comics also got their own category (Comics filter, Comics group in the continuity picker), separate from prose books. |
| R-87 | data | Star Wars comics | 95 comic series (74 canon: Marvel 2015–, IDW, Dark Horse 2022–; 21 Legends: Marvel 1977–86, Dark Horse) from Wikipedia's List of Star Wars comic books, placed on the canon / Legends BBY/ABY timelines from its Timeline column (`inferred`, since that column partly rests on a fan site). Long ongoing series are one unit for the whole run (no per-volume dates in the source). 14 anthology or bounded entries have no year and sit under No confirmed placement. |
| R-88 | data | Marvel comics gaps | The skipped Marvel flagships (Black Panther, Captain Marvel, Ms. Marvel, She-Hulk, Guardians, Hawkeye), the 2099 and MC2 lines, Exiles, Marvel Zombies, What If?, and new separate continuities for New Universe, newuniversal, Marvel 1602, Earth X, Marvel Knights 2099 and Marvel Adventures (each its own reality, never merged with 616). |
| R-89 | data | DC comics gaps | The skipped DC flagships (Justice League volumes, JLI, Green Arrow, Doom Patrol, Legion, Superboy, Booster Gold, Batwoman, Batman and Robin) and 20 events, plus separate continuities for Injustice, DCeased, Bombshells, Tangent, Kingdom Come, WildStorm (original and 2017), Vertigo (Sandman, Hellblazer), Batman '66, White Knight and the DCAU comics. |
| R-90 | data | comics-origin universes | Comics for Hellboy, The Boys, Invincible, The Walking Dead and TMNT (batch A) and Transformers, Godzilla, Star Trek, Doctor Who and Alien/Predator (batch B). Comics that are a separate continuity from the screen versions get their own (Hellboy comics, Archie / IDW / Roninverse TMNT). An existing single comic entry is split into volumes only where the timeline has no calendar, keeping the old id first. |
| R-91 | data | comics accuracy | After an outside review (claims checked against sources first): wrongly filed comics moved to their own realities (Killing Joke into the DC main line; Watchmen, Dark Knight, Joker/Damned, Guardians 1990, the 2019 Marvel 2099, Spider-Gwen, Marvel Zombies, Age of Apocalypse, Old Man Logan, Squadron Supreme, Milestone into their own), DC's pre-Crisis Earth-Two / Earth-One / Earth-S as parallel branches merging at Crisis, sourced prequel and sequel relations in story order, and 57 missing series. Story order is otherwise still publication order, which is wrong for flashback stories; a reading-order source is the next step. |
| R-92 | data | screen gaps | 96 missing screen titles found by a Wikidata audit: the non-MCU Marvel films and 1970s TV, the Scooby-Doo films, Doctor Who specials, the Young Indiana Jones re-edit, Kamen Rider films, Walking Dead web series. Each film series is its own continuity. |

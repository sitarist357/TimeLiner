# DATA_NOTES

This file records every judgement call, every disagreement between sources, and everything that could not be verified in the TimeLiner dataset. Sections are grouped by universe.

- **Status as of:** 2026-11-26. Statuses ("released" / "upcoming") are computed against that date.
- **Checks:** `npm run verify` re-checks everything below. `npm run verify -- --refetch` re-downloads the sources first.

---

## Marvel (Stage 1)

### 1. Summary

| | |
|---|---|
| Titles | 109 |
| Units (films, seasons, episode ranges) | 146 |
| Continuities | MCU 115 units · Fox X-Men 13 · SSU 6 · Raimi 3 · Webb 2 · X-Men TAS/'97 7 |
| Canon tier | core 115 · outside-set-date 9 · adjacent 16 · non-placeable 6 |
| In-universe confidence | stated 88 · inferred 32 · disputed 26 |
| Status | released 134 · upcoming 12 |
| `verify` result | 0 integrity errors, 0 warnings, 0 un-ignored drift items |

### 2. How the data was produced

1. **Fetch.** `scripts/fetch/*` downloaded 41 Wikipedia pages through the MediaWiki API on 2026-11-26. Wikitext and rendered HTML are cached in `data/sources/wikipedia/`, and each page's revision id is in `data/sources/manifest.json`. Wikidata facts (QIDs, US release dates, runtimes, TMDB/IMDb ids) were fetched with `wbgetentities` and cached in `data/sources/wikidata/marvel.json`. No API key was used, and TMDB was not called.
2. **Extract.** `scripts/build/marvel.ts` turns the cached pages into `data/candidates/marvel.json`. It reads:
   - the `{{Film overview}}` and `{{Series overview}}` tables on the six Phase pages, the film list, the two TV lists, the Netflix / ABC / young-adult pages, and the X-Men page;
   - the TV-specials tables;
   - the MCU timeline diagram (`{{Marvel Cinematic Universe timeline/row}}`);
   - the Disney+ timeline order list;
   - the *An Official Timeline* (2023) table.
3. **Curate.** `scripts/bootstrap/marvel.seed.ts` holds the classification decisions only: continuity, branch, tier, studio, platform and characters. It also holds a *key* for each unit, such as the exact diagram text "Born Again season 1 ep. 1". `scripts/bootstrap/marvel.ts` joins the seed to the candidates and writes `data/marvel/*.json`.
   - In-universe years are never typed by hand when a diagram row exists. They are copied from the row.
   - Where a value had to be entered by hand (Agent Carter TV, the Fox X-Men years), the note quotes the source sentence.
4. **From now on**, the JSON files are the canonical data, edited by hand and reviewed. The bootstrap refuses to overwrite them without `--force`.

**Source priority for in-universe placement** follows Wikipedia's own stated method:
1. Wikipedia's timeline diagram, which uses explicit on-screen or dialogue dates;
2. *The Marvel Cinematic Universe: An Official Timeline* (2023), as transcribed on Wikipedia;
3. the Disney+ timeline order, used only for relative position.

**Release date policy:**
- **Films:** the first general US release from the Wikipedia overview tables. Premieres and international dates are not used.
- **Series:** the first episode's date on the original platform, with `end_date` set to the last episode.
- **One-Shots:** the digital home-media date.
- **Fallbacks:** the article infobox, then Wikidata (P577 with place of publication = US).

### 3. Differences between the reference image and current sources

`reference/mcu_timeline_current.png` was transcribed to `reference/mcu_timeline_current.json` and is diffed automatically by `verify`. Every entry in the image exists in the dataset. Order within each year matches, and so do the markers (dot vs diamond). The differences:

| Entry | Reference image | Dataset (current sources) | Why |
|---|---|---|---|
| *Avengers: Doomsday* | 2028 | **Not yet placed** (upcoming, US release 2026-12-18) | Wikipedia's diagram has the 2028 row for it **commented out** until release. I won't invent a placement; it will be re-checked once released. |
| *Daredevil: Born Again* S3 | 2027 "(into 2028)" | **Not yet placed** (upcoming, release "March 2027") | Same: the row is commented out in Wikipedia's 2028 entry. |
| *VisionQuest* | Excluded (footnote: placement not yet revealed) | **2028**, Sacred Timeline | It released 2026-10-13 to 2026-11-10, and Wikipedia's diagram now places it in 2028 ("as of VisionQuest"). |
| *Agent Carter* (TV) S1 / S2 | Not shown | 1946 / 1947, tier **adjacent** | The image covers Marvel Studios and Netflix only, as Wikipedia's diagram does. The ABC series is included at tier `adjacent` (hidden by default), with years quoted from its article. |
| Year labels "1400 AD", "1896 AD" | "AD" suffix | "1400", "1896" | Cosmetic only. Wikipedia omits AD; the app can format it. |

The image's title says "as of *Spider-Man: Brand New Day*". Wikipedia's diagram is now "as of *VisionQuest*", which is why VisionQuest is the one new placement.

### 4. Disputed in-universe placements

Wikipedia's diagram is used for the year. Where *An Official Timeline* (2023) disagrees, the unit is marked `disputed` and both readings are given in its note.

| Unit | Wikipedia diagram | *An Official Timeline* (2023) |
|---|---|---|
| Iron Man | 2010 | Early–Spring 2008 |
| Iron Man 2 | 2011 | Spring 2010 |
| The Incredible Hulk | 2011 | Spring 2010 |
| Thor | 2011 | Spring 2010 |
| The Consultant (One-Shot) | 2011 | Summer 2010 |

The diagram's Phase One placements follow Wikipedia's stated method, which gives priority to explicit in-film date references, so they differ from the book. Your image follows the diagram.

The other `disputed` units:
- **Werewolf by Night:** Wikipedia: "does not indicate where it takes place". The book says late 2025 but calls it uncertain. It is not placed on the calendar, and its position comes from the Disney+ order.
- **Fox X-Men:** *Deadpool*, *Deadpool 2*, *The New Mutants* and *Logan* are disputed (see §6).
- **Unreleased titles:** the 12 upcoming titles listed in §8 are disputed by definition.

### 5. MCU modelling decisions

- **One MCU continuity with branches** (Stage 0 decision 1). The branches share one calendar:

  | Branch | Marker | Units |
  |---|---|---|
  | Sacred Timeline | ● dot | main |
  | Earth-828 | ◆ diamond | *The Fantastic Four: First Steps* (1964) |
  | Earth-10005 / the Void | ◆ diamond | *Deadpool & Wolverine* (2024) |
  | Earth-86445 | ◆ diamond | *Your Friendly Neighborhood Spider-Man* (Wikipedia footnote: "takes place on Earth-86445 around the events of *Civil War*") |
  | Zombies reality | ◆ diamond | *Marvel Zombies* (reality of *What If…?* "What If… Zombies?!") |
  | Outside time (TVA) | ◇ hollow square, non-placeable | *Loki* S1–2 |
  | Multiverse (no set timeframe) | ◇ hollow diamond, non-placeable | *What If…?* S1–3 |

- **Earth-10005 and the Fox films.** Wikipedia says Marvel designates the Fox X-Men film universe as Earth-10005. *Deadpool & Wolverine* still belongs to the MCU continuity: it is a Marvel Studios Phase Five film placed on the MCU calendar. It links to the separate `fox-x-men` continuity (`sequel` of *Deadpool 2*, `feeds-into` from *Logan*). Continuities are never merged.
- **Non-placeable titles** (*Loki*, *What If…?*, *Werewolf by Night*) have no calendar date.
  - Their `order_index` puts them right after the previous dated unit in the Disney+ order, and `relative_to` names the units on either side.
  - Disney+ places *Loki* S1 and *What If…?* S1 between *Endgame* and *WandaVision*, and their S2s after *The Marvels*. *What If…?* S3 sits between *Agatha All Along* and *Born Again*, and *Werewolf by Night* after *Ironheart* (Wikipedia's Disney+ list).
- **Netflix series are `core`** on the Sacred Timeline (Stage 0 decision 3). Wikipedia's diagram and the Disney+ timeline both place them by season.
- **ABC / Hulu / Freeform series are `adjacent`.** This covers *Agents of S.H.I.E.L.D.* (7 seasons), *Inhumans*, *Runaways* (3), *Cloak & Dagger* (2), *Helstrom* and *Agent Carter* (2).
  - Wikipedia's diagram and the Disney+ timeline both leave them out. They stay `adjacent`, hidden by default.
  - *Agent Carter*'s years are **stated** in its Wikipedia article: S1 "takes place in 1946"; S2 is "in 1947".
  - The other 14 seasons are placed from research done at the user's request (Checkpoint 1, decision D-2). Every quote was checked against the cached pages in `data/sources/`. Each unit's note quotes its sources, and `source_urls` lists them.
    - **Wikipedia** season and series articles give *relative* anchors: tie-in episodes, "six months after", and "Television series set in YYYY" categories (AoS S1 and S7 only).
    - **The MCU Fandom wiki year pages** (2013–2020, revisions in `data/sources/manifest.json`) give calendar dates. Fandom reasons these from on-screen props and dialogue, so they are rated `inferred`, never `stated`.

    | Season | Placed | Confidence | Basis |
    |---|---|---|---|
    | AoS S1 | 2013–2014 | inferred | WP: "The Well" "takes place directly after the events of *Thor: The Dark World*", plus a Winter Soldier tie-in; Fandom: ID badge "2013SEP09" |
    | AoS S2 | 2014–2015 | inferred | WP: "resumes months after the end of season one", leads into *Age of Ultron*; Fandom: "late May or early June 2014", "Scars" May 2015 |
    | AoS S3 | 2015–2016 | inferred | WP: "six months after" S2, "Emancipation" "in the aftermath of *Civil War*"; Fandom: "December 13, 2015 to January 24, 2016" |
    | AoS S4 | 2017 | inferred | WP: *GotG Vol. 2* "takes place earlier in the MCU continuity than the season is set"; Fandom: "picks up in March 2017" |
    | AoS S5 | 2017–2018 (part in 2091) | inferred | WP: last four episodes "set during the events of *Infinity War*"; Fandom: on-screen "12-06-2017"; the year 2091 |
    | AoS S6 | 2019 | **disputed** | WP: "one year after" S5, and the producers acknowledged it "no longer lined-up with the films' timeline" (Endgame's five-year Blip) |
    | AoS S7 | 2019–2020 (time travel 1931–1983) | **disputed** | WP categories 1931…2020; Fandom: epilogue "July 4, 2020". Inherits S6's conflict |
    | Inhumans | 2016 | inferred | Wikipedia: no timing. Fandom: after the Sokovia Accords, "August 26-31, 2016" |
    | Runaways S1 / S2 / S3 | 2017 / 2017 / 2017–2018 | inferred | Fandom: "October 2017"; then "24 hours" later; then "36 hours" later through "May 26, 2018" |
    | Cloak & Dagger S1 | 2017 | **disputed** | Fandom: evidence "extremely contradictory" (2015–2018 considered); 2017 "the strongest option" |
    | Cloak & Dagger S2 | 2017 | inferred | Fandom: "October 28, 2017 to November 4, 2017" |
    | Helstrom | 2020 | **disputed** | Fandom: "October 13-30, 2020", but the section is flagged dubious on Fandom itself |

  - These units are slotted into the MCU order after the last unit with the same or an earlier start year (ties broken by release date).
- **Episode-range splits** follow Wikipedia's diagram exactly:
  - *Daredevil: Born Again* S1 is split into ep. 1 (2026) and eps. 2–9 (2027).
  - *Eyes of Wakanda* is split into eps. 1–4 (1260 BC, 1200 BC, 1400, 1896).
  - *I Am Groot* is split into "ep. 1" and "eps. 2–10". The diagram counts **across seasons**: S1 has 5 episodes and S2 has 5, so "eps. 2–10" = S1E2–S2E5. That unit's release date is S1's (2022-08-10), with `end_date` 2023-09-06 (S2). Its phase comes from S1 (Phase Four), although S2 is Phase Five. The book puts episodes 2–5 in "Fall 2014", consistent with the diagram's 2014.
- **Phases and sagas** come from each Phase page's tables.
  - The One-Shots, the Netflix shows and the ABC/Hulu/Freeform shows have **no phase**: no source assigns one. (The One-Shots appear on the Phase Two box set, which is not a phase assignment.)
  - Phase Seven has no published saga name, so its saga is `null`.
- **Two different "Marvel Television"s** (decision R-8). Wikipedia uses the name for two separate entities, and the dataset keeps them apart:
  - `marvel-television-division`: "Marvel Television (division, 2010–2019)". Marvel Entertainment's TV division, founded 2010-06-28 and "folded into Marvel Studios" on 2019-12-10 (Wikipedia, *Marvel Television*). It made the ABC, Netflix, Hulu and Freeform series.
  - `marvel-television-banner`: "Marvel Television (Marvel Studios banner, 2024–)". Wikipedia: "a new 'Marvel Television' banner, separate from the Marvel Television division, starting with *Agatha All Along*". Used for *Agatha All Along*, *Daredevil: Born Again*, *VisionQuest*, *Zodiac* and *One Last Kill*.
  - Both carry `group: "Marvel Television"`, a distinct `short_label` and `active` years, so the UI can show them side by side without confusing them (presentation: D-1 in [DECISIONS.md](../DECISIONS.md)).
  - Marvel Studios Animation, Marvel Animation and Marvel Spotlight are labels under Marvel Studios. The studio filter matches on either studio or label.
- ***Wonder Man*** is listed by Wikipedia under both "Marvel Television" and "Marvel Spotlight". It is recorded as Marvel Spotlight.
- ***Echo*** was released on Disney+ and Hulu at the same time. Disney+ is recorded as the original platform.
- ***Endgame*** opens in 2018 but is placed in 2023, where most of it happens (Wikipedia's rule: "majority of the project").
- **Spider-Man MCU films** (*Homecoming*, *Far From Home*, *No Way Home*, *Brand New Day*) are co-productions with Sony/Columbia. They are recorded under Marvel Studios. *Brand New Day* is not on the Disney+ timeline (Sony distribution).

### 6. Other Marvel continuities

- **Fox X-Men** (`fox-x-men`) has two branches, both from the franchise article's Timeline section:
  - *Original*: Origins, First Class, X-Men, X2, The Last Stand, The Wolverine, and the future of DoFP.
  - *Revised*: created in 1973 by *Days of Future Past*.

  How the years were set:
  - *Origins* (1845–1979), *First Class* (1962), *DoFP* (1973, with a future in 2023), *Apocalypse* (1983) and *Dark Phoenix* (1992) are **stated** in the article.
  - *X-Men*, *X2*, *The Last Stand* and *The Wolverine* are **inferred** as c. their release year. The article says the settings are "mostly contemporaneous", and its timeline chart spans 2000–2006 and 2013.
  - *Deadpool*, *Deadpool 2*, *The New Mutants* and *Logan* are **disputed**. The chart places them (2016, 2018, 2020, 2029), but the article says continuity "is not uniform": Jackman calls *Logan* an alternate timeline, and *The New Mutants* "bears no obvious relationship".
  - *Origins* and *First Class* are on the *original* branch. They are shared history before the 1973 divergence, and the app should show them as common to both branches.
  - Fox's *Legion* and *The Gifted* were later added to this continuity. Fox's Fantastic Four is still not in (see section 7).
- **SSU, Raimi and Webb Spider-Man** are `ordered-only`. Sources give no in-universe years, so `order_index` follows release order (sequels) and `precision` is `relative`. Connections to the MCU are links only:
  - *No Way Home* is linked to Raimi, Webb and *Let There Be Carnage*.
  - SSU release dates come from the SSU page table. Raimi and Webb dates come from Wikidata (US date).
- **X-Men: The Animated Series / X-Men '97** (`x-men-animated`) is `ordered-only`.
  - TAS is split into **seasons 1–5** (13, 13, 19, 21 and 10 episodes) from the `{{Series overview}}` on *List of X-Men: The Animated Series episodes* (decision R-9). Season 3's and season 4's air dates overlap, as Wikipedia lists them. The old combined id `x-men-the-animated-series-s1-5` is in `data/marvel/aliases.json`, so watched progress migrates.
  - X-Men '97 S1–S2 come from its Series overview.

### 7. Excluded or out of scope (kept visible in the drift report via `data/drift-ignore.json`)

| Item | Reason |
|---|---|
| *Armor Wars* | "In development", no date. Titles are added once they are dated or in production. |
| Untitled Nova film, *Shang-Chi* sequel, other "Future" items | Same rule. |
| Spider-Verse films (now their own universe), Fox *Fantastic Four*, Fox *Fantastic Four*, *Blade*, *Ghost Rider* (2007), *Hulk* (2003), *Daredevil* (2003), *Elektra*, *Punisher* films | Out of scope (Stage 0 decision 2). Can be added later as `standalone-collection` continuities. |
| LEGO Marvel specials, *Spidey and His Amazing Friends*, *Marvel Studios: Assembled*, other documentaries | Not narrative MCU content. Not reviewed in detail. |

### 8. Upcoming titles (status as of 2026-11-26)

None of these are placed on the calendar ("Not yet placed (unreleased)", `disputed`). Status is `upcoming` whenever a date exists; Wikipedia's production status is shown for information.

| Unit | Release | Wikipedia status / note |
|---|---|---|
| *Avengers: Doomsday* | 2026-12-18 (US; premiere 2026-12-14) | Post-production |
| *Your Friendly Neighborhood Spider-Man* S2 | 2027-01-13 | |
| *Daredevil: Born Again* S3 | 2027-03 (month only) | |
| *Avengers: Secret Wars* | 2027-12-17 | Pre-production |
| *Your Friendly Neighborhood Spider-Man* S3 | 2028 (year only) | In production. Wikipedia tags the date **"better source needed"**. |
| *Zodiac* S1 | 2028 (year only) | Pre-production |
| Untitled X-Men film | 2028-05-05 | Pre-production. No Wikidata item found. |
| *Ghost Rider* | 2028-07-28 | |
| *Marvel Zombies: The Fist of Khonshu* | 2028-10 | Listed in Wikipedia's Series overview as "season 3" (2 episodes). Modelled as a named unit. |
| *Black Panther III* | 2028-12-15 | In development. No Wikidata item found. |
| *Your Friendly Neighborhood Spider-Man* S4 | 2029 (year only) | Wikipedia tags the date **"better source needed"**. |
| *Marvel Zombies: The Last Guardian* | 2029-10 | "Season 4" (2 episodes). |

*Spider-Man: Brand New Day* is **released**: US 2026-07-31; its infobox gives a 2026-07-27 premiere. *VisionQuest* is **released** (2026-10-13 to 2026-11-10).

### 9. What could not be verified

- **Fandom (MCU wiki)** is used **only** for the 14 adjacent-tier ABC/Hulu/Freeform seasons (see §5), and always as `inferred` or `disputed`. Every Marvel Studios and Netflix placement comes from Wikipedia.
- ***An Official Timeline*** was read only as transcribed on Wikipedia, not from the book itself. The same goes for the Disney+ order (Wikipedia cites Marvel.com, 2026-10-22).
- **TMDB.** No API key, so TMDB was never called. The `tmdb` ids are Wikidata's P4947/P4983 values and were not cross-checked.
- **Wikidata gaps.** There is no QID for the Untitled X-Men film, *Black Panther III* or *Zodiac*. Runtimes are filled for films, One-Shots and specials only. Wikidata's series runtimes are per episode and inconsistent, so `runtime_min` is `null` for series and `episode_count` is given instead.
- **X-Men (2000).** Wikidata lists odd US dates (2000-11-21, 2009-04-21; home-media rows). The Wikipedia table (2000-07-14) is used.
- **Release dates for the One-Shots** are digital-release dates from the One-Shots table. Physical releases came weeks later.

### 10. Maintenance

- `npm run verify`: schema, duplicates, referential integrity, in-universe rules, release/status consistency, drift against the cached sources, and the reference-image diff.
- `npm run verify -- --refetch`: re-downloads every source, rebuilds the candidates, and reports:
  - new titles and seasons;
  - moved release dates;
  - diagram moves;
  - Disney+ order changes;
  - statuses made stale by today's date;
  - source revision changes against `data/sources/curated-revisions.json`.
- Accepted, documented exceptions live in `data/drift-ignore.json`. Each has a reason.

### 11. Series added after Checkpoint 2 (user request: "each and every TV series")

Added by `scripts/migrations/2026-11-26-add-remaining-marvel-series.ts`. Release data comes from each Wikipedia article's season table, or from its infobox where there is no table. Continuity groupings are used only where Wikipedia states them:

| Series | Continuity / tier | Basis |
|---|---|---|
| *Agents of S.H.I.E.L.D.: Slingshot* (ABC.com, 2016) | MCU, adjacent, no year | "set in the Marvel Cinematic Universe … a supplement to Agents of S.H.I.E.L.D." Placed beside AoS S4. |
| *Legion* S1–3 (FX) | Fox X-Men, adjacent, unplaced | Hawley: the character's "subjective reality"; no placement given. |
| *The Gifted* S1–2 (Fox) | Fox X-Men, new branch "The Gifted (alternate timeline)" | "set in an alternate timeline to the X-Men film series where the X-Men have disappeared." |
| *Avengers Assemble*, *Guardians of the Galaxy* (TV), *Spider-Man* (2017) | New continuity `marvel-disney-xd` (order only) | Spider-Man (2017): "…which are set in the same continuity." GotG: "not a part of the Marvel Cinematic Universe." |
| *Marvel Anime*: Iron Man, Wolverine, X-Men, Blade | New continuity `marvel-anime` | "It will create an entire parallel universe for Marvel." Air dates from the four infoboxes. |
| *Spidey and His Amazing Friends*, *Iron Man and His Awesome Friends* | New continuity `spidey-friends` | "…as a spin-off of Spidey and His Amazing Friends". |
| *Ultimate Spider-Man*, *Hulk and the Agents of S.M.A.S.H.*, *EMH*, *Super Hero Squad*, *Iron Man: Armored Adventures*, *Wolverine and the X-Men*, *Moon Girl and Devil Dinosaur*, *M.O.D.O.K.*, *Hit-Monkey* | `marvel-animation-standalone` (each its own continuity) | No shared continuity stated in the fetched sources (decision D-12). |

**Studios:**
- These series are credited to the 2010–2019 Marvel Television division or to the Marvel Animation production company.
- The Marvel Animation company is a new registry entry, `marvel-animation-inc`. It is grouped with, but kept distinct from, the 2024 Marvel Studios "Marvel Animation" label. This is the same treatment as the two Marvel Televisions.

**Not added:** unaired pilots (*Marvel's Most Wanted*, *New Warriors*), and non-MCU animated features and specials (decision D-15).

---

## DC (Stage 3)

### 1. Summary

| | |
|---|---|
| Titles / units | 100 / 172 |
| Continuities | DCU 7 · DCEU 17 · Arrowverse 57 (incl. 9 crossover events) · Reeves 3 · Nolan 3 · Burton/Schumacher 4 · Joker 2 · Reeve-era Superman 6 · Smallville 10 · Gotham 5 · Titans 4 · Doom Patrol 4 · DCAU 24 · DCAMU 16 · Tomorrowverse 10 |
| In-universe confidence | stated 41 · inferred 120 · disputed 11 |
| Canon tier | core 168 · adjacent 4 (*Superman & Lois*) |
| Status (2026-11-26) | released 170 · upcoming 2 (*Man of Tomorrow* 2027-07-09, *The Batman: Part II* 2028-02-18) |

**Method:**
- `scripts/fetch` cached 39 DC Wikipedia pages (plus the Smallville and Gotham episode lists).
- `scripts/build/dc.ts` extracted the release tables: `{{Film overview}}`, `{{Series overview}}` (including split seasons such as "4A/4B"), the DCAMU first-cell table, and infoboxes.
- Wikidata supplied US release dates for films outside the overview tables.
- `scripts/bootstrap/dc.seed.ts` holds the curated decisions, and `scripts/bootstrap/dc.ts` writes `data/dc/`.
- In-universe research was done against Wikipedia (revision ids recorded in the research), with the Arrowverse Wiki and DC Database (Fandom) used only where Wikipedia is silent, and rated `inferred` at most. Every unit's note quotes its source.

**Unlike the MCU, DC has no single Wikipedia timeline diagram.** The DCEU and DCU pages each have a "Timeline" section, and everything else is assembled from article prose and categories.

### 2. Continuity decisions

- **DCU vs DCEU are separate continuities** (never merged).
  - **Peacemaker** is split into two titles (D-10): S1 → `dceu`, S2 → `dcu`, linked `continues`. The DCU page says "The majority of Peacemaker's first season is canon to the DCU, except for the cameo appearance of the DCEU Justice League".
  - **The Suicide Squad** stays DCEU (2021). Its note records Gunn's October 2026 statement that it is mostly DCU-canon but "would need to occur around 2023 or 2024".
  - **Blue Beetle** stays DCEU ("the final film in the DCEU timeline"). Its note records that the DCU only confirms the character.
- **DCEU branches:**
  - *Zack Snyder's Justice League* is on a "Snyder Cut (slightly alternate)" branch: Snyder said it "takes place in a slightly alternate universe".
  - *The Flash* (2023) stays on the main branch with a disputed note: it is set "in 2023 and 2013 of an alternative timeline".
- **Arrowverse Earths** are branches:

  | Branch | Notes |
  |---|---|
  | Earth-1 | main |
  | Earth-38 | Supergirl |
  | Jefferson's Earth | Black Lightning |
  | Earth-X | The Ray |
  | Earth-Prime | created at Crisis |
  | Earth-2 (post-Crisis) | Stargirl |
  | Earth adjacent to Earth-Prime | Superman & Lois, tier `adjacent` |

  - Earth-1, Earth-38 and Jefferson's Earth carry `merges_into: earth-prime` at December 2019. Source: *Crisis on Infinite Earths* (Arrowverse): they "were merged into Earth-Prime".
  - Seasons that switch Earth mid-season (Arrow S8 after E8, Flash S6 from E10, Supergirl S5 and Batwoman S1 after E9, Black Lightning S3 after E9) are kept on their pre-Crisis branch, with the switch in the unit note. Splitting them would need per-episode air dates.
- **Arrowverse crossover events** are watchable units of type `crossover-event`, with episode-level constituents (D-7): Flash vs. Arrow, Heroes Join Forces, Worlds Finest, Invasion!, Duet, Crisis on Earth-X, Elseworlds, Crisis on Infinite Earths, Armageddon. Crisis Part Five (a Legends special outside LoT S5 numbering) and the Black Lightning tie-in are mentioned in the note, not as constituents.
- **Titans and Doom Patrol are separate continuities.** Source: "Doom Patrol occupies a separate continuity from Titans". They are linked as `shares-characters`.
- **Reeve-era Superman** has two branches:
  - I → II → III → *Supergirl* (1984) → IV;
  - I → II → *Superman Returns*, which ignores "the events of Superman III, Supergirl, and Superman IV".
- **DCAMU and Tomorrowverse** are separate, order-only continuities. Tomorrowverse is "set after … Apokolips War, which ends the first story arc with a universal reset". Wikipedia gives no story order separate from release order. Category years exist for some DCAMU films but are not used.

### 3. Dating rules applied

- **Stated:** a sentence gives the year. Examples:
  - Wonder Woman 1918
  - Joker 1981
  - Shazam! "Christmas season of 2018"
  - Birds of Prey 2020
  - The Suicide Squad 2021
  - Superman "mid-2025"
  - Lanterns 2016/2026
  - The Penguin "November 2022"
  - Batman Beyond 2039
  - Arrow S1 2012, Flash S5 2018–19, Flash S8 2021–22, Flash S9 2023, LoT 2016–2020
- **Inferred:** year only from a "Films/Television series set in YYYY" category, from relative arithmetic, or from Fandom.
  - Arrowverse seasons without a stated year are "assumed contemporaneous with broadcast". The stated anchors all match broadcast years, which supports this.
  - Smallville S2–S9 are inferred the same way, between the S1 (2001) and finale (c. 2011) anchors.
- **Disputed:**
  - Zack Snyder's Justice League
  - Aquaman ("right after" vs "one year after")
  - Shazam! Fury of the Gods ("four years" vs "about two years")
  - The Flash (2023 vs categories)
  - Batwoman S1 (Fandom arithmetic gives 2018)
  - Superman & Lois (Earth retconned)
  - the two unreleased films
- **No year at all** (relative, ordered by sequel statements or release): Burton/Schumacher films, Superman I–II and Returns, Gotham, Titans, Doom Patrol, most of the DCAU, the DCAMU and the Tomorrowverse.

### 4. Not included (D-11)

- Lucifer, Swamp Thing (2019), Krypton, Pennyworth, Watchmen, Constantine (NBC; the research found it was retroactively folded into the Arrowverse via Matt Ryan's appearances), Teen Titans, Young Justice, Harley Quinn, the Lobo and Gotham Girls web shorts, and the standalone DC Universe Animated Original Movies.
- Upcoming DCU titles without a release date (*The Brave and the Bold*, *Swamp Thing*, Wonder Woman, Teen Titans, *Booster Gold*, …). *The People v. Gorilla Grodd* (2027) and *Mister Miracle* (2028) were not added because the overview row lacked an article link; this is a TODO.

### 5. Not verified

- Wikipedia revision ids for pages fetched only by the research agents (season articles, film articles) are recorded in the research but not cached in `data/sources/`. Their quotes were spot-checked where the page is cached: the DCEU, DCU, Joker and The Penguin quotes all matched.
- Gunn's October 2026 statements are very recent, and those pages may change. The weekly drift check will flag them.

---

## Godzilla & Kong (Stage 5)

60 titles, 61 units, 11 continuities, built with the generic pipeline (`scripts/bootstrap/godzilla-kong.*`).

- **Sources:** English Wikipedia, with revisions recorded in the research. Key pages are cached (Godzilla (franchise), Monsterverse, King Kong (franchise), and the main film articles). Wikidata supplies QIDs and runtimes. Wikizilla was not used.
- **Spot-check:** nine quotes were checked against the cached pages, and all matched (two differ only by link markup).

**Continuities**, each established by a quoted sentence:

| Continuity | What it contains |
|---|---|
| Monsterverse | Legendary's films and series |
| Toho Shōwa | "1954 … to 1975", plus *Zone Fighter*, which Toho places between *Megalon* and *Mechagodzilla* |
| Toho Heisei | "a direct sequel to the original 1954 film and ignores the subsequent events of the Shōwa series" |
| Kiryu duology | "the only films in the Millennium era to share continuity with each other" |
| TriStar 1998 + *Godzilla: The Series* + *GMK* | GMK "shares a standalone continuity with the 1998 American film" |
| Polygon anime trilogy | order only |
| *Minus One* / *Minus Zero* | "A sequel to Godzilla Minus One" |
| Standalone Godzilla titles | collection: Millennium anthology films, *Shin Godzilla* ("no ties to Legendary's MonsterVerse"), *Singular Point* ("no relation to Polygon's anime film trilogy"), the Hanna-Barbera series, *Godzilland*, *Godzilla Island*, *Chibi Godzilla* |
| King Kong 1933 line | 1933, *Son of Kong*, *Kong: The Animated Series* |
| King Kong 1976 line | 1976, *King Kong Lives* |
| Standalone King Kong titles | collection: 2005, *King Kong Escapes*, *The King Kong Show*, *The Mighty Kong*, *Kong: King of the Apes* |

- **Toho eras** are a grouping scheme (Shōwa / Heisei / Millennium / Reiwa), not continuities.
- **Release dates:** Toho titles use the Japanese release, with the US date (often a re-edited or retitled cut) in the release note. Hollywood titles use the US release.
- **In-universe years:**
  - **Stated:** e.g. Kong: Skull Island 1973, Godzilla (2014), Monarch (2015 and 2017), Megalon 1971, Biollante 1990, King Ghidorah 1992, GMK 2002, Shin Godzilla 2016, Singular Point 2030, Minus One 1945–47, Minus Zero 1949.
  - **Inferred:** where a year comes only from a "Films set in YYYY" category or from arithmetic.
  - **Relative:** many Shōwa films, the Kong lines.
  - **Disputed:** *Planet of the Monsters* ("20,000 years" vs a "2040s" category).
  - *Destroy All Monsters* is set in 1999, so it is later in-universe than the Shōwa films released after it. Seed order follows release; the year label shows the jump.
- **Not added:**
  - The US re-edits (*Godzilla, King of the Monsters!*, *Gigantis*, *Godzilla 1985*) are noted on their originals rather than added as separate titles (D-19).
  - Excluded: undated projects (the Lee Shaw spin-off, the Disney+ King Kong series), and titles without a Wikipedia article (*Godziban*, *Godziburst*, BKN's Kong direct-to-video sequels).
  - *Godzilla x Kong: Supernova* (2027-03-26) is upcoming and not placed.
- **Conflicts kept in notes:**
  - US date of *Gigantis* (1959-05-21 vs 06-02);
  - *Final Wars* US date;
  - *Kong: The Animated Series* air dates (franchise page vs series article).

---

## A Song of Ice and Fire / Game of Thrones (books pilot)

19 titles, 30 units, built with the generic pipeline (`scripts/bootstrap/asoiaf.*`).

- **Two continuities, never merged** (D-20):
  - `asoiaf-books`: novels, novellas, Fire & Blood, and two in-world histories.
  - `got-hbo`: Game of Thrones S1–8, House of the Dragon S1–4, A Knight of the Seven Kingdoms S1–2.
  - They are joined only by `adapts` links (e.g. GoT ↔ the five novels, HotD ↔ Fire & Blood / The Rogue Prince / The Princess and the Queen, AKOTSK ↔ The Hedge Knight / The Sworn Sword).
  - No source uses the word "continuity". The basis for the split is Wikipedia: "only the novels count as canon", and the show "deviat[es] from the novels" and used original content from season 6.
- **Calendar:** in-world AC/BC, with no year 0 (D-21). 1 AC is Aegon's coronation, and the Conquest war is 2–1 BC (A Wiki of Ice and Fire). BC years are stored as negative numbers.
- **In-universe years:**
  - Books: from A Wiki of Ice and Fire (awoiaf.westeros.org), which cites the books but doesn't quote them, so every book year is **inferred**.
  - *The Mystery Knight* is **disputed** (212 AC on its own page vs the 211 AC Timeline row).
  - TV years are inferred from what each season adapts (e.g. GoT S1 adapts A Game of Thrones, which is mostly 298 AC). GoT S5–8 have no year: they are mostly original content.
  - HotD S1 years (101 → 129 AC) match the episode summaries to wiki dates; Wikipedia never prints the numbers.
- **Release dates:**
  - Books use the first publication anywhere. For example, A Clash of Kings uses the UK Voyager edition (1998-11-16), with the US date in the note.
  - A Feast for Crows is month-only (2005-10); the exact days appear only in a hidden wikitext comment.
  - Novellas use the date of the anthology that first printed them (platform "Print: in a multi-author anthology"). The Sworn Sword's publisher is not stated in the sources.
- **Unpublished:** The Winds of Winter and A Dream of Spring are `upcoming` with no date or placement. HotD S4 (expected 2028) and AKOTSK S2 (expected 2027) are upcoming with year-only dates.
- **Lore books:** The World of Ice & Fire and The Rise of the Dragon are type `reference` and tier `adjacent` (in-world histories, not narrative).
- **Not added:**
  - the 2015 collection *A Knight of the Seven Kingdoms* (it contains the three novellas, which are already listed);
  - the announced film *Aegon's Conquest* (no date).
- **Spot-check:** several quotes were checked against the cached pages, and all matched modulo link markup (e.g. "only the novels count as [[canon (fiction)|canon]]").

---

## The Wheel of Time (books universe B2)

19 titles, 21 units, built with the generic pipeline (`scripts/bootstrap/wheel-of-time.*`).

- **Continuities:**
  - `wot-books`: 14 novels, the prequel *New Spring*, and two companions (`reference`, tier adjacent).
  - `wot-amazon`: Prime Video series S1–3, "canceled … after three seasons" on 2025-05-23.
  - `wot-other`: *Winter Dragon* (2015), a non-canon rights-retention pilot.
  - Books and series are linked only by `adapts`. The show departing from the books is a judgement from reviews; no source says "separate continuity" (D-23).
- **Calendar:** in-world NE years (the "Farede calendar"), with no year 0 (inferred from the wiki's 1–1000 NE ranges; D-22).
- **In-universe years:**
  - **Wikipedia gives none.** All NE years come from the Wheel of Time Wiki (Fandom) Timeline "Main Sequence" (998 NE: books 1–2; 999 NE: books 3–6; 1000 NE: books 7–14), which has no inline citations, so every year is **inferred**.
  - *New Spring* is 978–979 NE (Wikipedia: "Twenty years before the beginning of the series").
  - TV seasons have no year (relative only).
- **Release dates:**
  - US first publication (Tor). *The Dragon Reborn* uses 1991-10-15 (infobox and series table); its lead says September 15.
  - The *New Spring* novella (anthology *Legends*, 1998-08-25) is noted on the novel rather than listed separately.
  - Page counts come from each novel's infobox. They disagree with the series table, and neither gives the edition.
- **Not added:**
  - short stories ("The Strike at Shayol Ghul", "River of Souls", the non-canon "A Fire Within the Ways"): no publication dates were extracted (TODO);
  - *Origins of The Wheel of Time* (2022);
  - announced films with no dates (*The White Tower*, *The Age of Legends*).

## Star Wars (Stage 6)

56 titles, 78 units, built with the generic pipeline (`scripts/bootstrap/star-wars.*`).

- **Continuities:**
  - `sw-canon`: Lucasfilm canon. Wikipedia (*Star Wars in other media*): after April 2014 "the only preexisting works to be considered canonical … would be the primary episodic films and the 2008 The Clone Wars film and TV series", plus everything made since.
  - `sw-legends`: the pre-2014 screen works Lucasfilm "renamed the Expanded Universe Star Wars Legends": the Holiday Special, the two Ewok TV films, *Droids*, *Ewoks*, and *Clone Wars* (2003).
  - `sw-visions` (standalone collection, tier adjacent): Wikipedia says its stories "were not required to adhere to the established Star Wars timeline".
  - `sw-lego` (standalone collection, tier adjacent): Wikipedia is silent on canon status; Wookieepedia tags these non-canon.
- **Calendar:** BBY/ABY (before/after the Battle of Yavin), stored as negative/positive years with a year 0 (the battle year, shown as "0 ABY").
- **Confidence (D-24):**
  - `stated`: the year is written in Wikipedia (*The Phantom Menace* 32 BBY, *Revenge of the Sith* 19 BBY, *Obi-Wan Kenobi* 9 BBY, *Andor* S1 5 BBY, *The Acolyte* 132 BBY), **or** Wookieepedia cites it to Lucasfilm's official reference books (*Star Wars: Timelines*, 2023; *Galactic Atlas*). The note on each unit names that chain.
  - `inferred`: Wookieepedia derives the year itself (*Bad Batch* S2–3, *Mandalorian* S3, *Ahsoka*, *Skeleton Crew*, the *Tales* anthologies, *Young Jedi Adventures*, every Legends year).
  - `disputed`: the Holiday Special (canon status ambiguous; Leland Chee via Wookieepedia "~1.5 ABY") and *Ewoks* (Wookieepedia 3.5–4 ABY vs Wikipedia "retroactively set before the original trilogy").
- **Order:** canon and Legends are ordered by start year, then by release. Within 1 BBY the seed sets an explicit story rank (Rebels S4 → *Rogue One* → *A New Hope*), because Wikipedia says *Rogue One* is "set directly before Episode IV". This uses a new optional `rank` in the generic seed kit. *The Clone Wars* S3 sorts before S2 because its episodes start in 22 BBY.
- **Unplaced:** *Ahsoka* S2 (2027-01-20), *Maul – Shadow Lord* S2 (2027), and *Starfighter* (2027-05-28; "set five years after … The Rise of Skywalker") stay unplaced until release, as for Marvel.
- **Not added:** the books, comics and games (D-18); *Forces of Destiny* is one relative entry because its shorts span eras; Rebels' pilot film and shorts are noted on S1.
- **Not verified:** Wookieepedia pages were read by a research agent and are cited, not cached. Episode counts for Rebels S4 conflict (16 vs 15).

## Additions after the combined decisions (2026-11-27)

- **Recommended MCU order for new viewers (D-14, R-25).** The guides consulted: Popverse (2026-04-06), SuperHeroHype (2026-06-15), JustWatch (2026-03-17), Screen Rant reporting the official Disney+ "Doomsday" list (2026-08-16), Rotten Tomatoes (2026-11-13), and Screen Rant's Doomsday guide (2026-05-03).
  - **Method:** release order as the backbone. A change of order needed support from at least two guides, and none had it (every reordering came from SuperHeroHype alone).
  - **Essentials:** a unit is an essential when at least two of the five selective guides recommend it; the other 81 are optional. SuperHeroHype lists nearly everything, so it is recorded but not counted.
  - **Left out:** unreleased titles, and the Fox X-Men films that Disney+ recommends (they belong to another continuity).
  - **Could not be read:** IGN, Polygon, The Verge, Esquire and Reddit blocked automated fetching.
- **Word counts (D-31).** Wheel of Time (15) and ASOIAF 1–5 come from Wikipedia's book tables (pinned oldids), which cite Accelerated Reader BookFinder. *The Princess and the Queen* uses George R. R. Martin's "30,000 word novella", an approximate figure. Where another source differs, the unit note says so; the biggest gap is *The Shadow Rising* (341,730 vs The Wertzone's 386,000). The Dunk & Egg novellas, *Fire & Blood* and the companions have no reliable count and stay blank. Reading time in the UI assumes 250 words per minute.
- **Toho US re-edits (D-32).** Seven titles, type `re-edit`, in the collection `toho-us-versions` (tier adjacent), each linked to its original with `re-edit-of`.
  - The four "localized" re-edits come from the Godzilla (franchise) table. *Godzilla vs. the Thing* and *Ghidrah* are what Wikipedia calls "American versions" (lighter cuts). *Godzilla 2000* is the TriStar re-edit and dub.
  - US release dates: 1956, 1963 and 1964 are single-city premieres (noted). *Gigantis* is 1959-05-21, with 1959-06-02 also reported.
  - Dub-only US releases are not listed.
- **Marvel Specials (D-15, D-30).** 48 titles in `marvel-specials` (standalone collection), each tagged with an Origin from Wikipedia at pinned revisions: Marvel Animated Features, Marvel Knights motion comics (new type `motion-comic`), anime films, Heroes United, Hulk: Where Monsters Dwell, Marvel Super Hero Adventures, Marvel Rising, LEGO Marvel, and *Phineas and Ferb: Mission Marvel*.
  - 10 titles are dated to the year only (9 LEGO titles and *Frost Fight!*), so no day was invented.
  - *Marvel Rising: Heart of Iron* has two dates (2019-04-03 vs 03-31); the article's date is used.
  - For the YouTube specials, the public release date is used rather than the convention premiere.
- **Calendar notes (D-21, D-22).** Every era calendar now says in the Key how its years count and whether it has a year 0.
- **DC deferred titles (D-11).** These had been held back only to keep the first DC release small. They are now added from English Wikipedia (pinned revisions, no fan wikis): 15 series (one more, *Creature Commandos*, was already in), the standalone DC Universe Animated Original Movies, and their tie-in films and specials. That is 55 titles. Placement:
  - *Constantine* (NBC) is in the Arrowverse on Earth-1, just before *Arrow* S4. Source: Ryan's role "retroactively established Constantine as part of the same continuity". No in-universe year is given.
  - *Batman: Gotham Knight* sits between *Batman Begins* and *The Dark Knight*, because it is set "specifically between" them.
  - *Batman and Harley Quinn* and *Justice League vs. the Fatal Five* go in the DCAU as adjacent and unplaced, because their DCAU canon status is open. The only years for them come from Wikipedia categories, so they are not used.
  - *Pennyworth* has its own continuity, linked to *Gotham* (D-27). *Kite Man* shares *Harley Quinn*'s continuity ("serves as a spin-off").
  - Several small continuities group sequels: Superman/Batman (*Public Enemies*, *Apocalypse*), *Crisis on Two Earths* with *Doom*, and the Arkhamverse (disputed).
  - Everything else is its own continuity. One-off films go in `dc-animated-standalone`.
  - *Lucifer* and *Swamp Thing* stay separate. Like *Titans* and *Doom Patrol*, *Crisis on Infinite Earths* only gives them Earth numbers through cameos.
  - Years are set only where prose states them: *Watchmen* (2019) "in 2019", and the *Watchmen* film (1985).
- **Conflicting release dates.** The film article's date is used and the list article's date is noted: *Superman: Doomsday*, *Under the Red Hood*, *Emerald Knights*, *The Killing Joke*, and *Knightfall* Part 2. *Knightfall* Part 3 is "2027" only.
- **Ids.** Tie-in films and specials without their own article get ids built from their titles (e.g. `teen-titans-go-to-the-movies`).

## Star Trek (Stage 7)

28 titles and 69 units, built with the generic pipeline (`scripts/bootstrap/star-trek.*`). Wikipedia revision ids: "Timeline of Star Trek" 1383643145, "List of Star Trek television series" 1381814313, "List of Star Trek films" 1387901605, and each season or film article (the revids are in the research report).

- **Continuities**
  - `st-prime`: every series plus the 1979–2002 films and *Section 31*. Source: Discovery "would be set in the 'Prime Timeline' alongside the previous Star Trek series, rather than in the alternate 'Kelvin Timeline'".
  - `st-kelvin`: the 2009, 2013 and 2016 films. The Okudas named the timeline in official reference guides; it begins with Nero's attack on the USS Kelvin in 2233.
  - `st-other`: *Very Short Treks*, "five non-canon shorts".
- **Years (D-33)**
  - Most years come from the settings table in "Timeline of Star Trek". That table is tagged "more citations needed", but Wikipedia does state the years, so they are rated `stated`.
  - Where Wikipedia contradicts itself, the year is `disputed`:
    - *The Motion Picture*: 2271 (Okuda) or 2273 (Ayers). 2271 is used.
    - *Discovery* S2: 2257–2258 or 2258–2259.
    - *Strange New Worlds* S2: 2259, but Memory Alpha dates the finale to 2261.
    - *Section 31*: 2324 or 2257. The film article says "early 24th century", so 2324 is used.
    - *Picard* S2: 2401 or 2400.
  - Memory Alpha years (from on-screen stardates) are `inferred`: *Lower Decks* S2–S5 and *Prodigy* S2. The *Lower Decks* S5 dating is weak.
  - TNG seasons follow Okuda's rule that each season is one year (2364–2370). DS9 (2369–2375) and Voyager (2371–2378) are dated the same way.
- **Order:** within the Prime timeline, units sort by start year, then by release date. *Discovery* S3–S5 sit in the 32nd century (3188–3191), after *Picard*, because "they travel to the 32nd century, which is the setting for subsequent seasons".
- **Short Treks** episodes are set in many eras (2232 to the 43rd century), so both seasons are relative entries with the episode years in the note.
- **Release-date conflicts:**
  - TOS premiere: 1966-09-08, or 09-06 per the series infobox.
  - DS9 finale: 1999-05-31 or 06-02.
  - *Starfleet Academy* premiere: 01-15 or 01-16.
  - *Into Darkness*: 2013-05-17, or 05-15 per the infobox.
- **Not added:**
  - "The Cage" (unaired pilot): no release date was captured.
  - *Star Trek: Scouts*: no Wikipedia article and no setting.
  - The untitled live-action comedy.
  - The cancelled *Star Trek 4*.
- **Upcoming:** *Strange New Worlds* S5 (TBA) and *Starfleet Academy* S2 (March 2027) stay unplaced until release.
- **Official viewing order (D-34):** StarTrek.com publishes a series-level "Viewing Order Guide" (2026-07-20). It was read only through a summarising fetch, so it has not been added as an official order yet.

## Cast & crew (D-29)

- **Source:** Wikidata (CC0), looked up by each title's English Wikipedia article. The properties used are author (P50), cast (P161, with character role P453 or P4633), director (P57), screenwriter (P58), producer (P162), executive producer (P1431), composer (P86) and creator (P170).
- **What is stored:** the first 10 cast members in Wikidata's statement order, which is usually billing order but not guaranteed, and up to 8 people per crew role.
- **What is left out:**
  - people with no English label;
  - titles whose article is shared with other titles (list pages such as the LEGO or Tales anthologies), since the article does not describe any one of them.
- **Credits are per title, not per season.** Wikidata rarely has season-level items.
- **Coverage on 2026-11-27:** 408 of 523 titles.
- **Refresh:** `npm run credits`.

## Combined decisions, round 2 (2026-11-27)

- **Marvel Disney XD shows (D-12).** There are two continuities:
  - `marvel-xd-2012`: *Ultimate Spider-Man*, *Hulk and the Agents of S.M.A.S.H.*, and *Avengers Assemble* S1–4.
  - `marvel-disney-xd`: *Guardians of the Galaxy* (2015), *Spider-Man* (2017), and *Avengers: Black Panther's Quest*.
  - Sources: Wikipedia's "Marvel Animation" ("would be a part of the same fictional universe", Marvel, May 2013), and "Spider-Man (2017 TV series)" citing writer Harrison Wilcox (2020-07-13): "Ultimate Spider-Man, Agents of SMASH, and Seasons 1-4 of Avengers are all in the same continuity. Guardians, Marvel's Spider-Man, and Black Panther's Quest are all in another continuity."
  - That is a writer's tweet, not an official Marvel statement.
  - Season dates come from the episode-list articles. Old series-level ids are aliased to the new season ids.
  - *Black Panther's Quest* is its own title, linked to *Avengers Assemble*.
- **More DC titles (D-11).** 21 added:
  - 14 DC Showcase shorts, from the DC Showcase table in DCUAOM (rev 1388055290). *Kamandi* goes in the Tomorrowverse and *Constantine: The House of Mystery* in the DCAMU, right after *Apokolips War*; both are sourced. *Catwoman* and *Death in the Family* get links.
  - *Lobo* (2000) is standalone, since its DCAU status is "still disputed". *Gotham Girls* is in the DCAU ("It takes place in the DC Animated Universe").
  - *Mister Miracle* is in the DCU, unreleased, with only the year (2028).
  - *DC Super Hero Girls* (2015 and 2019), *Batman: Caped Crusader* and *My Adventures with Superman* each have their own continuity, since no source places them in one.
- **Cast & crew (D-29 answer).**
  - Cast is no longer capped: every Wikidata cast member is kept, with Wikidata character ids, so the same character can be matched across titles and universes.
  - Cameos (D-35): Wikidata has no cameo qualifier on these items (checked: only P453, P4633, P1545 and P1810 are used). `scripts/fetch/cameos.ts` keeps each Wikipedia sentence that mentions "cameo", along with its linked names. A cast credit is flagged as a cameo only if that person, or their character, is linked in one of those sentences. No new people are added this way.
- **Watch orders.** Each new recommended order comes with its guides, their dates, a written criteria text, and the guides supporting each entry (`unit_sources`).
  - Release order is the backbone; a change needs at least 2 guides to agree.
  - Exceptions: Star Wars (saga films first, agreed by 2 guides); Star Trek (grouped by crew, agreed by 2); MonsterVerse (*Monarch* S1 after *Godzilla* 2014, agreed by 2).
  - The MonsterVerse essentials rule (D-36) and HotD S3 (D-37) are judgement calls.
  - Official orders:
    - StarWars.com "Star Wars Movies and Series Viewing Guide": 28 chronological entries, verbatim.
    - StarTrek.com, published 2026-07-20: series-level order, verbatim. Each series is shown in full in that order.
  - Orders never mix continuities (D-38).
- **Word counts (D-31).**
  - Counts now carry `word_count_source` and are shown with a numbered citation.
  - *The Wheel of Time Companion*: about 350,000. This is a pre-publication figure from editor Harriet McDougal, reported by The Wertzone (Worldcon 2014).
  - The Wheel of Time Wiki's books table (oldid 165374, uncited) gives different counts. These are noted on each book.
  - Not used: ReadingLength's "Guess" values (*Fire & Blood* 176,500; *The Hedge Knight* 42,000, comic edition) and a from-memory forum figure. No count was found for *The Sworn Sword*, *The Mystery Knight*, *The Rise of the Dragon*, *The Sons of the Dragon*, *The Rogue Prince* or *The World of Ice & Fire*.

## Rick Riordan (books universe B3)

40 titles and 42 units, built with the generic pipeline (`scripts/bootstrap/riordan.*`; the seed is generated from the 2026-11-27 research).

- **Continuities**
  - `riordanverse-books` is one shared continuity. Wikipedia says the Camp Half-Blood Chronicles, The Kane Chronicles and Magnus Chase are "the same fictional universe" (three articles agree). Each series is a **Series** grouping, filterable.
  - `percy-jackson-films`: the 2010 and 2013 films (20th Century Fox).
  - `percy-jackson-disney-plus`: the series, one book per season.
  - Screen and books are linked by `adapts` and never merged.
- **Calendar (D-40)**
  - Story order only. The Riordan Wiki: "Rick Riordan has stated that there is no specific year or timeline that the series takes place as book time is not tied to real time."
  - Order follows the wiki's Timeline page (revid 677864). For example, the Camp Half-Blood books fall between The Lightning Thief and The Sea of Monsters, and the Senior Year books between Heroes of Olympus and Trials of Apollo.
  - The wiki's "de facto" years (Important Dates, revid 680547: 2006–2011) appear in labels as "(fan-dated)" and are rated inferred. The Ship of the Dead is disputed, because the wiki notes its Ramadan scene implies 2014–2017.
- **Release dates**
  - US first publication, from each novel's infobox or lead.
  - Conflicts: The Lightning Thief is July 1, 2005, not the series infobox's June 28 (the audiobook date). The Throne of Fire is May 3, 2011, not the infobox's May 9. Chalice of the Gods is September 26, 2023, not September 23.
  - The Wild Zone (2026-09-29) lists Random House as its publisher. The Rite of Aphrodite (2027-03-30) is upcoming and has no article of its own.
- **Disney+ series**
  - Seasons 1 and 2, plus season 3, which started 2026-11-20 and finishes 2026-12-11.
  - Season 3 adapts The Titan's Curse.
- **Characters:** series protagonists only, from each series' Wikipedia premise.
- **Not added (D-41)**
  - Demigods of Olympus, an interactive ebook with no place on the wiki Timeline.
  - The graphic novels, The Ultimate Guide (not by Riordan), the musical and the video game.
  - Unannounced books, such as Senior Year 3 and Camp Half-Blood 3–4.

## Middle-earth (Tolkien)

25 titles and 38 units, built with the generic pipeline (`scripts/bootstrap/middle-earth.*`, generated from the 2026-11-27 research). Years come from Wikipedia, plus LOTR Fandom for inferred years. Tolkien Gateway was behind a Cloudflare challenge and could not be used.

- **Continuities (never merged).** One per production:
  - `me-legendarium` (the books);
  - `me-jackson`: Jackson's six films, *The War of the Rohirrim* ("connected to the film trilogy's continuity") and *The Hunt for Gollum* ("set between" the two trilogies; unreleased, 2027-12-17);
  - `me-rings-of-power`;
  - `me-rankin-bass`: the 1980 *Return of the King* "is a sequel to The Hobbit (1977)", not to Bakshi's film;
  - `me-bakshi`;
  - `me-khraniteli`;
  - `me-hobitit`.
- **Calendar (D-42).** A new `ages` calendar type:
  - Ages: F.A. (590 years), S.A. (3,441), T.A. (3,021), then the Fourth Age. Lengths are from Wikipedia's "History of Arda" ("S.A. 3442 became T.A. 1").
  - Storage: one running year count, so entries sort.
  - Display: always "T.A. 2941" and so on.
  - The Fourth Age starts after T.A. 3021. Gondor reckoned it from 25 March 3021.
- **Years.**
  - *The Hobbit* is T.A. 2941 (stated).
  - The Lord of the Rings volumes and the Silmarillion-derived books come from LOTR Fandom (inferred).
  - Screen adaptations take the book years (inferred), because none states a year on screen.
  - Jackson's *Return of the King* is disputed: its epilogue says "Four years later", but in the book Frodo leaves in 3021.
  - *The Rings of Power* is the Second Age only, no years. Wikipedia: the time is "condensed".
  - *The Silmarillion*, *Unfinished Tales* and *The History of Middle-earth* span the Ages, so they are relative.
- **`adapts` links.** *The Rings of Power*, *War of the Rohirrim* and *Hunt for Gollum* draw on the appendices, which are not a title of their own, so their links point to *The Return of the King* or *The Fellowship of the Ring*. These links are approximate.
- **Not added (D-43).**
  - The BBC radio dramas (1955–56, 1968 *The Hobbit*, 1981). There is no radio medium yet. The 1968 date is also disputed: the article says 1968, but its body says "autumn of 1969".
  - Release dates still missing: US dates for *The Hobbit* ("early in 1938"), *The Silmarillion*, *Unfinished Tales* and *The Fall of Númenor*; *Unfinished Tales* has only a year.

## James Bond and Fast & Furious

Both are built with the generic pipeline from the 2026-11-27 research. Every title has its Wikipedia revid in that research.

- **James Bond:** 49 titles and 56 units.
  - **Continuities:**
    - `bond-eon-classic`: 1962–2002. Wikipedia calls Casino Royale (2006) "the first Bond film not to be part of the franchise's original loose continuity". A "Bond actor" grouping (Connery to Brosnan) is filterable.
    - `bond-eon-craig`: the reboot.
    - Three single-title non-Eon productions: Climax! (1954), Casino Royale (1967) and Never Say Never Again.
    - `bond-fleming`: the novels, with collections split into one unit per story. The period-set continuation novels sit in the adjacent tier.
    - `bond-gardner-benson`: so far only Licence Renewed.
    - `bond-deaver`: Carte Blanche.
  - **Years:**
    - Films: years come only from "Films set in …" categories, so they are inferred. The rest are relative and anchored between their neighbours in story order.
    - Fleming books: "Fleming did not date the events". Years are from the Griswold and Chancellor chronologies as Wikipedia reports them. Where the two disagree, the year is marked disputed.
  - **The Bond novel *Solo*** has the id `solo-novel`, because ids are shared across universes.
- **Fast & Furious:** 15 titles and 20 units.
  - **`ff-main`** holds the story order: The Fast and the Furious, Turbo-Charged Prelude, 2 Fast 2 Furious, Los Bandoleros, Fast & Furious, Fast Five, 6, Tokyo Drift ("set between Fast & Furious 6 (2013) and Furious 7 (2015)"), 7, Fate, Hobbs & Shaw, F9, Fast X, then Fast Forever (unreleased, 2028-03-17).
  - **Years** come from the F&F wiki Timeline and categories, so they are inferred.
  - **The first film is disputed:** it is 2001 by release, but the "five years after" statements imply about 2004.
  - **Hobbs & Shaw vs F9:** both are "two years after" Fate, so release order decides between them.
  - **Spy Racers** is separate (D-44): no source places it in the film timeline.

## Cameos from fan wikis (D-35 answer)

The research checked these wikis: Marvel Database, MCU Wiki, DC Database, DCEU Wiki, Wookieepedia, Memory Alpha, Gojipedia, GoT Wiki and WoT Wiki.

- **Only three have an explicit cameo marker:** Marvel Database and DC Database (`{{Cameo}}` on Appearances entries) and Gojipedia (informal "(Cameo)").
- **The others use "cameo" only in prose or trivia.** They mark *uncredited* roles instead, which is not the same thing. Their prose mentions are not used automatically (too many false hits: cameos in other works, cut or planned cameos).
- **Kept:** `data/sources/fandom/cameos.json` holds 183 explicit markers, each pinned to the page revision. Organisations and speculative entries are dropped.
- **Matching:** `apply-credits` flags the cast credit playing the marked character. A marked character with no cast entry is still listed as a cameo, "actor not listed" (cameos count as characters).
- **Citations:** every cameo shows its source as a link. `[Wikipedia]` points to the article revision; `[marvel fan wiki]` and the like point to the fan-wiki page revision.
- **Totals on 2026-11-27:** 324 cameos, 241 via Wikipedia and 83 via fan wikis.
- **Not covered:** TV cameos are recorded on episode pages, which were not fetched.

## DC: classic and one-off titles (2026-11-27)

130 titles were added by `scripts/migrations/2026-11-27-dc-classic-titles.ts`, which brings DC to 307 titles in about 90 continuities. Gaps were found by checking every entry in "List of films based on DC Comics publications" (rev 1387967845) and "List of television series based on DC Comics publications" (rev 1378836384) against the dataset, then reading each article.

- **What was added:**
  - **Serials:** all 10 (Captain Marvel, Spy Smasher, Batman 1943/1949, Superman 1948/1950 and others).
  - **Live action, 1950s–2000s:** Superman and the Mole Men with Adventures of Superman; Batman '66 (series and film); Wonder Woman (1975–79); Shazam! and Isis; Swamp Thing (films and series); Superboy; The Flash (1990); Lois & Clark; Human Target (1992 and 2010); Birds of Prey (2002); Steel, Catwoman, Constantine (2005), Jonah Hex and Green Lantern; Powerless, Naomi and Gotham Knights.
  - **Animation:** the 17 Fleischer/Famous Superman shorts (one title, each short dated); the Filmation shows; all 7 Super Friends series; The Batman (2004); Krypto; Legion of Super Heroes; Green Lantern: TAS; Batwheels and later shows; Lego DC films; Batman Ninja; and others.
  - **DC imprint adaptations (D-47):** e.g. V for Vendetta, Stardust, The Sandman, Preacher, Sweet Tooth.
- **Continuities:**
  - Groupings with a source quote: Reeves Superman (Mole Men "subsequently edited into a two-part storyline"); Batman '66 (the film "takes place between the first and second seasons"); Super Friends (all 7 "considered … one continuous canon"); the serial pairs; Swamp Thing films; Batman Ninja; Batman Unlimited; Red; The Sandman with Dead Boy Detectives.
  - Inferred groupings (D-46): Filmation 1960s, Lego DC films.
  - Disputed, kept in the adjacent tier (D-48): the Batman '66 animated films, Swamp Thing (1990) as a continuation of the films, and the Aquaman (2006) pilot.
  - Linked, never merged: The Flash (1990) to the Arrowverse (Earth-90); Green Lantern: TAS to Young Justice ("canon 'adjacent'"); Aquaman: King of Atlantis to Aquaman (2018); Krypto Saves the Day! to Superman (2025); the Aquaman pilot to Smallville.
  - Everything else goes in "DC live action (standalone)" or "DC animation (other standalone)".
- **Dates:** US release or first air dates from infoboxes and series overviews.
  - Stamp Day for Superman has the year only (1954); Mole Men has the month only (1951-11).
  - For Super Friends, the dates are from its episode-list overview (the infobox's last date counts reruns).
- **Name clash:** the 1973 and 1980 "Super Friends" series use Wikipedia's disambiguated titles.
- **Excluded:** the cancelled Batgirl film, six rerun or package shows, and a toy line. Not researched: motion comics, small web series, unaired pilots and unscripted shows.

## Terminator, Halloween, Wizarding World (2026-11-27)

Generated with the generic research-to-seed generator. Revids are in the research files; the per-title source URLs are in the data.

- **Terminator (9 titles).**
  - **`terminator-main` is one continuity built from Wikipedia's "story chronology" table.** The trunk is The Terminator (1984, future war 2029), T2 (1995), T3 (2003) and Salvation (2018). Three branches leave after T2 (1995):
    - The Sarah Connor Chronicles ("disregarding the events of Terminator 3");
    - Dark Fate ("ignoring the events of T3, Salvation and Genisys");
    - T2-3D ("a mini-sequel to T2").
  - **Genisys (D-52)** is its own continuity. T2's events "are disregarded", and Wikipedia calls it a reboot, though a Skydance executive said "nor is it exactly a reboot".
  - **Terminator Zero (D-53)** is its own continuity ("an alternate 1997 Japan"), even though its showrunner "treats all of the prior films as canon".
  - **Date conflicts:**
    - The Sarah Connor Chronicles moves T2 to 1997 and the future war to 2027.
    - Judgment Day differs by branch (1997, 2003, 2011, 2017, early 2020s).
    - The Sarah Connor Chronicles S2 and T2-3D have no stated year.
- **Halloween (13 titles).** `halloween-myers`:
  - **Main line:** 1978, II (same night), 4 (1988), 5 (1989), 6 (1995).
  - **H20 branch:** H20 (1998) and Resurrection (2002). It "ignor[es] the Thorn Trilogy"; fans still debate this (D-54).
  - **2018 branch:** 2018, Kills and Ends (2022). It is a "direct sequel … ignoring the events of all previous films".
  - **Separate continuities:** Season of the Witch (1982) and Rob Zombie's films (2007, and II set in 2008).
  - **Disputed:** Halloween II (2009). Its plot says "Fifteen years later", but the 2007 film says "seventeen years later".
  - **Names:** the 1978, 2007 and 2018 films use Wikipedia's disambiguated titles.
- **Wizarding World (28 titles).**
  - **`wizarding-world-books`:** the 7 novels (UK Bloomsbury first editions; US Scholastic dates in the notes), the companion books, the 2016 e-books, and Cursed Child. Rowling: the play "should be considered canon". The play's first performance was 2016-06-07 and its official opening 2016-07-30. The script book is in the adjacent tier.
  - **`wizarding-world-films`:** the 8 Harry Potter films plus Fantastic Beasts ("the Wizarding World shared universe").
  - **`hbo-harry-potter`:** "a reboot". Season 1 is due 2026-12-25; season 2 has no date.
  - **Years:** stated in prose for Philosopher's Stone and Chamber of Secrets (1991–93), the films' years, Fantastic Beasts (1926, 1927) and Cursed Child (2017). The rest come from Wikipedia categories and the Harry Potter Wiki (inferred).
  - **Epilogues:** main-story years only; the 2017 epilogues are in the notes (D-55).
  - **Conflict:** Cursed Child's Broadway opening date (22 vs 21 April 2018); 22 April is used.

## Audio, stage and Riordan extras (2026-11-27)

`scripts/migrations/2026-11-27-audio-stage-riordan-extras.ts` adds these. Every production is its own continuity, linked with `adapts` or `shares-characters`. Sources are Wikipedia and the Riordan Wiki at pinned revisions.

- **Audio:**
  - Middle-earth: BBC *The Lord of the Rings* 1955–56 and 1981; *The Hobbit* 1968 (disputed against autumn 1969).
  - Star Wars: the NPR/KUSC radio dramas, 1981 and 1983, plus HighBridge in 1996 (`sw-radio`; called canon in 1994, Legends since 2014).
  - Marvel: *Wolverine* (Stitcher), *Marvels* (late 2019), *Wastelanders*.
  - DC: *Batman Unburied*, *Harley Quinn and The Joker: Sound Mind*, *The Sandman* (Audible).
  - Star Trek: *Khan*, which goes in `st-prime` at 2267–2285 (inferred), between "Space Seed" and *The Wrath of Khan*.
  - James Bond: BBC Radio 4's Toby Stephens adaptations (2008–2020), plus two other radio plays.
- **Stage:**
  - The Lord of the Rings musical: Toronto 2006, London 2007.
  - Spider-Man: Turn Off the Dark: first preview 2010-11-28, opened 2011-06-14.
  - Batman Live (2011).
  - Marvel Universe Live! (2014, 2017).
  - The Lightning Thief musical: Off-Broadway 2014/2017, Broadway 2019, London 2024–25.
- **Riordan (R-46, include all):**
  - 13 graphic novels, in `riordan-graphic-novels`, linked to each book. The Red Pyramid graphic novel is 2012-10-02, not Wikipedia's apparent copy error.
  - The Ultimate Guide and the Kane Chronicles Survival Guide, in the adjacent tier.
  - Demigods of Olympus, as its own continuity: a reader-created hero.
  - Singer of Apollo.
  - The Lightning Thief DS game, now that games are a medium.
  - The Demigod Files and The Demigod Diaries are split into one unit per story. Each is placed by the Riordan Wiki Timeline (inferred or disputed), and the old ids are aliased.

## Gundam and watch orders, batch 2 (2026-11-27)

- **Gundam (40 titles, 13 continuities).** Each calendar is its own continuity: U.C., the GQuuuuuuX alternate U.C., F.C., A.C., A.W., C.C., C.E., AD (Gundam 00), A.G., P.D., R.C., A.S., and the Build series (story order only).
  - Era calendars can now put the label before the year and zero-pad it ("U.C. 0079").
  - Years come from article prose. Where prose is silent, they come from the "Timeline and year" table in Wikipedia's Gundam franchise article.
  - Release dates are US where Wikipedia gives a full day, otherwise the Japanese premiere (the note says which).
  - Not included: SD Gundam, Twilight Axis, Silver Phantom, the 2027 titles, and the compilation films.
- **More watch orders (D-56, D-57).** Arrowverse, Riordan (reading order), Middle-earth films and books, Bond classic and Craig, Fast & Furious, and The Wheel of Time.
  - Same method as before: collated guides, essential/optional, and per-entry guide support.
  - Orders now expand split units through `aliases.json`. The Demigod Files and Diaries are listed story by story.

## Games, game franchises, Doctor Who, LEGO (2026-11-27)

- **Game franchises** (generic generator; Wikipedia, plus witcher.fandom for inferred years).
  - **GTA (17):** 2D, 3D and HD universes, which Wikipedia says are "considered to be separate continuities".
  - **Fallout (8):** one continuity. The Prime Video series "is canon within the Fallout continuity".
  - **The Last of Us (5):** games and the HBO show are separate. The show moved the dates from 2013/2033 to 2003/2023.
  - **The Witcher (20):** books, games and Netflix are separate continuities. Book years come from the fan wiki only (inferred).
  - **Halo (17):** core canon vs the TV series' "Silver Timeline".
  - **Assassin's Creed (23):** one continuity (the film is "set in the same universe"). BC years are stored as negative.
  - **Platforms:** one first-release platform per game; the others are in the note (D-50).
- **Games for existing universes** (`2026-11-27-games-existing-universes.ts`).
  - **Marvel:** Insomniac's Earth-1048 (Spider-Man 2018 → Miles Morales → Spider-Man 2, then Wolverine) plus standalone Marvel games.
  - **DC Arkham:** placed in `arkhamverse` by their stated offsets: Origins ("eight years before" Asylum), Cold, Cold Heart, Blackgate, Shadow, then Asylum, City, VR, Knight, Suicide Squad. Batman: Assault on Arkham goes before Asylum (D-59).
  - **DC, other:** Injustice, Telltale Batman and Gotham Knights each get their own continuity.
  - **Star Wars:** canon games inserted by BBY/ABY year (e.g. Fallen Order at 14 BBY); Legends games (KOTOR at 3956 BBY…) into Legends.
  - **Star Trek:** Online (2409) and Elite Force (2376) into Prime; Bridge Crew and the 2013 game into Kelvin.
  - **Godzilla & Kong:** Kong: Survivor Instinct into the MonsterVerse.
  - **Middle-earth:** Monolith's Shadow of Mordor/War get their own continuity, on the Ages calendar.
  - **Bond, F&F, Game of Thrones:** Bond and F&F games are collections; the Telltale Game of Thrones goes into `got-hbo`.
  - **LEGO licensed games:** in each universe's LEGO collection: Star Wars, DC, Marvel, Middle-earth, Wizarding World. Jurassic, Indiana Jones, Horizon and Fortnite aren't in the app yet.
  - **Skipped:** sports, party, brawler and mobile games, and retellings of films (D-49).
- **Doctor Who (25 titles, 95 units).**
  - **`whoniverse`:** the TV series and the BBC spin-offs, in story order by the Doctor's regenerations then broadcast, with spin-offs anchored by their crossovers (D-62). There is a "Doctor" grouping filter. Seasons 4 and 21 are split at the regeneration.
  - **Separate:** the Dalek films ("not intended to form part of the ongoing story-lines"); K9 (2009), "not a BBC production"; Big Finish audio as a collection.
- **LEGO (54 titles, 17 continuities).** The Lego Movie (with the Ninjago Movie and Unikitty!, inferred; D-61), Ninjago (with Dragons Rising, "set in the same continuity"), Bionicle G1/G2, Chima, Nexo Knights, Monkie Kid, Dreamzzz, Friends, Elves and more, plus original LEGO games.
  - The Lego Batman Movie stays in DC, linked to The Lego Movie.
  - The cancelled films are left out.
- **Ordered-only calendars (`2026-11-27-ordered-only-calendars.ts`).** Eighteen continuities had a gregorian calendar but no dated or anchored unit, so every title sat under "No confirmed placement". They now use the ordered-only calendar, so the existing story/season order (`order_index`) is shown. No dates were added.
  - **DC:** Lucifer, Young Justice, Teen Titans, the Arkham games and others.
  - **LEGO:** LEGO games.
  - **Wizarding World:** "other".
- **Watch-order wording (`2026-11-27-order-text-cleanup.ts`).** Research notes cited guides by 0-based index ("sources 0, 1 and 3") and used field names ("selective:true", "supported_by"). They now use `[n]` citations that match the numbered guide list, and the essentials rule is one plain-English statement. The MonsterVerse keeps its own rule, since only one guide gives a newcomer list. A unit test blocks the jargon from coming back.
- **Per-platform release dates for games (R-52; `scripts/fetch/game-releases.ts`, `2026-11-27-game-platform-releases.ts`).** Each game's first unit gets `platform_releases`: the earliest date on each platform, with the region it came out in first. Source: the English Wikipedia infobox `| released =` field at the revision recorded in `data/sources/game-releases.json` (the raw field is kept there for auditing). That permalink is added to the unit's sources, and the drawer cites it.
  - **How the field is read.** A date belongs to the platform header(s) above it (`'''PS4''', '''Xbox One'''`). Consecutive headers add up. A date's own qualifier, "(X360, PS3)", narrows it to those platforms. Partial dates ("November 1999") only count as earliest when the whole month or year is earlier than any full date.
  - **Not guessed.** A date with no platform header is used only when the infobox lists exactly one platform. Otherwise it is not recorded, even when the article clearly means "all platforms on the same day" (Halo Infinite, GTA VI: D-66). If such a date exists, dates under a later edition label ('''''Enhanced Edition''''') are dropped too, since the original release on that platform may have been earlier (The Witcher 2). A qualified date without a header ("September 15, 2008 (iOS)") is kept only when no unattributed date is earlier.
  - **Editions count.** Remasters and editions listed in the same infobox (GTA V on PS5, Witcher 3 on Switch 2) are the game's first release on that platform.
  - **Labels.** "PC" is Windows. "Mac OS" before OS X is Classic Mac OS. Oculus Quest is Meta Quest (same line, renamed). "Mobile" (2005, King Kong) is `mobile-phone`, not iOS/Android. Storefront headers (Steam) are ignored. New platforms were added to the registry.
  - **Announced dates.** Future dates in the infobox (e.g. Switch 2 ports in 2027) are recorded as written.
  - **`release.date` is not changed.** Where a platform date is earlier than the recorded first release, the migration only logs it (2026-11-27 run: Injustice and Injustice 2 on iOS, King Kong on phones, GoldenEye 007 in Japan, Laval's Journey in Europe, The Third Age on GameCube in Australia, Elite Force in Europe, The Force Unleashed on iOS).
  - **No data:** 44 games. Most give one date for several platforms (D-66). The two Arkham DLCs point at the series article, which has no infobox. The Percy Jackson game has no English Wikipedia article in the data.

## Film runtime, budget and box office (R-56, 2026-11-27)
`scripts/fetch/film-stats.ts` → `data/sources/film-stats.json` (keyed by unit id, with every source's raw values and a note for each judgement) → `scripts/migrations/2026-11-27-film-stats.ts` → `unit.runtime_min` and `unit.film_stats`.
- **Which films:** released units of types `film`, `animated-film` and `re-edit` (one-shots and TV specials are not films here). Titles split into parts (Batman: The Long Halloween, Crisis on Infinite Earths, The Dark Knight Returns, Watchmen 2024, Knightfall, Hathaway) get nothing: their Wikidata item and article describe the whole work, so no figure is pinned on one part. A Wikidata item or article shared by two films (a Toho original and its US re-edit, the Heroes United and Planet Hulk pages) is not used for either.
- **Sources and citations:** Wikidata first (P2047 duration, P2130 cost, P2142 box office), English Wikipedia infobox (`runtime`, `budget`, `gross`) as fallback. Every figure cites a permanent link with the revision: `wikidata.org/w/index.php?title=Q…&oldid=…` or `en.wikipedia.org/w/index.php?title=…&oldid=…`. Only the infobox lead is read, not cached as a page.
- **Runtime:** Wikidata when it gives one value (or a preferred one); when it lists several cuts (LOTR extended editions, Star Trek TV cuts) the infobox's first-stated runtime is used. An existing `runtime_min` is never overwritten: it is cited when any source states the same figure, otherwise the disagreement is logged by the migration and the value stays uncited.
- **Budget:** Wikidata's preferred statement, else its statements in one currency; several differing values are shown as their range (Venom $100–140 million, Godzilla Minus One $13–15 million). When the article states a range and Wikidata holds one end or a point inside it, the article's range is used, never collapsed (63 films, e.g. Godzilla x Kong $135–150 million, Avengers: Endgame $356–400 million). When Wikidata's currency disagrees with the article's (Casino Royale entered in ARS; Shin Godzilla), the article wins. Infobox conversions in brackets ("¥1 billion (US$9.5 million)") are not used; the first, original-currency figure is. A bare `$` in an infobox is read as USD and `¥` as JPY (all ¥ figures here are Toho/Sunrise films).
- **Box office:** prefer the worldwide gross: Wikidata with "valid in place: worldwide" (latest point in time) → infobox `gross` (worldwide by the template's convention unless the line says otherwise) → Wikidata's US figure (shown as domestic). Wikidata box-office statements with no place qualifier are not used (for direct-to-video DC animated films they are home-video sales). Infobox lines for distributor rentals (the Toho "Japan rentals" figures, Batman 1966), DVD sales and ticket admissions are not box office and are skipped. Scope is kept: `worldwide`, `domestic` (US or North America) or `other` (one market, e.g. "(Japan)", "(overseas)").
- **Not used:** figures below 1,000 in any currency (Wikidata's 7.386 USD for Wonder Woman 2009 is a unit slip). Small but real grosses from limited releases (a few thousand dollars) stay.
- **UI:** amounts are compact ("$2.8 billion", "$150–200 million"); the tooltip says the figure is not adjusted for inflation and gives the source's own figure or wording.

## TV viewership (R-56, 2026-11-27)
`scripts/fetch/tv-viewership.ts` reads English Wikipedia episode tables and writes `data/sources/tv-viewership.json` (keyed by unit id, with the revision id of every page used); `scripts/migrations/2026-11-27-tv-viewership.ts` copies it into `unit.viewership` and adds the cited pages to `unit.source_urls`. Coverage: **236 units in 64 series, 4,267 episode figures** (254 episode rows have no figure). Season averages: 76 stated, 148 computed, 12 without one.
- **Where figures come from.** The viewers column of `{{Episode table}}` in the season article (found through `{{Main}}`, a `{{:transclusion}}` or a `{{Series overview}}` link), otherwise the season's section of "List of … episodes" or the main article. `measure` is the column heading as Wikipedia prints it (built the way Module:Episode table builds it: `country` + "viewers" + `viewers_type`, or a custom `viewersT`). Mostly "U.S. viewers (millions)"; Doctor Who and Torchwood are "UK viewers (millions)"; a few use "Viewers (millions)" with no country, "K9–14 viewers (in millions)" (kids' demographic) or "U.S. households (in millions)". Columns not counted in millions (e.g. "K6–11 rating/share") are ignored.
- **N/A, TBD, blank or anything that is not a plain number** is stored as null, never 0, and shown as "not available".
- **Season average.** `stated` only when the `{{Series overview}}` has a column whose heading says average + viewers + millions (e.g. "Average viewers (in millions)", "Avg. viewers (millions)"); the heading is quoted in the note. Otherwise `computed`: the mean of the episode figures, rounded to 2 decimals, and only if at least half the episodes have a figure (the note says how many). Smallville season 9's episode rows did not match the data's episode count, so it keeps only its stated average, with no episode list.
- **Mapping and checks.** A unit takes the season with its `season` number. The rows must equal the unit's `episode_count` (rows with no number in the season, such as a Christmas special inside a Doctor Who series table, are dropped when that makes the count match), and the first row's air date must be within 10 days of the unit's release date; otherwise nothing is recorded. Where the gap is 1–10 days the note says so: Deep Space Nine seasons 2–4, 6, 7 (1–2 days, syndication), Enterprise season 4 (2 days), **Enterprise season 3 (Wikipedia's table: September 17, 2003; our release date: September 10, 2003 — not resolved)** and Legends of Tomorrow season 5 (its table starts with the "Crisis on Infinite Earths" Part Five crossover episode, a week before the season's own premiere).
- **Split seasons.** Doctor Who (1963) seasons 4 and 21 are two units each; they take consecutive slices of the season table by `episode_count` (8 + 35 and 20 + 4), checked against the table's total. Classic Doctor Who rows are serials with numbered parts (`NumParts`); each part is one episode, titled "Serial: part title".
- **Two-part rows** with one figure (e.g. the Smallville finale) give that figure to both parts (D-69).
- **Not mapped:** units with no season number in multi-unit series (Doctor Who specials, D-68; LEGO specials and pilots); titles sharing one Wikipedia article (Marvel Anime, Lego Star Wars, Lego Friends) except where the units have season numbers.
- **Series with figures:** House of the Dragon, A Knight of the Seven Kingdoms, Game of Thrones, Lanterns, The Penguin, Smallville, Gotham, Arrow, The Flash (2014), Supergirl, Legends of Tomorrow, Black Lightning, Batwoman, Stargirl, Superman & Lois, Static Shock, Justice League, Justice League Unlimited, Batman Beyond, Lucifer, Krypton, Watchmen, Constantine, Teen Titans, Teen Titans Go!, Young Justice, Beware the Batman, Justice League Action, My Adventures with Superman, The Flash (1990), Lois & Clark, Birds of Prey, Human Target (2010), Powerless, Naomi, Gotham Knights, The Batman (2004), iZombie, Preacher, Doctor Who (1963–1989), Doctor Who (2005–2025), Torchwood, The War Between the Land and the Sea, Unikitty!, Legends of Chima, Nexo Knights, Agents of S.H.I.E.L.D., Inhumans, Cloak & Dagger, Agent Carter, Legion, The Gifted, Avengers Assemble, Ultimate Spider-Man, Moon Girl and Devil Dinosaur, Star Trek: Enterprise, The Original Series, Deep Space Nine, Voyager, Star Wars: The Clone Wars, Star Wars Rebels, Star Wars Resistance, Terminator: The Sarah Connor Chronicles, The Last of Us. Many of these cover only some seasons (the cache's `skipped` list gives the reason per unit, e.g. a row-count mismatch or no viewers column).
- **Streaming-only series: no figures recorded** (Wikipedia gives no per-episode viewers, and no streaming metric was stored): all Disney+ Marvel and Star Wars series, Netflix Marvel series, X-Men '97, Hulu/Max/Prime/Apple/Paramount+ series (Peacemaker, Titans, Doom Patrol, Harley Quinn, Creature Commandos, The Sandman, The Rings of Power, Percy Jackson, Halo, Fallout, Monarch, The Wheel of Time, The Witcher, Star Trek: Discovery, Picard, Strange New Worlds, Lower Decks, Prodigy and the others with a streaming platform). 109 released series in all.
- **Broadcast or cable series without usable figures** (no viewers column, or rows that did not match the data): e.g. Batman: The Animated Series, X-Men: The Animated Series, Star Trek: The Next Generation, all Gundam and Godzilla TV series, The Sarah Jane Adventures, Class, K9, 1960s–80s Super Friends-era cartoons, Ninjago, Lego Monkie Kid; 116 in all.

## Wave 2 universes (2026-11-27)

Research came from Wikipedia revision permalinks, with fan wikis only for inferred years. Universes were generated with the generic pipeline. Where no source gives years, a continuity is ordered-only and its order is explained in each unit's note.

- **Law & Order, NCIS, CSI, One Chicago.** One shared continuity each. Law & Order's international adaptations (UK, Paris, Toronto) are separate.
  - **Order:** no article says the shows are set when they aired, so seasons are in premiere order across the shared shows (inferred).
  - **NCIS: Origins** is "a prequel to NCIS" set in 1991. It goes before NCIS season 1, after JAG (`2026-11-27-ncis-origins-prequel.ts`).
  - **Cross-franchise crossovers** (SVU × Chicago P.D. and others) are in the research file. They will become links once cross-universe links exist for them.
- **The Walking Dead.** Four continuities: TV; the Image comic, together with the Telltale and Overkill games ("set within the comic book universe"); the Saints & Sinners VR games; Destinies.
  - **Order:** no calendar years anywhere, so premiere order is used.
- **Yellowstone.** Lawmen: Bass Reeves and The Madison are separate continuities, because Wikipedia now places them outside the Dutton universe. The franchise article still says Bass Reeves is in the "greater Duttonverse" (noted on the title).
- **Breaking Bad.** Season years come from the Breaking Bad fan wiki timeline (inferred). Wikipedia gives only the 2008–2010 span. Better Call Saul's 2002–2004 seasons come first; its 2010 epilogue is in the note. Slippin' Jimmy is separate (non-canon per a /Film critic, and Wikipedia is silent).
- **Twin Peaks.** One continuity, because the books are "intended to be canon". Frost's books are disputed because of contradictions. The Return's 2016 comes from the fan wiki (disputed: "25 years after" would be 2014).
- **Narnia.** The books use Earth years from Lewis's Outline. The Narnian years are in the labels. Each screen adaptation family is its own continuity.
- **The Hunger Games.** No calendar years exist, so units are ordered by Games number (10th, 50th, 74th, 75th).
- **Shadowhunters.** Book years are inferred from series-level statements. The City of Heavenly Fire years are disputed: 2007 vs 2008.
- **Outlander.** The novel *Voyager* has the id `voyager-novel`, because `voyager` is Star Trek. Some book years come from article categories only (inferred).
- **The Dark Tower.** Ordered by volume and stated relative timing; The Wind Through the Keyhole sits between IV and V. The 2017 film is "a canonical sequel", in its own continuity. King books tied to the series are a separate "related works" continuity and are never merged.
- **Discworld.** Ordered by publication: "The books take place roughly in real time" (a section tagged as original research, so inferred). Small Gods is disputed. Sub-series come from each infobox; Moving Pictures in Industrial Revolution is a judgement call.
- **Cosmere.**
  - **Order:** Sanderson's FAQ order across worlds. Works with no sourced position follow in publication order (disputed).
  - **Sources:** the Coppermind fan wiki blocked automated access, so no fan-wiki placements are used. Titles without an article cite the Sanderson bibliography revision.
- **Stargate.** The 1994 film is its own continuity ("altered the canon"). The TV continuity has the prequel Origins first, then premiere order. Infinity is separate (not canon).
- **Battlestar Galactica.** Re-imagined story order from stated offsets: Caprica ("58 years before"), Blood & Chrome (10th year of the war), the miniseries, seasons 1–2, Razor ("during season 2") and The Plan (retells seasons 1–2), then seasons 3–4.
- **The Expanse.** No confirmed years: the fan wiki confirms only 2307. Books and novellas are in publication order (D-70).
- **Dune.**
  - **Calendar:** AG/BG, stored as negative years for BG. Book years come from the Dune Wiki (inferred).
  - **Brian Herbert & Kevin J. Anderson books** are in the same book continuity: Wikipedia files them on one timeline, but their canon status is debated (noted).
  - **Screen:** each family is its own continuity. Prophecy comes first in the Villeneuve continuity ("10,000 years before").
- **Platforms and publishers.**
  - **Mapped to existing ids:** PS4 → PlayStation 4; direct-to-video → home media; BBC → BBC One for the 1988 Narnia serial.
  - **Publishers:** book publishers come from the infobox `publisher` field, not the author.
- **Cross-franchise crossovers** (`2026-11-27-procedural-crossovers.ts`): SVU × Chicago P.D. (2014, 2016), the Chicago Fire / SVU / P.D. three-parters (2014, 2015), and Chicago Justice × Law & Order ("Uncertainty Principle"). Peter Stone's move to SVU is "shares-characters". All four are links only; the universes stay separate. In the details panel, a connection into another universe shows that universe's name and switches to it when clicked.

## Wave 3 universes (2026-11-27)

Same pipeline and rules as Wave 2. The judgement calls:
- **Contemporary settings get no story year:** BBC Sherlock, Elementary, the Amazon Jack Ryan series, Treadstone and the wartime Universal Rathbone films. Research had set their years to the broadcast year; that was removed, and they are ordered by release. This matches the procedurals.
- **Sherlock Holmes (limited scope, D-51):** Doyle's canon plus six notable adaptation families, each its own continuity. The Abominable Bride's 1895 is imagined within the show, so it is kept in the label only.
- **Jack Ryan:** the novels follow the Ryanverse's chronological-order table. Each screen recasting is a separate continuity. The 2021 Without Remorse film is its own continuity.
- **Bourne:** the films plus Treadstone ("a prequel to The Bourne Identity and a sequel to Jason Bourne") form one continuity. Brian Freeman's novels have year-only dates.
- **Mission: Impossible:** the 1988 revival is "a continuation" of the 1966 series and is named with its year. The films are separate.
- **Transformers:**
  - Bumblebee and Rise of the Beasts are in the live-action continuity.
  - Beast Wars is separate but linked to G1. Wikipedia points both ways on this.
  - Some film years come from article categories only (inferred).
- **TMNT:** the 2007 film is its own continuity, with a disputed link to the 1990 films (the director and Peter Laird disagree).
- **Avatar:** AG/BG years come from the Avatar Wiki (inferred), backed by Wikipedia's "seventy years after" and "225 years after". The Aang film is disputed: 113 AG vs c. 110 AG.
- **Pokémon:** no story years; ordered by Japanese broadcast. The "alternate timeline trilogy" films (20, 21, 23) and Mewtwo Strikes Back Evolution are separate. Grouping 29 seasons into 8 series is a judgement call.
- **Dragon Ball:**
  - Age years come from the guidebooks via the Dragon Ball Wiki (inferred).
  - GT is separate: Wikipedia does not say Super supersedes it.
  - Kai and Super: Beerus are re-edits, so they get their own continuity to avoid listing the same story twice.
  - Broly and GT are disputed.
- **Naruto and One Piece:**
  - The manga is separate from the anime (filler).
  - The Last and the Boruto film are placed where Wikipedia states.
  - The One Piece films sit beside their tie-in arcs but are disputed: Oda "does not connect the films to his manga".
- **Ultraman, Kamen Rider, Super Sentai:** one unit per series.
  - **Shared continuities, only where Wikipedia states one:** Showa Ultraman and Showa Kamen Rider; Tiga + Dyna; Kuuga + Agito; Denjiman + Sun Vulcan; Power Rangers through Cosmic Fury.
  - **Links:** each Power Rangers season adapts its Super Sentai source.
- **Foundation.**
  - **One continuity for the books:** the Robot, Galactic Empire and Foundation books are one universe ("Asimov merged the Robot series with his Foundation series"). The estate-authorised Second Foundation trilogy (Benford, Bear, Brin) is placed by the Foundation universe article's statements.
  - **Years:** book years come from a fan chronology cited on Wikipedia in a section tagged as original research, so they are inferred. Several are disputed against Asimov's own estimate. Asimov's G.E./F.E. dates are in the labels.
  - **Separate continuities:** the Apple TV+ series ("pretty much unrecognizable" from the books, with its own E.I. calendar) and the 1973 BBC Radio 4 serial.
- **Game release dates, shared (D-66).** 31 more games have per-platform dates, but only where the article text names the platforms for a date ("released worldwide on October 25, 2013, for the PlayStation 3, Wii U, Windows, and Xbox 360"). Thirteen games stay empty because no sentence ties their dates to platforms.
- **Doctor Who specials' viewers (D-68).** Eight specials are matched by air date to the episode tables in the series articles. A unit is filled only if the row count equals its episode count.
- **One Piece films and the Library of Ohara (D-75, D-77).**
  - **No placements to use:** the Library of Ohara (thelibraryofohara.com, posts by NewWorld - Artur) publishes a canon-only One Piece timeline with no film or filler placements.
  - **What it does give:** canon statements for Film RED, Stampede and Film Z, now quoted and credited in those films' notes.
  - **Placements:** Wikipedia places Strong World (between Thriller Bark and Sabaody) and Film Z (after the time-skip). Other film positions stay disputed.
  - **Retelling films:** Desert Princess and Episode of Chopper Plus are linked to the anime as `adapts`; their ordering stays separate.

## Wave 4: Indian film universes (2026-11-28)

- **YRF Spy Universe.** The order is stated by each film: War is "set after the events of Ek Tha Tiger and Tiger Zinda Hai"; Tiger 3 "after the events of War and Pathaan"; War 2 "after the events of Pathaan and Tiger 3"; Alpha "after the events of War 2". The undated films sit between the dated ones (`2026-11-28-yrf-spy-order.ts`).
- **Lokesh Cinematic Universe.** Years come from Wikipedia's timeline section, marked inferred, because "an official timeline has not been released".
- **Cop Universe and Maddock.** No years exist. The order follows the films' cross-references and post-credit scenes. Indian Police Force and Munjya's main story are placed by release (noted). Roohi is excluded ("removed from the official canon").
- **Baahubali.** One continuity: the prequel novels, The Lost Legends, Crown of Blood and the films. The Epic (2025) is a re-edit linked to both films.
- **KGF & Salaar.** Separate continuities. No source says they share a universe; the speculation is noted only.
- **Krrish.** The films form one continuity; Kid Krrish and J Bole Toh Jadoo are separate ("based on", not canon).
- **Golmaal.** Treated as standalone: the films reuse character names with incompatible backstories (inferred, because Wikipedia doesn't say).
- **Housefull.** "Each film starts with a fresh story unrelated with the preceding film's story", so each film is its own continuity.
- **Bhool Bhulaiyaa.** Each film is its own continuity. The 2007 film remakes Manichitrathazhu; BB3 "is not related to the earlier films" but shares Rooh Baba with BB2.
- **Drishyam.** Each language's series is its own continuity, linked by `remake`. The Hindi Drishyam: The Conclusion "is not narratively connected to its Malayalam counterpart", so it uses `references`, not `remake`.
- **Story order from research (`2026-11-28-research-story-order.ts`).** Where the research gave a complete story order for a continuity, that order is now the timeline order. The year sort had pushed undated entries after every dated one, e.g. Ultra Q after Ultraman 80, and the TMNT 2003 seasons after the 2105 season. The research files are archived in `data/sources/research/`.
## Maps (R-64 / D-78, 2026-11-28)
Optional `data/<universe>/maps.json` (schema `WorldMap` in `src/domain/schema.ts`); images live in `public/maps/<universe>/`. Every map carries a credit (source file page, author, licence and licence link, fan-made / modified flags) and the app shows it in an "About this map" panel.

- **Image maps (Wikimedia Commons, copied into the repo; licences read from the file pages and the Commons API on 2026-11-28):**
  - Narnia: `File:Simplified-Narnia-map.svg` by AnonMoos, public domain (`{{PD-self}}`). The author says it was drawn from scratch from the books' descriptions and does not derive from any existing map. Unmodified.
  - Star Trek: `File:Galactic Quadrant Star Trek.png`, NASA/JPL-Caltech/R. Hurt Milky Way image with a Star Trek overlay by Codehydro, public domain (`{{PD-USGov-NASA}}`). The file page says the overlay used information from the Canadian Galactic Plane Survey and StarTrek.com. Unmodified.
  - One Piece: `File:World of One Piece.svg` by Binabik155, CC BY-SA 3.0. A schematic based on chapter 22 of the manga (per the file page). Unmodified, so share-alike only requires the attribution and licence link shown in the app.
- **Image-map places are all `inferred`.** The pixel positions were read by eye from the rendered image (the labels or dots the source file already draws). The title links and descriptions are quoted from Wikipedia revisions linked in each place's `source_url`. Narnia: Cair Paravel, Stone Table, Anvard, Tashbaan. Beruna and Lantern Waste are drawn on the map but were left out because the fetched articles do not tie them to a book. Star Trek: Delta Quadrant (Voyager, Prodigy), Gamma Quadrant at the "Dominion" label (Deep Space Nine), and the Federation label (Deep Space Nine, Voyager). One Piece: East Blue and Grand Line (manga, anime).
- **Real-world story locations (`story-locations`, kind `osm`).** `scripts/fetch/narrative-locations.ts <universe…>` queries Wikidata (CC0) for each title's "narrative location" (P840) and the location's "coordinate location" (P625). The cache is `data/sources/wikidata/locations-<universe>.json`, and `scripts/build/apply-locations.ts <universe…>` writes the map. Places are `stated`: one per location item, `source_url` = the location's Wikidata item, linked to every title that lists it. Locations without coordinates (usually fictional places such as Hogwarts) or without an English label are left out. Countries and regions appear at the point Wikidata gives (usually the centre). Done for wizarding-world (15 places), outlander (7), sherlock-holmes (9), james-bond (98), marvel (129), mission-impossible (37), bourne (53), jack-ryan (20), breaking-bad (4) and fast-furious (24). The data is only as good as Wikidata's P840 statements; some titles have none.
- **Tiles.** OSM maps use `tile.openstreetmap.org` with the "© OpenStreetMap contributors" attribution (linked to the copyright page) always visible. The tiles have no SLA (D-79).
- **Not done, needing schematic maps built from facts:** Middle-earth, Westeros/Essos, Panem, Wheel of Time, The Witcher, Dune, Star Wars galaxy and others. Commons fan maps of these are traced from official maps or under active deletion review (`Commons:Deletion requests/Maps of Middle-earth`, opened 2026-10-17), so none were used. See TODO.

## Wave 5: Hollywood batch (2026-11-28)

- **Alien & Predator.**
  - **Alien order:** the franchise article's "story chronology" table, so years like Alien 2122 and Aliens 2179 come from that table.
  - **AVP:** its own continuity (canon contested).
  - **Badlands:** its director says it is set "after the events of all the previous Alien and Alien vs. Predator films". It stays in the Predator continuity, with a crossover link (D-81).
- **Jurassic Park.** Only Rebirth states a year (2027); the others are worked back from each article's "N years after" (inferred). Camp Cretaceous and Chaos Theory are "set during the Jurassic World trilogy". Crichton's novels are separate, linked by `adapts`.
- **Planet of the Apes.** Original films with the 1974 series, the 1975 animated series, Burton's 2001 film, the reboot series and Boulle's novel are separate continuities. Beneath's 3955 is disputed against the first film's 3978.
- **Avatar.** Frontiers of Pandora was made to "strictly adhere to the canon". Avatar: The Game (2009) is excluded as "non-canon".
- **The Conjuring.** Ordered by stated years. The Curse of La Llorona "takes place within The Conjuring Universe" but is "not an official installment" (noted on it). Annabelle: Creation's c. 1955 is worked back from its epilogue.
- **John Wick.** Ballerina is set between Chapters 3 and 4. The Continental is "in the 1970s".
- **The Matrix.** The Animatrix, Enter the Matrix and The Matrix Online are stated canon. Path of Neo is a separate retelling. "Approximately 2199" is disputed, since 1999 is the simulated year. The Matrix Awakens is not included.
- **Mad Max.** "No strict chronology": Miller's "probably" puts Furiosa and Fury Road after Thunderdome. No years.
- **Ghostbusters.** Afterlife and Frozen Empire "returned to the original canon". The 2009 game is in that continuity, with its canon status disputed. The Real Ghostbusters is one series entry, because per-season dates could not be sourced.
- **Indiana Jones.** Stated years put Temple of Doom (1935) before Raiders (1936). The Great Circle (1937) sits between Raiders and Last Crusade.
- **Rocky / Creed.** One continuity. Creed III's 2024 is disputed: the article's categories and a footnote disagree.
- **Not verified.** Several studio fields in this batch were not checked against infoboxes (the research flags them).

## Wave 6: other superhero (2026-11-28)

- **The Boys.** One continuity: "its first season is set after the third season of The Boys" (Gen V). Diabolical comes first and is disputed, because only 3 of its 8 episodes are canon. The comic is separate.
- **Spider-Verse.** Sony's animated films only; Marvel live-action Spider-Man stays in the Marvel universe. Beyond the Spider-Verse is excluded (June 2027).
- **Invincible.** The series plus the Atom Eve special (before season 2, inferred). The comic is separate.
- **Hellboy.** The del Toro films, the 2019 reboot, The Crooked Man (the "second reboot"; 1959 is stated) and the animated films are each their own continuity.

## Wave 6: horror (2026-11-28)

- **Scream.** The seven films are one continuity (years from the stated anniversaries). The MTV series is "not canon to the films". Its third season ("rebooting the series… new timeline") is a separate continuity.
- **Saw.** Follows the franchise's story chronology table (Saw X between Saw and Saw II). Jigsaw is disputed (a cited Entertainment Weekly piece puts it first).
- **Evil Dead.** The Ash films plus Ash vs Evil Dead form one continuity. The 2013 "soft reboot" is separate, linked as `reboot-of` (Wikipedia also calls it "a continuation"). Rise and Burn are their own continuity.
- **Friday the 13th.** The twelve films plus Crystal Lake (a 1972 prequel) are one continuity. The 2009 film "restarted the film series continuity". Years for Parts VI–VIII and later films are disputed: they come from categories only, and the series contradicts itself.
- **Texas Chain Saw.** Four continuities, exactly as the franchise article tables them. The 1974 film sits in the original one, and the others link to it.
- **Universal Monsters.** 1931–1955, release order, with sequels and crossovers as links.
- **Studios.** For this batch, studios are the infobox distributors; production companies were not checked.

## Universe categories (2026-11-28)
`category` on each universe groups the Universe picker (migration `2026-11-28-universe-categories.ts`). The categories are browsing aids, not canon. Judgement calls:
- Krrish is under Indian cinema, not Superheroes, so all Indian franchises stay together.
- Godzilla & Kong, Ghostbusters, The Hunger Games, Mad Max and Planet of the Apes are under Science fiction.
- Outlander and The Dark Tower are under Fantasy.
- Sherlock Holmes and Rocky are under Action, spy & adventure, which is the closest of the existing groups.
- The Walking Dead is under Horror. Twin Peaks is under TV drama & procedurals.
- Universes are kept whole: each one sits in a single category even when its continuities span several media.
- New universes can set `category` in their bootstrap config. Without one they appear under "Other".

## Atlas: A Song of Ice and Fire maps (2026-11-28, R-70)
- Source: Adam Whitehead's blog The Atlas of Ice and Fire. 214 images were collected from 70 map posts (via the WordPress posts API) and checked one by one on contact sheets.
- Kept: 116 of his own maps. Left out:
  - character portraits, castle and dragon paintings, and HBO stills (other artists' work);
  - a satellite photo of Lake Toba;
  - a real-world 1914 isochrone map (#190);
  - the language-tree diagram;
  - near-duplicate versions;
  - Forgotten Realms maps matched by the post filter.
- Also kept: the two ImgBB maps the user linked. Neither has a credit, and one is apparently based on HBO's map, so it sits in the HBO continuity.
- No licence is stated for any of these. They are shown with credit and a removal-on-request notice, as the user decided (R-70).
- Periods such as "c. 950 BC" were read from thumbnails and are not verified, so they are left out of the captions. Each map shows its own caption on the image.
- Groups and titles are mine, taken from the post titles and the map cartouches.
- Images over 4 megapixels are cut into 256-px WebP zoom tiles. Smaller ones become a single WebP. Sources, hashes and sizes are in `data/sources/maps/asoiaf.lock.json`.

## Atlas: A Song of Ice and Fire place pins (2026-11-28)
- 56 places are pinned on "The Known World (2019 map)", and the 42 that lie in Westeros are also pinned on "Westeros (2019 map)". Positions and links are in `data/sources/maps/asoiaf.places.json`; `scripts/build/pin-places.ts asoiaf` applies them.
- **Positions.**
  - Each position is the pixel of the symbol the map maker drew for the place, read from gridded crops of the full-size image. They are rounded to a few pixels and marked `inferred`.
  - The two 2019 maps share one drawing. Winterfell, Castle Black and Sunspear sit on the same pixels (±1) on both, so Westeros positions are reused on the Known World map. Essos positions were read from the Known World map only.
- **Title links.**
  - Wikipedia plot summaries come first: pinned oldids, with the sentence that names the place.
  - For the five main novels, A Wiki of Ice and Fire's "Recent Events" section for that book is used where Wikipedia is silent. It is pinned by oldid and quoted with the sentence naming the place. A short quote with attribution; the wiki is CC BY-SA.
  - Those sections cover anything that involves a place, including mentions, not only scenes set there. So the place card says "Appears in" (for every universe), and each title's quoted sentence is in the note.
  - The Dunk & Egg and Fire & Blood links come from Wikipedia only (Ashford, Whitewalls, Stoney Sept, King's Landing, Dragonstone, Storm's End).
- **Left out:**
  - The Tower of Joy, Starfall and Old Ghis: no cited events.
  - Wikipedia sentences that only use a name as an epithet ("Brienne of Tarth", "Thoros of Myr") or only plan travel there.
- **Maps without pins.** The other 116 maps have no pins yet. Their drawings differ, so positions would have to be read map by map.

## Atlas: galaxy maps drawn from data (2026-11-28)
Settings spread over many worlds get a `galaxy` map instead of an image: the app draws a grid and/or region rings from `data/<universe>/maps.json`, and each world is pinned from what a source states. Source files: `data/sources/maps/<universe>.galaxy.json`, applied with `tsx scripts/build/galaxy-map.ts <universe>`.

- **Star Wars (canon)**: 78 worlds. The grid square is each Wookieepedia article's infobox `coordinates` (Standard Galactic Grid, revision linked). The grid is drawn over the squares Wookieepedia files locations under (C to W, 1 to 21: `Category:Locations by grid square`). Title links come from the article's Appearances list. Entries marked as mentions, images, holograms, visions, crawl text, deleted scenes or map points (`{{Mo}}`, `{{Imo}}`, `{{Po}}`, `{{Hologram}}`, `{{Vision}}`, `{{Crawl}}`, `{{Del}}`, `{{MapPoint}}`, `{{C|...}}` notes about mentions, images or screens) are skipped; flashbacks count. Only entries that are titles in the dataset are linked: films by `{{Film|I..IX}}`, series by their episode templates, and games and spin-off films by their link. Left out: Kamino, Peridea and Starkiller Base (no grid square, being outside the galaxy or moving), Vandor-1 (the canon page redirects to Legends), Kuat (no appearance that is a dataset title). Several worlds share a square (e.g. Tatooine, Geonosis, Rodia and Trask in R-16; Hoth and Bespin in K-18), so they are spread round the square's centre.
- **Foundation (Asimov novels)**: the books give no coordinates, so worlds sit on rings: galactic centre, between, and the Periphery. Only worlds whose Asimov Wiki article names a region are shown: Terminus, Anacreon, Kalgan and Sayshell in the Periphery; Trantor and Neotrantor at the centre. Book links are quoted from the Asimov Wiki article or Wikipedia's *Foundation* plot summary. About 30 other worlds have no stated region and are left out (listed in the source file's `not_placed`). Sayshell is "in the Periphery" per the Asimov Wiki; that is kept as the source states it.
- All galaxy places are `stated` (grid square or region given by the source). The map note says that the spot inside a square, and the angle round a ring, carry no meaning.

## Fan-wiki years and new universes (2026-11-28, wave 7)
Earlier waves read Wikipedia only, so many universes had story order but no years. Wave 7 also reads fan wikis (R-74). Proposals with quotes and revision links are archived in `data/sources/research/dates-<universe>.json` and applied by `scripts/migrations/2026-11-28-fan-wiki-dates.ts` (calendar changes, unit dates, grouping schemes; story order changed only where a file says `reorder`/`order_after`).
- **The Walking Dead (TV)**: Walking Dead Wiki timelines, outbreak 25 August 2010; most years are the wiki's own day counts → `inferred`; World Beyond S2 `stated` (on-screen watch, October 2020); TWD S4 `disputed` (wiki says January 2012, finale implies New Year's Eve 2011). The TV story order was air order; it is now re-sorted by these dates (Fear S1–S3 now sit at the outbreak). Comic universe years (2003–2033) are all `disputed`: Kirkman declines to fix a year. TV and comic stay separate.
- **One Piece**: Oda (SBS vol. 113, via One Piece Wiki): the present is 1541 in the Age of the Sea Circle; the pre-timeskip journey (anime seasons 1–14) is 1539, the post-timeskip story 1541 → `inferred`, era calendar "ASC". Sagas (11, One Piece Wiki "Story Arcs") group the anime seasons; seasons that straddle two sagas go to the saga holding most of their episodes. Netflix seasons are grouped separately (season 1 East Blue; 2–3 Arabasta). No arc scheme: seasons do not map 1:1 to arcs.
- **Naruto** has no calendar (ages and the timeskip only); 11 Shippuden seasons that equal one Narutopedia arc get an arc grouping. **Pokémon**: no years; anime seasons grouped by Bulbapedia's series (The Beginning … Horizons).
- **Dragon Ball**: GT's calendar was wrongly Gregorian (its Age 789–790 would have shown as AD); now the Age calendar. Re-edits dated `inferred`; 14 non-canon films get the guidebook Age placements as `disputed` (Wikipedia says the films do not fit the series).
- **NCIS**: Origins S1 Oct 1991–Feb 1992 `stated`; NCIS S1–13 two-year ranges `inferred` from the NCIS Wiki's "<year> Events in the JAG/NCIS Universe" pages. **Law & Order**: only True Crime (1989–1996). **CSI, One Chicago, Lego**: no source states a year; left undated rather than assume "set when aired".
- **Doctor Who**: seasons stay undated (time travel); single-story units with a stated present-day Earth setting (TARDIS Data Core) are dated.
- **Matrix, Mad Max, Mission: Impossible**: fan-wiki years, all `disputed` (Matrix "2199" is an approximation; Mad Max dates come from props and production papers; the M:I wiki follows release years). **TMNT**: Rise movie 2020 `stated`. **Kamen Rider**: Kuuga 2000, Kiva 1986–87/2008–09 `stated`, Agito `disputed`. **Hunger Games, John Wick, Bourne, Super Sentai**: no year found (Hunger Games Wiki: no in-universe dating system; its "After the Dark Days" count is fan-made).
- **New universes** (generic generator; research in `data/sources/research/research-<id>.json`): Metal Gear (canon list from the Kojima Productions statement; Portable Ops `disputed`; remakes, Acid, Ghost Babel, Snake's Revenge, Survive separate), Divergent (books, films, The Sixth Faction AU; no year exists), Shrek (no years; Puss in Boots series is in the film continuity per "set before … Puss in Boots (2011)"), Final Destination (FD5 1999 `disputed`, the wiki calls the 1999/2000 Flight 180 clash a continuity error; Bloodlines prologue 1969; novels separate, years `inferred`), Stranger Things (seasons 1983–1987 `stated`; The First Shadow canon per the Duffers; novels and comics separate as the wiki's lowest canon tier).

## Story arcs and sagas (2026-11-29, wave 8, R-75)
Research archived in `data/sources/research/arcs-<universe>.json`, applied by `scripts/migrations/2026-11-29-arcs.ts`. Every segment cites a fan-wiki revision.
- **One Piece**: 11 sagas (unchanged), 49 arcs (33 canon, 16 anime-only filler, matching the wiki's "sixteen story arcs not present in the manga"). 75 anime segments over seasons 1–22 (our episode counts match Wikipedia: 1180 episodes) and 33 manga chapter segments (Elbaph from ch. 1126, still running). 7 short filler stretches inside canon arcs are their own filler segments. Episode 4 goes to Orange Town (its episode page says it opens that arc, though the arc list also puts it in Romance Dawn). Recaps stay inside their arc, not filler. Filler arcs sit under the saga the wiki's saga pages list them in, which is not always the saga of the season they aired in. Episodes the wiki assigns to no arc (side stories, specials, crossovers such as 46–47, 492, 907) have no segment. Seasons keep their unit-level saga (the saga holding most of their episodes).
- **Naruto / Boruto**: the old one-arc-per-Shippuden-season values are replaced by 126 exact segments (45 filler) under a `part` scheme (Part I, Kakashi Gaiden, Part II, Blank Period, New Era: Part I and II, from Narutopedia's "Plot of Naruto"). An arc is filler when the Plot page lists no manga chapters for it, except novel/Gaiden adaptations (Hiden/Shinden arcs etc.); Itachi Shinden is filler (its page: "has little in common with the novels"). Where an arc page gives a narrower range than the Plot table, the arc page wins. Itachi Shinden / Kaguya overlap at ep. 451–458 resolved as 451–457 / 458–. Manga ch. 700 (epilogue) and stand-alone episodes have no arc.
- **Dragon Ball**: two levels as the Dragon Ball Wiki has them: 14 sagas (Goku … Buu, Daima, Gods of the Universe … Super Hero; GT's Grand Tour and Cracked Dragon Ball) over 41 arcs (the wiki's individual "sagas", e.g. Namek, Captain Ginyu). The wiki uses the same name at both levels in places ("Frieza Saga"); kept. 58 segments; Z uses the uncut numbering, Kai its Japanese numbering (Final Chapters 99–159), GT the Japanese numbering. Filler only where the saga page says so (Garlic Jr., Other World, Copy-Vegeta, Paradise Plant). Super's Future Trunks 47–67 / Paradise Plant 68–76 per the saga pages (the navigation template disagrees). Trunks and Androids under Cell Saga per the Z template (a guidebook puts Trunks under Frieza; noted). Manga-only arcs (Galactic Patrol Prisoner, Granolah) have no unit to sit on.
- **Kamen Rider / Super Sentai / Ultraman**: an `era` grouping (Shōwa / Heisei / Reiwa) by the franchise's own first/last series, not the calendar date: Black RX (to Sept 1989) is Shōwa, Zi-O (to Aug 2019) Heisei; Sentai's Liveman Shōwa, Ryusoulger Heisei (Wikipedia and the era pages; the wiki's main page calls it Reiwa); Ultraman by the Wikipedia Period column (Mebius Heisei; Ultra Q Shōwa per the Ultra wiki). Power Rangers (in the Super Sentai universe) get the Power Rangers Wiki's producer eras (Saban, Disney, New Saban, Hasbro); Wild Force counted as Saban (sold mid-run). Masked Rider and Dragon Knight (US adaptations) have no era. Heisei Phase 1/2 and Ultraman's "New Generation" (spans Heisei and Reiwa) are not modelled.
- **Doctor Who**: a `story-arc` grouping under each Doctor, from the TARDIS Data Core "Story arc" page checked against Wikipedia: Key to Time, Trial of a Time Lord, Bad Wolf … The Flux, Ruby Sunday. Series 7 (the Impossible Girl covers only its second half) and Series 11 (sources disagree) have none; Series 10's Vault is given to the whole series as the TARDIS wiki does.

## One Piece manga by volume, story events (2026-11-29, R-77)
- **Volumes**: 116 volumes (chapters 1–1190, no gaps) from Wikipedia's six "List of One Piece chapters" pages (revisions in `data/sources/research/op-volumes.json`); volume 116 (2026-12-04) is upcoming. Chapters 1191–1199 are one "not yet in a volume" unit, dated August–November 2026 from Wikipedia ("originally serialized … from August to November 2026"). Titles are Wikipedia's English titles (Viz's where published). Split by `scripts/migrations/2026-11-29-manga-volumes.ts`; `one-piece-manga` is now an alias of every volume.
- **Volume years** (`inferred`): pre-timeskip volumes 1539, post-timeskip 1541 (the continuity's SBS vol. 113 anchor), split at the first post-timeskip arc (Return to Sabaody, ch. 598, One Piece Wiki Story Arcs). Volume 61 straddles it (1539–1541).
- **Story events**: 553 events from the One Piece Wiki "World Timeline" (rev. 2138039), which counts back from the present: year = 1541 − "N years ago" (`inferred`, arithmetic in each note); "~N years ago" is `approx`. Noland's 1120/1122/1127 are `stated` (his page gives the years). Three events whose only source is the anime special Strong World Episode 0 are `disputed` and on the anime timeline only. Births are grouped per year. Seven events before year 1 (Tree of Knowledge etc.) are left out. Arcs are set only for present-day Straw Hat events. Chapter/episode references are the wiki's citations, not checked against the books.

## One Piece Atlas (2026-11-29, D-87 default)
- **Gazetteer** (`data/one-piece/places.json`, generic `places.json`): 102 places (7 seas, 20 regions, 49 islands, 16 towns, 10 landmarks) from One Piece Wiki revisions (`data/sources/research/op-places.json`). Debut chapter/episode are each page's infobox "first" value (where it separates a mention from the first time the place is shown, the shown one); some are odd as the wiki states them (Lodestar Island ch. 820 is a mention; Lulusia ch. 272 a cover page; Loguetown has no episode). Arcs: place page, Story Arcs page or arc page names the place; Dawn Island and Shandora inherit from Foosha Village / Upper Yard. `route_order` (28 stops) follows the canon arc order on Story Arcs. Descriptions are one line in our own words.
- **World map pins**: the four Blues at their label centres on the Commons SVG; Grand Line, Red Line, Paradise and New World on the drawn lines (Paradise/New World halves as the wiki places them). Reverse Mountain and Mary Geoise left off (one crossing point could be either). Calm Belts are not drawn.
- **Place maps**: six fan-drawn diagrams from Wikimedia Commons with free licences (Grand Line route, Arabasta, Jaya, Skypiea, Sabaody, Tarai Current). Skypiea and Sabaody are labelled in Italian; Tarai Current is the English-labelled derivative. No free maps exist for Water 7, Enies Lobby, Marineford, Impel Down, Thriller Bark, Fish-Man Island, Dressrosa, Wano or New World islands; One Piece Wiki images are not freely licensed.
- **Library of Ohara**: their interactive map is embedded in the Atlas from their site with credit (R-78, your decision); none of their artwork or text is copied into the repo.

## Wave 10 universes (2026-11-29)
Research in `data/sources/research/research-<id>.json` (Format B), arcs in `arcs-<id>.json`, manga volumes in `volumes-<id>*.json`; built with the generic generator. General rules applied:
- A year whose only source is a Wikipedia category ("Films set in 1988") is `inferred`, not `stated` (Equalizer 2, Hitman, Bad Boys, Lethal Weapon, Rush Hour and later universes).
- A null release date is filled only from the year/month in the release quote itself; a title with no sourced release date is left out (The World After the Fall's pre-2022 novel edition; The Third Secret's two uncollected chapters).
- No invented calendars: Frieren is story order only (the research proposed a "BV/AV" era of its own making; the years after the Demon King's defeat stay in notes).
- Ages calendars count each age from year 1 (The Elder Scrolls 1E and 3E, which UESP numbers from 0, are stored as 1E 1–2920 and 3E 1–433; no title is set in a year 0). Dragon Age uses the Chantry ages (9:30 Dragon is shown as "Dragon 30").
- Manga split into volumes slot into the run's place in story order; when several manga share a continuity (The Fable's three series, JJK 0 / JJK / Modulo, MHA / Vigilantes, JoJo / Rohan) the order follows the research `_ranks`.
- Notable judgement calls (details in each research file's `_meta`): Zelda as one continuity with Child/Adult/Downfall branches in notes; Call of Duty sub-series as continuities (MW reboot kept apart from Black Ops though Wikipedia ties them); Final Fantasy one continuity per world, VII Remake separate; Ivalice shared; HxH manga 1999–2001 stated despite a retcon note; Bleach TYBW episode numbers local to its title; Demon Slayer dated to the Taishō range only (no exact years exist); HIMYM seasons 2–8 disputed (years spread evenly); 24's years all disputed; Supernatural S6–15 disputed ("soap opera time"); Greatest Estate Developer confirmed as a shared world (same author); Dr. Kim of London not joined to the Dr. Baek works (no source); Assassin's Creed: Forgotten Temple added to ac-main after Black Flag (1725).

## Wave 11 universes (2026-11-30)
151 more universes, researched on Sonnet/Haiku (R-80) from Wikipedia and fan wikis (`data/sources/research/research-<id>.json`, arcs and volumes alongside). Same rules as wave 10, plus:
- Ids are unique across the whole dataset: continuity ids that collided between separately built universes were renamed in the later one (Peaky Blinders `peaky-main`, Squid Game `squid-main`, Scooby-Doo `scooby-live-action`); Freddy vs. Jason stays in Friday the 13th only.
- Light-novel arcs are volume ranges (`vol.`), not chapters (Re:Zero, Sword Art Online).
- Story-order years were not taken from a request when the sources do not give them (Heroes 2008–2010/2015, Gravity Falls 2012 disputed, True Detective S2/S4, Kantara: Chapter 1, Persona/SMT links as a note).
- Notable calls: Devil May Cry order 3-1-2-4-5 (the DMC5 retcon); Total Dhamaal stays in the main Dhamaal line (Dhamaal 4 is the standalone); Steins;Gate 0, Fate routes, Code Geass recap films and the Insomniac-style splits follow each source's "alternate world/route" wording; Twilight excludes The Host (no source ties it); Frieren and Berserk have no calendar.
- Every data file carries the fields the schema would default (production does not apply defaults): `npm run verify` now fails on a missing field (raw-missing-field), after a missing `constituents` blanked the app on 2026-11-29.


## Labels (2026-11-30)
- Marvel's Special Presentations (Marvel Studios, 2022–): Werewolf by Night and The Guardians of the Galaxy Holiday Special, from Wikipedia ("would be released as 'Marvel Studios Special Presentations'"). The Punisher: One Last Kill is also "released as a Marvel Television Special Presentation": its main label is the Marvel Television banner, with Special Presentations in `also_labels` (R-84).
- DC Elseworlds (DC Studios, announced January 2023, applied to earlier titles too): only titles Wikipedia names in its list of titles "confirmed as part of the 'DC Elseworlds' label": Joker and Joker: Folie à Deux; The Batman, The Batman: Part II and The Penguin; Superman & Lois (still in the Arrowverse continuity, since a label is not a continuity); Teen Titans Go! and its films; Harley Quinn and its special. The DC Universe Animated Original Movies (named as a line) keep that line as their main label and add DC Elseworlds in `also_labels`; Merry Little Batman and Bat-Fam are DC Elseworlds too, although Wikipedia marks that citation "better source needed" (your call, R-84). Starfire!, My Adventures with Green Lantern and DC Super Powers are not in the dataset yet.
- Label and studio audit (2026-12-01; script `scripts/migrations/2026-12-01-labels-studios-audit.ts`). Each value matches the current Wikipedia wikitext: the infobox studio/company/publisher line, or the label article's film list.
  - New labels:
    - DC Universe Animated Original Movies (54 films named in its article).
    - Universal 1440 Entertainment (Curse of Chucky, Cult of Chucky).
    - Dimension Extreme (Hellraiser: Revelations).
    - Paramount Players (Paranormal Activity: Next of Kin).
  - Studio filled in where it was "not stated" (36 titles), including Katherine Tegen Books, the HarperCollins imprint for the Divergent books.
  - Left as "not stated": titles whose infobox names only a distributor (The Return of Swamp Thing, Adventures of Captain Marvel, Spy Smasher), and titles with several production companies that weren't resolved yet.
  - Not used as labels: Adult Swim (a programming block) and Lucasfilm Games (a licensing credit).

## Studios filled in (2026-12-01)
- Script `scripts/migrations/2026-12-01-studio-fill.ts`; research in `data/sources/research/studio-fill-2026-12-01.json`.
- 156 titles that said "studio not stated" now name the first company in their Wikipedia infobox (`studio` / `production_companies` / `company` for screen titles, `publisher` for books, `developer` for games). Each entry was re-checked against the live article.
- Labels found at the same time:
  - The Kingsman comics are Icon (Marvel's creator-owned imprint).
- Left as "not stated":
  - Titles whose infobox names only a distributor (Adventures of Captain Marvel, Spy Smasher, Exorcist II).
  - 4 entries that failed the re-check (Superboy 1988, The Batman 2004, Legion of Super-Heroes 2006, Allegiant).
  - Kingsman: The Secret Service (its list could not be read).
  - Titles with no Wikipedia article or no infobox value.

## Audits: lint and reference lists (2026-12-02, R-93, R-94)
- **What each layer can catch.** The order lint reads only our own data, so it finds contradictions inside the data (sort bugs, era headings that come back, duplicates, a note saying "prequel to X" while the entry sits after X). It cannot find an entry that is consistent but wrong about the real world; that needs an outside list, which is what the reference check is for. The LLM review is for judgement calls and gives leads only.
- **Accepted lint findings** (data/lint-accepted.json, each with its reason):
  - The Kingdom: Wikipedia calls it "a sequel and in some ways prequel" to Kingdom Come, so publication order is kept.
  - Left Behind, Treadstone, Yakuza Kiwami 3 & Dark Ties: each has a strand set before the anchor and a main strand set during or after it, and is placed by the main strand.
  - LEGO Movie shorts: the source gives only the year, so their place within 2014 and 2017 is unknown. Moving them after the same-year films would make up an order, because several 2017 shorts were Lego Batman Movie extras from June 2017, before the Ninjago film. Left as entered until month dates are found.
  - 17 duplicate hits are separate entries on purpose (volumes, regional editions, seasons sharing one article, games released the same day).
- **Lint fix:** the prequel check now prefers the title whose full name is the one quoted. "Dead Space: Downfall … prequel to Dead Space" means the game, not "Dead Space (Image Comics miniseries)".
- **Reference matching rules** (scripts/references/lib.ts):
  - Names are compared without case, accents, leading articles, punctuation or bracketed parts. Issue numbers ("#1–5") and format words ("one-shot") are removed from listed titles. Units' own labels count, because grouped titles name each series on their units.
  - A subtitle alone ("Mace Windu" for "Star Wars: Mace Windu") is accepted only in the list's continuities.
  - Only the list's media are matched, so a comics list never matches a film of the same name.
  - Dates agree within 3 months, since listed dates are often cover dates or first-country releases.
  - A same-name work more than 24 months away is treated as another work (Inferno 1988 and 2021).
  - Story order treats entries with the same order key (the same year in a year-only chronology) as ties.
- **Reference choices:**
  - Bond Eon films are a complete list, so titles it lacks are reported too.
  - The Fleming chronology uses John Griswold's years from Wikipedia's "Fictional chronologies" table.
  - Star Wars reads only the canon story-era tables; the Legends and adaptation tables are left for later.
  - DC events skip the intercompany table.

## Screen gaps (2026-12-02, R-92)
- Found with `tsx scripts/fetch/missing-titles.ts` (Wikidata: titles filed under a franchise or series the site covers, minus what is in) plus the old "out of scope" list; researched into `data/sources/research/screen-missing-2026-12-02.json` and applied by `2026-12-02-screen-gaps.ts`. Dates quoted from Wikipedia (spot check 16/16); the Showa Kamen Rider films only from Wikidata.
- Marvel (32): the Fox Fantastic Four films (2005/2007 and 2015 as two continuities), Blade (films and Blade: The Series, which follows Trinity), Ghost Rider, Hulk (2003), Daredevil and Elektra, the three Punisher films (each its own; War Zone is a reboot), Howard the Duck, Man-Thing, Generation X, Nick Fury (1998), the Captain America serial (1944), TV films (1979) and film (1990, the only one with a stated setting, 1936–1992), The Incredible Hulk (1977) with its NBC films, The Amazing Spider-Man (1977) with its films, and Once Upon a Deadpool (a re-edit of Deadpool 2, so it shares its placement). Earliest release dates are used where a film opened abroad first (The Punisher 1989, Captain America 1990, The Dragon's Challenge); the notes give the US date.
- Scooby-Doo (46): the Hanna-Barbera Superstars 10 films, Arabian Nights, the direct-to-video films from Zombie Island (1998) to Krypto, Too! (2023), the live-action TV films and Scoob!. The direct-to-video films are one continuity as a release series; whether they share one story continuity is not sourced (D-94).
- Doctor Who: The Night of the Doctor (2013, during the Time War, no year); The Curse of Fatal Death and Dimensions in Time as non-canon charity specials. The Day of the Doctor was already in the 2013 specials.
- Indiana Jones: The Adventures of Young Indiana Jones (1999 re-edit; first VHS date, TV air dates unconfirmed). The 1994–96 TV films were already in.
- Kamen Rider: four Showa films (two are movie versions of episodes) and three Geats films. The Walking Dead: seven web series.

## Comics continuities, story order and missing series (2026-12-02, R-91)
- Prompted by an outside review. Its claims were checked first (`data/sources/research/comics-continuity-check-2026-12-02.json`, each with a quote): all held, two only partly.
- Moved (`2026-12-01-comics.ts`, REASSIGN and SPLIT; unit ids kept, so done marks stay):
  - The Killing Joke → DC main line (Wikipedia: "widely accepted and adopted into DC continuity").
  - Watchmen → its own continuity, linked to Doomsday Clock (a sequel in the main line), never merged.
  - The Dark Knight Returns, Strikes Again, DK III → "The Dark Knight (Earth-31)" (DC Database). Joker (2008) and Batman: Damned → their own (Damned "begins shortly after the events of Joker"). V for Vendetta stays standalone (not a DC Universe book).
  - Guardians of the Galaxy vol. 1 (1990) → Earth-691, 31st century (Marvel Database).
  - Marvel 2099: the 1992–98 books stay Earth-928; Secret Wars 2099 (a Battleworld domain) → standalone; everything from 2019 on → "Marvel 2099 (Earth-2099, 2019–)", the reality that overwrote Earth-928 (Marvel Database).
  - Spider-Gwen → Earth-65; Marvel Zombies and its series → Earth-2149 (later volumes not checked one by one); Age of Apocalypse → Earth-295. Age of X stays in 616 (a simulated reality inside Legion).
  - Ghost Rider (1967) is Carter Slade in the Old West (label).
- DC before Crisis: Earth-Two, Earth-One and Earth-S are now parallel branches of the DC main line that merge into one universe at Crisis on Infinite Earths. Volumes the sources tie to one Earth are on that branch (e.g. Green Lantern 1941 Earth-Two, The Flash 1959 and Justice League of America 1960 Earth-One, Shazam! 1973 Earth-S). Detective, Action, Superman, Batman and Wonder Woman vol. 1 run from the Golden Age through Crisis, so they stay on the main line with a note; volumes with no Earth in the sources also stay there.
- Story order (`2026-12-02-comics-story-order.ts`): 15 sourced relations move a unit just before or after its anchor, only when the relation does not already hold: Injustice: Year Zero before Year One, The Sandman: Overture before The Sandman, Marvel Zombies: Dead Days and vs. Army of Darkness before Marvel Zombies, Ultimate Fallout before the 2011 Ultimate books, Dark Victory after The Long Halloween, the White Knight books, the Dark Knight sequels, Damned after Joker. The label says "Before X" / "After X" and the note quotes the source. Batman and Robin: Year One has no source yet and stays at publication.
- Settings as labels: the Legion volumes (30th and 31st centuries), the main-line Batman Beyond (the future, Terry McGinnis), Superboy and the Legion.
- Missing series added from Wikipedia (`comics-{marvel,dc}-missing.json`, spot check 15/15 and 15/15 after a manual look at two dash-formatted dates): Golden Age Timely books, The Invaders, X-Men vol. 2, New X-Men, X-Men: Legacy, X-Force, Excalibur, Thunderbolts, Runaways, Young Avengers, Nova, Alias, The Defenders, Eternals, Inhumans, Onslaught (the table's range may include its aftermath), The Marvels Project, Wolverine: Origin, Magneto Testament, Ultimates 3, Ultimate Comics: Avengers, Spider-Men, Ultimate Spider-Man: Incursion, Avengers: Armageddon (two Wikipedia lists differ on its months); Old Man Logan (own continuity; the 2016 series, set after he reaches Earth-616, is in 616) and Squadron Supreme 1985 (Earth-712). DC: All-Star Comics, Flash Comics, Showcase, the Fourth World books, The Man of Steel, Batman: Year One, A Death in the Family, Hush, Under the Hood, Court of Owls, Futures End, Absolute Evil, the original Books of Magic, Lucifer and The Dreaming, the DCAU Adventures books, and Milestone (own continuity, with Milestone Returns grouped provisionally).

## Comics order fixes (2026-12-02)
- Bug: the comics scripts sorted publication dates as raw text, so a year-only date ("2011") came before every dated entry of that year ("2011-01"), and events appeared before what led into them (Dark Reign before Secret Invasion, Final Crisis before Batman R.I.P.). Partial dates now sort at the end of their period, as the app's Release order always did. `npm run lint:order` checks every continuity for this, for era headings that come back, and for likely duplicates; screen, book and game timelines had none of the order problems (their story order comes from in-universe dates).
- DC main-line era headings now follow publication date with Wikipedia's relaunch dates (Crisis April 1985 – March 1986, New 52 September 2011, Rebirth after May 2016, Infinite Frontier 2021, Dawn of DC January 2023, All In October 2024) instead of the research's per-volume labels, which disagreed around each relaunch.
- Bug: the Batman '66 comics were first given the continuity id of the 1966 TV series, and the comics rebuild removed the series and the film. Both were restored from the previous version; the comics continuity is now `batman-66-comics`, and the rebuild only ever removes comics.
- The 2017 Hulk series (Jennifer Walters) was listed under both The Incredible Hulk and She-Hulk; it stays under She-Hulk (old id aliased).

## Comics for comics-origin universes (2026-12-02, R-90)
- Script `scripts/migrations/2026-12-02-comics-batches.ts` reads `data/sources/research/comics-batch-*.json`. Batch A: Hellboy, The Boys, Invincible, The Walking Dead, TMNT, all from Wikipedia (spot check 14 of 14).
- Hellboy: 32 titles, 195 volumes from the chronological list in Wikipedia's List of Hellboy comics, in a new Hellboy comics continuity (the films and animated films stay separate). Only 19 volumes have a sourced setting year (B.P.R.D. 1946–1948, Hellboy and the B.P.R.D. 1952–1957, from their titles); since most have none, the continuity has no calendar and those years show as "Set in 1952" labels, with story order following publication. Left out: Junior, Animated, Weird Tales, crossovers, anthology shorts.
- The Boys: the single series entry is split into its nine arcs (the first keeps the old id, so done marks stay); Herogasm, Highland Laddie, Butcher Baker and Dear Becky added.
- Invincible: Guarding the Globe, Battle Beast, The Astounding Wolf-Man, Tech Jacket, The Pact added. Invincible Universe, Atom Eve and others have no month in Wikipedia and are not in.
- The Walking Dead: the comic stays one entry (its continuity has a calendar and the trades have no in-universe years); 7 specials and the Clementine books are added under No confirmed placement.
- Batch B (Wikipedia only; every date quote machine-checked against its page, spot check 15 of 15): Transformers 51, Godzilla & Kong 29, Star Trek 38, Doctor Who 8, Alien & Predator 71 titles.
  - New comics continuities: Transformers Marvel (US and UK together, as Wikipedia groups them), Dreamwave G1, Dreamwave Armada/Energon, IDW 2005–2018 (Hearts of Steel kept here though the IDW article calls it an alternate timeline), IDW 2019, Energon Universe (Skybound), IDW Beast Wars 2021; Godzilla Marvel, Dark Horse, IDW 2011–16 (grouped as one run, not stated by Wikipedia), IDW standalone minis, Kai-Sei, Justice League vs. Godzilla vs. Kong (kept out of the MonsterVerse); Star Trek Gold Key, Marvel 1980, DC (vol. 1, vol. 2 and TNG together), Malibu DS9, Marvel 1996–98, IDW, the newspaper strip; Doctor Who Polystyle, Doctor Who Magazine, IDW, Titan; Alien & Predator Dark Horse (Aliens, Predator and AvP together: Wikipedia says the Predator exists in the Aliens comic universe through the crossovers) and Marvel 2021–.
  - In existing continuities: 8 MonsterVerse tie-in comics (listed as tie-ins in the Monsterverse article), Kelvin-timeline IDW Star Trek (Wikipedia: "Kelvin timeline continuity"), IDW Beast Wars in the Beast era, IDW Aligned. They have no in-universe year, so they show under No confirmed placement.
  - Relative placements from Wikipedia are shown as labels ("Between Star Trek V and Star Trek VI"), never as dates. Star Trek (2022)'s pages disagree ("Voyager–Nemesis" vs "DS9–Nemesis"); the table value is used.
  - Aliens (1988) is "10 years after the events of Aliens" (label only; the comics continuity has no calendar).
  - Doctor Who is thin: the DWM strip is one entry, Titan covers only the Eighth to Twelfth Doctors, IDW series dates are missing.
- TMNT: Mirage split into volumes 1–4 (vol. 3, the Image run Wikipedia calls non-canon, stays with a note); new continuities Archie TMNT Adventures, IDW (2011–) and the Roninverse (The Last Ronin); Saturday Morning Adventures in the 1987 continuity (Wikipedia: a continuation of the cartoon).

## DC comics gaps (2026-12-02, R-89)
- Research `data/sources/research/comics-dc-gaps.json` (93 titles, 153 volumes), applied by `2026-12-01-comics.ts`. Series dates are cover dates from the Grand Comics Database (comics.org) series pages ("Publication Dates … Number of Issues Published" quoted); events and the Sandman Universe table are from Wikipedia (the Sandman Universe dates are release, not cover, dates). Where Wikipedia and the GCD disagree (Locke & Key: Hell & Gone, DCeased: Unkillables, War Games, New Krypton) the note says which was used.
- Filled: Justice League of America (5 series), Justice League (2011, 2016, 2018), Justice League Unlimited (2025), Justice League International (1987 run and the International series), Green Arrow, Doom Patrol, Legion of Super-Heroes, Superboy, Booster Gold, Batwoman, Batman and Robin, Batman Beyond (main line), plus dates for Superman vols. 2–3 and Aquaman vol. 5 (later research files can patch volumes of an earlier title). 20 events (three year-only from Wikipedia's crossover table; Trial of the Amazons year-only because its infobox contradicts itself).
- New continuities, each its own reality: Injustice, DCeased, Bombshells, Tangent (Earth-9), Kingdom Come (Earth-22; Kingdom Come moved here from standalone, with The Kingdom), WildStorm 1992–2010, The Wild Storm 2017, Vertigo (The Sandman, Hellblazer and the Sandman Universe moved from standalone), Batman '66, Batman: White Knight (the three White Knight books moved from standalone), DC Animated Universe comics (kept apart from the shows until D-90 is decided).
- Vertigo is a default: Wikipedia places The Sandman "within the DC Universe" but publishes it apart (Vertigo, Black Label) and says the 2013 Constantine "returned the character to the mainstream DC Universe".
- WildStorm in the registry is now an imprint of DC (it was a plain studio).
- Checked: all 120 GCD-sourced volumes match the saved GCD pages (comics.org now refuses automated requests, so the check used the pages fetched during research). WildC.A.T.s: Covert Action Teams covers only GCD's first series record, #1–20 (August 1992 – May 1995); the later issues to #50 (1998) are not in yet.
- Flags: Batwoman (2011) starts January 2011 per the GCD (the #0 issue), before the New 52 launch; its era is New 52 by title. Injustice: Year Zero and DCeased: Hope at World's End are year-only. Not written: Justice League Europe / America (1989), the 1973 and 1980–84 Legion series, other WildStorm titles, 2026 events without articles.

## Marvel comics gaps (2026-12-02, R-88)
- Research `data/sources/research/comics-marvel-gaps.json` (70 titles, 191 volumes), applied by `2026-12-01-comics.ts` (which now reads events, flagship and gaps files). Dates are cover dates from Wikipedia's "List of Marvel Comics publications" tables (row quoted per volume) and the Marvel 2099, Marvel Comics 2, What If, Timestorm, Last Hero Standing and Last Planet Standing articles. Spot check: 15 of 15 match live Wikipedia.
- Added: 616 flagships Black Panther, Captain Marvel / Ms. Marvel (Carol Danvers), Ms. Marvel (Kamala Khan), She-Hulk, Guardians of the Galaxy, Hawkeye, and Spider-Girl vols. 2–3 (Anya Corazon, 616); the 2099 line (16 titles) and MC2 (13); Exiles, Marvel Zombies minis, What If? vols. 1–4 and Timestorm in standalone.
- New continuities, each a separate reality per Wikipedia: Marvel Knights 2099 (Earth-2992, not the 2099 line), New Universe (1986–89 plus Untold Tales 2006), newuniversal (2007, kept apart from the New Universe), Marvel 1602, the Earth X trilogy, Marvel Adventures (all-ages, outside 616).
- Where sources disagree, the list's cover date is used (MC2 titles: the Marvel Comics 2 article) and the volume note names both.
- Defaults: the 2099 Exodus / Dark Genesis books, Secret Wars 2099 and the 2024–26 minis go in the 2099 line because the Marvel 2099 article groups them there; their Earth-928 status is not stated. Web of Spider-Man (2009) stays only in 616 (its Spider-Girl back-ups are MC2).
- To recheck: Marvel Zombies (2005–06 event entry) against the list's Feb–Jul 2006. Not written: What If? vol. 5 on, Araña, Amazing Fantasy vols. 2–3, Edge of Spider-Verse, Deadpool 2099.

## Star Wars comics (2026-12-02, R-87)
- Script `scripts/migrations/2026-12-02-star-wars-comics.ts`; research `data/sources/research/comics-star-wars-2026-12-02.json` (one source: Wikipedia, List of Star Wars comic books; Publishing Date and Timeline cells quoted per unit). Spot check: 20 of 20 entries match the live list.
- Placements are `inferred`: the Timeline column cites a fan site in places. "0.5 ABY" bounds keep their label and are stored rounded toward year 0. Year storage follows the existing convention (BBY negative, 0 = 0 ABY).
- Inserted after existing entries that start in the same or an earlier year; existing entries keep their relative order (order_index renumbered, ids unchanged).
- Kanan: the list gives the present-day year (4 BBY) and flashbacks to 19–18 BBY; placed at 4 BBY.
- Publisher comes from the list's section headings (Marvel, Dark Horse, IDW); Ewoks and Droids were Marvel's Star Comics imprint.
- Not included: one-shots, crossover tie-ins, Star Wars Tales, Infinities, strips and manga, cancelled books, some minor Legends series. No per-volume (trade) split for long series.

## Comics timelines (2026-12-02, R-86)
- Script `scripts/migrations/2026-12-02-comics-timeline.ts`; research in `data/sources/research/comics-chronology-2026-12-02.json`.
- No in-universe calendar exists for Marvel or DC comics. The sources only give the sliding-timescale rule:
  - Marvel: the Fantastic Four origin is about 15 years before the present (Tom Brevoort, 2025, "no formula"); 13 years in the 2008 Official Handbook A–Z and 7 years in the 1980s (Marvel Database, Glossary: Sliding Timescale).
  - DC: a sliding timescale applies (DC Database, New Earth). Fixed intervals only: the one-year skip after Infinite Crisis (told in 52), New 52 "five years ago" (Justice League vol. 2 #1), Rebirth removing ten years (DC Database, Prime Earth).
- So story order stays publication order, now headed by era (`calendar.headings` names the grouping scheme):
  - Marvel: new "Comics age" grouping, Golden 1938–1956, Silver 1956–1970, Bronze 1970–1985, Modern 1985– (Wikipedia intros), assigned by the year a volume or event started. A volume spanning ages sits under the age it started in.
  - DC main line: the existing "Comics era" grouping (reboot eras).
  - Marvel 2099, Absolute, Earth One and the standalone collections get a note only. 2099 is not given year 2099 per entry, because some volumes are set in the present day.
- In-universe placements (labels only, all `inferred`, quoted in the unit note):
  - Marvel Chronology Project calendar (Jan 2008 edition, one contributor, unofficial; counts FF #1 as Year 1): Maximum Security (Year 20) through Secret Invasion (Year 24), 13 events. Its numbering does not match the official 13-year window; it is shown as the fan chronology it is. Only year headings and event names are cited (the site asks for credit when reposting).
  - DC Database: Infinite Crisis (just before the missing year), 52 (the missing year), Batman: Zero Year (about five years before the New 52 present), The Long Halloween (early in Batman's career), DC One Million (853rd century).
- Not used: Ultimate Universe 6160 "1963–2024" (unchecked, D-89); MC2 "about 15 years earlier" is in the continuity note only.

## Marvel and DC comics (2026-12-01, R-85)
- Script `scripts/migrations/2026-12-01-comics.ts`; research in `data/sources/research/comics-{marvel,dc}-{events,flagship}.json`. Dates are from Wikipedia infobox or list-page lines (quoted in each unit's release note). The script rebuilds the comics continuities from those files each time it runs.
- Order and dates:
  - No in-universe years (sliding timescale). Story order is publication order, marked `inferred`. Era headings and fan-chronology years were added later (see "Comics timelines", R-86).
  - Event dates from story-arc infoboxes span the whole storyline, including tie-ins.
  - Some DC events are year-only, from Wikipedia's crossover table.
  - When the end is given only as the start's year (e.g. "2011" after "May 2011"), it is dropped.
  - Volumes with no date in any source are left out (R-79): Superman vols. 2–3, Aquaman vol. 5, and three others.
- Placement:
  - Events are stored as comics (limited series), with "Crossover event." in the notes. Same-name events get their start year (Secret Wars [1984] / [2015], Heroes Reborn [1996] / [2021]).
  - Line-wide initiatives (Dark Reign, Heroic Age, Marvel Legacy, Dawn/Reign/Fall of X) are included and flagged.
  - Placed as defaults, since Wikipedia doesn't say which continuity they belong to:
    - Age of Apocalypse and Age of X: in 616 (published as 616 line events).
    - Spider-Gwen (Earth-65), Punisher MAX, Marvel Noir, Marvel Zombies and Mangaverse: in Marvel standalone.
    - The Long Halloween, Dark Victory and Tales from the Dark Multiverse: in the DC main line.
    - The Killing Joke, Watchmen and V for Vendetta: in DC standalone.
  - DC main-line volumes carry the era in which they started (Comics era filter).
- Imprints: an imprint is a label when the whole title was published under it. A per-volume imprint (Daredevil vol. 2, Marvel Knights) goes in that volume's notes.
- Known gaps (no dated Wikipedia source yet):
  - Marvel: Black Panther, Captain Marvel, Ms. Marvel, She-Hulk, Guardians of the Galaxy, Hawkeye.
  - DC: Justice League (1960/2011/2018), Justice League International, Green Arrow, Doom Patrol, Legion of Super-Heroes, Superboy, Booster Gold, Batwoman, Batman and Robin; also the events Onslaught and Korvac Saga.


## Screen tie-in comics (2026-12-02, D-90)
- Script `scripts/migrations/2026-12-02-screen-tie-in-comics.ts` reads `data/sources/research/tie-ins-2026-12-02.json`. Official tie-in comics are added to the screen continuity they belong to. Flagged like the MonsterVerse and Kelvin comics: type `comic`, title notes start with "Tie-in comic", ids end in `-tie-in-comic` or `-dcau-tie-in`. Canon tier is `core`, except Adventures of Supergirl (`adjacent`: Wikipedia says it does not directly tie into the show).
- MCU (29): only the tie-ins that tell their own story, from the "MCU-set titles" table of Wikipedia's tie-in comics article. Plain film adaptations and the Prelude volumes Wikipedia lists as adaptations are left out. Arrowverse (7), Smallville Season Eleven (7: main series, Effigy and Valkyrie interludes, Alien, Lantern, Chaos, Continuity). DCAU (9 titles, 13 units): the comics already in "DC Animated Universe comics" are moved into dcau with their original ids (dates and sources unchanged), and that continuity is removed once empty.
- Placement: "stated" only where a source gives the setting (Public Identity, Black Widow Strikes, Captain Marvel Prelude, Black Panther Prelude, Arrow Season 2.5, The Flash: Season Zero, The Dark Archer, Smallville Season 11, Spider-Man Season 2 prequel). All others sit beside the film or season they tie into ("inferred", note says so). No in-universe years are entered; the Ant-Man Prelude's "mid-1980s" is a label only. Eternals: The 500 Year War is ambiguous about "1520" (comic or film), so no year.
- Release dates: first release (digital where it came first), with the print dates in the note. Smallville Season Eleven dates conflict between Wikipedia (cover dates) and the DC Database (print volumes); both are in the notes. Alien, Lantern, Chaos and Continuity use the DC Database print dates, which trail the digital run (Wikipedia: concluded November 2014). Dragon Man (2026-09-30) is only "scheduled" on Wikipedia.
- Left out: Smallville Hollow/Titans arcs (no dates), Smallville: The Comic (2002) and the 2003-2005 ongoing (no sourced start date), Arrow/Supergirl preview comics, MCU "inspired by" tie-ins (pre-2012 and non-canon).

## Major reference entries and the Ultimate Universe check (2026-12-02, D-96, D-89)
- Script `scripts/migrations/2026-12-02-major-refs.ts`; research `data/sources/research/major-refs-2026-12-02.json` (every missing entry with its link, redirect target, verdict and reason).
- **"Major" means:** the list row links to an English Wikipedia article about that work itself. Checked with the MediaWiki API (`redirects=1`): a direct article whose subject is the work, not a redirect into a larger article, and not a character, group, creator, film or list (e.g. "Gifted" links to Astonishing X-Men, "Minimum Carnage" to Cletus Kasady, the 2021 "Inferno" to Moira MacTaggert: minor). Bond exception (D-96): official continuation novels by Fleming-estate authors count without an article (With a Mind to Kill, The Hook and the Eye). Film novelisations by Gardner and Benson and the short stories are minor (their link goes to the film or to the collected-stories article).
- **Added:** Marvel 52 events (616 line, plus Ultimate War and Ultimate Six in Earth-1610), DC 16 events (main line), Bond 34 books. Comics: release date as printed in the list (year or year-month, no end date), story order by publication (`inferred`, sliding timescale), era or age by date. Two DC placements are defaults: "Flash of Two Worlds" (spans Earth-One and Earth-Two, so main branch) and "Superman: Whatever Happened to the Man of Tomorrow?" (the list files it under Pre-Crisis; whether it is main-line continuity is not stated).
- **Bond placement:** Gardner and Benson books go into the existing Gardner/Benson continuity (publication order, no year; Licence Renewed stays first). With a Mind to Kill is "a sequel to Ian Fleming's The Man with the Golden Gun" per the list, so it sits after it in the Fleming continuity (no year, `inferred`, `adjacent`). New continuities, none merged with another, all release order with no calendar: Young Bond (Higson, Cole), The Moneypenny Diaries (Weinberg), film novelisations and companion books (Wood's two novelisations, Pearson's biography; no link to the Eon films yet), Felix Leiter novels (Benson; setting not given by the sources checked). The format "hardcover" is the registry default, not checked per book.
- **Not added (minor):** 233 findings are in data/reference-ignore.json with the reason "Minor: no article of its own (D-96: major only)": Marvel 159, DC 54, Bond 20. This includes redirects to a section of a bigger article and links that lead to another subject, so the reason is shorthand for "no article about the work itself".
- **Left as reported, debatable:** the dataset's event dates come from each event's own infobox and span prelude and tie-ins; the list differs for Annihilation (2005-11 vs 2006-05), Annihilation: Conquest (2007-08 vs 2008-01), Dark Reign (2008 vs 2009-09; our infobox note says Feb 2009), Avengers vs. X-Men (2012-04 vs 2011-12, our date is the series' first issue), Batman: War Games (2004-10 vs 2003), Timestorm 2009/2099 (2009-06 vs 2009-10), plus same-name series matches (Uncanny X-Force, Showcase, Justice League International, Green Lantern Corps). Bond: Griswold's chronology puts Diamonds Are Forever before Casino Royale and On Her Majesty's Secret Service after Octopussy/Living Daylights; ours follows other sources. The Marvel 2099, Star Wars comics and remaining 2099/Star Wars findings were outside D-96 and are untouched.
- **D-89, Ultimate Universe (Earth-6160): left undated.** Wikipedia (Ultimate Universe, Premise): "Upon arrival in 1963, he uses his knowledge of future events and technology to seize control of the world" and "By 2023, the Maker has fully transformed the world into a series of political spheres". The first is the start of the Maker's rule, the second the state of the world at Ultimate Invasion (2023). Neither says what year the monthly books are set in. The only in-story timers are "The City scheduled to open up in 24 months" and the publication labels One Year In / Two Years In; no source says the line runs in real time. The Marvel Database page (the "1963-2024" claim) could not be fetched (HTTP 402), so that claim stays unconfirmed. The continuity has a note saying so.

## Film release dates: first release anywhere (2026-12-02, D-97, R-96)
- Rule (your decision): every film, in every franchise, is dated by its first release in whichever country it came out first. Migration `scripts/migrations/2026-12-02-first-release-dates.ts`, from the `released` field of each film's own Wikipedia infobox (cached with revision ids in `data/sources/research/first-release-2026-12-02.json`; report in `first-release-report-2026-12-02.json`).
- Counted: a date whose place is a country, several countries, no place, or a general-release medium ("digital", "DVD and Blu-ray"). Not counted: festivals, conventions, venues and cities ("Cannes", "San Diego Comic-Con", "Odeon Leicester Square", "New York City"); see D-99.
- Only full dates are used, and a date only moves earlier. Where ours is earlier than every infobox date (15 films, e.g. Resident Evil sequels dated by their Japanese release), it is left and listed. Skipped: films that share one article with other titles, and upcoming films whose page redirects into a franchise article.
- 77 changed, e.g. the Bond films to their UK dates (Dr. No 1962-10-05), Superman II to Australia (1980-12-04), Char's Counterattack to 1988-03-12 (Japan; we had the 2002 US DVD), Robocop 3 to Japan (1993-04-18), the Hobbit films to New Zealand. The old date and its note are kept in the new note.
- 20 films list only a city, festival or edition (Rocky: New York City; Hellraiser: London; Batman Beyond: Return of the Joker by edition) and keep their current date.

## New universes: Voltron, Robotech, Macross, Masters of the Universe, ThunderCats, G.I. Joe (2026-12-02, D-98)
Research in `data/sources/research/research-<id>.json` (Wikipedia revisions with quotes per date); built with the generic bootstrap. Power Rangers was already in the Super Sentai universe, so it is not a universe of its own (missing titles are added there instead).
- **Voltron** (6 continuities): the 1984 series with Fleet of Doom, The Third Dimension ("set five years after") and Voltron Force (sequel) as one line; Legendary Defender (a "reboot") with its Lion Forge comics; the 2027 live-action film; comics by publisher (Devil's Due, Dynamite, modern). No in-universe years in any source: story order is release order with the sequel wording. Beast King GoLion is not in the dataset, so no adapts link yet. Left out: Cubes of Olkarion, VR Chronicles, the Robotech/Voltron crossover (no dates).
- **Macross** (6): the Studio Nue chronology with years from the Macross article's fictional-chronology table (`stated`; the original series 1999–2012 as one range, prologue to the end of Space War I); Macross II separate (parallel world, 2092 from a CD booklet the article cites); Do You Remember Love? with Flash Back 2012, the Plus movie edition and the Frontier and Delta films as their own continuities linked as retellings/re-edits. Conflicting release dates resolved by the work's own article (Zettai Live 2021-10-08; Macross 7: Trash 1994-10-18).
- **Robotech** (3): the Harmony Gold chronology ("according to Harmony Gold": Macross Saga 1999–2014, Sentinels 2022, New Generation 2031–2044, Shadow Chronicles 2044–); the Del Rey novels separate (diverging chronology); the 2017 Titan reboot separate. Sentinels and The Movie `adjacent` (secondary continuity), Love Live Alive `non-placeable`. Robotech adapts the Macross, Southern Cross and Mospeada titles by links only. The three sagas carry the whole 1985 run's dates (no per-saga dates cited).
- **Masters of the Universe** (6): Filmation He-Man, The Secret of the Sword, She-Ra, the Christmas Special and New Adventures as one line ("the same continuity"); Revelation and Revolution on a branch of it (a sequel to the 1983 series "ignoring" She-Ra); the 1987 film, 2002 series, She-Ra 2018, the 2021 CGI series and the 2026 film each their own. 2026 film dated 2026-06-05 (general release; the 05-18 Chinese Theatre premiere is not a release). No in-universe dates.
- **ThunderCats** (6): 1985, 2011 and Roar series separate (reboot links); comics by publisher (Star/Marvel UK, WildStorm "non-canon", Dynamite). ThunderCats Ho! kept as its own unit. Dynamite 2024 dated to the announced debut month (not verified as published).
- **G.I. Joe** (11): Sunbow series, The Movie (1987) and the DiC series as one line ("a continuation"); Extreme, Sigma 6, Resolute, Renegades, the 2009/2013 films and Snake Eyes (2021) each their own; comics as Marvel/IDW/Skybound A Real American Hero, Devil's Due (continues Marvel, "or an alternate universe" per Hasbro), IDW and the Energon Universe. Retaliation dated 2013-03-27 (France, first country). No in-universe dates.
- Cast and crew not fetched yet (bootstraps write empty credits).

## Power Rangers gaps and G.I. Joe (2026-12-02)
Research: `data/sources/research/research-power-rangers.json`, `research-gi-joe.json`. Power Rangers stays inside the super-sentai universe (no separate universe: ids are permanent); the gaps were added by `scripts/migrations/2026-12-02-power-rangers-gaps.ts`.
- **Power Rangers, checked:** all 25 existing TV/film titles match the Wikipedia list of Power Rangers series (dates, episode counts, season units); nothing was changed except the studios.
- **Power Rangers, added:** the 2010 Mighty Morphin re-version (`re-edit`, in `pr-main` after RPM, `re-edit-of` the original) and 9 BOOM! Studios comics in three new continuities: `pr-boom-original` (7, incl. Power Rangers Unlimited: Hyperforce, 2023-07-19), `pr-boom-prime` (Prime, a reboot of BOOM!'s continuity per Wikipedia) and `pr-boom-second-reboot` (Once a Ranger, 2026). Comics are their own continuities, not the TV one. Go Go Power Rangers is a prequel but is placed by release date.
- **Studio fixes** (the dataset had Saban Entertainment for everything): per the Power Rangers article, BVS Entertainment for Wild Force to RPM, Saban Brands for Samurai to Ninja Steel, Allspark for Beast Morphers, Entertainment One for Dino Fury and Cosmic Fury, Hasbro for Once & Always (first company in its infobox). New registry studios: bvs-entertainment, saban-brands, allspark, hasbro, boom-studios.
- **Judgement calls left as they were** (open for the user): RPM stays in `pr-main` although Wikipedia only files it under "Television series about parallel universes" and calls Lost Galaxy to RPM "self-contained" (a separate continuity was considered); the Turbo movie stays in `pr-main` although it is a standalone sequel to the 1995 film, which Wikipedia puts in an alternate timeline; Once & Always is placed last, as Wikipedia calls it a sequel to Cosmic Fury. The `adapts` links to Sentai were not re-read. 2017 film date: US release 2017-03-24, not the 03-17 Berlin premiere. BOOM! Prime start: 2024-11-13 (list table) vs 11-14 (article text).
- **G.I. Joe** (config/seed hand-written, bootstrapped by the user): 11 continuities. Sunbow series + The Movie + DiC series are one (DiC "is a continuation of the Sunbow show"). Extreme, Sigma 6, Resolute, Renegades, the Rise of Cobra/Retaliation films and Snake Eyes (2021 reboot) are each their own, because no cited source ties them together. Comics: Marvel ARAH + IDW revival (2010) + Skybound #301 are one (each "picks up" the previous); Devil's Due (ARAH vol. 2 and America's Elite) is separate and linked, as Hasbro calls it "a continuation ... or an alternate universe"; IDW's 2008 series is a reboot; Skybound's Energon Universe line is separate.
- **G.I. Joe dates:** no in-universe years anywhere (relative, release order, `inferred`). First public release: The Movie 1987-08-25 (direct-to-video; the 2022 Fathom screenings are not the first), Rise of Cobra 2009-08-07 (the 07-31 Andrews AFB event is a premiere; foreign dates unchecked), Retaliation 2013-03-27 (France before the US). Resolute is dated from its Adult Swim Video webisodes (April 2009), not the later TV broadcast. Extreme and Sigma 6 are one unit each (per-season dates not read). Left out for lack of dates: Special Missions, Spy Troops, Valor vs Venom. Skybound ARAH #301: 2023-11-14 (comic-books table) vs 11-15 (series infobox). Studios: Hasbro, 4Kids, Darby Pop and Devil's Due were added for G.I. Joe; the lint "stranded" finding for G.I. Joe: Origins is right (Wikipedia says it is set before the main series) and is kept at its release position.

## New universes, 2026-12-03 (23 franchises)
Hand-written configs and seeds (`scripts/bootstrap/<id>.*`), research with revids and date quotes in `data/sources/research/research-<id>.json`. Same rules as the 2026-12-02 batch: sourced dates only, first general release anywhere (festivals and one-off event screenings excluded, D-99), reboots, book lines and comic publishers as separate continuities, major entries only (D-96). Titles carry no Wikipedia disambiguators like "(2014 film)"; the app adds [year] for same-name titles. Tekken: Blood Vengeance is an explicit exception in the first-release migration (the earlier US date was a one-night event screening).

Process note: an incomplete `--dry` flag in `universe.ts` let the helpers' validation runs write real data for 16 universes. Each was checked: data written after its final seed edit was kept and enabled (it lacks Wikidata ids and runtimes, because the Wikidata cache was fetched later); His Dark Materials was written before its last seed edit. With the user's OK (D-101) all 16 were then rebuilt with `--force` after the Wikidata fetch, so they now have Wikidata/TMDB/IMDb ids and runtimes, and His Dark Materials is enabled. Voltron was briefly overwritten and restored from the 2026-12-02 snapshot (identical data, re-enabled).

- **Castlevania:** Castlevania (hand-written 2026-12-03, research-castlevania.json). Three continuities: the original Konami game chronology, the Lords of Shadow reboot, and the Netflix series (Castlevania 2017-21 and Nocturne 2023-). In-universe years for the games come from Wikipedia's Template:Castlevania chronology (rev 1383841092), which cites Konami's 2007 Japanese timeline page and the 2006 poster; those are entered as stated. Four games the template marks as retconned (Legends 1450, Circle of the Moon 1830, Legacy of Darkness 1844, Castlevania 64 1852) are kept as adjacent titles with disputed years. Games with no year (Vampire Killer, Haunted Castle, Castlevania Chronicles, Dracula X, The Dracula X Chronicles, The Adventure ReBirth) are placed right after the game they remake or re-imagine, with relative precision and a note saying so. Netflix Castlevania season 1 is dated 1476 as inferred (Lisa burned 1475, war begins one year later per the article's plot); seasons 2-4 are undated. Release dates are the earliest infobox date (usually the Japanese release); Castlevania Belmont's Curse (2026-10-15) is already released as of the revision read.
- **Five Nights at Freddy's:** Five Nights at Freddy's (hand-written 2026-12-03, research-five-nights-at-freddys.json). Three continuities: the eleven main games (order by release, no story order is sourced), the two Blumhouse/Universal films (second film is a sequel set 18 months after the first), and the Silver Eyes novel trilogy. No in-universe years are given by the cited Wikipedia articles, so everything is relative/undated. FNaF 2 has two dates on Wikipedia (infobox November 10, 2014; list article November 11, 2014); the game's own infobox is used. The 2023 film is dated 2023-10-25 (UK release, two days before the US release); the 2025 film is dated 2025-12-05 (US opening; the 2025-12-02 TCL Chinese Theatre event is a premiere). Pizzeria Simulator, Ultimate Custom Night, Help Wanted 2, Secret of the Mimic and the novels have no own Wikipedia article in the revisions read, so their dates come from the list article.
- **Minecraft:** Minecraft (hand-written 2026-12-03, research-minecraft.json). Five continuities: the Overworld games (ordered by release), Telltale's Story Mode (two seasons), the live-action Minecraft films (A Minecraft Movie 2025; A Minecraft Movie Squared, scheduled 2027-07-23, filming began May 2026), the announced Netflix animated series (no title or date, so it is the one title left without a release date) and Max Brooks's Island novels. Nothing carries an in-universe year. Minecraft itself is dated 2009-05-17 (first public alpha) rather than the 2011-11-18 full release, because the franchise article says it was publicly available from 17 May 2009; Minecraft Earth is dated by its 2019-10-17 early access. A Minecraft Movie is dated by its 2025-04-04 US/Sweden release; the 2025-03-30 London premiere is not used. Dungeons II (2026-09-29) is already released.
- **Tekken:** Tekken (hand-written 2026-12-03, research-tekken.json). Five continuities: the games (order by release, the numbered games' canon story order), the 1998 anime OVA (stated non-canon), the 2009 live-action film with its 2014 prequel (the prequel first in story order), the CGI film Blood Vengeance (an alternative story between Tekken 5 and 6) and Netflix's Bloodline (adapting Tekken 3). No in-universe years exist in the sources, so all units are relative. Release dates are the earliest infobox date, usually the arcade release; Tekken 2 and 3 and Tag Tournament have only month precision in the sources (Tekken 2 has a conflicting June 21, 1995 US Copyright Office date in a footnote). The 2009 film is dated 2010-03-20 (Japan theatrical), not the 2009-11-05 American Film Market screening. Blood Vengeance is dated 2011-09-03 (Japan) because the 2011-07-26 US/Australia event was a one-off screening. Tekken Tag Tournament is non-placeable (Wikipedia: not canon to the main storyline); Tag Tournament 2 is adjacent because its canon status is not stated.
- **Warhammer 40,000:** Warhammer 40,000 was hand-seeded on 2026-12-03 from Wikipedia revisions cited per unit, keeping to major entries only: main video games with their own articles, the screen works, and three Black Library series with articles. The setting is tabletop-based with no single canon, so works are grouped by medium into four continuities ordered by release; the Horus Heresy sits first in the Black Library continuity because Wikipedia states it is 10,000 years before the main setting (31st millennium, entered as a stated relative position, no year). Release dates are the first date in each infobox (e.g. Fire Warrior's German release); Boltgun's Nintendo Switch 2 date is a future one in the cited revision and is only in the note. Angels of Death and the two announced Amazon projects (live-action with Henry Cavill, animated series based on the Secret Level episode) have no dates in the source. Hammer and Bolter mixes 40K and Age of Sigmar.
- **Dungeons & Dragons:** Dungeons & Dragons was hand-seeded on 2026-12-03 from Wikipedia revisions cited per unit. Each campaign setting is its own continuity: Forgotten Realms holds the games, Drizzt novels and Honor Among Thieves in release order (the only sourced years are 1368 DR for Baldur's Gate and 1369 DR for its sequel); Dragonlance novels, the 2008 Dragonlance film (an adapts link to the novel, as screen adaptations stay separate), Greyhawk and Planescape each get a continuity, as do the 1983 cartoon and the 2000-2012 film line. Release dates: Baldur's Gate uses 1998-12-21 (a footnote mentions a 1998-11-30 date from later sources); Honor Among Thieves uses Australia 2023-03-30 as the first general release (SXSW 2023-03-10 is a festival); Wrath of the Dragon God uses the infobox 2005-10-08 although the prose says the Sci-Fi premiere was 2005-10-10; Book of Vile Darkness uses UK direct-to-DVD 2012-08-09 (the Wrath article says 2012-08-29). Baldur's Gate 3 uses the full release (2023-08-03); early access began in October 2020. Note: data/terminator/titles.json has a title named "Dungeons & Dragons" which is Terminator: The Sarah Connor Chronicles season 2 episode 6 (air date 2008-02-18, per that file), not a D&D adaptation; it was not edited.
- **The Crow:** The Crow was hand-seeded on 2026-12-03 from Wikipedia revisions cited per unit. It has eight continuities: the original 1989 Caliber comic; four later comic runs, each a separate publisher run with its own avatar/take (Kitchen Sink 1996-98, London Night's Crow/Razor 1998, Image 1999, IDW 2012-2020), listed at series level with year-only dates from the franchise and comics articles; the 1994 film with City of Angels, Salvation, Wicked Prayer and the 1997 game as a loose film line (each is called a stand-alone sequel); the 1998 TV series, which ignores the film sequels; and the 2024 reboot. Release dates: Salvation uses the 2001-03-20 direct-to-video date (the 2000-09-15 Spokane test run is a venue release; the franchise article's January 23, 2000 is a conflicting date, not used); Wicked Prayer uses 2005-07-19 (the Seattle 2005-06-03 date is a festival); the 2024 film uses France 2024-08-21, the first release. Wicked Prayer is also an adaptation of Norman Partridge's 2000 novel (not in the dataset).
- **Jack Reacher:** Jack Reacher (hand-written 2026-12-03 from Wikipedia revisions in the research file; ids prefixed reacher-). 31 book units in story order per the 'In-story chronology' list of the novel-series article (Second Son, The Enemy, The Secret, Night School, The Affair, then Killing Floor to Exit Strategy); story years only where that list gives them (1974, 1990, 1992, 1996, 1997), all other books order-only. Release dates are first-release dates from the article infoboxes (UK Bantam Press dates where the infobox lists UK first, e.g. 61 Hours 2010-03-18; A Wanted Man 2012-08-30 and Never Go Back 2013-08-29 differ from the series table's later US dates); for The Secret, Better Off Dead, No Plan B, In Too Deep and Exit Strategy no Wikipedia article was found, so the dates come from the novel-series table (full dates). The Midnight Line uses the table's 2017-11-07 (its infobox says only November 2017). Publisher is the UK Bantam Press for books whose infobox lists it, otherwise Delacorte Press. Films: premieres (2012-12-10 London, 2016-10-16 New Orleans) are not counted; first general release used. Reacher seasons 5 and 6 and Neagley season 2 are included as renewed with no date. Reacher season 4 and Neagley are dated 2026 in the cited revisions (both finished/premiered 2026-09-16).
- **His Dark Materials:** His Dark Materials (hand-written 2026-12-03 from Wikipedia revisions in the research file; ids prefixed hdm-). Books continuity is ordered-only (no years); order: Once Upon a Time in the North, La Belle Sauvage, the trilogy, Lyra's Oxford, Serpentine, The Secret Commonwealth, The Rose Field. Two placements are inferences: Once Upon a Time in the North before La Belle Sauvage (it is a prequel whose events precede The Subtle Knife by about 35 years, while La Belle Sauvage is 12 years before Northern Lights), and Serpentine after Lyra's Oxford (both set when Lyra is a teenager; no source orders them). Release dates are article infobox first dates (UK where listed first). The Rose Field (2025-10-23) is already published, so there is no announced-but-unreleased volume; its page count is not in the cited revision. The 2007 film uses the UK release (2007-12-05); the London premiere (2007-11-27) is not counted. Series 3 of the TV series premiered on HBO first (2022-12-05).
- **Paddington:** Paddington (hand-written 2026-12-03 from Wikipedia revisions in the research file; ids prefixed paddington-). Books: the 14 numbered main-series collections of the Wikipedia book list (the first through 'fourteenth collection'); release dates are years only (the list gives only the year; the Michael Bond bibliography agrees); the picture books and Blue Peter volumes are left out as non-main. Publisher is Collins for 1958-1979 and HarperCollins after (Bond bibliography). TV: four series, each its own continuity; the 1976 series' episode-table dates are used (S1 1976-01-05 to 1976-05-20, S2 1979-10-22 to 1980-04-18) because its prose contradicts itself (1978-79 vs October 1979). The 2019 series has season counts 41/50/34 (episode-list article) that sum to 125 while its infobox says 117 episodes; season counts follow the list article and the discrepancy is noted. Films use first general release: 2014-11-28 UK, 2017-11-10 UK (world premiere 2017-11-05 not counted), 2024-11-08 UK (world premiere 2024-11-03 not counted); Paddington 4 is in development with an estimated 2027-28 release, so no date. Musical date is the first public (preview) performance 2025-11-01.
- **Bridgerton:** Bridgerton (hand-written 2026-12-03 from Wikipedia revisions in the research file; ids prefixed bridgerton-). Books are in publication order (the series article's list); story years are given only for the four novels that have articles, from their plot text. To Sir Phillip, When He Was Wicked and It's in His Kiss have no article of their own (the latter two redirect to the series article or to a song article), so their dates come from the Julia Quinn bibliography table; for the others the article infobox date is used and conflicts with that table (The Viscount Who Loved Me 2000-12-05 vs 12-01; Romancing Mister Bridgerton 2002-07-01 vs 07-02) are noted. Netflix seasons 3 and 4 were each released in two parts; the unit date is the first part and the end date the second part (S3 2024-05-16 to 2024-06-13; S4 2026-01-29 to 2026-02-26). Seasons 5 and 6 are renewed and undated; the Violet Bridgerton prequel (greenlit October 2026) is undated and left unplaced at the end. The Quinn/Rhimes Queen Charlotte novel (2023-05-09 per the Julia Quinn table) is a TV tie-in so it sits in the Netflix continuity; its publisher is not named in the cited revision. Netflix order uses SORT_BY_YEAR with ranks so Queen Charlotte falls between seasons 2 and 3.
- **Tron:** Tron (added 2026-12-03, hand-written from Wikipedia). Two continuities: tron-main follows the 'Tron story chronology' box of the franchise article (Tron, Betrayal, Evolution, Uprising, Legacy, Identity, Catalyst, Ares); tron-2-0 holds Tron 2.0, which Wikipedia says Legacy retconned (linked with an 'ignores' link from Legacy). Discs of Tron (1983 arcade) is not in the chronology and was placed right after the film as an 'adjacent' title (judgement call). Only Betrayal has a stated year (1983); all other units are relative. Release dates use the first general release: Legacy 2010-12-17 (Tokyo premiere 2010-11-30 not counted), Ares 2025-10-10 (LA premiere 2025-10-06 not counted). Betrayal is dated year-month (October 2010) and Discs of Tron year-month (September 1983) because the sources give no day.
- **Riddick:** Riddick (added 2026-12-03, hand-written from Wikipedia). One continuity in story order from the franchise article's own descriptions (Butcher Bay and Dark Athena before Pitch Black). Dark Fury is dated by its DVD release (2004-06-15). Riddick: Furya is included as upcoming with no date: Wikipedia only says it was officially announced in February 2023 with Twohy writing and directing and Diesel returning. A web search found trade reports of a planned August 2024 production start in Germany, Spain and the UK, but no release date; that was not verified against a primary source and is not in the data.
- **Hotel Transylvania:** Hotel Transylvania (added 2026-12-03, hand-written from Wikipedia). Films continuity is in release order, which is also story order; Puppy! sits between films 2 and 3 because the article calls it a sneak preview of the third film, and Monster Pets sits between films 3 and 4 by release only. Puppy! and Monster Pets have no Wikipedia article of their own; their dates come from the franchise article (Puppy! with The Emoji Movie on 2017-07-28; Monster Pets online 2021-04-09, the earlier Cinemark-exclusive screenings are not counted). The Series season 1 is dated by the first episode's release on the Disney Channel app/YouTube/VOD (2017-06-20), which preceded the TV premiere (2017-06-25). Announced titles: The Haunting of Hotel Transylvania (2027-10-08, confirmed July 2026) and the Netflix series Motel Transylvania (release pushed to 'sometime in 2027', year only); the latter is placed in the films continuity because it follows Dracula and Mavis, but no source says how it connects.
- **Spawn:** Spawn (added 2026-12-03, hand-written from Wikipedia). Four continuities (comics, 1997 film, HBO animated series, announced King Spawn reboot film). Comics are in release order; the monthly series Spawn (from May 1992, ongoing), Curse of the Spawn (Sept 1996-Mar 1999), Sam & Twitch (1999-2004), Hellspawn (2000-2003), the Spawn's Universe one-shot (June 2021) and its three spin-off ongoings King Spawn (Aug 2021), Gunslinger Spawn (Oct 2021) and The Scorched (Jan 2022). Some dates are only month or year because the sources give no day. Spawn/Batman (1994 DC crossover, own article) is included as adjacent. The HBO series has 3 seasons of 6 episodes; season dates are the first and last episodes in the Wikipedia episode table. The King Spawn film has no release date and uncertain status: Wikipedia says that in September 2026 McFarlane said it was still in development with Blumhouse but he had not approved the screenplay (the 2025 release aim from June 2023 was missed).
- **Doraemon:** Doraemon (added 2026-12-03, hand-written seed from Wikipedia): six continuities (manga, 1973 anime, 1979 anime, 2005 anime, annual feature films, Stand by Me CG films). All release dates are the Japanese dates. The 46 feature films come from the Feature films table of 'List of Doraemon films' (rev 1388934070), one unit per film with id doraemon-film-<year>; the 46th (2027-03-05, Nobita's Steam-Powered Time Machine) is announced and so upcoming. The list article does not call any film a remake, so no remake links were added except film 45, whose own article says it 'serves as a remake of the 1983 film'. The 2020 film was released in August; there is no 2005 or 2021 film. The 2005 anime is ongoing (end date empty). Short films, F-Theater shorts, the Long Tales manga and video games are not included.
- **Gamera:** Gamera (added 2026-12-03, hand-written seed from Wikipedia): four continuities (Showa films, Heisei trilogy, Gamera the Brave, Gamera Rebirth), each a reboot per the Gamera article. 13 units; Japanese release dates from each film's infobox. Gamera: Super Monster (1980) is kept in the Showa continuity though Wikipedia says its Gamera is 'potentially a different individual' and the film 'a new story'. The 1995 film's infobox gives its date without a country; the Japanese date is used. Gamera Rebirth's first release is Netflix on 2023-09-07 (NHK G later broadcast 12 episodes).
- **Space Battleship Yamato:** Space Battleship Yamato (added 2026-12-03, hand-written seed from Wikipedia): five continuities (original line, Farewell alternate timeline, Yamato 2520, 2010 live-action film, 2199 remake line). Calendar is Gregorian because the series itself counts years as 2199 etc. Story order in the original line follows the franchise article's Timeline list; the 1977 film is a re-edit of the first series, Yamato III is placed before Final Yamato with a 'disputed' year (design documents 2205 vs. implied 2202-2203). The 2199 remake's first date is the Family Gekijo TV premiere on 2012-04-06, one day before the first cinema release (2012-04-07). Remake units cover films and TV together and use the earliest date and the TV end date. Yamato 2520's infobox says 1994-12-17 to 1996-08-25 while the article's timeline list says 1995-1996; the infobox is used.
- **Lupin III:** Lupin III (added 2026-12-03, hand-written seed from Wikipedia): eleven continuities (manga; Parts I, II, III, IV, 5 and 6; the Fujiko Mine / Lupin the IIIrd line; annual TV specials; standalone animated films/OVAs/ONAs; live-action films). The sources do not say whether the TV series or films share a story, so each series and the standalone films are separate and the specials and films are ordered by release. Part IV aired in Italy on Italia 1 from 2015-08-30, before Japan (2015-10-02 per its infobox, 2015-10-01 per the franchise article); the Italian date is used. Part III's end date differs between its own article (1985-12-25) and the franchise article (1985-11-06); the series article is used. The 1989 special's date differs too (list article 1989-04-01, franchise article April 4); the list article is used. The Fuma Conspiracy is listed as direct-to-video in the franchise infobox but has a Toho theatrical release in its own article, so it is typed as a film. The 27 TV specials come from the list article, one unit each. The Part IV special Italian Game sits in Part IV's continuity (the list article calls it a spinoff that reuses three episodes).
- **Don:** Don (universe `don`): two continuities. `don-1978` holds the 1978 film (released 12 May 1978 in India per the infobox; no earlier release elsewhere is given). `don-remake-line` holds Don: The Chase Begins Again (20 Oct 2006), Don 2: The King Is Back (23 Dec 2011) and the announced Don 3 (no date; Ranveer Singh announced in 2023 but reportedly out by 2026 per the Wikipedia Don franchise article, so the cast in the notes is flagged as unconfirmed). The 2006 film links to the 1978 film as a `remake`; the continuities are never merged. Don 3 is described by the same article both as 'a second sequel' (lead) and 'A reboot' (section); it is placed in the remake line as a sequel link to Don 2 (default). Release dates are Indian releases (all three are India-first).
- **The Family Man:** The Family Man (universe `the-family-man`): one continuity `family-man-main` with title `the-family-man` (seasons 1 to 3 as units: 2019-09-20, 2021-06-04, 2025-11-21, all Prime Video) and `farzi` (season 1 2023-02-10; season 2 renewed/announced in 2026 with no date, listed as upcoming). Farzi is included because Wikipedia states the two series share continuity and both have cross-cameos. Release dates are Amazon Prime Video worldwide launch dates from the episode overview tables. Studio d2r-films is Raj & DK's company (infobox: company = d2r Films).
- **Hercule Poirot:** Hercule Poirot (universe `poirot`): eight continuities. Book release dates are the first BOOK publication anywhere (US or UK edition; each note says which and gives the other), taken from the infobox and edition lists of each novel's article; where the source gives only a month or year the date is month- or year-precision (The Hollow 1946, The Labours of Hercules 1947 and The Under Dog 1951 are year only). Earlier magazine serialisations (often US, e.g. Saturday Evening Post, Collier's) are named in the notes but not used, because they are not books; Roger Ackroyd's 1925 London Evening News serialisation and The Murder on the Links' 1922 Grand Magazine serialisation would move those dates earlier. ITV series dates are the UK broadcast dates from the series overview. Screen release dates are general releases, not premieres (Branagh 2017: UK 3 Nov 2017, not the 2 Nov Royal Albert Hall premiere; Death on the Nile 2022: 11 Feb 2022 UK/US rather than the 9 Feb 2022 France/South Korea date that the article calls a world premiere; A Haunting in Venice: 15 Sep 2023 US rather than the 11 Sep Leicester Square premiere; 1974 film: 22 Nov 1974 UK from the text, the infobox says 21 Nov). The ITV series is linked to every Poirot book in the dataset because Wikipedia says it 'adapted every single novel and short story Christie had written about Poirot'. Hannah's last two novels (Silent Night 2023, The Last Death of the Year 2025) have no Wikipedia article in the cited revisions, so only the year from Sophie Hannah's article is used. The Hercule Poirot article writes the fourth novel as Kingfisher Hall, while its own article and the Sophie Hannah article use Kingfisher Hill.
- **Goosebumps:** Goosebumps (universe `goosebumps`): four continuities. Books: one title per series with its first-book date as the release (original series July 1992 to Dec 1997, Give Yourself Goosebumps July 1995, Series 2000 December 1997 per its own table although the Goosebumps article says 1998, HorrorLand 2008-04-01, Most Wanted 2012-10-01, SlappyWorld 2017-02-28, House of Shivers 2024 year only, Graphix 2006-09-01). Series end dates are filled only where a cited article gives them (original 1997-12, GYG 2000, Series 2000 2000, Graphix 2019). The 1995 TV series has four season units from the episode list (US Fox Kids dates; first release 1995-10-27; YTV in Canada also began in 1995 with no date given, so the earliest dated release is used). Films: 2015-10-16 and 2018-10-12 (the 2018-10-08 Culver City red carpet is a premiere and not used). 2023 series: season 1 2023-10-13 and season 2 The Vanishing 2025-01-10; cancelled in August 2025 after two seasons per Wikipedia. The films and TV series link to the original series with 'adapts' (loosely for the films, whose book monsters appear in a fictional-Stine story).

### Judgement calls in the 2026-12-03 universes (defaults in use)
- **Castlevania**
  - Should the four retconned games (Legends, Circle of the Moon, Legacy of Darkness, Castlevania 64) stay in the original continuity as adjacent/disputed entries, or move to their own 'retconned' continuity? Default: Kept in castlevania-original with canon tier adjacent and confidence disputed, years from the pre-retcon Konami chronology.
  - Haunted Castle, Vampire Killer, Chronicles, Dracula X and the remakes have no chronology year; is placing them right after the game they remake acceptable? Default: Yes: relative precision, no year, placement noted.
  - Should Castlevania Judgment, Harmony of Despair and the mobile/arcade spin-offs be added as non-placeable entries? Default: No: main-series games only, spin-offs listed in not_included.
  - Netflix Castlevania seasons 2-4 carry no year; derive 1476+ from the article or leave undated? Default: Left undated (relative 'After season N'); only season 1 is inferred as 1476.
  - Cross-universe links not added: Castlevania series cameos in Super Smash Bros. Ultimate (Simon and Richter Belmont, Nintendo universe) - not added; Konami crossovers (Contra: Hard Corps, Konami Wai Wai World, Super Bomberman R) - no title in the dataset yet, not added; Captain N: The Game Master (1989 cartoon) features Simon Belmont - not in the dataset, not added
- **Five Nights at Freddy's**
  - Should spin-off games (FNaF World, Special Delivery, Into the Pit) be added as non-placeable entries? Default: No: main-series games only.
  - Should the Fazbear Frights and Tales from the Pizzaplex anthology series be added as series-level entries even though they have no own Wikipedia article? Default: No: the brief limits series-level entries to those with articles.
  - Are the novels better placed in the games continuity (lore-connected) than as their own continuity? Default: Own continuity (books and screen/game stay separate), linked later by adapts/references if wanted.
  - The 2025 film general release may have started earlier than the US date in some countries; only the US opening and the premiere are in the article. Default: 2025-12-05 used; verify against another source if exact first release matters.
  - Cross-universe links not added: Freddy Fazbear and animatronic appearances in other crossover games (Fortnite Gaming Legend skins, announced for 2026-10-01 per the franchise article) - not added; Universal's Halloween Horror Nights attractions based on the films - not titles, not added
- **Minecraft**
  - Minecraft's first release: use the 2009-05-17 public alpha or the 2011-11-18 full release? Default: 2009-05-17 (first publicly available, per the infobox footnote); change to 2011-11-18 if only 'full' releases should count.
  - Should Dungeons, Legends and Earth be split from the Minecraft game into their own continuities since they share only a setting? Default: Kept together in minecraft-games (Wikipedia says Dungeons and Legends are set in the same Overworld), ordered by release, tier adjacent for the spin-offs.
  - Add Minecraft Blast and the other novels (The Crash, The Lost Journals, The End) later? Default: No: Blast is undated, the other novels have no articles in the revisions read.
  - The Island trilogy (The Mountain, The Village) has no own articles; kept because the Island article names them as direct sequels. OK? Default: Kept with dates from the franchise article.
  - Cross-universe links not added: Minecraft appears in Super Smash Bros. Ultimate (Steve, Alex, Zombie, Enderman as fighters) and other crossover DLC - not added; Minecraft is also adapted by the LEGO Minecraft line (Lego universe in the dataset) - not added as a link; A Minecraft Movie shares producers Legendary Pictures and Vertigo Entertainment with other titles in the dataset - not a story link
- **Tekken**
  - Should Tekken Tag Tournament 2 be treated as non-canon like the first Tag game? Default: Kept as adjacent; the revision read does not state its canon status.
  - Add the sub-versions with their own articles (Tekken 5: Dark Resurrection, Tekken 6: Bloodline Rebellion, Tekken 7: Fated Retribution) as separate units/titles? Default: No: main numbered games and Tag Tournament only.
  - Blood Vengeance first release: US one-off screening (2011-07-26) or Japan general release (2011-09-03)? Default: 2011-09-03 (the US event is described as a special one-off screening).
  - Should the Pokken Tournament crossover be added as a non-placeable title? Default: No: crossovers go in cross_universe_links only.
  - Cross-universe links not added: Street Fighter X Tekken (Capcom, 2012; PS3/Xbox 360 NA 2012-03-06 per its infobox) and the planned Tekken X Street Fighter - link to the existing street-fighter universe, not added; Pokken Tournament (2015) - Pokemon universe crossover, not added; Death by Degrees (2005, Namco spin-off starring Nina Williams) - own continuity possible later, not added
- **Warhammer 40,000**
  - Should the Secret Level episode and the announced animated series sit in the games continuity (after Space Marine 2) or in the screen continuity? Default: Games continuity, because Wikipedia says the episode 'takes place after the events of Space Marine 2'.
  - Should each Black Library series be expanded into per-volume units (the Horus Heresy has 65 volumes with a release-date table)? Default: No: series-level titles only, as the assignment allows.
  - Should the Dawn of War expansions (Winter Assault, Dark Crusade, Soulstorm) and the Space Marine Master Crafted Edition remaster be separate titles? Default: No: mentioned in the base game's note only.
  - Add Astartes and the short Warhammer+ series (The Exodite, Pariah Nexus etc.)? Default: No: Astartes has no Wikipedia article; the shorts have dates only in the Warhammer 40,000 article. Only Angels of Death (explicitly requested) was added.
  - Cross-universe links not added: Secret Level episode (wh40k-secret-level-episode) belongs to the Amazon Secret Level anthology; if a 'Secret Level' universe is ever added, link this episode to it (it is currently the only Secret Level episode in the dataset).; Warhammer Age of Sigmar / Warhammer Fantasy: Hammer and Bolter is based on both Warhammer 40,000 and Age of Sigmar; no Age of Sigmar universe exists in the dataset.; Dan Abnett wrote Ultramarines, Gaunt's Ghosts, Eisenhorn and the Horus Heresy opener and is a Darktide writer; no other dataset title depends on this.
- **Dungeons & Dragons**
  - Should Honor Among Thieves and its announced spin-off series sit in the Forgotten Realms continuity (the default) or in a separate 2023 film continuity? Default: Forgotten Realms, because Wikipedia says the film is set there; no link to the 2000-2012 films.
  - Baldur's Gate 3: use the 2023-08-03 full release or the October 2020 early-access date as the first release? Default: Full release 2023-08-03; the early access was a partial, unfinished first act.
  - Should Eye of the Beholder, Neverwinter (MMO) and the Dragonlance games be added once their settings are sourced? Default: No; only entries whose setting is stated in a fetched article were included.
  - The three 2000-2012 films are 'stand-alone sequels'. Keep them as one continuity or one each? Default: One continuity (film series), linked by sequel links.
  - Is the Legend of Drizzt series-level entry enough, or should its trilogies be units? Default: Series-level only, with the 1988 start year.
  - Cross-universe links not added: Terminator: The Sarah Connor Chronicles season 2 episode 'Dungeons & Dragons' (data/terminator/titles.json): an episode title only, no link added.; Baldur's Gate 3 article mentions Planescape (the Baldur's Gate and Planescape settings are separate continuities here; no link added).; Warhammer 40,000: the Warhammer 40,000 Wikipedia article says Games Workshop used to make miniatures for D&D and Warhammer Fantasy was derived from that context; no title-level link.
- **The Crow**
  - Should the Kitchen Sink miniseries each be their own continuity (each has a new avatar) rather than units of one title? Default: One continuity and one series-level title with five units, ordered by year.
  - Should the 1997 City of Angels game sit in the films continuity? Default: Yes, as an adjacent tie-in with an adapts link to the 1996 film.
  - Should the 1998 TV series be linked as a sequel to the 1994 film? Default: Yes, a sequel link to the 1994 film plus ignores links to the three film sequels, in its own continuity.
  - Add the Crow novels (1995-2001) or Sumerian reprints? Default: No: tie-ins without checked articles and reprints.
  - Cross-universe links not added: The Crow (2024 film): Lionsgate, Rupert Sanders; no dataset universe link added.; X-Files: IDW's 2014 one-shot The X-Files/The Crow: Conspiracy would cross over with an X-Files title if that universe exists; not added.; Mighty Morphin Power Rangers: Wikipedia notes a City of Angels cast member from it; no title-level link.
- **Jack Reacher**
  - Should the short stories without their own Wikipedia article (Deep Down 1986, Small Wars 1989, High Heat 1977 novella, etc., most with story years in the Wikipedia list) be added? Default: Excluded: the rule is short stories only if they have an article. Only Second Son is included.
  - Book publisher: use Bantam Press (UK, first-listed in infoboxes) or the US publisher (Putnam/Delacorte)? Default: Bantam Press for books whose infobox lists it; Delacorte Press for later books whose infobox lists only Delacorte and for books taken from the series table.
  - Place Neagley relative to Reacher season 5? Default: Release order (after season 4, before season 5): no source places it in story time.
  - Cross-universe links not added: No existing dataset universe found for the author-crossover short stories (Nick Heller, Temperance Brennan/Bones, Will Trent, Maggie Bird), so none added.
- **His Dark Materials**
  - Is Once Upon a Time in the North really before La Belle Sauvage? Default: Yes, as an inferred placement (see data_notes).
  - Order of Lyra's Oxford vs Serpentine? Default: Lyra's Oxford first (2 years after the trilogy, stated), Serpentine second (inferred).
  - Include the BBC Radio 4 dramatisation and The Collectors audio story? Default: No: neither has its own Wikipedia article.
  - Cross-universe links not added: New Line Cinema is behind the 2007 film and co-produced the BBC series; no other dataset universe is directly related.
- **Paddington**
  - Are the picture books and Blue Peter story collections wanted as books? Default: No: only the numbered main-series collections.
  - Should the 1976 series' three later specials be added with year-only dates? Default: No: the article's dates for them are inconsistent.
  - Is 'novel' the right type for story collections? Default: Yes, as the closest print type (children's collections of stand-alone chapters).
  - The 1989 Hanna-Barbera series was not in the assignment list but has its own article; keep it? Default: Yes, as its own continuity.
  - Cross-universe links not added: No Paddington titles found elsewhere in the dataset (grep of data/*/titles.json).
- **Bridgerton**
  - Season 2 = 1814 and season 3 = 1815 are inferred from a footnote; should they be left undated? Default: Kept as inferred with the footnote quoted; change to relative if you prefer only stated years.
  - Should the Queen Charlotte tie-in novel sit in the books continuity? Default: No: it follows the TV story, so it is in the Netflix continuity next to Queen Charlotte.
  - Is The Bridgertons: Happily Ever After correctly typed as an anthology (collection of epilogues)? Default: Typed 'anthology'; the cited revisions give only its title and date (2013-04-02).
  - Should the Rokesby novels (prequel-era series) be added as another book continuity? Default: No, not requested.
  - Cross-universe links not added: Doctor Who: the Bridgerton article says the creators of 'Rogue' (sixth episode of the 2024 season, Doctor Who series 14) 'took great inspiration from Bridgerton'; a references link from that Doctor Who episode to Bridgerton could be added in the doctor-who universe (not done).
- **Tron**
  - Should Discs of Tron (1983 arcade) sit in tron-main as an adjacent title after the film, or in its own continuity? Default: tron-main, tier adjacent, placed after the 1982 film
  - Should the 1982 Tron arcade game (own article, four minigames) be added? Default: Not added; no story content
  - Are Tron: Run/r and other minor games wanted? The Wikipedia title Tron: Run/r did not resolve. Default: Not added
  - Cross-universe links not added: No links to titles in other universes found.
- **Riddick**
  - Riddick: Furya: is the current status (filming reported in 2024, no release date) worth recording? Wikipedia's franchise article has nothing newer than the February 2023 announcement. Default: Upcoming, no date, note quotes the Wikipedia text only
  - Should the Merc Files mobile game and motion comics be added? Default: No (minor, no articles)
  - The Wikipedia article on Furya redirects to the franchise article, so the title's wiki field points at the franchise page. Default: Keep
  - Cross-universe links not added: No links to titles in other universes. Vin Diesel's Fast & Furious tie is an actor link only (the 2006 Tokyo Drift cameo deal for the rights is in the Riddick film text); not a story link.
- **Hotel Transylvania**
  - Motel Transylvania: continuation of the films' story or a separate reimagining? The article does not say. Default: Placed in hotel-transylvania-films, upcoming, year 2027
  - Add Goodnight Mr. Foot (2012 Regal-exclusive short, set before film 1)? Default: Not added (chain-exclusive screening)
  - Add the 2022 game Hotel Transylvania: Scary-Tale Adventures and other games? Default: No (minor tie-ins)
  - Cross-universe links not added: Characters Dracula, Van Helsing etc. are public-domain figures; no story links to other universes. A possible shares-characters link to the Universal Monsters universe was not added.
- **Spawn**
  - Should more of the 2024-25 'New U' comics (Rat City, Monolith, Misery, Violator: Origin, etc.) and the 1990s miniseries be added? They only have dated list entries. Default: No, only the series named in the brief plus those with articles
  - Should the Spawn video games be added (a games continuity)? Default: No
  - Spawn/Batman: keep in the Spawn comics continuity as an adjacent crossover? Default: Yes, tier adjacent
  - Cross-universe links not added: Intercompany crossover with DC's Batman (Frank Miller / Todd McFarlane, 1994); the Batman side is not added as a link; Spawn is a playable guest character in Mortal Kombat 11 (article text); not linked; Spawn appears in the 2018 film; not linked
- **Doraemon**
  - Should the films be linked as remakes where the title says so (e.g. Nobita's Dinosaur 2006, Nobita's New Great Adventure into the Underworld, Little Star Wars 2021)? Default: No: the list article does not state remakes; only film 45 is linked to the 1983 film because its own article says so. Add links if remake relations should be sourced from the individual film articles.
  - Are the Stand by Me CG films part of the main film continuity? Default: Kept as their own continuity (the list article puts them in a separate 'special feature films' section).
  - Should the 1979 series be split into per-period units (10-minute format to episode 617, 23-24 minutes after)? Default: No: the cited article gives no per-period dates, so one unit 1979-04-02 to 2005-03-18.
- **Gamera**
  - Is Gamera: Super Monster (1980) in the same continuity as the seven Daiei films? Default: Yes (the Gamera article lists it as the eighth Showa film), but a link note records that it is 'potentially a different individual'.
  - Should the 2015 proof-of-concept short be added as an undated/unreleased unit? Default: No: it was shown at a convention and never released.
  - Cross-universe links not added: Wikipedia: a Gamera-Godzilla crossover was proposed by Yasuyoshi Tokuma but 'didn't materialize'; no link added.
- **Space Battleship Yamato**
  - Should Farewell to Space Battleship Yamato be a branch of the original continuity rather than a separate continuity? Default: Separate continuity (the article calls it a discardable alternate timeline); Yamato II links to it as a remake.
  - Should each 2199-line sequel (2202, 2205, 3199) be its own continuity? Default: No: the article describes them as sequels in one remake series, so one continuity.
  - The 2199 TV premiere on Family Gekijo (2012-04-06) vs the first cinema release (2012-04-07): which is the first release? Default: 2012-04-06 (earliest general-release date given by the infobox).
  - Should the 2199 compilation film A Voyage to Remember and Great Yamato No. Zero be added? Default: No (compilation of existing content; unofficial OVA).
  - Cross-universe links not added: Yamato's article says it influenced Gundam, Macross and Evangelion; influence only, no links added.; Not related to Yamato content (Robotech is built from Macross); no link.
- **Lupin III**
  - Should Parts I-III (and the films Mamo/Cagliostro) be grouped as one 'classic anime' continuity? Default: No: the sources give no continuity statement, so each TV series is its own continuity and the films sit in a standalone, release-ordered continuity.
  - Should Lupin Zero (prequel ONA) and Cat's Eye crossover sit in the standalone films continuity? Default: Yes, as standalone stories; Zero is a prequel by its own description but sets no year.
  - Is the Fujiko Mine / Koike group one continuity? Default: Yes (each article calls the next a follow-up/continuation/prequel).
  - Part IV: use Italian first-air date (2015-08-30) or the Japanese broadcast (2015-10-02)? Default: Italian date, under the first-release-anywhere rule.
  - Should the 2009 TV special Lupin the 3rd vs. Detective Conan be added to the detective-conan universe? Default: Not added here; only the 2013 film exists in detective-conan data.
  - Cross-universe links not added: Lupin III vs. Detective Conan: The Movie, 2013-12-07 per the Lupin III films table. Not duplicated here; the film already exists in the Detective Conan data.; Unrelated to Monkey Punch's Lupin; ignored.; Lupin the 3rd vs. Cat's Eye (2023) is a crossover; no link added.
- **Don**
  - Is Don 3 a continuation of the 2006/2011 line or a reboot with its own continuity? Wikipedia's lead says 'A second sequel, Don 3, has been announced' while the Don 3 section says 'A reboot, Don 3 was announced in 2023'. Default: Kept in the remake line (don-remake-line) after Don 2 with a sequel link; revisit if release material says it restarts the story.
  - Should the South Indian remakes (Yugandhar, Billa and the 2007 and 2009 Billa remakes, Shobhraj) be added as their own continuities? Default: No; they are not in the dataset.
  - Don 3 status: Wikipedia says Ranveer Singh reportedly walked out in 2026 (Hollywood Reporter India, Hindustan Times). Treat the film as still in development? Default: Listed as upcoming with no date and the cast shown only as announced/reported in the notes.
- **The Family Man**
  - Is a Family Man season 4 announced? The cast table has a Season 4 column but the article text has no announcement. Default: No season 4 unit is listed; add one when a source confirms it.
  - Is the Farzi season 2 release date or cast known? The article only says it was renewed in 2026. Default: Listed as upcoming with no date.
  - Should Raj & DK's other projects be linked into this universe? Default: No; only Farzi is stated as sharing continuity.
- **Hercule Poirot**
  - Release date basis: first BOOK publication versus first publication of any kind (magazine serialisation). Serialisations often come first (Ackroyd 1925, Links 1922-23, End House June 1931, Orient Express September 1933 and others). Default: First book publication anywhere, with the serialisation noted on each title.
  - Sophie Hannah's novels as a separate continuity from Christie's: authorised continuations by another author, set inside Christie's timeline (Monogram Murders in 1929, between Blue Train and End House). Default: Separate continuity poirot-hannah-books, linked to the Christie novel it follows with a 'continues' link.
  - No fourth Branagh Poirot film is announced as of the cited article (September 2026: Branagh open to returning, interested in Hercule Poirot's Christmas). Add an upcoming placeholder? Default: No placeholder; add when a source announces one.
  - Extra screen lines added beyond the brief's list: Austin Trevor's 1931-34 films and Tony Randall's 1965 Alphabet Murders. Keep? Default: Kept, each as its own continuity.
  - Peter Ustinov's three CBS television films (Thirteen at Dinner, Dead Man's Folly, Murder in Three Acts) are modelled as films in the Ustinov continuity. Default: Kept in poirot-ustinov-films as film-type titles.
  - Should the ITV series be split into episodes (70) or the 13 series units with adapts links to every book? Default: 13 series units; episode-to-book mapping is not sourced in the cited articles.
  - Do the all-Poirot short-story collections belong with the novels as titles of type anthology? Default: Yes, five all-Poirot collections are included as anthology titles in release order.
- **Goosebumps**
  - Should the individual Goosebumps books (62 original, 25 Series 2000, etc.) be added as units or titles, now that series-level titles exist? Default: No; one title per book series.
  - Series 2000 start: the Goosebumps article says 1998-2000 but the Series 2000 article's own book table dates Cry of the Cat December 1997. Which to use? Default: December 1997 (the series article's table); the discrepancy is noted on the title.
  - Should the Goosebumps video games (1996-97 PC games, 2011 HorrorLand, etc.) get a games continuity? Default: No; not treated as main entries.
  - The 2015 and 2018 films feature a fictionalised R. L. Stine and book monsters rather than adapting one book. Is an 'adapts' link to the original series right, or should they stand alone? Default: Linked with 'adapts' (infobox: based on Goosebumps by R. L. Stine), noted as loose.
  - Goosebumps House of Shivers has no Wikipedia article in the cited revisions, so only its start year (2024) is known. Keep it? Default: Kept with year-only precision and a note.

## Star Wars canon comics gap (2026-12-03)
Migration `2026-12-03-star-wars-canon-comics` (research `data/sources/research/star-wars-comics-2026-12-03.json`, Wikipedia "List of Star Wars comics" rev 1387161459). Added to `sw-canon`: Vader Down (2015, 0 ABY), The Screaming Citadel (2017, 0–1 ABY), the 2023 Return of the Jedi adaptation (4 ABY, after the film) and C-3PO: The Phantom Limb (2016, c. 31–32 ABY); placements are `inferred` from the list's timeline column. Six one-shots without articles are recorded as minor in `data/reference-ignore.json` (D-96), along with 17 screen-work heading rows of that list and 3 rows that were already in the data under other names. The two crossover events have only start dates in the source. Beckett (2018) is labelled a one-shot by the list although it ran 3 issues; kept minor.

## Cast and crew for the new titles (2026-12-03)
`npm run credits` (Wikidata) run for the 29 universes added on 2026-12-02/03 and for the existing universes that gained titles (Marvel, DC, Bond, Scooby-Doo, Doctor Who, Indiana Jones, Kamen Rider, The Walking Dead, Star Wars, Super Sentai). Coverage is what Wikidata has: most films and series, few games and comics. Rule change (`scripts/fetch/credit-owner.ts`): an article shared by several titles used to give credits to none of them; now the one title that owns it (a screen title named like the article) keeps them. Without this, Smallville, Arrow, The Flash, Supergirl, Justice League Unlimited, The Young Indiana Jones Chronicles and Kamen Rider Geats lost their credits when tie-in comics, a re-edit or films were added pointing at the same article. Other universes pick up the new rule on their next credits run.

## Title disambiguators removed (2026-12-03)
Migration `2026-12-03-strip-title-disambiguators` drops Wikipedia-style suffixes from title names ("Berserk (1997)", "Dune (2021 film)", "Blue Lock (anime)"): a year, or a year plus a medium word (film, TV series, anime, manga, webtoon, novel, video game …). The app already shows same-name titles with their first release year in brackets, so the suffix only repeated it; the names shown are unchanged apart from dropping "(film)"-style words. 166 titles renamed. Kept as they were: parentheses that carry information (publisher, volume, imprint, "untitled", "tie-in", "SatAM" …); titles whose same-name siblings start in the same year (e.g. the Death Note manga and anime), where the bracketed year could not tell them apart; and one title of each same-name, same-type pair inside one continuity (e.g. Secret Wars 1984/2015, the Star Wars Marvel volumes, Halloween 1978/2018), because integrity forbids two identical names there. Title ids and `external_ids.enwiki` are unchanged.

## Cross-universe links from the 2026-12-03 research (2026-12-03)
Migration `2026-12-03-cross-universe-links`. Each note quotes its Wikipedia revision.
- Lupin III vs. Detective Conan: The Movie → Lupin III manga (crossover). The 2009 TV special of the same pairing is not in the data.
- Spawn/Batman → The Dark Knight Returns (crossover): Frank Miller placed it in his Dark Knight Batman universe, so that is the DC title linked, not the main Batman comic.
- Mortal Kombat 11 → Spawn (crossover): Spawn is a playable guest character.
- Doctor Who (2005–2025) → Bridgerton (references): the 2024 episode "Rogue" drew on Bridgerton and references it. Links are per title, so the episode is named in the note.
- Street Fighter X Tekken → Tekken (crossover). The game was not in the data; it is added to the Street Fighter universe as its own continuity (like Mortal Kombat vs. DC Universe), released 2012-03-06 (PS3/Xbox 360, North America; infobox rev 1386321160), with no in-universe placement (`inferred`, none stated).
Not added: links whose other side is not in the dataset (Super Smash Bros. Ultimate, Pokkén Tournament, Ready Player One, Cat's Eye, The X-Files/The Crow, Lego Minecraft, Secret Level), influence-only mentions (Yamato → Gundam/Macross), public-domain characters (Hotel Transylvania's Dracula), the proposed but never made Gamera–Godzilla crossover, and actor-only ties (Riddick/Fast & Furious).

## Full cast-and-crew refresh (2026-12-03)
`npm run credits` over all 334 universes, so the shared-article rule applies everywhere. The rule was widened: when no screen title is named like a shared article, a single print title named like it owns the credits (The Walking Dead comic series, which shares its article with its specials and Clementine, would otherwise have lost its writer credit). Against the previous commit no title has fewer credits; 1,213 titles gained some (25,022 → 36,849 credit rows).

## Community links (2026-12-04)
Each universe can have `data/<universe>/community.json`: subreddits, Discord servers, fan wikis and (rarely) forums, shown behind a "Community" button that only appears when the file exists. Nothing is typed in by hand; two sources feed `scripts/build/apply-community.ts`:
- `scripts/fetch/community.ts` (cache `data/sources/community/community.json`): Wikidata subreddit (P3984), Fandom wiki (P4073) and Discord invite (P9078) statements on the universe's titles and on the franchises / series shared by at least 2 of them; plus each English fan wiki's own Discord, taken only from its "<wiki>:Discord" project page or its main page (invites on article pages are usually other servers and are ignored).
- Web research (`data/sources/community/research-1…6.json`, checked by `scripts/fetch/community-research.ts` into `research-checked.json`): the main subreddit(s) per universe, each with the page it was seen on.
Checks: every Discord invite is looked up live through Discord's public invite API (dead, expired and sub-100-member servers dropped; "Official" only when Discord has verified the server or an official franchise page links it). Wikis are checked through their own API (language must be English, at least 100 articles). Reddit refuses automated requests (its API and pages answer bots with a block page), so subreddits could not be checked directly (see the second pass below): those from Wikidata cite the item, those from research cite the page they were seen on, which for most is a Reddit mirror or directory site because search engines barely index reddit.com.
Judgement calls: subreddits Wikidata marks with a characteristic (parody, circlejerk) or a non-English language are left out; one subreddit per Wikidata item (items often list an old and a new one); at most 3 Discord servers, 4 subreddits and 3 wikis; a link narrower than the universe names what it covers ("About Black Panther"). Research gaps: the shared web-search budget ran out, so about 150 universes have no researched subreddit and rely on Wikidata alone; no Discord invite was found by research (search results show Discord's own directory pages, which give no invite), so every Discord server comes from Wikidata or a fan wiki.

Second pass (`scripts/fetch/community-extra.ts`, cache `data/sources/community/extra.json`):
- Subreddits are now checked through Arctic Shift (arctic-shift.photon-reddit.com), a public archive of Reddit that keeps each subreddit's "about" data. A subreddit is dropped when the archive does not know it (mistyped or deleted), or it is private or banned, quarantined, NSFW, or has under 100 subscribers. Member counts shown are the archive's, dated with the day the archive last saw the subreddit. A subreddit the archive could not be asked about (request error) stays, unchecked. Wikidata subreddits are now ordered by subscribers.
- More places from Wikidata on the same items: wiki.gg (P11988) and Miraheze (P11250) wikis (same English and 100-article rules as Fandom; when two wikis share a name, the larger is kept); Stack Exchange tags (P1482) with at least 10 questions, checked through the Stack Exchange API (at most 2); Steam community hubs (P1733, games only, checked through the Steam store API; at most 2, the most reviewed). They are listed under "Forums and Q&A". wiki.gg and Miraheze wikis carry no "fan" or "official" flag because some are the developer-endorsed wiki.
- Results (2026-12-05): 465 of 472 subreddits found in the archive. Dropped: 7 the archive does not know (falloutcosplayers, ZeldaBotW, rickandmorty_C137, MortalKombatX, LupinIII, tekken6, tf2trade) and 1 NSFW. None were private or banned. The archive could miss a real but tiny or very new subreddit; such a one is left out rather than shown unchecked.
- A wiki.gg / Miraheze *article* id can sit on a general wiki that merely has a page on the title (a "Transformation Wiki" turned up for Minecraft, Mario and Rick and Morty), so these wikis are kept only when their name relates to the universe or the title. Stack Overflow tags are left out (they are about programming, e.g. game add-ons). Name relevance (also used for Discord servers): a significant word anywhere in the name, or an acronym as a whole word ("MCU Wiki" for "Marvel Cinematic Universe Wiki"), so that short acronyms no longer match inside other words.

Discovery by name (`scripts/fetch/community-discover.ts`, cache `data/sources/community/discovered.json`), for what Wikidata does not link and without web searches:
- Subreddits: the Arctic Shift archive looked up by name prefix, for each form of the universe's name (name, short name, the part in brackets, each side of "&", and the franchise shared by most titles when it is named for the universe). Accepted only when the subreddit's name is that form, alone or with an ending like TV / Series / Books / Game / Universe; not a joke, trade, cosplay or adult subreddit; at least 1,000 subscribers; and, for a name under 8 letters (where look-alikes are likely: "Cars" gives r/cars, the car enthusiasts), a title or description that speaks of a film, series, book, game and so on. At most 2 per universe, after the researched ones. Source: the archive entry.
- Fandom wikis: Fandom's own wiki search (services.fandom.com, English). Accepted when in an entertainment hub (movies, TV, games, anime, books, comics), named for the universe (for a short name: exactly, or with an ending as above), English and at least 100 articles. At most 1 per universe, after the Wikidata-linked ones; its own Discord server is looked up like the others.
- `data/community-reject.json`: reviewed false or broken links of any kind, each with a reason (verify checks the file). The build leaves them out.
Keeping links fresh: `scripts/check-community.ts` re-checks every link (Discord invite API; the Reddit archive; wikis, Stack Exchange tags and Steam games through their APIs, because Fandom and Stack Exchange answer bots' page requests with 403; other pages by status) and reports the bad ones. It runs in the monthly data audit; it never edits data. Its first test run found minecraft-earth.fandom.com (labelled "Minecraft Wiki") redirecting to another wiki, now rejected.

## Kingdom (Yasuhisa Hara), 2026-12-05
Added on request, as its own universe `kingdom-manga` (Netflix's Korean series stays `kingdom`; naming in DECISIONS D-102). Hand-written config and seed; research and revisions in `data/sources/research/research-kingdom-manga.json`, volumes in `volumes-kingdom-manga.json`.
- Three continuities, all Gregorian with BC years stored as negative years (as Assassin's Creed does): the manga, the NHK anime (6 seasons, 155 episodes) and Shinsuke Sato's five live-action films (2019–2026, each a sequel to the one before).
- Manga: 81 volumes (chapters 1–889) from List of Kingdom chapters (oldid 1389570838), each with its Japanese release date and chapter titles; chapters 890–895 are not collected yet and have no publication date in the source, so they are left out until the next volume. In-universe 245–229 BC, `stated` by the Kingdom Wiki's Story Timeline (chapter 1 is in 245 B.C.; "The current year is 229 B.C."). Volumes carry the run's range (no per-volume year boundary).
- Anime seasons and films are dated through the arcs they adapt (Kingdom Wiki arc pages give each arc's chapters and episodes; the Story Timeline gives the years), so they are `inferred`: S1 245–244, S2 244–242, S3 241, S4 240–237, S5 237, S6 237–236 BC; films 245, 245, 244 (flashback to 251), 244, 241 BC.
- Season 6 ends 2025-12-27 in the episode list but December 28 in the manga article; the episode list is used.
- Left out: the 2016 promotional live-action short.
- Arcs (R-107): 28 arcs from the Kingdom Wiki arc templates (revids in `data/sources/research/arcs-kingdom-manga.json`); the 28th, "The Great Qin-Zhao War" (from chapter 845), is ongoing per the Story Arcs page. Manga ranges run from an arc's first listed chapter to the chapter before the next arc starts; where an arc page lists a different last chapter, the segment's note says so. Anime episodes listed under two arcs go to the arc that comes first in story order, with a note. The anime's own order is kept even where the wiki says Seasons 1–2 reordered arc contents.
- Games (R-107): three titles in a separate continuity `kingdom-manga-games` (ordered-only), because no source places them in the story. They are `relative`/`inferred`, ordered by release. Facts come from Wikipedia Kingdom (manga), oldid 1388745216, "Video games". The publishers come from the pages it cites. 4Gamer.net's title box names コナミデジタルエンタテインメント for the PSP game. Gematsu's headline is "Bandai Namco announces Kingdom: Seven Flags" (filed under Bandai Namco Entertainment, the 2016 name of Bandai Namco's game publisher). Famitsu App's headline is "モブキャストの新作アプリ" for Kingdom Ran. No developer is named. New studios: `bandai-namco-entertainment`, `mobcast`.
- Naming (R-106): Netflix's `kingdom` is shown as "Kingdom (Netflix)" (`scripts/migrations/2026-12-05-kingdom-games.ts`).
- Community: r/Kingdom and kingdom.fandom.com belong to this universe; the rejections that kept them off Netflix's Kingdom are now scoped to that universe (`universe` field in `data/community-reject.json`).

## Marvel shorts: Team Thor series and No Good Deed (2026-12-08)
Added on request (`scripts/migrations/2026-12-08-marvel-shorts.ts`); all four were already flagged in `data/sources/research/missing-titles-2026-12-02.json`.
- Team Thor, Team Thor: Part 2 and Team Darryl are MCU One-Shots (Wikipedia, Team Thor, oldid 1389457582: "the sixth through eighth Marvel One-Shot short films"). The MCU timeline article does not list them, so placement is `inferred` from the plot text: Team Thor happens "during the events of Captain America: Civil War" (2016, order right after Civil War); Part 2 "continu[es] from the first" with Thor still in Australia (2016); Team Darryl "is set after the events of Thor: Ragnarok" (no year, so `relative`, right after Ragnarok). Release dates are the first release (online for Team Thor, digital home media for the other two); the physical dates are in the notes. Linked to the films whose home media carried them, as the earlier One-Shots are.
- No Good Deed (2017), the Deadpool short shown before Logan, is in the Fox X-Men films continuity. No source places it in the story (Wikipedia: a standalone "tonal tease" for Deadpool 2 "based on an absurd premise that would not work in a feature film"), so it is `disputed`/`relative` between Deadpool and Deadpool 2.
- Not added: How Deadpool Spent Halloween (Wikidata Q132685658, only "2015 short film", no article or release date to cite). Also not added, because they are re-cuts or re-releases rather than new titles: the Ms. Marvel "Part 1–3" films, Spider-Man: No Way Home – The More Fun Stuff Version and the Avengers: Endgame encore.
- The credits pass (`scripts/fetch/credits.ts marvel`) also picked up Wikidata edits since 2026-12-03 on other Marvel titles: a few character items replaced by newer ones, one added cast member and an "author" credit now "writer".

## Shorts, one-shots, OVAs and minisodes across universes (2026-12-10)
Added on request ("check other universes for missing shorts and one-shots"): 172 titles (236 units) in 39 universes, by `scripts/migrations/2026-12-10-shorts.ts` from the reviewed list `data/sources/research/shorts-2026-12-10.json`.
- How they were found: the Wikidata audit (`missing-titles-2026-12-02.json`) lists only about 90 shorts, so franchise and list pages on Wikipedia were read for the universes where shorts are common (Pixar/DreamWorks/Illumination/Blue Sky animation, the big live-action franchises, anime, games and long-running TV).
- Dates: every release date was matched against the Wikipedia revision cited in the title's `source_urls` (oldid), and the note quotes it. Where the page gives only a year, the date is the year alone ("2002"), as elsewhere in the dataset; month-only dates are also kept to the year, with the month in the note. Nothing was dated from a search snippet.
- Placement: no source gives an in-universe date for any of them except where quoted (Alien shorts, from the franchise page's chronology; Lamp Life "between the events of Toy Story 2 and Toy Story 3"; Born Again before The Christmas Invasion). The rest are `relative`: `inferred` where a source sentence or the plot places them, `disputed` where they are only anchored after the work they shipped with or promoted (said in each note). The migration gives each new unit the order_index right after its anchor (or right before it), and copies the anchor's branch and groupings.
- Tiers: canon shorts are `core`; kids' micro-series, parodies, crossovers and promotional shorts are `adjacent` (R-111; Star Wars Blips/Galaxy of Adventures/Roll Out/Galaxy of Creatures/Galactic Pals and other micro-series; the Simpsons Disney+ shorts; Rick and Morty's non-canonical shorts; Arrowverse promos; Saw and Evil Dead pitch shorts). Fate's comedy spin-offs are `non-placeable`.
- Grouping: shorts released as a set are one title with a unit per short (Minion Mini-Movies, Forky Asks a Question, Doctor Who prequel sets, the Alien anniversary shorts, the Simpsons' Tracey Ullman shorts in three batches with the first date of each).
- Naruto OVAs and Dragon Ball specials sit in the non-canon films continuities after the films, in release order (no source places them). The Pikachu shorts are paired with the film they opened by matching release dates; Wikipedia only says they play before the films.
- Judgement calls: Playdate with Destiny uses its premiere (2020-02-29) not the wide release (2020-03-06); The Infinite Quest uses the complete broadcast (2007-06-30); the Saw short keeps only "2003" (the table's October 18, 2003 "wide release" is doubtful for a pitch short); Pixar Popcorn keeps only 2021 (the Toy Story and Cars pages say January 21 and 22).
- Not added: dates not in Wikipedia's text (Warcraft and Diablo cinematics, Meet the Team, Halo: Landfall, the Halo Fall of Reach animated series, FFXV Omen, Breaking Bad minisodes, Scrat's Continental Crack-Up); not official or not shorts (Mortal Kombat: Rebirth, Scrat "The End", Happy and Glorious, the Simpsons Balenciaga film, theme-park films, making-ofs, Vindicators 2); needing a new continuity (R-109, being added); Blade Runner and The Lego Batman Movie (R-110, being added). Credits for the new titles are not fetched yet (`npm run credits`).
- New studios: `aniplex`, `studio-ghibli`.

## Shorts needing new continuities (R-109), 2026-12-10
Applied by the same migration (`scripts/migrations/2026-12-10-shorts.ts`, second list `data/sources/research/shorts-d104-2026-12-10.json`, which also carries the new continuities and platforms). Dates and quotes were checked against the cited Wikipedia revisions.
- Pokémon: one ordered-only continuity per web series (Origins, Generations, Twilight Wings, Evolutions, Concierge), because each adapts a different game or tells its own story. Generations and Evolutions are standalone vignettes: release order stands in for story order (`inferred`). Origins is credited to Production I.G, the first of its three studios (with Xebec and OLM).
- Mortal Kombat: Legacy: continuity `mk-legacy`, two season units.
- Transformers: Prime Wars (Combiner Wars, Titans Return, Power of the Primes) as one continuity and one title of 28 episodes (one continuing story; first released on go90, a new platform); Cyberworld separate (season 2 still airing).
- LEGO Jurassic World: The Secret Exhibit and Legend of Isla Nublar (plus its "Double Trouble" special, `disputed` placement) in a new `jp-lego` continuity; both set in 2012 per Wikipedia (`stated`). Legend of Isla Nublar's first release was on Family Channel (Canada, 2019-07-06), a new platform.
- The Lego Batman Movie (R-110) was already in the dataset (`the-lego-batman-movie`, DC universe).

## Blade Runner (new universe, R-110), 2026-12-10
Hand-written `scripts/bootstrap/blade-runner.{config,seed}.ts`; every date and in-universe year checked against the raw text of the pinned Wikipedia revisions.
- Four continuities: films, shorts, series and Titan's comics in one timeline (Origins 2009, Tokyo Nexus 2015, the 1982 film, Blade Runner 2019, Black Out 2022, Blade Runner 2029, Black Lotus, the Black Lotus comic, 2036: Nexus Dawn, Blade Runner 2039, 2048: Nowhere to Run, 2049, 2099); the novel Do Androids Dream of Electric Sheep? (linked by `adapts`); K. W. Jeter's three sequel novels (own continuity: Wikipedia calls The Edge of Human a continuation of both film and novel, nothing ties them to 2049); games (1985, 1997, Revelations 2018).
- Comics are in the films' timeline by decision R-113 (Wikipedia: Blade Runner 2019 was announced as "set in the film universe"). Origins (2009) and Tokyo Nexus (2015) have stated years; Blade Runner 2019, 2029 and 2039 take the year in their titles (`inferred`, as Black Out 2022 does; 2039 is also "set ten years after Blade Runner 2029"); the Black Lotus comic is set "after the events of the Blade Runner: Black Lotus animated series".
- The film's "November 2019" is quoted from the article's Cybertruck section ("the film's setting of November 2019"); the lead and plot give 2019. Black Out 2022's year is in its title and confirmed by Black Lotus ("ten years into the aftermath of Black Out 2022"), so `inferred`. The novel's 1992 (2021 in later editions) is `disputed`.
- Blade Runner 2099 is released (all 8 episodes on 2026-11-25, Prime Video), from a very recent revision: re-check at the next audit. 2049's date is the US release, not the premiere. The 2036/2048 shorts' platform is YouTube (the articles link there; no platform is named).
- Left out: the Black Lotus behind-the-scenes special, the 1997 game's Enhanced Edition as a separate title (in the game's notes), fan films, BOOM! Studios' "Dust to Dust".
- Community links not generated yet (TODO).

## Credit scenes (R-112), 2026-12-10
Stage A: `credit_scenes` on units (scenes in screen order with kind, summary, characters, payoff titles and source; `scenes: []` means the source says there are none; absent means not checked). Applied from `data/sources/research/credit-scenes-<universe>.json` by `scripts/migrations/2026-12-10-credit-scenes.ts`.
- MCU: all 38 released films plus Werewolf by Night and the Guardians Holiday Special (62 scenes). Sources: each film's Wikipedia article, and "Mid-credits and post-credits scenes in the Marvel Cinematic Universe" (oldid 1390141835) where the plot omits a scene (cited per scene). None: The Incredible Hulk, Avengers: Endgame, Werewolf by Night (quoted in the unit note).
- Where Wikipedia does not say mid or post, the kind follows screen order and the unit note says so (The Avengers' shawarma scene; Guardians Vol. 2's five scenes, "four mid-credits and one post-credits"; Guardians Vol. 3; Thunderbolts*' Wheaties scene). `pays_off` is filled only where Wikipedia says where a scene is followed up.
- Left out: Guardians of the Galaxy's dancing Groot (placed before the credits), and scenes added only in re-releases (No Way Home, Brand New Day, Endgame), noted on the units.
- More credit scenes (stage B, 2026-12-10), same sources and rules, files `data/sources/research/credit-scenes-<universe>.json`: Marvel outside the MCU (Fox X-Men, Deadpool, Fantastic Four 2007, The Amazing Spider-Man 2, Sony's Venom films and Morbius), DC (Aquaman, Justice League, Shazam! and its sequel, The Suicide Squad, Black Adam, Wonder Woman 1984, Blue Beetle, Green Lantern, Constantine), MonsterVerse, Fast & Furious, John Wick: Chapter 4, Pirates of the Caribbean, Shrek 2, Puss in Boots: The Last Wish, Into the Spider-Verse, Lightyear, Planes: Fire & Rescue: 44 films in all.
  - None, by source: Logan (No Good Deed played "in place of a traditional post-credits scene"), The New Mutants (the planned scenes were never added), Madame Web (the director "opted to avoid a post-credits sequence").
  - Not checked (Wikipedia does not say whether there is a credits scene): about 110 films, including all Transformers, Despicable Me, Kung Fu Panda and Incredibles films and most DC films. Bloopers and outtake reels in the credits (Toy Story 2, Cars) are not credit scenes. The Flash (2023) is unconfirmed: only a critic mentions its post-credits scene.
  - Judgement calls, in the unit notes: Black Adam's Superman cameo is mid-credits per its own article (the Man of Steel and Superman articles say post-credits); the Puss in Boots: The Last Wish scene is cited from the Shrek 5 article; Morbius's sentence about two mid-credits scenes is split into its two scenes; Fast Five's end-credits race and King of the Monsters' end-credits montage are noted, not counted as scenes.

## Story events for ten more universes (R-112 stage D), 2026-12-10
Source archives are `data/sources/research/events-<universe>.json`, applied by `scripts/migrations/2026-12-10-story-events.ts`. Every event cites a pinned wiki revision (oldid), and every event that is not stated has a note. The new optional field `shown_in` lists the films and series that show an event. Spoiler-safe mode uses it to hide the event, and the timeline names that title.
- **Star Wars** (106, sw-canon): Wookieepedia "Timeline of galactic history". BBY is stored negative. The New Republic's founding is `disputed`: the page files it under 4 ABY, but its own text says "four months after Yavin". Han Solo's birth is 32 BBY, as the page has it.
- **The Witcher** (55, witcher-books): Witcher Wiki "Timeline", the canon (books) page. Entries the page itself flags as inconsistent are skipped (Brehen 1241/1247, the Grain Scam, the 1245 letters). Dates that hang on Ciri's 1253 birth are `inferred`.
- **Middle-earth** (96, me-legendarium): Tolkien Gateway First, Second and Third Age timelines. Years use the dataset's continuous count from F.A. 1: S.A. + 590, T.A. + 4031 (The Hobbit, T.A. 2941, = 6972). Years of the Trees are skipped. Only the books are covered; the screen continuities are left out.
- **A Song of Ice and Fire** (59, asoiaf-books): A Wiki of Ice and Fire "Timeline of major events". The source dates the Second Blackfyre Rebellion to 211 AC, but the Mystery Knight unit sits at 212; this is noted on the event and not changed. The HBO continuities are left out, because the source does not say what the shows depict.
- **Wizarding World** (53): Harry Potter Wiki year and decade pages. Main-story events go on both the books and films continuities: these are shared events, like One Piece manga and anime, and do not merge the orderings. Fantastic Beasts events are films only; Cursed Child and Delphini events are books only. Events use calendar dates, while units sit at the start of the school year.
- **MCU** (64, mcu only): MCU Wiki year pages. That wiki dates Phase 1 (Iron Man 2008; Hulk, Thor and Iron Man 2 in 2010) differently from the timeline diagram the units follow, so those events are `disputed` and give both dates. Variant and Earth-838 material is left out, and so are Phase 5–6, which have no year pages yet.
- **Star Trek** (62): Memory Alpha century pages (the Timeline page is only a chart). 57 events are in st-prime, and 5 Kelvin-timeline events come from the alternate-reality section. Mirror-universe events and the 25th-century predictions are skipped. Decade-only dates are `inferred` ranges.
- **Halo** (33, halo-core): Halopedia "Timeline", a stub page. Its only 33 dated items are all used, and nothing was filled in from other pages.
- **Dune** (87, dune-books): Dune Wiki "Timeline (Original Dune)" and "Timeline (Expanded Dune)". BG is stored negative, with no year zero; the "1 BG/AG" Guild founding is stored as 1 AG. Shaddam IV's birth is `disputed` (10119 vs the Almanak's 10134). The Battle of Corrin is 88 BG, the end of the existing Battle of Corrin entry's 108–88 BG range. The Lynch film's continuity is left out.
- **Avatar** (85, avatarverse): Avatar Wiki "History of the World of Avatar", Timeline section. 0 AG is the genocide year, as on the page. The 2010 film and the Netflix series are ordered-only, so they have no events.

## Story events, stage D batch 2 (2026-12-10)
These come from the same pipeline as batch 1: `data/sources/research/events-<universe>.json` and `scripts/migrations/2026-12-10-story-events.ts`.
- **Fallout** (87, fallout-main): Fallout Wiki era timeline subpages, because the Timeline hub is only an index. Three events are `disputed`, with both values given: Eckhart's election (2082/2083), the Fall of Shady Sands (2277 vs 2283), and Skyline Valley (2105 vs 2106).
- **Mass Effect** (54, me-main): Mass Effect Wiki "Timeline". Its "c." dates are back-calculated from "years ago" statements, so they are stored as `approx`/`inferred`.
- **MonsterVerse** (19): Wikizilla pages for Monarch, Godzilla: Awakening, Monarch: Legacy of Monsters and King of the Monsters. Monarch's founding year is `disputed` (1946 vs the 1954 in the 2014 film). Wikizilla has no MonsterVerse timeline page, so the set is short.
- **Terminator** (42): the Terminator Wiki's per-film timelines, each event on its own continuity (main 33, Genisys 7, Zero 3). Judgment Day is a separate `disputed` event for each date the films and The Sarah Connor Chronicles give (1997, 2003/2004, 2011). Events cannot be tied to a branch, so these all sit on the main continuity, and their notes say which film each comes from.
- **Alien / Predator** (34): Xenopedia "Timeline", using only the film-sourced rows, each on its own continuity (alien 25, predator 4, avp 5). The five Weyland marketing-site rows are cited as such.
- **Assassin's Creed** (93, ac-main): Assassin's Creed Wiki "Timeline". BC years are negative. Isu-era and undated entries are skipped.
- **The Elder Scrolls** (70, tes-main): UESP era pages. Years use the dataset's continuous count: 1E n = n, 2E n = 2920 + n, 3E n = 3816 + n, 4E n = 4249 + n (3E 389 = 4205 and 4E 201 = 4450, which match the units). Year-0 entries are skipped. The Soulburst is `disputed` (2E 578/579).
- **Resident Evil** (52, re-games): Resident Evil Wiki "Timeline by media" and its year pages.
- **Metal Gear** (43, metal-gear-main): Metal Gear Wiki decade pages. Outer Heaven's founding is `disputed` (1995 vs the "late 1980s").
- **Gundam** (100, gundam-uc): Gundam Wiki "Universal Century" and "Late Universal Century". U.C. years are stored as plain numbers (0079 = 79).
- **Doctor Who** (27, whoniverse): story "setting" fields and articles on the TARDIS wiki. Only events with an explicit date are included. The well-known UNIT-dating and other contradictions are `disputed`, with both values given. Parallel-world events are skipped.
- **Left out: the DCEU.** The DCEU Wiki timeline only lists works under year headings and does not describe events. A draft wrote event labels from memory and took one year (WW84) from a film title, which breaks the "never invent" rule, so it was dropped. No sourced DCU timeline exists yet.

## In-universe web series and promo extras (2026-12-10)
A gap check followed WHIH Newsfront. The spec is `data/sources/research/shorts-extras-2026-12-10.json`, applied by `scripts/migrations/2026-12-10-shorts.ts`. It adds 21 titles:
- **MCU:** TheDailyBugle.net seasons 1–2. Season 3 is left out, because it is a Morbius campaign that Wikipedia places in Sony's Spider-Man Universe.
- **Battlestar Galactica:** The Resistance and The Face of the Enemy.
- **Lost:** Missing Pieces, which is `core` because Wikipedia: "all content is considered to be canonical".
- **The Office:** 9 webisode series.
- **Breaking Bad:** the Original Minisodes, in three batches. Batches 2 and 3 are dated by year only, as the source gives.
- **Dexter:** Early Cuts.
- **Prison Break:** Proof of Innocence (`adjacent`, because the series does not acknowledge it).
- **The Dark Knight:** Gotham Tonight, whose dates come only from TheTVDB; the note flags this.
- **Halo:** Landfall and Hunt the Truth.
- **Heroes:** Evolutions and Destiny.

Where a source gives no story placement, the extra is placed in release order, and its note says so. Checked but not added: Cloverfield viral sites (websites, not media), Stark Expo videos (fan-wiki only), BSG Razor Flashbacks and Walking Dead Red Machete (unverified), and Dexter Early Cuts season 3 (undated).

## Story events, stage D batch 3 (2026-12-11)
These come from the same pipeline: `data/sources/research/events-<universe>.json` and `scripts/migrations/2026-12-10-story-events.ts`. Event text comes from the cited page, never from memory.
- **Dragon Ball** (75): Dragon Ball Wiki "Timeline". Years are plain Age numbers. "Year 0" (Divine Calendar / pre-Age) entries, "Years Before Age" entries and alternate timelines (Future Trunks, Online, Heroes) are skipped. Goku's birth is `disputed` (Age 734 vs 737). The Granolah arc is `disputed`, because the wiki itself calls its dates inconsistent.
- **Fullmetal Alchemist** (64): FMA Wiki "Timeline/Manga" (also Brotherhood) on fma-manga, and "Timeline/2003 Anime" on fma-2003. The two disagree (for example, Trisha dies in 1904 vs 1909), so the events are kept separate.
- **Attack on Titan** (63): Attack on Titan Wiki "Timeline" (the manga tab, which the wiki tags as outdated). Events go on both manga and anime. "B1" prehistory is skipped (its sign convention is unknown).
- **JoJo** (73): JoJo Wiki "Timeline". Main-universe events go on manga and anime; SBR-universe events go on the SBR continuities, and JoJolion/JOJOLands events on the manga only. The wiki dates Stardust Crusaders to 1988–89, but our anime unit sits at 1987. This is not changed here (see TODO).
- **Castlevania** (28): Castlevania Wiki "Castlevania Timeline", on castlevania-original. The page's alternate-timeline and Legends entries are included, because the dataset keeps those games in that continuity; the notes say so. Lords of Shadow and Netflix have no dated entries on this page. "18??"-style dates are skipped.
- **Vinland Saga** (39): Vinland Saga Wiki "Timeline". Events with an anime episode go on both continuities; the rest are manga only. Month-only dates keep the month.
- **Outlander** (55, books only): the wiki has no timeline page, so these come from the novels' "Timeline of Significant Events" and plot sections and the event articles (Culloden, Prestonpans, Alamance …). The frame-story year (1945 vs 1946) is left out. The TV continuity has no events, because no source says it shares these dates.
- **Kingdom** (64): Kingdom Wiki "Story Timeline". BC years are negative. Events up to 236 BC go on manga and anime (anime season 6 ends there); later events are manga only.
- **Cosmere** (21): Coppermind pages for the Stormlight Archive (Rosharan years 673–1175). The other worlds' books give no in-world years, and Coppermind has no Cosmere-wide timeline.
- **Final Fantasy** (118): Final Fantasy Wiki timeline pages for VII, XIV, XI, XIII, XV and IX. VII events from before the original/Remake split go on both VII continuities. XIII BF years are negative. XIV's Calamity (1572) and its "Year 5" (1577) are `inferred`. Lunafreya's and Noctis's birth years in XV are `disputed`. Ivalice and XVI have no timeline page.
- **Transformers** (63): TFWiki "Movie timeline" (42, tf-live-action) and "Generation 1 cartoon timeline" (21, tf-g1). The wiki's years for Dark of the Moon, Age of Extinction and The Last Knight (2013/2018/2023) differ from the units (2012/2017/2019); those events are `inferred` and the notes say so. The timeline ignores Bumblebee and Rise of the Beasts.
- **Hellboy** (6, del Toro films): the wiki's timeline covers only the comics, whose continuity is ordered-only. These events come from the two del Toro films' plot sections.

## Story events, stage D batch 4 (2026-12-11)
These come from the same pipeline: `data/sources/research/events-<universe>.json` and `scripts/migrations/2026-12-10-story-events.ts`.
- **Bleach** (80): Bleach Wiki "Timeline of Events". "N Years Prior" rows are anchored to 2001, as the page anchors them. Act 1 events in 2001 are `inferred`, because the section never prints the year. Seven Bount-arc events are on the anime only. The 2013 epilogue is on the manga only. Prehistory and the time-of-day-only filler arcs are skipped.
- **Jujutsu Kaisen** (22): the wiki has no timeline page, so these come from dated passages on nine arc and event pages. Events the anime has adapted go on both continuities; the later Culling Game and the Gojo–Sukuna fight are manga only. The Culling Game page's day order and chapter order disagree, and this is noted on the event.
- **Planet of the Apes** (57): Planet of the Apes Wiki per-continuity timelines: original 17, animated 9, Burton 5, reboot 26. The novel has no event source. Brent's landing (Beneath) is `disputed`: 3955 on screen vs the wiki's canonical 3978. The unit keeps 3955.
- **The Matrix** (49, matrix-main): Matrix Wiki "History" and related pages. That page reckons the film era as c. 2699 (Zion destroyed five times); the films' own line ("closer to 2199") and our units use 2199. Film-era and later events are shifted by −500 to the units' scale, and marked `disputed` with both reckonings in the note. The five Zion-cycle century ranges exist only on the 2699 scale, so they are dropped. The Path of Neo continuity has no events.
- **Jurassic Park** (88): Jurassic Park Wiki "Timeline" (movie canon, 69, jp-screen) and "Timeline/Novels" (19, jp-novels). The wiki dates The Lost World novel to March 1995, but our unit sits at 1993 (see TODO). The Muertes Archipelago date and Claire's birth year are `disputed`.
- **Dr. Stone** (55, manga only): Dr. Stone Wiki "Events/Timeline". The page does not say which events the anime shows, so the anime has none. Italic (non-canon) entries are skipped.
- **Riordanverse** (77): Riordan Wiki "Important Dates", which is tagged as disputed. Riordan's books use a floating "now", so nearly all events are `inferred`. The Ship of the Dead is `disputed` (the Ramadan detail implies 2014–2017).
- **Sherlock Holmes** (40, Conan Doyle canon only): Wikipedia story pages and the Sherlock Holmes Wiki chronology pages. Only years the stories state are `stated`. Chronologists' days and months are `inferred`, and conflicting years are `disputed` with both values. Short stories link to their collection.
- **Fate** (24): TYPE-MOON Wiki pages for the Holy Grail Wars and individual series (the Timeline page is about world-lines and has no dates). The Fourth War (1994) is shared by the stay night routes and Fate/Zero; the wiki calls Zero a "subtly different parallel world", so the sharing is a judgement call. The Fifth War (2004) is on the stay night routes only. Fate/Grand Order, Extra and strange Fake each have their own events.
- **Hunter × Hunter** (64): Hunter × Hunter Wiki "Timeline" and the arc templates. Years are in-world (Hunter Exam 1999). Events go on the manga and the 2011 anime; Kakin and Succession events are manga only. The page's "possibly" Chimera Ant days are `inferred`.
- **Not added:** Demon Slayer and Sailor Moon. Neither wiki has a timeline page, and the drafts were 5 and 3 events made of approximate or century-wide years.

## Story events, stage D batch 5 (2026-12-11)
These come from the same pipeline: `data/sources/research/events-<universe>.json` and `scripts/migrations/2026-12-10-story-events.ts`.
- **DC** (194). Each event sits only on its own continuity:
  - **Arrowverse** (40): Arrowverse Wiki "Timeline of Earth-Prime", Original Timeline section. The Earth-1 page is split across erased and Flashpoint timelines, so it is not used. Where the wiki's year differs from our season years (particle accelerator 2013, Slade's invasion 2014, Zoom 2016), the wiki's year is kept and noted.
  - **Smallville** (36): Smallville Wiki "Timeline".
  - **Watchmen (HBO)** (81): the wiki's HBO decade timelines, which include the comic-era history as the series' backstory.
  - **Watchmen (2009 film)** (17): the "Snyder Timeline" pages, which exist only for three decades.
  - **The Dark Knight trilogy** (20): the Batman Wiki's trilogy page. The Batman Begins and Dark Knight Rises years are `disputed`, because the page gives both the release-year and the intended-year reckoning.
  - The Arrowverse and Smallville `shown_in` season links are a judgement call: the timeline pages do not name seasons.
  - Still without events: the DCEU (no event-level source), the DCU, and The Batman (no in-world years).
- **Godzilla, Toho eras** (41, added to the 19 MonsterVerse events): Wikizilla film plot and trivia sections, each cited by oldid.
  - Per continuity: Shōwa 3, Heisei 12, Kiryu 8, GMK 3, Minus One/Zero 7, standalones 6, King Kong 1976 2.
  - Years worked out by arithmetic are `inferred`, with the sum in the note.
  - In `godzilla-standalone`, events from different films name their own timeline in the label.
  - King Kong 1933 and Shin Godzilla state no years.
- **Tokyo Ghoul** (69, manga): Tokyo Ghoul Wiki "Timeline". Years count from the Steel Beam Incident (0 = SBI, before negative), as the units do.
- **Not added:** Jack Ryan (the source lists novels under years without describing events), the Dark Tower (5 events, no timeline page), TMNT and Digimon (no dated timeline pages).

## Date fixes from the event research (2026-12-11)
`scripts/migrations/2026-12-11-date-fixes.ts`:
- **JoJo manga volumes:** all 80 sat on the whole saga's 1880–2011 range, so every volume started at 1880. Each volume now has its own part's setting. Volume → part comes from Wikipedia "List of JoJo's Bizarre Adventure volumes" (the part articles' volume tables; Stone Ocean is numbered "1 (64)"–"17 (80)"):
  - Parts 1–2: 1880s; 1938–39.
  - Part 3: 1987–88, `disputed`. The article: "In Japan, 1987", later "changed to 1988"; the JoJo Wiki says 1988–89.
  - Parts 4–6: 1999; 2001; 2011–12.
- **Stardust Crusaders anime season (jojo-anime-s2):** stays at 1987, but its confidence changes from stated to `disputed` because of the same retcon.
- **The Lost World (novel):** stays at 1993 (Wikipedia: the opening lecture), and becomes `disputed`. The Jurassic Park Wiki dates the incident to March 1995, and both are cited.
- **The Mystery Knight:** no change. It is already `disputed`: its wiki page says 212 AC, the wiki timeline 211.

## Deeper event sets and more credit scenes (2026-12-11)
**Events, added to existing sets** (merged into the same `events-<universe>.json` archives):
- **Halo:** 33 → 126, from Halopedia year pages 2160–2559 and battle pages. Three earlier events from the stub timeline are now `disputed`, with the newer pages cited:
  - The war's start: first contact on 11 Feb 2525.
  - The end of the Harvest campaign: 2531.
  - Harvest's glassing: during the 2525 assault.
- **Doctor Who:** 27 → 73, from TARDIS Wiki story settings and the "UNIT dating controversy" page. About 15 events are `disputed`, with both values given.
- **MonsterVerse:** 19 → 55, from Wikizilla film, series, episode and comic pages. Arithmetic-derived years are `inferred`. The Skull Island series (1992 or 1993) is `disputed`.
- **Fate:** 24 → 51: FGO Lostbelt and singularity times, Chaldea history, and the Moon Cell (`disputed`, 1973 vs 2032). Shimosa's Kan'ei-era date and the unclear Lostbelt years are skipped.
- **Cosmere:** 21 → 58, from more Coppermind Roshar pages. Year only, because Rosharan months and days don't fit the date fields.

**Credit scenes, stage B** (84 → 136 units): `data/sources/research/credit-scenes-*.json`; second files (`-2`) for universes that already had one.
- **Marvel:** Disney+ series seasons, from Wikipedia's "Mid-credits and post-credits scenes in the MCU". Each scene is listed under its season, with the episode named. The source doesn't say mid or post for TV, so these are recorded as post-credits. Also Daredevil (2003) and The Amazing Spider-Man.
- **DC:** Suicide Squad (2016).
- **Godzilla (Toho):** four films.
- **Live-action:** Ghostbusters, Kingsman, Sonic, Hellboy (2019), Evil Dead, Insidious, Scream VI, Resident Evil and Saw X.
- **Animated:** Despicable Me, Kung Fu Panda, Ice Age, Mario, Minecraft, Frozen, Puss in Boots, Toy Story and Cars 3.
- **Sources:** Wikipedia's plot guideline usually leaves credit scenes out, so many animated entries cite fan wikis (with oldid).
- **Credits backdrops left out:** sequences played over the credits are not scenes, so Cars' car spoofs, Toy Story 3's Sunnyside epilogue and Cars 2's world tour are not listed. Toy Story 2's blooper reel is kept.
- **Unchecked:** units with no source describing a scene stay unchecked. None was recorded as "no scenes" without an explicit statement.

## Branch-scoped events and Disney XD season splits (2026-12-11)
- **Events can belong to timeline branches** (`branches` on an event; absent = every branch). The branch filter hides an event when none of its branches is chosen, and the event shows its branch name. Terminator (main continuity): the Sarah Connor Chronicles events (Judgment Day 2011 and the rest) are on the `sarah-connor-chronicles` branch, the Dark Fate events on `dark-fate`, and the Terminator 3 / Salvation events (Judgment Day 2003/2004) on `main`. Events before the 1995 split (1984, T2's 1995 events, the original 1997 Judgment Day) and the 2029 future war have no branch: they are the shared history.
- **Guardians of the Galaxy (2015) and Spider-Man (2017) animated** split into three season units each (`scripts/migrations/2026-12-11-season-splits.ts`; old unit ids aliased). Dates and counts from the series overview tables of the Wikipedia episode lists (oldids 1382091603, 1387710308).
  - Guardians: 26 + 26 + 26 = 78 episodes; the old unit had 79 from the article infobox. The list page does not explain the extra one, so the per-season counts follow the list. Season 2 starts 2017-02-27 (episode table) rather than the overview's 2017-03-11; the unit notes both.
  - Spider-Man: 26 + 26 + 6 = 58, matching. Season 1 keeps the overview start (2017-08-19, "Horizon High"); the six "Origins" shorts from 2017-07-24 are not season episodes.
  - The shorts of both shows are not separate units. Viewership per episode is not filled for these seasons.

## DC extras, DC credit scenes, status and date fixes (2026-12-11)
- **DC shorts** (`data/sources/research/shorts-dc-extras-2026-12-11.json`, applied by the shorts migration): five Warner Premiere motion comics (Watchmen, Batman Black and White, Mad Love, Superman: Red Son, Batgirl: Year One) in the "other DC animation" continuity, and three DC Super Hero Girls short sets (The Late Batsby, Super Shorts, the FanDome shorts). Batman Black and White's episode count is left out: Wikipedia says 10, its DC TV list 20. Mad Love is 2008 (article) vs 2009 (list); the article is used.
- **Unaired pilots** (R-114): new status `unaired` (made, never released). Such entries are kept off every timeline, chart and count and listed under "Never released". Who's Afraid of Diana Prince? (1967), Global Frequency (2005, leaked but never released), Wonder Woman (2011, NBC passed) and Scalped (2017) are unaired. Their year is the year made. The Adventures of Superpup (1958) counts as released: Wikipedia says it first came out as a 2011 Blu-ray bonus feature. Spec: `data/sources/research/unaired-dc-pilots-2026-12-11.json`.
- **DC credit scenes** (`credit-scenes-dc-3.json`), from the DC Universe and DC Extended Universe wikis' post-credits lists (oldids pinned): Superman (2025), Peacemaker seasons 1 and 2 (one scene per episode, recorded as post-credits since the lists don't separate mid from post), Birds of Prey, Aquaman and the Lost Kingdom and The Flash. Supergirl, Lanterns and Clayface are recorded as having none (the DCU wiki says so explicitly), as is Man of Steel (the DCEU wiki: a scene was wanted but dropped at Nolan's request).
- **Not added:** an audio-only "And cut!" at the end of a What If…? episode's credits (the MCU wiki files it as "other post-credit content", not a scene). The MCU wiki's closed list of non-MCU Marvel films with scenes implies the others (X-Men, X2, Raimi Spider-Man…) have none, but nothing says so explicitly, so they stay unchecked.
- **Status fixes** (`scripts/migrations/2026-12-11-status-dates.ts`): Frieren: Betsutan (started 2026-12-02), One Piece vol. 116 (2026-12-04), the Your Friendly Neighborhood Spider-Man season 2 prequel comic (2026-12-09) and Batman: Bad Seeds (August–November 2026) are released. The Fantastic Four: First Foes – The Wizard comic moves to 2027-01-13 per Wikipedia citing Marvel.com, though some retailer listings still show 2026-12-09.
- **LEGO film shorts:** dated to the home-media release that carried them: 2014-06-17 for The Lego Movie, the 2017-05-19 Digital HD release for Lego Batman, and the 2017-12-12 Digital HD release for Lego Ninjago. Earlier YouTube uploads cited by the franchise article are mentioned in the notes; the Ninjago ones (July 2017, before the film) are not used.
- **Once Upon a Deadpool** stays 2018-12-12 (Deadpool 2 article). Its drift warning compares it with Deadpool 2's own date because both share the article, so it is now in `data/drift-ignore.json`.
- Still open: Wheel of Time short works not in the data (the 1998 New Spring novella, "River of Souls" 2013, "The Strike at Shayol Ghul" 1996) are listed in TODO.
- **More credit scenes from fan wikis and Wikipedia:** Kung Fu Panda, TMNT: Mutant Mayhem, Jurassic World: Fallen Kingdom, and the shorts Mater and the Ghostlight and Small Fry. About 140 other film pages (Transformers, MIB, Madagascar, HTTYD, Harry Potter, Fast & Furious, Pirates, Mission: Impossible…) neither describe nor deny a scene, so those films stay unchecked. Audio-only stingers (Godzilla vs. Kong's grunt, The New Empire's Mothra roar) and scenes only in test cuts or on home media (Bumblebee, Rise of the Beasts) are not counted.

## More events from fan-wiki year pages (2026-12-11)
- **DCEU** (+58) and **DCU** (+12): the DC Extended Universe Wiki's year and decade pages, and the DC Universe Wiki's 2024 and 2025 pages, oldids pinned. Entries the wiki tags as timeline estimates are `inferred`. So are the Man of Steel dates, because the wiki itself notes the on-screen dates conflict. BC years use the dataset's convention (-3000 = 3000 BC). The Batman (Reeves) is still without events: its wiki gives months and days but no years.
- **MCU 2025–2028** (+32): the MCU wiki's year pages, from She-Hulk and Moon Knight through Brand New Day, `stated` like the earlier MCU events. Fantastic Four: First Steps (Earth-828) is not added: the wiki's 1961 differs from the film's unit (1964), and it is a separate reality.
- **Sailor Moon** (8, new): the Sailor Moon Wiki gives centuries only ("30th century", "20th century"), so every event is a century range, `inferred`.
- **Hellboy: The Crooked Man** (+2): from the Wikipedia plot ("In 1959…").
- **Demon Slayer** still has none: the only dated fact found is the Taishō era (1912–1926) of the opening, one event.
- **Studios, second pass** (`scripts/migrations/2026-12-11-studio-fill.ts`): 47 of 81 "not stated" titles filled, with 16 new registry entries (Audible, NPR, Feld Entertainment, Kodansha, Activision, Macross game developers…). Each title's note quotes the source. Rules: the first company in the Wikipedia infobox, never a distributor alone; Republic's serials count because the article says Republic produced them. The Riordan companion books and graphic novels use the series infobox (Disney Hyperion) backed by each item's Open Library record. The other 34 stay "not stated"; reasons are in the research file.

## Studios (third pass), Wheel of Time short works, viewers for the split seasons (2026-12-12)
- **Studios:** 18 more of the 34 left (`data/sources/research/studio-fill-2026-12-12.json`, same migration):
  - Bourne novels from Open Library edition records (Putnam; Penguin Publishing Group where the record names only that);
  - stage shows from Playbill and production press releases (the producing company, never a person);
  - Star Trek: Khan, Terminator Genisys YouTube Chronicles and the Indonesian Drishyam remake from Wikipedia.

  Two Bourne novels stay unset: only a work-level record listing several publishers was found. Spider-Man: Turn Off the Dark uses Hello Entertainment, the original lead producer, not the first of its 20-odd listed producers. 16 titles remain "not stated", with reasons in the research file.
- **Wheel of Time:** two short works added.
  - "River of Souls" (Sanderson): a canon segment cut from A Memory of Light, published in Unfettered on 2013-06-21 by Grim Oak Press. Placed at 1000 NE (`inferred`, from the book it was cut from).
  - "The Strike at Shayol Ghul" (Jordan, online, 1996): Wikipedia says it "predates the main series by several thousand years", so it is placed first with no year.
  - The 1998 New Spring novella is not separate: it is the first, shorter form of New Spring, whose release note records it.
- **Viewers:** Guardians of the Galaxy seasons 1–2 and Spider-Man seasons 2–3 now have per-episode US viewers from the Wikipedia episode lists. Guardians season 3 has no figures there. Spider-Man season 1's table begins with the Origins shorts, so its rows don't match the season and it is left empty.
- The viewership migration now writes only the files it changes, in their raw form. Before, it rewrote every titles file in schema key order.
- **Events for three more universes:**
  - **Digimon** (12): Adventure through tri (2005), Kizuna (2010) and the 02 epilogue (`disputed`: 2027 from "twenty-five years later" vs 2028 in the Kizuna article), plus Adventure 2020, App Monsters (2045) and Beatbreak (2029–2050).
  - **Jack Ryan** (11): the novels (Ryan born 1950, Red Rabbit 1982, the Denver crisis 1991–92) and the three film reboots.
  - **Dark Tower** (13): the Tet Corporation years, Calvin Tower and King's 1999 accident on the novels' Earth, plus the linked King novels (It, The Stand `disputed` 1980/1990, Hearts in Atlantis).

  Years that rest only on a Wikipedia "set in" category are `inferred` (The Shining, 'Salem's Lot, Adventure 02). TMNT (4 events) and Demon Slayer (2) are still too thin to add, and The Batman (Reeves) still has no stated year.

## Small event sets, last checks (2026-12-12)
- **TMNT** (4) and **Demon Slayer** (4) now have events, although the sets are small; every event is sourced.
  - TMNT: TMNT III's 1603. The film's present day is `disputed`: its plot says 1991, its category says 1993. Also the 2003 series' 2105 season and Rise: The Movie's 2044.
  - Demon Slayer: the Taishō-era opening (1912–1926) in the anime and the manga. Yoriichi and Kokushibo are placed in the Sengoku era as a range, `disputed`, because the wiki's "nearly 500 years ago" only partly fits the era's dates.
- **The Batman (Reeves)** stays without events: its pages give months and days but never a year.
- **Winter Dragon** aired at 1:30 a.m. ET on 2015-02-09 (Grantland, CinemaBlend and Gizmodo all name 9 February). The fan wiki's 8 February is the evening of that broadcast night.
- **Doom Breaker season 3** has started: WEBTOON lists the season 3 premiere (episode 102) on 2026-12-11.
- **Studios, last pass** (`studio-fill-2026-12-12b.json`):
  - Bourne: The Bourne Evolution and The Bourne Treachery (Putnam, from Open Library edition records).
  - DC: It's a Bird… (Norman Twain Productions, from a university archive's production record).
  - Macross: Macross: The First (Kadokawa Shoten).
  - Robotech: the New Generation mobile game (developer Big Blue Bubble).
  - Dark Tower: The Little Sisters of Eluria (Tor, first US edition of Legends, 1998; Voyager published the UK edition).
  - The Exorcist: Exorcist II (Warner Bros., from the Danish Film Institute's production record).

  Not used: a secondhand quote for Yellowstone 1944, and the UK imprint for The Rite of Aphrodite. 9 titles stay "not stated", with reasons in the research file.

## Directors & producers filmographies (2026-12-15, R-115, D-111)
- Source: Wikidata director (P57), producer (P162) and executive producer (P1431) statements, fetched by `scripts/fetch/creator-works.ts` (cache `data/sources/wikidata/creator-works.json`) and built into `data/registry/creators/` by `scripts/build/creator-works.ts`. Shown only in the Directors & producers view, never on a timeline.
- People: everyone with one of those credits on a TimeLiner title, plus major directors (R-117, R-118), listed with their reasons in `data/sources/wikidata/creator-extra.json` by `scripts/fetch/creator-extra.ts`:
  - nominated for or awarded the Academy Award for Best Director;
  - directed a major film (below).

## Major films, box office and inflation (2026-12-15, R-118)
- `scripts/fetch/major-films.ts` writes `data/registry/major-films.json` (films with box office, inflation-adjusted amounts and records) and `data/sources/wikidata/major-films-people.json` (their directors and top 10 cast). Both people views read it.
- Sources: Wikidata worldwide box office (P2142 in US dollars), and Wikipedia's highest-grossing lists (worldwide, all-India, 100 Crore Club, Hindi, Telugu, Tamil, Malayalam, Kannada, Marathi, Bengali, Punjabi; revisions in the file). Wikidata has Indian grosses for only about 60 films, so Indian figures come from the lists. A range ("₹614–702 crore") counts at its lower figure.
- A film qualifies with US$50 million or ₹50 crore in 2025 money, or with any record. Records: the all-time record timeline (worldwide and per list), the top film of each year (the year is the film's release year, not a re-release), footfall (tickets sold) tables, box-office milestones and the inflation-adjusted all-time tables. Per-market, opening, weekend, day, month, overseas and franchise tables are ignored.
- Inflation: `scripts/fetch/inflation.ts` writes `data/registry/inflation.json`. Dollars use the US CPI-U annual average (BLS series CUUR0000SA0, 1913 on), rupees India's consumer price index (World Bank FP.CPI.TOTL, 1960 on). The 2025 US value (321.943) was first entered by hand from the BLS annual average because the BLS daily query limit was reached; it was re-fetched from BLS on 2026-12-17 and matches. BLS's monthly 2025 series has no October value (federal shutdown), so the published annual average is used, not a mean of the months.
- Not adjusted: Indian films before 1960 (no index), so they qualify only on records or on their nominal figure; a film released after the base year is shown as is. US-dollar grosses earned over decades (re-releases) are adjusted from the first release year, which overstates them slightly; the lists' own inflation-adjusted tables are shown as records, not used as amounts.
- The lists stop at about the top 50 per language, so an Indian film at ₹50 crore adjusted that is on no list is missed.
- Actors (data/registry/actors/, `--actors` on both creator-works scripts): the main cast of each major film (R-119): the first ten cast statements (P161) in Wikidata's order, plus everyone linked from the English Wikipedia infobox "Starring" list. A Starring link counts when the person is in the film's Wikidata cast or is a human on Wikidata (links to characters or "ensemble cast" are dropped); unlinked names cannot be matched and are left out. Their full cast filmographies from Wikidata, same kinds and rules as above, in 64 shards. Voice and cameo roles are not told apart.

## Filmography rules (Directors & producers and Actors views)
- Years only: Wikidata stores year-precision dates as 1 January, so a full date would invent a day. "Unknown value" dates and series are ignored.
- Kinds from "instance of": TV episodes and seasons are folded into their series with a count; video games and music videos are kept. Left out: franchise and film-series items, announced or abandoned film projects, albums and singles, award ceremonies, and fictional or hoax films (Goncharov).
- "Part of the series" values that are lists or rankings ("BBC's 100 Greatest Films of the 21st Century", "list of Pixar films") are not treated as series.
- Works already credited to the person in TimeLiner are listed from TimeLiner's own data, not twice.

## December 2026 releases (2026-12-28, `scripts/migrations/2026-12-28-december-releases.ts`)
- Avengers: Doomsday: released 2026-12-18 (US; premiere 14 December not counted, as for every film). Placed in 2028, stated: the MCU timeline article says it "will also be set in 2028, 14 months after the end of Thunderbolts*, and after Brand New Day", and the diagram now lists it in the 2028 row after Brand New Day and VisionQuest. Its existing order (after VisionQuest, before the later Phase Six entries) already matches. Runtime 150 minutes.
- The diagram now labels The Punisher: One Last Kill as "One Last Kill" (same 2027 row): drift key updated only.
- Dune: Part Three: released 2026-12-18. In-universe gap now disputed, label "17–19 years after Part Two": pre-release coverage said 17 years, the released film's plot summary says "Nineteen years after seizing power". Order unchanged.
- Batman: Knightfall – Part 2: Knightquest: released 2026-12-15, as scheduled.
- Harry Potter (HBO) season 1: premiered 2026-12-25 as scheduled; still airing (two of eight episodes out on 2026-12-28), so no end date yet.
- The weekly drift issue now also lists every entry whose release date has passed while still marked upcoming (verify's status-stale warning), in all universes; before, only Marvel's list pages produced such an item.

## TV runtimes from TVmaze (2026-12-31)
Source: TVmaze (https://www.tvmaze.com/api, CC BY-SA 4.0). `scripts/fetch/tvmaze-runtimes.ts` caches the fields used (season, number, air date, runtime) in `data/sources/tvmaze/<show>.json`, with the title-to-show mapping in `data/sources/tvmaze/manifest.json` (its own manifest, because the main one records wiki page revisions). Applied by `scripts/migrations/2026-12-31-tv-runtimes.ts`, which only fills empty values and adds the show page to the unit's `source_urls`.

**What the number is.** A season's runtime is the sum of TVmaze's per-episode runtimes. For broadcast and cable shows TVmaze usually gives the length of the time slot, adverts included (Friends season 1: 24 × 30 = 720 minutes, though an episode without adverts is about 22). So many network seasons are longer than the actual viewing time, and are not directly comparable with film runtimes. 1,211 of the filled units are from shows on a TV network, 435 from web or streaming services.

Rules:
- Mapping is through the title's Wikidata item only: P8600 (TVmaze series ID), else P345 (IMDb ID) through TVmaze's lookup. Never by name. 648 titles by P8600, 4 by IMDb id; 358 not mapped (108 no Wikidata item, 87 no id on Wikidata, 163 IMDb id unknown to TVmaze).
- All or nothing: every episode of the unit must be listed, aired and have a runtime. Specials are not included.
- The number of episodes must equal the unit's `episode_count`; an episode range sums exactly those episodes.
- Guard against a wrong show or different season numbering: the first episode's air date must be within 45 days of the unit's release date (same month ±1 or same year when the date is that coarse).
- A unit with no `episode_count` also needs TVmaze's last air date to match the unit's end date (or the whole season aired on one day), so a season still running or half listed is not summed.
- A unit with no season number is matched against the whole show only when it is the title's only unit and the episode count equals.
- The same episodes claimed by two units fill neither.

Coverage (units with a runtime, before → after): series 2 → 1,136 of 1,707; animated series 2 → 514 of 1,075.

Notable skips: episode count differs (159, mostly seasons split differently from Wikipedia); no mapping (680 units, including most Super Sentai, Kamen Rider and Ultraman, Naruto, Doctor Who's classic serials); season not in TVmaze (93, e.g. Detective Conan and Bleach, numbered differently there); air date differs (49: often an English dub or US airing date here against the original airing on TVmaze, as for Gundam, Pokémon and Yu-Gi-Oh!). These could be filled later with another source.

## Film and special runtimes from Wikidata (2026-12-31)
`scripts/fetch/film-runtimes.ts` → `data/sources/wikidata/film-runtimes.json` → `scripts/migrations/2026-12-31-film-runtimes.ts`. Released films, animated films, re-edits, specials and one-shots with no runtime, from P2047 (CC0), with the same rules as the 2026-11-27 film stats: a title of one unit, an item no other such title shares, and one unambiguous figure. Cited by the item's revision in `film_stats.runtime_source` where the unit has film stats, else in `source_urls`. 55 filled: films 884 → 916, animated films 347 → 353, specials 84 → 96, one-shots 6 → 11.

## Advert-free TV running times (2027-01-01)
The user chose to keep the TVmaze values (D-120) and asked whether running times without adverts can be fetched. They can for most network seasons. `scripts/fetch/tv-adfree-runtimes.ts` → `data/sources/tv-adfree-runtimes.json` (the infobox field and page revision only) → `scripts/migrations/2027-01-01-tv-adfree-runtimes.ts` sets `runtime_ad_free` on units. `runtime_min` is not changed. No screen shows the new field yet.

**Source.** The `runtime` field of the TV infobox on English Wikipedia (CC BY-SA 4.0). The [template documentation](https://en.wikipedia.org/wiki/Template:Infobox_television) says it "Should not include commercials and should be approximated".

**What the number is.** `episode_low`–`episode_high` is the source's figure for a regular episode (`text` keeps its wording); `low`–`high` is that times the number of episodes TVmaze lists for the unit. The total is ours, not the source's, so it is always `inferred`. A range is never averaged. It is a nominal figure for the series, not a measurement of that season: double-length episodes, pilots and extended cuts are not added. Premium-channel ranges can be wide (The Sopranos 43–75 minutes) and can reach above the TVmaze figure.

Rules:
- Only seasons whose `runtime_min` is the TVmaze sum of a show on a TV network. Web and streaming shows (435 seasons) are left alone: they have no slot padding problem of the same kind (not checked episode by episode).
- The article is the title's `external_ids.enwiki`. An article shared by several titles fills none of them.
- Only {{Infobox television}} and anime "tv series" blocks count. Several blocks must agree.
- One figure or range for a regular episode. Lines for pilots, specials, finales or extended and DVD cuts are ignored. Figures that differ by season (Spider-Man 21 / 44 minutes, Ninjago 22 / 11) or are worded any other way are skipped, not mapped to seasons.
- Compared with the median TVmaze length of the season's episodes (the slot): skipped if the figure is not shorter than it (low end at or above it, or a range reaching above it with its midpoint at or above it), because such a figure is no evidence of adverts being left out (Aquaman "30 minutes"), and skipped if it is under half of it (segments or shorts). This also drops some true figures from advert-free broadcasters (BBC "approx. 30 minutes").

Result: 935 of the 1,211 network seasons (220 series). Low end over TVmaze total: median 0.70. Skipped: not shorter than the slot 105; no runtime in a TV infobox 97; varies by season or unreadable wording 46; no single regular figure 12; article shared 10; blocks disagree 5; under half the slot 1.

**Other sources checked (2027-01-01).**
- TVmaze has no second figure. `network` against `web_channel` only tells which shows are padded.
- Wikidata duration (P2047, CC0): on 185 of 335 series items with a network season filled (829 of 1,211 seasons), but one unsourced-looking figure per series that is sometimes the slot (Friends: 30). Season items: 2 of 969 have it; episode items: 1,085 of 19,903. Not used.
- IMDb datasets: per-episode `runtimeMinutes` without a key, but licensed for "personal and non-commercial use" only, not an open licence. Not used.
- TMDB: needs a key; no caching beyond 6 months, no commercial use without agreement, its logo required. OMDb: needs a key; CC BY-NC 4.0. Not used.
- Trakt (needs a client id; its terms page refused the fetch) and AniList (its terms, as quoted by a search result, forbid mass collection; anime only): not used, terms not read in full.

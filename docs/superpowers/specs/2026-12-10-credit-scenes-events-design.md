# Credit scenes, events timeline and tab order: design

Approved by the user on 2026-12-10 (DECISIONS R-112: "you got the idea right"; start with stage A).

## Intent
Viewers want to know (1) whether to stay through the credits, (2) what the mid- and post-credits scenes show and where
they pay off, and (3) what happens in a franchise's story, in order, like a fan-made history (the One Piece "Library of
Ohara" timeline). All franchises, not only the MCU. The view tabs should be ordered by how often they are used.

## Goals
- Credit scenes are data on a unit: kind (mid-credits / post-credits), a short summary, the characters, the titles where
  the scene pays off, a source. "Checked, none" is recorded too, so "no scenes" is a real answer, not a gap.
- Shown in three places: the detail drawer ("Credit scenes" section), a small "Stay for the credits" marker on timeline
  entries (no spoilers: only which kinds exist), and a dedicated tab (stage C).
- Summaries are spoilers: hidden until the unit is marked done or the reader reveals them, whether or not
  spoiler-safe mode is on.
- An "Events & scenes" tab (stage C): the story's events on an in-universe axis, credit scenes as one kind of event,
  setup → payoff threads, and "still waiting" scenes whose payoff never came.
- Events data beyond One Piece (stage D), sourced, starting with the universes that have good dated timelines.

## Non-goals / anti-goals
- No invented summaries or dates: every scene and event cites a source (Wikipedia revision or wiki page revision).
- No franchise-specific code. No raw ids in the UI.
- Credit scenes never change ordering of units (events never order units either).

## Approaches considered
1. **Field on the unit (chosen).** `credit_scenes: { scenes: [...], source_url, note }` optional on Unit. Absent = not
   checked; `scenes: []` = source says none. Simple, travels with the unit, lazy-loaded with the universe.
2. Separate `credit-scenes.json` per universe keyed by unit id. Keeps titles.json smaller but adds a file, a loader and a
   join for every view; the data is tiny (a few hundred scenes), so not worth it.
3. Model credit scenes as `events.json` entries only. Loses the "checked, none" state and the per-unit badge needs a join;
   events keep their own role (stage C shows both).

## Stages
- **A** (this change): schema + integrity, domain helpers, drawer section, timeline marker, spoiler hiding, tab reorder
  (In-universe · Release order · Phase / Saga · Characters · Connections · Continuities · Platform · Studio · Dual axis ·
  Atlas; the Events tab will go third in stage C).
- **B**: data. MCU films first, then other franchises that use credit scenes.
- **C**: the Events & scenes tab.
- **D**: events data for more universes.

## Left to the builder
Exact marker look; wording of tooltips; where the drawer section sits (after the story placement block).

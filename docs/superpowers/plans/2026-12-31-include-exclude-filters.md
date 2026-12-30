# Include / exclude filters Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Multi-select quick type buttons, plus one-click include / exclude / only / clear on every filter list.

**Architecture:** Exclusions live in the existing filter lists as `!`-prefixed values, so `FilterState` and the URL codec keep their shape. Pure helpers in `src/domain/filters.ts` decide matching and toggling. One shared option control renders include, exclude and only.

**Tech Stack:** React 19, TypeScript, Vitest, Playwright (run through `npm run e2e:gh`).

**Spec:** `docs/superpowers/specs/2026-12-31-include-exclude-filters-design.md`

## Global Constraints
- No raw ids or internal codes in UI text. Every control has an accessible name.
- Old links (`?quick=movies`, `?type=film`) open exactly as before.
- Nothing franchise-specific in app code.

## Review Focus
- Including and excluding the same value: the last press wins, and the value is never in both states.
- Only exclusions set (no inclusions): everything except the excluded values is shown.
- A link with `quick=all` or an unknown quick value: ignored, not an empty list.
- Exclusions must not count as "selected" for cross-universe scope (App `crossScope`), the Appearances view headings, or branch event filtering.
- Studio exclude also hides titles where the studio appears only as a label.

---

### Task 1: Domain helpers and quick list
**Files:** Modify `src/domain/filters.ts`; Test `tests/filters.test.ts` (new); update `tests/views.test.ts` and `tests/universes.test.ts` (`quick: ['movies']`).

**Produces:**
- `NOT = '!'`
- `included(list: string[]): string[]` and `excluded(list: string[]): string[]`
- `optionState(list, v): 'off' | 'in' | 'out'`
- `setOption(list, v, to: 'off' | 'in' | 'out'): string[]`, which removes any other state of `v`
- `onlyOption(list, v, ids: string[]): string[]`, which drops the inclusions and exclusions for `ids` and includes `v`
- `matchList(list, rowValues: (string | null | undefined)[]): boolean`
- `FilterState.quick: string[]` (default `[]`), in `LIST_KEYS` as `quick`, with values validated against `QUICK_KINDS` and `all` dropped
- `quickKinds(r: Row): Quick[]`
- `continuityForQuick(rows, u, c, quick: string[])`

Tests:
- Round-trip `quick=movies,series,!animated`.
- Legacy `quick=all` gives `[]`.
- `type=film,!special` round-trips.
- matchList cases: include, exclude, include + exclude, exclude only.
- `setOption` flips `in` → `out` without leaving duplicates.
- Studio exclude hides a title whose studio is only a label.

### Task 2: UI
**Files:**
- `src/components/FilterPanel.tsx`: CheckGroup rows get a Checkbox (include), an "only" button and a "−" button (`aria-label="Exclude <label>"`, `aria-pressed`). A "Clear" link appears when the group has anything set.
- `src/app/Toolbar.tsx`: a pressed-button group "Quick type filter", where each type has an include button and a "−" button. "All" clears the list. Labels: Movies, Series, Animated, Books, Comics, Audio, Stage, Games.
- `TagPicker.tsx` and `PeoplePicker.tsx`: each item gets an exclude button. Badges show "not …" and a flip button.
- `ActiveFilters.tsx`: chips read "Type: not Film". Quick values become chips.
- Consumers use `included()`: `App.tsx`, `AppearancesView.tsx`, `EventsView.tsx`, `SpineView.tsx` and `UpcomingView.tsx`. `LaneViews` TagsView uses `setOption`.
- `e2e/smoke.spec.ts`: quick buttons are buttons with `aria-pressed`. Add a test for include 2 + exclude 1, and a studio exclude with a "not" chip.

### Task 3: Verify and ship
- `npm run typecheck`, `npm test` (from `C:\`), `npm run e2e:gh`, then commit and push.

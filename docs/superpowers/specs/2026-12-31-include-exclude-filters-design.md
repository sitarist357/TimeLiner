# Include / exclude filters: design (2026-12-31)

## Intent
Choosing several categories together should take fewer clicks, and any category should be excludable ("everything except X") with a single click. The user asked for this "everywhere … wherever this can apply".

## Goals
- The quick type buttons (Movies / Series / Animated / Books / Comics / Audio / Stage / Games) become multi-select: several can be included at once.
- Every option in every filter list can be **included** (press the name) or **excluded** (press a small "−" next to it). Pressing again clears it.
- This covers the quick type buttons, Canon tier, Type, Original platform, Studio / label, every grouping box (Phase, Saga …), Branch, Status, Date confidence, Characters (tags and cast characters) and People.
- Exclusions are shown in the active-filter chips as "Type: not Special", removable with the existing ×.
- "Only" (on hover, or always shown on touch screens) selects that one option in one click. Each group gets a "Clear" link once anything in it is set.
- Old shared links keep working.

## Non-goals
- Not applied to the radio buttons (Done: All / Done / Not done), the year sliders, Sort, or the universe chips (those already switch universes off).
- No saved presets in this change.

## Rule
- Within a group: if anything is included, a row must match at least one included value. A row matching any excluded value is always hidden.
- Across groups: AND, as today.
- An option can't be included and excluded at the same time; pressing one clears the other.

## Approaches (picked: B)
- A. Clicking a button cycles off → include → exclude. Fewest controls, but people won't discover the exclude state.
- **B. Press the name to include; a "−" next to each option excludes.** One click for either, easy to discover. Repeated clicks on the name do **not** cycle into exclude, which keeps it predictable. (User picked this.)
- C. A separate "Exclude" list for each group. Twice the space, more clicks.

## How it's built (builder's calls, stated)
- **State:** exclusions are stored in the same list as inclusions, with a `!` prefix (`types: ['film', '!animated-series']`). This keeps `FilterState` and the URL codec almost unchanged, and links read `?type=film,!tv-series`. Data ids never start with `!`.
- **Quick type:** `quick` changes from one value to a list using the same `!` form. `?quick=movies` from old links still parses. `continuityForQuick` looks only at included values.
- **Filter logic:** one helper `matchList(list, rowValues)` in `src/domain/filters.ts` replaces each `includes` check. It is unit-tested.
- **UI:** shared `ExcludeButton` / `OnlyButton` (`src/components/IncludeExclude.tsx`) for `CheckGroup` and the quick buttons. The search pickers (`TagPicker`, `PeoplePicker`) can't nest a button inside a list option (axe nested-interactive), so they get an "Add as: Include / Exclude" switch above the list plus badges that flip between included and excluded. Excluded options show a struck-through label with a destructive tint, and `aria-pressed` / an accessible label such as "Exclude Animated" on the "−" button.
- No data or franchise-specific changes.

## Testing
- Unit: URL round-trip with `!` values, legacy `quick=`, and the include/exclude/across-group rules.
- e2e (via `npm run e2e:gh`): include two quick types plus exclude one; exclude a studio; check the chips show "Kind: not Animated"; layout and axe checks pass at all viewports.

// One pure transform per view. React components only render these results.
import { isoToNumber } from './dates.ts';
import { byInUniverse, byRelease, titleLabel, type Dataset, type Row } from './model.ts';
import type { FilterState, SortId } from './filters.ts';
import type { Branch, Continuity, StoryEvent } from './schema.ts';
import { formatPartial, formatRelease, formatYear } from './dates.ts';
import { rangeText, segmentsIn, unitGroupValues, withAncestors } from './groupings.ts';

// ---------------------------------------------------------------- ordering
export function sortRows(rows: Row[], sort: SortId, opts: { altOrder?: string[]; watched?: Set<string> } = {}): Row[] {
  const out = [...rows];
  switch (sort) {
    case 'in-universe': return out.sort(byInUniverse);
    case 'release': return out.sort(byRelease);
    case 'release-desc': return out.sort((a, b) => byRelease(b, a));
    case 'title': return out.sort((a, b) => (a.title.sort_title ?? a.title.title).localeCompare(b.title.sort_title ?? b.title.title) || byRelease(a, b));
    case 'runtime': return out.sort((a, b) => effectiveLength(a) - effectiveLength(b) || byRelease(a, b));
    case 'unwatched': {
      const w = opts.watched ?? new Set();
      return out.sort((a, b) => Number(w.has(a.key)) - Number(w.has(b.key)) || byInUniverse(a, b));
    }
    case 'alt': {
      const pos = new Map((opts.altOrder ?? []).map((id, i) => [id, i]));
      return out.sort((a, b) => (pos.get(a.key) ?? Infinity) - (pos.get(b.key) ?? Infinity) || byInUniverse(a, b));
    }
  }
}

/** Reading time at an average adult pace of 250 words per minute. */
export const readingMinutes = (words: number) => Math.round(words / 250);

/** Watch time without adverts, where a source gives it (D-120): the middle of the stated range. Null when unknown. */
export const adFreeMinutes = (r: Row): number | null => {
  const ad = r.unit.runtime_ad_free;
  return ad ? Math.round((ad.low + ad.high) / 2) : null;
};

/** Approximate minutes, for "short watches" sorting. Unknown lengths sort last. */
export function effectiveLength(r: Row): number {
  const ad = adFreeMinutes(r);
  if (ad) return ad;
  if (r.unit.runtime_min) return r.unit.runtime_min;
  if (r.unit.episode_count) return r.unit.episode_count * 45;
  if (r.unit.word_count) return readingMinutes(r.unit.word_count);
  if (r.unit.pages) return r.unit.pages * 1.5; // rough reading time: ~1.5 min per page
  return Number.MAX_SAFE_INTEGER;
}

// ---------------------------------------------------------------- 1. spine (in-universe, one continuity)
export interface SpineSection { id: string; label: string; startY: number | null; rows: Row[]; events?: StoryEvent[] }
export interface SpineResult {
  sections: SpineSection[];
  unplaced: { lane: string; label: string; rows: Row[] }[];
  /** Alternate orders: entries the selected order does not list, shown beside their nearest neighbour. */
  notInOrder?: Set<string>;
}

/** A unit sits on the in-universe spine if it has a calendar date, OR it is released and on a placeable branch:
 *  `order_index` is always the in-universe sequence, so an undated unit still has a story position (it is headed
 *  by its own label, e.g. "Before Doctor Strange" or "No year given"). Only units with no story position at all
 *  stay off: non-placeable branches (multiverse, outside time) and undated unreleased units. */
export function onSpine(r: Row): boolean {
  if (r.placed) return true;
  return r.branch.placeable && r.unit.status === 'released';
}

/** Heading for an entry of an ordered-only continuity whose calendar names a grouping scheme for headings (e.g. comics
 *  eras): that scheme's value label, or null when the continuity has none (the entry's own label is used then). */
export function orderedHeading(r: Row): string | null {
  const cal = r.continuity.calendar;
  if (cal.kind !== 'ordered-only' || !cal.headings) return null;
  const v = r.unit.groupings[cal.headings];
  return r.universe.grouping_schemes.find((s) => s.id === cal.headings)?.values.find((x) => x.id === v)?.label ?? 'Other';
}

export function spine(rows: Row[], sort: SortId, opts: { altOrder?: string[]; watched?: Set<string>; alt?: AltSpineOpts } = {}): SpineResult {
  if (sort === 'alt' && opts.altOrder) return altSpine(rows, opts.altOrder, opts.alt);
  // Story placement only matters for in-universe order: release, title and length sorts list every entry.
  const storyOrder = sort === 'in-universe' || sort === 'unwatched';
  const placed = storyOrder ? rows.filter(onSpine) : rows;
  const unplacedRows = storyOrder ? rows.filter((r) => !onSpine(r)) : [];
  const sections: SpineSection[] = [];
  if (sort === 'in-universe' || sort === 'unwatched') {
    for (const r of sortRows(placed, 'in-universe')) {
      // Undated entries (ordered-only continuities, relative placements) are headed by their own in-universe
      // label ("Season 1", "Autumn between X and Y") so every timeline has markers, not one unnamed block.
      const own = r.unit.in_universe.label.replace(/\s*\(.*\)$/, '').trim();
      const label = r.placed ? own : orderedHeading(r) ?? (own || (r.continuity.calendar.kind === 'ordered-only' ? '' : 'No year given'));
      const last = sections.at(-1);
      if (last && last.label === label) last.rows.push(r);
      else sections.push({ id: `s${sections.length}`, label, startY: r.unit.in_universe.start?.y ?? null, rows: [r] });
    }
    if (sort === 'unwatched') for (const s of sections) s.rows = sortRows(s.rows, 'unwatched', opts);
  } else if (sort === 'release' || sort === 'release-desc') {
    // Release order on the timeline is grouped by release year, like the Release view (not one flat block).
    for (const r of sortRows(placed, sort, opts)) {
      const label = r.unit.release.year === null ? 'TBA' : String(r.unit.release.year);
      const last = sections.at(-1);
      if (last && last.label === label) last.rows.push(r);
      else sections.push({ id: `s${sections.length}`, label, startY: r.unit.release.year, rows: [r] });
    }
  } else {
    sections.push({ id: 'all', label: '', startY: null, rows: sortRows(placed, sort, opts) });
  }
  // unplaced: per non-placeable branch, then "not placed by sources / unreleased"
  const lanes = new Map<string, { lane: string; label: string; rows: Row[] }>();
  for (const r of sortRows(unplacedRows, sort === 'in-universe' ? 'in-universe' : sort, opts)) {
    const key = !r.branch.placeable ? r.branch.id : r.unit.status === 'released' ? 'unplaced' : 'upcoming';
    const label = !r.branch.placeable ? r.branch.label : key === 'unplaced' ? 'No confirmed placement' : 'Not yet placed (unreleased)';
    if (!lanes.has(key)) lanes.set(key, { lane: key, label, rows: [] });
    lanes.get(key)!.rows.push(r);
  }
  return { sections, unplaced: [...lanes.values()] };
}

/** Story events of one continuity placed on its in-universe spine: an event joins the first section starting in its
 *  year, or gets its own section before the first later one. Events never move units. */
export function withEvents(sections: SpineSection[], events: StoryEvent[], cont: Continuity, branches: string[] = []): SpineSection[] {
  const mine = events.filter((e) => e.continuities.includes(cont.id) && eventOnBranches(e, branches))
    .sort((a, b) => a.start.y - b.start.y || a.end.y - b.end.y || a.label.localeCompare(b.label));
  if (!mine.length) return sections;
  const out: SpineSection[] = sections.map((s) => ({ ...s, events: [...(s.events ?? [])] }));
  for (const e of mine) {
    const hit = out.find((s) => s.startY === e.start.y);
    if (hit) { hit.events!.push(e); continue; }
    const label = e.end.y !== e.start.y ? `${formatYear(e.start.y, cont.calendar)} – ${formatYear(e.end.y, cont.calendar)}` : formatPartial(e.start, cont.calendar);
    const at = out.findIndex((s) => s.startY !== null && s.startY > e.start.y);
    const section: SpineSection = { id: `ev-${e.id}`, label, startY: e.start.y, rows: [], events: [e] };
    if (at < 0) out.push(section); else out.splice(at, 0, section);
  }
  return out;
}

/** Whether an event passes the branch filter (none chosen = all; an event without branches is on every branch). */
export function eventOnBranches(e: StoryEvent, branches: string[]): boolean {
  return !branches.length || !e.branches?.length || e.branches.some((b) => branches.includes(b));
}

/** Labels of the branches an event is limited to, for display ("Dark Fate timeline"). */
export function eventBranchLabels(e: StoryEvent, conts: Continuity[]): string[] {
  if (!e.branches?.length) return [];
  const all = conts.filter((c) => e.continuities.includes(c.id)).flatMap((c) => c.branches);
  return e.branches.map((b) => all.find((x) => x.id === b)?.label).filter((x): x is string => !!x);
}

/** The unit where the story shows an event: the volume holding its first chapter, or the season holding its first
 *  episode (overall numbering, from the episode counts of the title's earlier units). Spoiler-safe mode hides the
 *  event until that unit is done. */
export function eventRevealUnit(e: StoryEvent, rows: Row[]): Row | undefined {
  const shown = e.shown_in?.length ? rows.filter((r) => e.shown_in!.includes(r.unit.id)).sort(byRelease)[0] : undefined;
  if (shown) return shown;
  const ch = e.chapters.length ? unitForChapter(rows, Math.min(...e.chapters)) : undefined;
  return ch ?? (e.episodes.length ? unitForEpisode(rows, Math.min(...e.episodes)) : undefined);
}
/** The unit (volume) that collects chapter n. */
export function unitForChapter(rows: Row[], n: number): Row | undefined {
  return rows.find((r) => r.unit.chapters?.some((c) => c.n === n));
}
/** The season holding overall episode n (from the episode counts of the title's earlier units). */
export function unitForEpisode(rows: Row[], n: number): Row | undefined {
  for (const r of rows) {
    const units = r.title.units, i = units.indexOf(r.unit);
    if (!r.unit.episode_count || !units.slice(0, i).every((u) => u.episode_count)) continue;
    const from = units.slice(0, i).reduce((k, u) => k + u.episode_count!, 0) + 1;
    if (n >= from && n < from + r.unit.episode_count) return r;
  }
  return undefined;
}

/** Chapter axis for a print continuity: volumes, arc and parent (saga) bands from segments, and events at the
 *  chapter that shows them. */
export interface ReadingBand { id: string; label: string; from: number; to: number; filler: boolean }
export interface ReadingMap { max: number; volumes: { key: string; label: string; from: number; to: number }[]; levels: { label: string; bands: ReadingBand[] }[]; events: { id: string; label: string; chapter: number; revealKey: string | null }[] }
export function readingMap(rows: Row[], schemes: Dataset['universes'][number]['grouping_schemes'], events: StoryEvent[], contId: string): ReadingMap | null {
  const vols = rows.filter((r) => r.unit.chapters?.length).sort((a, b) => a.unit.chapters![0]!.n - b.unit.chapters![0]!.n);
  if (!vols.length) return null;
  const max = Math.max(...vols.map((r) => r.unit.chapters!.at(-1)!.n));
  const leafBands: (ReadingBand & { value: string })[] = [];
  for (const r of vols) for (const sg of r.unit.segments ?? []) {
    if (sg.range.kind !== 'chapter') continue;
    const value = Object.values(sg.groupings)[0];
    if (!value) continue;
    const to = sg.range.to ?? r.unit.chapters!.at(-1)!.n;
    const last = leafBands.at(-1);
    if (last && last.value === value && last.filler === sg.filler && sg.range.from <= last.to + 1) last.to = Math.max(last.to, to);
    else leafBands.push({ id: `${value}-${sg.range.from}`, value, label: sg.label, from: sg.range.from, to, filler: sg.filler });
  }
  const levels: ReadingMap['levels'] = [];
  const leafScheme = schemes.find((g) => g.values.some((v) => v.id === leafBands[0]?.value));
  // Parent levels (e.g. saga) merge consecutive leaf bands with the same ancestor.
  const chain: typeof schemes = [];
  for (let g = leafScheme; g; g = schemes.find((x) => x.id === g!.parent_scheme)) { if (chain.includes(g)) break; chain.unshift(g); }
  chain.forEach((g, depth) => {
    const bands: ReadingBand[] = [];
    for (const b of leafBands) {
      const anc = withAncestors(b.value, schemes);
      const v = anc[chain.length - 1 - depth];
      if (!v) continue;
      const label = g.values.find((x) => x.id === v)?.label ?? b.label;
      const last = bands.at(-1);
      if (depth < chain.length - 1 && last && last.id.startsWith(`${v}@`)) last.to = Math.max(last.to, b.to);
      else if (depth === chain.length - 1) bands.push({ id: b.id, label: b.label, from: b.from, to: b.to, filler: b.filler });
      else bands.push({ id: `${v}@${b.from}`, label, from: b.from, to: b.to, filler: false });
    }
    levels.push({ label: g.label, bands });
  });
  const evs = events.filter((e) => e.continuities.includes(contId) && e.chapters.length).map((e) => {
    const chapter = Math.min(...e.chapters);
    return { id: e.id, label: e.label, chapter, revealKey: eventRevealUnit(e, vols)?.key ?? null };
  }).sort((a, b) => a.chapter - b.chapter);
  return { max, volumes: vols.map((r) => ({ key: r.key, label: r.unit.label, from: r.unit.chapters![0]!.n, to: r.unit.chapters!.at(-1)!.n })), levels, events: evs };
}

/** Alternate (e.g. Disney+) order: strictly that list's sequence, with a heading whenever the in-universe
 *  period changes, so the list reads like the timeline. Units not in the list go to their own lane. */
export interface AltSpineOpts {
  /** Section headings: in-universe period (official timeline orders) or release year (release-based recommended orders). */
  headings?: 'in-universe' | 'release';
  optional?: Set<string>;
  /** Move the order's optional units out of the list into their own lane. */
  essentialsOnly?: boolean;
}
export function altSpine(rows: Row[], altOrder: string[], o: AltSpineOpts = {}): SpineResult {
  const pos = new Map(altOrder.map((id, i) => [id, i]));
  const skip = (r: Row) => Boolean(o.essentialsOnly && o.optional?.has(r.key));
  const byPos = (a: Row, b: Row) => pos.get(a.key)! - pos.get(b.key)!;
  const inList = rows.filter((r) => pos.has(r.key) && !skip(r)).sort(byPos);
  // Released entries the order does not list still belong on the timeline: each goes right after its nearest
  // earlier neighbour in the list (story order, or release order for release-based orders), marked as not in the
  // order and never numbered. Unreleased ones (and all of them under "Essentials only") stay in a lane below.
  const outside = rows.filter((r) => !pos.has(r.key));
  const extras = o.essentialsOnly ? [] : outside.filter((r) => r.unit.status === 'released');
  const rest = sortRows(outside.filter((r) => !extras.includes(r)), 'in-universe');
  const cmp = o.headings === 'release' ? byRelease : byInUniverse;
  const after = new Map<string, Row[]>(); // anchor key ('' = before the first entry) -> extras, in order
  for (const r of [...extras].sort(cmp)) {
    let anchor: Row | undefined;
    for (const x of inList) if (cmp(x, r) < 0 && (!anchor || cmp(x, anchor) > 0)) anchor = x;
    const k = anchor?.key ?? '';
    after.set(k, [...(after.get(k) ?? []), r]);
  }
  const headingOf = (r: Row) => o.headings === 'release' ? (r.unit.release.year !== null ? `Released ${r.unit.release.year}` : 'Release date unknown')
    : r.placed ? r.unit.in_universe.label.replace(/\s*\(.*\)$/, '') : !r.branch.placeable ? r.branch.label : r.unit.in_universe.label.replace(/\s*\(.*\)$/, '').trim() || 'No year given';
  const sections: SpineSection[] = [];
  const add = (r: Row, label: string) => {
    const last = sections.at(-1);
    if (last && last.label === label) last.rows.push(r);
    else sections.push({ id: `a${sections.length}`, label, startY: r.unit.in_universe.start?.y ?? null, rows: [r] });
  };
  for (const r of after.get('') ?? []) add(r, headingOf(r));
  for (const r of inList) {
    const label = headingOf(r);
    add(r, label);
    // An extra joins its neighbour's section, except under release-year headings: there it goes under its own
    // year (a Feb 2011 comic after the last 2010 entry opens "Released 2011" rather than ending 2010).
    for (const x of after.get(r.key) ?? []) add(x, o.headings === 'release' ? headingOf(x) : label);
  }
  const optionalRows = rows.filter((r) => pos.has(r.key) && skip(r)).sort(byPos);
  return { sections, notInOrder: new Set(extras.map((r) => r.key)), unplaced: [
    ...(optionalRows.length ? [{ lane: 'optional', label: 'Optional (hidden by "Essentials only")', rows: optionalRows }] : []),
    ...(rest.length ? [{ lane: 'not-in-order', label: 'Not part of this order', rows: rest }] : []),
  ] };
}

/** 1-based position of a unit in an alternate order, if any. */
export function altPosition(altOrder: string[] | undefined, key: string): number | null {
  if (!altOrder) return null;
  const i = altOrder.indexOf(key);
  return i < 0 ? null : i + 1;
}

// ---------------------------------------------------------------- 2. release order
export interface YearGroup { year: number | null; rows: Row[] }
export function groupByReleaseYear(rows: Row[]): YearGroup[] {
  const out: YearGroup[] = [];
  for (const r of rows) {
    const y = r.unit.release.year;
    const last = out.at(-1);
    if (last && last.year === y) last.rows.push(r);
    else out.push({ year: y, rows: [r] });
  }
  return out;
}
export function releaseLanes(rows: Row[], sort: SortId, byUniverse: boolean, ds: Pick<Dataset, 'universes'>): { lane: string; label: string; groups: YearGroup[] }[] {
  const sorted = sortRows(rows, sort === 'release-desc' ? 'release-desc' : 'release');
  if (!byUniverse) return [{ lane: 'all', label: 'All', groups: groupByReleaseYear(sorted) }];
  return ds.universes
    .filter((u) => sorted.some((r) => r.universe.id === u.id))
    .map((u) => ({ lane: u.id, label: u.name, groups: groupByReleaseYear(sorted.filter((r) => r.universe.id === u.id)) }));
}

// ---------------------------------------------------------------- 3/4. swimlanes by key
export interface Lane { id: string; label: string; rows: Row[] }
export function swimlanes(rows: Row[], key: (r: Row) => string, labelOf: (id: string) => string, order?: string[]): Lane[] {
  const map = new Map<string, Row[]>();
  for (const r of sortRows(rows, 'release')) {
    const k = key(r);
    if (!map.has(k)) map.set(k, []);
    map.get(k)!.push(r);
  }
  const lanes = [...map.entries()].map(([id, rs]) => ({ id, label: labelOf(id), rows: rs }));
  if (order) lanes.sort((a, b) => (order.indexOf(a.id) + 1 || 999) - (order.indexOf(b.id) + 1 || 999));
  else lanes.sort((a, b) => a.rows[0]!.releaseKey.localeCompare(b.rows[0]!.releaseKey));
  return lanes;
}
/** Studio view key: label when present (e.g. Marvel Spotlight) else studio, so both Marvel Televisions separate. */
export const studioKey = (r: Row) => r.label ?? r.studio;

// ---------------------------------------------------------------- 5. groupings (Phase / Saga / Chapter / Arc)
/** rows: units under this value but under none of its child values. parts: per row, the segments (e.g. episode
 *  ranges of an arc inside a season) that put it here. childLabel: the child scheme's label, when there are children. */
export interface GroupNode { id: string; label: string; rows: Row[]; children: GroupNode[]; parts?: Map<string, string>; childLabel?: string }
export function groupings(rows: Row[], ds: Dataset, universeId: string): GroupNode[] {
  const u = ds.universes.find((x) => x.id === universeId);
  if (!u || !u.grouping_schemes.length) return [];
  const schemes = u.grouping_schemes;
  // The first scheme without children is the leaf; its ancestors form the chain shown (e.g. Saga > Phase, Saga > Arc).
  const leaf = schemes.find((g) => !schemes.some((o) => o.parent_scheme === g.id))!;
  const chain = [leaf];
  for (let p = schemes.find((x) => x.id === chain[0]!.parent_scheme); p && !chain.includes(p); p = schemes.find((x) => x.id === chain[0]!.parent_scheme)) chain.unshift(p);
  const sorted = sortRows(rows, 'release');
  const has = (r: Row, v: string) => unitGroupValues(r.unit, schemes).has(v);
  const byOrder = <T extends { order: number }>(vs: T[]) => [...vs].sort((a, b) => a.order - b.order);
  const build = (level: number, parent: string | null | undefined): GroupNode[] => {
    const g = chain[level]!;
    return byOrder(g.values).filter((v) => parent === undefined || (v.parent ?? null) === parent).map((v) => {
      const children = level + 1 < chain.length ? build(level + 1, v.id) : [];
      const childIds = new Set(chain[level + 1]?.values.filter((c) => c.parent === v.id).map((c) => c.id) ?? []);
      const mine = sorted.filter((r) => has(r, v.id) && ![...childIds].some((c) => has(r, c)));
      const parts = new Map<string, string>();
      for (const r of mine) {
        const segs = segmentsIn(r.unit, v.id, schemes);
        if (segs.length) parts.set(r.key, segs.map((x) => rangeText(x.range)).join(', '));
      }
      return { id: v.id, label: v.label, rows: mine, children, ...(parts.size ? { parts } : {}), ...(children.length ? { childLabel: chain[level + 1]!.label } : {}) };
    }).filter((n) => n.rows.length || n.children.length);
  };
  const out = build(0, undefined);
  if (chain.length > 1) {
    const orphans = build(1, null);
    if (orphans.length) out.push({ id: 'unassigned-saga', label: `No ${chain[0]!.label.toLowerCase()} yet`, rows: [], children: orphans, childLabel: chain[1]!.label });
  }
  const chainVals = chain.flatMap((g) => g.values.map((v) => v.id));
  const none = sorted.filter((r) => !chainVals.some((v) => has(r, v)));
  if (none.length) out.push({ id: 'none', label: `No ${leaf.label.toLowerCase()}`, rows: none, children: [] });
  return out;
}

// ---------------------------------------------------------------- 6. characters / franchises
export function tagIndex(rows: Row[], ds: Dataset): { id: string; label: string; kind: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const r of rows) for (const t of new Set([...r.title.characters, ...r.title.franchises])) counts.set(t, (counts.get(t) ?? 0) + 1);
  return ds.tags.filter((t) => counts.has(t.id)).map((t) => ({ id: t.id, label: t.label, kind: t.kind, count: counts.get(t.id)! }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

// ---------------------------------------------------------------- 7. continuities overview
export interface ContinuityLane { id: string; label: string; universe: string; branches: (Pick<Branch, 'id' | 'label' | 'marker' | 'placeable' | 'description' | 'parent' | 'diverges_at' | 'merges_into'> & { rows: Row[] })[]; first: number | null; last: number | null; count: number }
/** A continuity's branches with the given rows on each (branches without rows are left out). */
export function branchLanes(c: Continuity, rows: Row[]) {
  return c.branches.map((b) => ({ id: b.id, label: b.label, marker: b.marker, placeable: b.placeable, description: b.description, parent: b.parent, diverges_at: b.diverges_at, merges_into: b.merges_into, rows: rows.filter((r) => r.continuity.id === c.id && r.branch.id === b.id) })).filter((b) => b.rows.length);
}

/** True when a continuity's branches split off or merge (worth drawing as a branch graph). */
export function branchesConnect(lanes: ReturnType<typeof branchLanes>): boolean {
  return lanes.some((b) => (b.parent && lanes.some((t) => t.id === b.parent)) || (b.merges_into && lanes.some((t) => t.id === b.merges_into!.branch)));
}

export function continuityLanes(rows: Row[], ds: Dataset): ContinuityLane[] {
  return ds.continuities
    .map((c) => {
      const rs = sortRows(rows.filter((r) => r.continuity.id === c.id), 'release');
      const years = rs.map((r) => r.unit.release.year).filter((y): y is number => y !== null);
      return {
        id: c.id, label: c.name, universe: c.universe,
        branches: branchLanes(c, rs),
        first: years.length ? Math.min(...years) : null, last: years.length ? Math.max(...years) : null, count: rs.length,
      };
    })
    .filter((l) => l.count)
    .sort((a, b) => (ds.continuities.find((c) => c.id === a.id)!.order - ds.continuities.find((c) => c.id === b.id)!.order));
}

// ---------------------------------------------------------------- 8. dual axis
export interface DualPoint { row: Row; x: number; y0: number; y1: number }
export function dualAxis(rows: Row[]): { points: DualPoint[]; excluded: Row[]; xDomain: [number, number]; yDomain: [number, number] } {
  const points: DualPoint[] = [];
  const excluded: Row[] = [];
  for (const r of rows) {
    const x = isoToNumber(r.unit.release.date);
    const iu = r.unit.in_universe;
    if (x === null || !iu.start || !iu.end) { excluded.push(r); continue; }
    points.push({ row: r, x, y0: iu.start.y, y1: iu.end.y + (iu.start.y === iu.end.y ? 0.9 : 0.9) });
  }
  const xs = points.map((p) => p.x), ys = points.flatMap((p) => [p.y0, p.y1]);
  return {
    points, excluded,
    xDomain: xs.length ? [Math.floor(Math.min(...xs)), Math.ceil(Math.max(...xs))] : [0, 1],
    yDomain: ys.length ? [Math.floor(Math.min(...ys)), Math.ceil(Math.max(...ys))] : [0, 1],
  };
}

// ---------------------------------------------------------------- 9. connections
export interface Edge { from: string; to: string; kind: string; note: string }
/** Connections for one continuity: its rows plus the rows of titles in other continuities it links to or from (one
 *  hop), since links between continuities (e.g. an anime adapting its manga) are what this view is for. */
export function withLinkedTitles(inContinuity: Row[], universeRows: Row[], ds: Dataset): Row[] {
  const ids = new Set(inContinuity.map((r) => r.title.id));
  const linked = new Set<string>();
  for (const t of ds.titles) {
    for (const l of t.links) {
      if (ids.has(t.id) && !ids.has(l.to)) linked.add(l.to);
      if (ids.has(l.to) && !ids.has(t.id)) linked.add(t.id);
    }
  }
  return [...inContinuity, ...universeRows.filter((r) => linked.has(r.title.id))];
}

export function connections(rows: Row[], ds: Dataset): { nodes: { id: string; label: string; year: number | null; continuity: string }[]; edges: Edge[] } {
  const titleIds = new Set(rows.map((r) => r.title.id));
  const titles = ds.titles.filter((t) => titleIds.has(t.id));
  const edges: Edge[] = [];
  for (const t of titles) {
    for (const l of t.links) if (titleIds.has(l.to)) edges.push({ from: l.to, to: t.id, kind: l.kind, note: l.note });
    for (const ref of t.constituents) {
      const c = ref.split('#e')[0];
      const owner = ds.titles.find((x) => x.units.some((u) => u.id === c));
      if (owner && titleIds.has(owner.id)) edges.push({ from: owner.id, to: t.id, kind: 'crossover', note: '' });
    }
  }
  // De-duplicate links recorded on both titles (A→B and B→A of the same kind); keep chronological direction.
  const year = new Map(titles.map((t) => [t.id, t.units[0]?.release.date ?? '9999']));
  const seen = new Set<string>();
  const unique: Edge[] = [];
  for (const e of edges) {
    const [a, b] = (year.get(e.from)! <= year.get(e.to)!) ? [e.from, e.to] : [e.to, e.from];
    const k = `${a}|${b}|${e.kind}`;
    if (seen.has(k)) continue;
    seen.add(k);
    unique.push({ ...e, from: a, to: b });
  }
  edges.splice(0, edges.length, ...unique);
  const linked = new Set(edges.flatMap((e) => [e.from, e.to]));
  const nodes = titles.filter((t) => linked.has(t.id)).map((t) => ({
    id: t.id, label: titleLabel(ds.titles, t.id), year: t.units[0]?.release.year ?? null, continuity: t.continuity,
  })).sort((a, b) => (a.year ?? 9999) - (b.year ?? 9999) || a.label.localeCompare(b.label));
  return { nodes, edges };
}

// ---------------------------------------------------------------- upcoming (announced, not yet released)
/** Announced or in-production units are kept off every timeline and listed as separate cards until they are
 *  released; then the data marks them released and they take their place like any other entry. */
export const isUpcoming = (r: Row, today: string = new Date().toISOString().slice(0, 10)) => {
  if (r.unit.status !== 'upcoming' && r.unit.status !== 'in-production') return false;
  const d = r.unit.release.date; // an exact release date that has passed: out, even before the data is updated
  return !(d && d.length === 10 && d <= today);
};

/** Made but never released (status "unaired", e.g. unsold pilots): never on a timeline, chart or count; listed apart. */
export const isUnaired = (r: Row) => r.unit.status === 'unaired';

const NOT_STATED = new Set(['platform-not-stated', 'studio-not-stated', 'publisher-not-stated', 'not-stated', '']);
export interface UpcomingFacts { status: string; release: string; known: string[]; unknown: string[] }
/** What is known and what is not yet known about an upcoming entry, from its data only (nothing guessed). */
export function upcomingFacts(r: Row, label: { platform: (id: string) => string; studio: (id: string) => string; type: (id: string) => string }): UpcomingFacts {
  const u = r.unit; const known: string[] = []; const unknown: string[] = [];
  const d = u.release.date;
  const release = !d ? 'No release date announced' : d.length === 10 ? `Releases ${formatRelease(d)}` : `Expected ${formatRelease(d)}`;
  known.push(`Medium: ${label.type(r.type)}`);
  if (!d) unknown.push('Release date');
  else if (d.length < 10) { known.push(`Release: ${formatRelease(d)}`); unknown.push('Exact release date'); }
  else known.push(`Release date: ${formatRelease(d)}`);
  if (!NOT_STATED.has(r.platform)) known.push(`${r.medium === 'print' || r.medium === 'comic' ? 'Publication' : 'Release'}: ${label.platform(r.platform)}`);
  else unknown.push(r.medium === 'print' || r.medium === 'comic' ? 'Format or publisher' : 'Where it will be released');
  if (!NOT_STATED.has(r.studio)) known.push(`${r.medium === 'print' || r.medium === 'comic' ? 'Publisher' : 'Studio'}: ${label.studio(r.studio)}`);
  if (r.placed) known.push(`Set: ${u.in_universe.label}`);
  else unknown.push('Where it fits in the story');
  const length = u.runtime_min ? `${u.runtime_min} min` : u.episode_count ? `${u.episode_count} episodes` : u.pages ? `${u.pages} pages` : null;
  if (length) known.push(`Length: ${length}`);
  else unknown.push(r.medium === 'print' || r.medium === 'comic' ? 'Length' : r.type.includes('series') ? 'Number of episodes' : 'Running time');
  const cast = r.title.credits.length;
  if (cast) known.push(`Cast and crew: ${cast} announced`);
  else if (r.medium === 'screen') unknown.push('Cast and crew');
  return { status: u.status === 'in-production' ? 'In production' : 'Announced', release, known, unknown };
}

// ---------------------------------------------------------------- progress & what's next
export function progress(rows: Row[], watched: Set<string>): { done: number; total: number; pct: number } {
  const total = rows.length;
  const done = rows.filter((r) => watched.has(r.key)).length;
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
}
/** What is left to watch or read among released entries. Runtime and pages are summed only where the data has them
 *  (D-117): `timed` / `paged` say how many entries that covers, so the UI never presents a partial sum as a total. */
export interface Remaining { entries: number; minutes: number; timed: number; adFree: number; episodes: number; pages: number; paged: number }
export function remaining(rows: Row[], watched: Set<string>, episodesDone: Record<string, number> = {}): Remaining {
  const out: Remaining = { entries: 0, minutes: 0, timed: 0, adFree: 0, episodes: 0, pages: 0, paged: 0 };
  for (const r of rows) {
    if (watched.has(r.key) || r.unit.status !== 'released') continue;
    out.entries++;
    const ad = adFreeMinutes(r); // without adverts where known, else the listed runtime
    if (ad) { out.minutes += ad; out.timed++; out.adFree++; }
    else if (r.unit.runtime_min) { out.minutes += r.unit.runtime_min; out.timed++; }
    if (r.unit.episode_count) out.episodes += Math.max(0, r.unit.episode_count - (episodesDone[r.key] ?? 0));
    if (r.unit.pages) { out.pages += r.unit.pages; out.paged++; }
  }
  return out;
}
/** Finish date at `perWeek` entries a week, from `today` (ISO date). Null when nothing is left or the pace is not positive. */
export function finishDate(entries: number, perWeek: number, today: string): string | null {
  if (entries <= 0 || !(perWeek > 0)) return null;
  const d = new Date(`${today}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + Math.ceil((entries / perWeek) * 7));
  return d.toISOString().slice(0, 10);
}

/** "More like this": other titles sharing characters or franchises (3 points each), directors, creators or authors
 *  (2 each) and cast (1 each). One entry per title (its first released unit), best first, with the shared names. */
export interface Similar { row: Row; score: number; shared: { tags: string[]; people: string[] } }
export function similarTitles(row: Row, rows: Row[], limit = 6): Similar[] {
  const tags = new Set([...row.title.characters, ...row.title.franchises]);
  const makers = new Map<string, string>(), cast = new Map<string, string>();
  for (const c of row.title.credits) if (c.qid) (c.role === 'cast' ? cast : ['director', 'creator', 'author'].includes(c.role) ? makers : null)?.set(c.qid, c.name);
  const byTitle = new Map<string, Similar>();
  for (const r of rows) {
    if (r.title.id === row.title.id || byTitle.has(r.title.id)) continue;
    const sharedTags = [...r.title.characters, ...r.title.franchises].filter((t, i, a) => tags.has(t) && a.indexOf(t) === i);
    const people = new Map<string, { name: string; pts: number }>();
    for (const c of r.title.credits) {
      if (!c.qid) continue;
      const pts = makers.has(c.qid) && ['director', 'creator', 'author'].includes(c.role) ? 2 : cast.has(c.qid) && c.role === 'cast' ? 1 : 0;
      if (pts > (people.get(c.qid)?.pts ?? 0)) people.set(c.qid, { name: c.name, pts });
    }
    const score = sharedTags.length * 3 + [...people.values()].reduce((n, p) => n + p.pts, 0);
    if (!score) continue;
    const first = rows.find((x) => x.title.id === r.title.id && x.unit.status === 'released') ?? r;
    byTitle.set(r.title.id, { row: first, score, shared: { tags: sharedTags, people: [...people.values()].sort((a, b) => b.pts - a.pts).map((p) => p.name) } });
  }
  return [...byTitle.values()].sort((a, b) => b.score - a.score || (a.row.unit.release.date ?? '').localeCompare(b.row.unit.release.date ?? '')).slice(0, limit);
}

export function nextUp(ordered: Row[], watched: Set<string>): Row | null {
  return ordered.find((r) => !watched.has(r.key) && r.unit.status === 'released') ?? null;
}

/** Rows as displayed by the current view, in order (used for progress + "what's next"). */
export function orderedForView(rows: Row[], s: FilterState, altOrder?: string[], watched?: Set<string>): Row[] {
  if (s.view === 'spine' || s.view === 'dual') {
    const sort = s.sort === 'release' || s.sort === 'release-desc' || s.sort === 'alt' || s.sort === 'title' || s.sort === 'runtime' || s.sort === 'unwatched' ? s.sort : 'in-universe';
    return sortRows(rows, sort, { altOrder, watched });
  }
  return sortRows(rows, s.sort === 'in-universe' ? 'release' : s.sort, { altOrder, watched });
}

/** Two orders of the same entries side by side: each entry's position in A and B (null when B leaves it out) and
 *  how far it moves (positive = later in B). Listed in A's order, then B-only entries. */
export interface OrderDiff { row: Row; a: number | null; b: number | null; moved: number }
export function compareOrders(a: Row[], b: Row[]): OrderDiff[] {
  const posB = new Map(b.map((r, i) => [r.key, i + 1]));
  const inA = new Set(a.map((r) => r.key));
  const out: OrderDiff[] = a.map((r, i) => { const pb = posB.get(r.key) ?? null; return { row: r, a: i + 1, b: pb, moved: pb === null ? 0 : pb - (i + 1) }; });
  for (const r of b) if (!inA.has(r.key)) out.push({ row: r, a: null, b: posB.get(r.key)!, moved: 0 });
  return out;
}

// ---------------------------------------------------------------- per-title connections (both directions)
export interface TitleConnection { titleId: string; title: string; kind: string; note: string; direction: 'from-this' | 'to-this' | 'event' }
/** Everything a title is connected to: links it records, links other titles record to it, and crossover
 *  events that include one of its units. */
export function connectionsFor(titleId: string, ds: Pick<Dataset, 'titles'>): TitleConnection[] {
  const t = ds.titles.find((x) => x.id === titleId);
  if (!t) return [];
  const out: TitleConnection[] = [];
  for (const l of t.links) {
    const o = ds.titles.find((x) => x.id === l.to);
    if (o) out.push({ titleId: o.id, title: titleLabel(ds.titles, o.id), kind: l.kind, note: l.note, direction: 'from-this' });
  }
  const unitIds = new Set(t.units.map((u) => u.id));
  for (const o of ds.titles) {
    if (o.id === t.id) continue;
    for (const l of o.links) if (l.to === t.id && !out.some((c) => c.titleId === o.id && c.kind === l.kind)) out.push({ titleId: o.id, title: titleLabel(ds.titles, o.id), kind: l.kind, note: l.note, direction: 'to-this' });
    if (o.constituents.some((ref) => unitIds.has(ref.split('#e')[0]!))) out.push({ titleId: o.id, title: titleLabel(ds.titles, o.id), kind: 'crossover event', note: '', direction: 'event' });
    if (t.constituents.length && t.constituents.some((ref) => o.units.some((u) => u.id === ref.split('#e')[0]))) out.push({ titleId: o.id, title: titleLabel(ds.titles, o.id), kind: 'part of this event', note: '', direction: 'event' });
  }
  return out;
}

/** Human phrasing of a connection from the viewpoint of the current title. */
export function describeConnection(c: TitleConnection): string {
  const inverse: Record<string, string> = { sequel: 'followed by', continues: 'continued by', spinoff: 'spun off into', crossover: 'crosses over with', cameo: 'has a cameo in', 'feeds-into': 'leads into', remake: 'remade as', 'shares-characters': 'shares characters with', adapts: 'adapted as', 're-edit-of': 're-edited as', ignores: 'ignored by', 'reboot-of': 'rebooted as', references: 'referenced by' };
  const forward: Record<string, string> = { sequel: 'sequel to', continues: 'continues', spinoff: 'spin-off of', crossover: 'crosses over with', cameo: 'cameo from', 'feeds-into': 'follows on from', remake: 'remake of', 'shares-characters': 'shares characters with', adapts: 'adapts', 're-edit-of': 're-edit of', ignores: 'ignores (retcons)', 'reboot-of': 'reboot of', references: 'references' };
  if (c.direction === 'event') return c.kind;
  return (c.direction === 'from-this' ? forward : inverse)[c.kind] ?? c.kind;
}

/** Released after the previous visit, up to today (exact or partial release dates compare as text: "2026-12" > "2026-11-30"). */
export function isNewSince(r: Row, previous: string | null, today: string): boolean {
  const d = r.unit.release.date;
  return Boolean(previous && d && r.unit.status === 'released' && d > previous && d <= today);
}

/** Timeline zoom: consecutive sections grouped into buckets of `size` years (10 = decades, 100 = centuries), labelled
 *  by their first and last section, so it works for any calendar. Sections without a year join the bucket before. */
export interface ZoomBucket { id: string; label: string; sections: SpineSection[]; count: number; events: number }
export function zoomSections(sections: SpineSection[], size: number): ZoomBucket[] {
  const out: ZoomBucket[] = [];
  let key: number | null = null;
  for (const s of sections) {
    const k: number | null = s.startY === null ? key : Math.floor(s.startY / size);
    const last = out.at(-1);
    if (last && k === key) last.sections.push(s);
    else { out.push({ id: `z-${s.id}`, label: '', sections: [s], count: 0, events: 0 }); key = k; }
  }
  for (const b of out) {
    const labels = b.sections.map((s) => s.label).filter(Boolean);
    b.label = labels.length > 1 ? `${labels[0]} – ${labels.at(-1)}` : labels[0] ?? '';
    b.count = b.sections.reduce((n, s) => n + s.rows.length, 0);
    b.events = b.sections.reduce((n, s) => n + (s.events?.length ?? 0), 0);
  }
  return out;
}

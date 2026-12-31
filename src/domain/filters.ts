// Filter state, URL (de)serialisation and the filter predicate. Pure and unit-tested.
import { unitGroupValues } from './groupings.ts';
import { joinCodes, splitCodes, unitCode } from './listCode.ts';
import type { CanonTier, Status, TitleType } from './schema.ts';
import type { Row } from './model.ts';

// Tab order: most used first (R-112).
/** The people views (Directors & producers, Actors): universe-independent, keyed by a person's Wikidata id. */
export const isPeopleView = (v: string): v is 'creators' | 'actors' => v === 'creators' || v === 'actors';
export const VIEWS = ['spine', 'release', 'events', 'groupings', 'tags', 'connections', 'continuities', 'platform', 'studio', 'dual', 'maps', 'creators', 'actors'] as const;
export type ViewId = (typeof VIEWS)[number];
export type Quick = 'all' | 'movies' | 'series' | 'animated' | 'books' | 'comics' | 'audio' | 'stage' | 'games';
/** The quick type buttons, in toolbar order ('all' is "nothing chosen", not a value). */
export const QUICK_KINDS = ['movies', 'series', 'animated', 'books', 'comics', 'audio', 'stage', 'games'] as const;
export type SortId = 'in-universe' | 'release' | 'release-desc' | 'alt' | 'title' | 'runtime' | 'unwatched';
export type WatchedFilter = 'all' | 'unwatched' | 'watched';

export interface FilterState {
  u: string; // universe id ('all' allowed for cross-universe views)
  c: string | null; // continuity id: every view except the universe-wide ones (Continuities, Maps)
  view: ViewId;
  sort: SortId;
  alt: string | null; // alternate order id when sort === 'alt'
  quick: string[]; // quick type buttons; '!x' = excluded (like every list filter)
  q: string;
  // List filters: values from the data; '!value' = excluded (see matchList).
  types: string[];
  tiers: string[];
  platforms: string[];
  studios: string[]; // matches studio_brand OR label
  groupings: string[]; // grouping value ids (any scheme)
  status: string[];
  tags: string[];
  people: string[]; // Wikidata person ids (credits)
  xu: string[]; // "All universes": universes switched off
  chars: string[]; // characters from cast lists (Wikidata character ids); match across titles and universes
  conf: string[];
  branches: string[];
  list: string[]; // a watch list as short unit codes (listCode.ts), e.g. from a shared link
  watched: WatchedFilter;
  iu: [number, number] | null; // in-universe year range
  rel: [number, number] | null; // release year range
  lanes: boolean; // release view: lanes per universe
  ess: boolean; // alternate order: essentials only (hide the order's optional units)
  unit: string | null; // open detail drawer
  full: boolean | null; // detail panel expanded to the full window (null: the viewer's saved preference)
  who: string | null; // Directors & producers view: the person (Wikidata id)
  set: string | null; // Directors & producers view: one of their series (continuity id), 'rest' for the others, null = all
}

/** Empty = every tier (user decision R-13: every title, incl. non-placeable and adjacent, is visible by default). */
export const DEFAULT_TIERS: CanonTier[] = [];

export function defaultState(u: string, c: string | null): FilterState {
  return {
    u, c, view: 'spine', sort: 'in-universe', alt: null, quick: [], q: '',
    types: [], tiers: [...DEFAULT_TIERS], platforms: [], studios: [], groupings: [], status: [],
    tags: [], people: [], xu: [], chars: [], conf: [], branches: [], list: [], watched: 'all', iu: null, rel: null, lanes: false, ess: false, unit: null, full: null, who: null, set: null,
  };
}

// ---- URL codec: short keys, omit defaults so links stay short.
const LIST_KEYS: [keyof FilterState, string][] = [
  ['quick', 'quick'],
  ['types', 'type'], ['tiers', 'tier'], ['platforms', 'pf'], ['studios', 'st'], ['groupings', 'grp'],
  ['status', 'status'], ['tags', 'tag'], ['people', 'ppl'], ['xu', 'xu'], ['chars', 'chr'], ['conf', 'conf'], ['branches', 'br'],
];

export function toQuery(s: FilterState, defaults = defaultState(s.u, s.c)): string {
  const p = new URLSearchParams();
  p.set('u', s.u);
  if (s.c) p.set('c', s.c);
  if (s.view !== 'spine') p.set('view', s.view);
  if (s.sort !== defaults.sort) p.set('sort', s.sort);
  if (s.alt) p.set('alt', s.alt);
  if (s.q) p.set('q', s.q);
  for (const [k, name] of LIST_KEYS) {
    const v = s[k] as string[];
    const d = defaults[k] as string[];
    if (v.join(',') !== d.join(',')) p.set(name, v.length ? v.join(',') : '-');
  }
  if (s.list.length) p.set('l', joinCodes(s.list));
  if (s.watched !== 'all') p.set('w', s.watched);
  if (s.iu) p.set('iu', s.iu.join('..'));
  if (s.rel) p.set('rel', s.rel.join('..'));
  if (s.lanes) p.set('lanes', '1');
  if (s.ess) p.set('ess', '1');
  if (s.unit) p.set('unit', s.unit);
  if (s.unit && s.full !== null) p.set('full', s.full ? '1' : '0');
  if (isPeopleView(s.view) && s.who) p.set('who', s.who);
  if (isPeopleView(s.view) && s.who && s.set) p.set('set', s.set);
  return p.toString();
}

function range(v: string | null): [number, number] | null {
  if (!v) return null;
  const m = /^(-?\d+)\.\.(-?\d+)$/.exec(v);
  return m ? [Number(m[1]), Number(m[2])] : null;
}

/** Views ordered within one continuity (story order / official orders only make sense there). */
export const CONTINUITY_VIEWS: ViewId[] = ['spine', 'dual'];

/** fallbackContinuity may be a function of the universe, so "?u=x" opens x's default continuity. */
export function fromQuery(qs: string, fallbackUniverse: string, fallbackContinuity: string | null | ((u: string) => string | null)): FilterState {
  const p = new URLSearchParams(qs);
  const u = p.get('u') ?? fallbackUniverse;
  const s = defaultState(u, p.has('c') ? p.get('c') : typeof fallbackContinuity === 'function' ? fallbackContinuity(u) : fallbackContinuity);
  const view = p.get('view');
  if (view && (VIEWS as readonly string[]).includes(view)) s.view = view as ViewId;
  const sort = p.get('sort');
  if (sort && ['in-universe', 'release', 'release-desc', 'alt', 'title', 'runtime', 'unwatched'].includes(sort)) s.sort = sort as SortId;
  s.alt = p.get('alt');
  s.q = p.get('q') ?? '';
  for (const [k, name] of LIST_KEYS) {
    const v = p.get(name);
    if (v === null) continue;
    (s as unknown as Record<string, string[]>)[k] = v === '-' || v === '' ? [] : v.split(',').filter(Boolean);
  }
  // Watch list: short codes in `l`; older links listed unit ids in `list`.
  const l = p.get('l'), legacy = p.get('list');
  if (l) s.list = splitCodes(l);
  else if (legacy && legacy !== '-') s.list = [...new Set(legacy.split(',').filter(Boolean).map(unitCode))];
  // Old links used one quick value, incl. 'all'; keep only known kinds, once each.
  s.quick = [...new Set(s.quick.filter((v) => (QUICK_KINDS as readonly string[]).includes(v.replace(/^!/, ''))))];
  const w = p.get('w');
  if (w === 'watched' || w === 'unwatched') s.watched = w;
  s.iu = range(p.get('iu'));
  s.rel = range(p.get('rel'));
  s.lanes = p.get('lanes') === '1';
  s.ess = p.get('ess') === '1';
  s.unit = p.get('unit');
  const full = p.get('full');
  s.full = s.unit && (full === '1' || full === '0') ? full === '1' : null;
  const who = p.get('who');
  if (isPeopleView(s.view) && who && /^Q\d+$/.test(who)) { s.who = who; s.set = p.get('set') || null; }
  // A story-order sort only exists in continuity views; elsewhere fall back to release order.
  if (!CONTINUITY_VIEWS.includes(s.view) && (s.sort === 'in-universe' || s.sort === 'alt')) { s.sort = 'release'; s.alt = null; }
  return s;
}

// ---- include / exclude lists. Every list filter holds included values as-is and excluded ones prefixed with NOT.
export const NOT = '!';
export type OptionState = 'off' | 'in' | 'out';
export const included = (list: readonly string[]): string[] => list.filter((v) => !v.startsWith(NOT));
export const excluded = (list: readonly string[]): string[] => list.filter((v) => v.startsWith(NOT)).map((v) => v.slice(1));
export const optionState = (list: readonly string[], v: string): OptionState => (list.includes(NOT + v) ? 'out' : list.includes(v) ? 'in' : 'off');
/** Puts v into one state, dropping its other one (a value is never both included and excluded). */
export function setOption(list: readonly string[], v: string, to: OptionState): string[] {
  const rest = list.filter((x) => x !== v && x !== NOT + v);
  return to === 'off' ? rest : [...rest, to === 'in' ? v : NOT + v];
}
/** "Only": v becomes the single choice among ids (one filter box); values of other boxes sharing the list stay. */
export function onlyOption(list: readonly string[], v: string, ids: readonly string[]): string[] {
  const mine = new Set(ids.flatMap((x) => [x, NOT + x]));
  return [...list.filter((x) => !mine.has(x)), v];
}
/** A row passes when it has none of the excluded values and, if anything is included, at least one included value. */
export function matchList(list: readonly string[], rowValues: readonly (string | null | undefined)[]): boolean {
  if (!list.length) return true;
  const inc = included(list), exc = excluded(list);
  if (exc.some((x) => rowValues.includes(x))) return false;
  return !inc.length || inc.some((x) => rowValues.includes(x));
}

// ---- predicate
const MOVIE_TYPES: TitleType[] = ['film', 'one-shot', 'special', 'animated-film', 're-edit'];
const SERIES_TYPES: TitleType[] = ['series', 'animated-series', 'motion-comic', 'crossover-event'];

/** Choosing a type filter (Books, Comics, Movies…) while the open continuity has nothing of that type would show an
 *  empty timeline (e.g. James Bond opens on the Eon films, whose continuity has no novels). Returns the continuity of
 *  that universe with the most matching entries (ties: the earlier one in the picker), or null to stay where we are:
 *  when nothing is included, the view spans all continuities or universes, or the current one already has matches. */
export function continuityForQuick(rows: Row[], universe: string, current: string | null, quick: string[]): string | null {
  if (!included(quick).length || universe === 'all' || !current || current === 'all') return null;
  const hits = rows.filter((r) => r.universe.id === universe && matchList(quick, quickKinds(r)));
  if (!hits.length || hits.some((r) => r.continuity.id === current)) return null;
  const count = new Map<string, { n: number; order: number }>();
  for (const r of hits) { const c = count.get(r.continuity.id) ?? { n: 0, order: r.continuity.order }; c.n++; count.set(r.continuity.id, c); }
  return [...count.entries()].sort((a, b) => b[1].n - a[1].n || a[1].order - b[1].order)[0]![0];
}

/** Every quick type a row counts as (a cartoon film is both 'movies' and 'animated'). */
export const quickKinds = (r: Row): Quick[] => QUICK_KINDS.filter((q) => quickMatches(r, q));

export function quickMatches(r: Row, q: Quick): boolean {
  if (q === 'movies') return MOVIE_TYPES.includes(r.type);
  if (q === 'series') return SERIES_TYPES.includes(r.type);
  if (q === 'animated') return r.animated;
  if (q === 'books') return r.medium === 'print';
  if (q === 'comics') return r.medium === 'comic';
  if (q === 'audio') return r.medium === 'audio';
  if (q === 'stage') return r.medium === 'stage';
  if (q === 'games') return r.medium === 'game';
  return true;
}

export interface FilterOptions {
  scopeContinuity: boolean; // restrict to s.c (in-universe views)
  scopeUniverse: boolean; // restrict to s.u unless 'all'
  watched?: Set<string>;
}

export function applyFilters(rows: Row[], s: FilterState, o: FilterOptions): Row[] {
  const q = s.q.trim().toLowerCase();
  return rows.filter((r) => {
    if (o.scopeUniverse && s.u !== 'all' && r.universe.id !== s.u) return false;
    if (s.u === 'all' && s.xu.includes(r.universe.id)) return false;
    if (o.scopeContinuity && s.c && r.continuity.id !== s.c) return false;
    if (!matchList(s.quick, quickKinds(r))) return false;
    if (!matchList(s.types, [r.type])) return false;
    if (!matchList(s.tiers, [r.tier])) return false;
    if (!matchList(s.platforms, [r.platform])) return false;
    if (!matchList(s.studios, [r.studio, ...r.labels])) return false;
    if (s.groupings.length && !matchList(s.groupings, [...unitGroupValues(r.unit, r.universe.grouping_schemes)])) return false;
    if (!matchList(s.status, [r.unit.status])) return false;
    if (s.tags.length && !matchList(s.tags, [...r.title.characters, ...r.title.franchises])) return false;
    if (s.people.length && !matchList(s.people, r.title.credits.map((c) => c.qid))) return false;
    if (s.chars.length && !matchList(s.chars, r.title.credits.map((c) => c.character_qid))) return false;
    if (!matchList(s.conf, [r.unit.in_universe.confidence])) return false;
    if (!matchList(s.branches, [r.branch.id])) return false;
    if (s.list.length && !s.list.includes(unitCode(r.key))) return false;
    if (s.iu) {
      const st = r.unit.in_universe.start, en = r.unit.in_universe.end;
      if (!st || !en || en.y < s.iu[0] || st.y > s.iu[1]) return false;
    }
    if (s.rel) {
      const y = r.unit.release.year;
      if (y === null || y < s.rel[0] || y > s.rel[1]) return false;
    }
    if (o.watched && s.watched !== 'all') {
      const w = o.watched.has(r.key);
      if (s.watched === 'watched' ? !w : w) return false;
    }
    if (q && !r.search.includes(q)) return false;
    return true;
  });
}

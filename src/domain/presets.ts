// One-click filter presets, derived from what the current scope contains (nothing franchise-specific). Pure.
import { optionState, quickKinds, setOption, type FilterState, type Quick } from './filters.ts';
import type { Row } from './model.ts';

export interface Preset { id: string; label: string; help: string; active: boolean; toggle: Partial<FilterState> }

const SCREEN: Quick[] = ['movies', 'series'];
const NON_SCREEN: Quick[] = ['books', 'comics', 'audio', 'stage', 'games'];

/** Sets every kind in `kinds` to `to`, or clears them all when they already are. */
function quickPreset(quick: string[], kinds: Quick[], to: 'in' | 'out'): { active: boolean; next: string[] } {
  const active = kinds.length > 0 && kinds.every((k) => optionState(quick, k) === to);
  return { active, next: kinds.reduce((l, k) => setOption(l, k, active ? 'off' : to), quick) };
}

export function presets(rows: Row[], s: FilterState): Preset[] {
  const kinds = new Set(rows.flatMap((r) => quickKinds(r)));
  const out: Preset[] = [];
  const add = (id: string, label: string, help: string, active: boolean, toggle: Partial<FilterState>) => out.push({ id, label, help, active, toggle });

  if (kinds.has('animated') && rows.some((r) => !r.animated)) {
    const q = quickPreset(s.quick, ['animated'], 'out');
    add('live-action', 'Live action', 'Hide animated titles', q.active, { quick: q.next });
  }
  const nonScreen = NON_SCREEN.filter((k) => kinds.has(k));
  if (nonScreen.length && SCREEN.some((k) => kinds.has(k))) {
    const q = quickPreset(s.quick, nonScreen, 'out');
    add('screen', 'Screen only', 'Hide books, comics, audio, stage and games', q.active, { quick: q.next });
    const r = quickPreset(s.quick, nonScreen.filter((k) => k === 'books' || k === 'comics'), 'in');
    if (nonScreen.includes('books') || nonScreen.includes('comics')) add('reading', 'Reading only', 'Books and comics', r.active, { quick: r.next });
  }
  const released = s.status.length === 1 && s.status[0] === 'released';
  if (rows.some((r) => r.unit.status !== 'released')) add('released', 'Released only', 'Hide announced and cancelled titles', released, { status: released ? [] : ['released'] });
  const core = s.tiers.length === 1 && s.tiers[0] === 'core';
  if (rows.some((r) => r.tier === 'core') && rows.some((r) => r.tier !== 'core')) add('core', 'Main line only', 'Only the core tier of each continuity', core, { tiers: core ? [] : ['core'] });
  add('todo', 'Not done yet', 'Hide what you have watched or read', s.watched === 'unwatched', { watched: s.watched === 'unwatched' ? 'all' : 'unwatched' });
  return out;
}

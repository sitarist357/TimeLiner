import { beforeAll, describe, expect, it } from 'vitest';
import { loadDataset } from '../scripts/verify-data.ts';
import { buildRows, type Dataset, type Row } from '../src/domain/model.ts';
import { applyFilters, defaultState, type FilterState } from '../src/domain/filters.ts';
import { presets } from '../src/domain/presets.ts';
import { addSaved, parseSaved, savedQuery } from '../src/state/savedFilters.ts';

let rows: Row[];
beforeAll(async () => {
  const v = await loadDataset([]);
  const ds: Dataset = { ...v!, tags: Object.values(v!.tags).flat(), aliases: Object.assign({}, ...Object.values(v!.aliases)) };
  rows = buildRows(ds);
});
const o = { scopeContinuity: false, scopeUniverse: true };

describe('presets', () => {
  it('are offered only when they would change something, and toggle off again', () => {
    const s: FilterState = { ...defaultState('marvel', null), c: null };
    const scoped = applyFilters(rows, s, o);
    const ps = presets(scoped, s);
    const live = ps.find((p) => p.id === 'live-action')!;
    expect(live.active).toBe(false);
    const on = { ...s, ...live.toggle };
    expect(on.quick).toEqual(['!animated']);
    expect(applyFilters(rows, on, o).some((r) => r.animated)).toBe(false);
    const again = presets(scoped, on).find((p) => p.id === 'live-action')!;
    expect(again.active).toBe(true);
    expect({ ...on, ...again.toggle }.quick).toEqual([]);
  });

  it('screen only hides every non-screen kind present; keeps other quick choices', () => {
    const s: FilterState = { ...defaultState('marvel', null), c: null, quick: ['movies'] };
    const screen = presets(applyFilters(rows, { ...s, quick: [] }, o), s).find((p) => p.id === 'screen')!;
    const next = { ...s, ...screen.toggle };
    expect(next.quick).toContain('movies');
    expect(next.quick).toContain('!comics');
  });

  it('a universe without animation gets no live-action preset (James Bond)', () => {
    const s = defaultState('james-bond', null);
    expect(presets(applyFilters(rows, s, o), s).some((p) => p.id === 'live-action')).toBe(false);
  });
});

describe('saved filters', () => {
  it('drop the open title and replace a same-name entry', () => {
    expect(savedQuery('u=marvel&c=mcu&unit=iron-man&full=1&quick=movies')).toBe('u=marvel&c=mcu&quick=movies');
    const l = addSaved(addSaved([], 'Films', 'u=marvel&quick=movies'), 'films', 'u=dc&quick=movies');
    expect(l).toEqual([{ name: 'films', qs: 'u=dc&quick=movies' }]);
    expect(addSaved(l, '   ', 'u=x')).toBe(l);
  });
  it('ignore broken storage', () => {
    expect(parseSaved('not json')).toEqual([]);
    expect(parseSaved('[{"name":1},{"name":"ok","qs":"u=x"}]')).toEqual([{ name: 'ok', qs: 'u=x' }]);
  });
});

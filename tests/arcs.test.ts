import { beforeAll, describe, expect, it } from 'vitest';
import { loadDataset } from '../scripts/verify-data.ts';
import { buildRows, type Dataset, type Row } from '../src/domain/model.ts';
import { applyFilters, defaultState } from '../src/domain/filters.ts';
import { groupings } from '../src/domain/views.ts';
import { rangeText, unitGroupValues, withAncestors } from '../src/domain/groupings.ts';

let ds: Dataset;
let rows: Row[];
beforeAll(async () => {
  const v = await loadDataset([]);
  ds = { ...v!, tags: Object.values(v!.tags).flat(), aliases: Object.assign({}, ...Object.values(v!.aliases)) };
  rows = buildRows(ds);
});
const scoped = (u: string, c: string | null, patch = {}) => applyFilters(rows, { ...defaultState(u, c), ...patch }, { scopeContinuity: Boolean(c), scopeUniverse: true });

describe('story arcs as segments (One Piece)', () => {
  it('an arc value implies its saga', () => {
    const u = ds.universes.find((x) => x.id === 'one-piece')!;
    expect(withAncestors('romance-dawn-arc', u.grouping_schemes)).toEqual(['romance-dawn-arc', 'east-blue-saga']);
  });
  it('season 1 holds several arcs; filtering by an arc finds the seasons and the manga', () => {
    const s1 = rows.find((r) => r.key === 'one-piece-anime-s1')!;
    const vals = unitGroupValues(s1.unit, s1.universe.grouping_schemes);
    expect(vals.has('romance-dawn-arc')).toBe(true);
    expect(vals.has('arlong-park-arc')).toBe(true);
    const hits = scoped('one-piece', null, { groupings: ['arlong-park-arc'] }).map((r) => r.key);
    expect(hits).toEqual(expect.arrayContaining(['one-piece-anime-s1', 'one-piece-manga']));
    expect(hits).not.toContain('one-piece-anime-s10');
  });
  it('the groupings view nests arcs under sagas and labels the part of each season', () => {
    const tree = groupings(scoped('one-piece', 'one-piece-anime'), ds, 'one-piece');
    const eastBlue = tree.find((n) => n.id === 'east-blue-saga')!;
    const rd = eastBlue.children.find((c) => c.id === 'romance-dawn-arc')!;
    expect(rd.rows.map((r) => r.key)).toEqual(['one-piece-anime-s1']);
    expect(rd.parts!.get('one-piece-anime-s1')).toMatch(/^ep\. 1/);
  });
  it('range text', () => {
    expect(rangeText({ kind: 'episode', from: 1, to: 3 })).toBe('ep. 1–3');
    expect(rangeText({ kind: 'chapter', from: 1126, to: null })).toBe('ch. 1126–');
  });
});

import { beforeAll, describe, expect, it } from 'vitest';
import { loadDataset } from '../scripts/verify-data.ts';
import { buildRows, type Dataset, type Row } from '../src/domain/model.ts';
import { applyFilters, defaultState } from '../src/domain/filters.ts';
import { eventRevealUnit, groupings, readingMap, spine, withEvents } from '../src/domain/views.ts';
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
    expect(hits).toContain('one-piece-anime-s1');
    expect(hits.some((k) => k.startsWith('one-piece-manga-v'))).toBe(true);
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

describe('One Piece manga by volume, story events, reading map', () => {
  it('the manga is one unit per volume with its chapters, and the old id aliases them all', () => {
    const t = ds.titles.find((x) => x.id === 'one-piece-manga')!;
    expect(t.units.length).toBeGreaterThan(100);
    const v1 = t.units[0]!;
    expect(v1.label).toMatch(/^Volume 1: /);
    expect(v1.chapters![0]).toMatchObject({ n: 1 });
    expect(ds.aliases['one-piece-manga']).toEqual(t.units.map((u) => u.id));
  });
  it('volumes have no chapter gaps', () => {
    const units = ds.titles.find((x) => x.id === 'one-piece-manga')!.units;
    const nums = units.flatMap((u) => u.chapters!.map((c) => c.n));
    nums.forEach((n, i) => expect(n).toBe(i + 1));
  });
  it('story events sit at their year on the manga timeline, before the story present', () => {
    const cont = ds.continuities.find((c) => c.id === 'one-piece-manga')!;
    const r = scoped('one-piece', 'one-piece-manga');
    const secs = withEvents(spine(r, 'in-universe').sections, ds.events ?? [], cont);
    const firstUnit = secs.findIndex((s) => s.rows.length);
    expect(secs.slice(0, firstUnit).flatMap((s) => s.events ?? []).length).toBeGreaterThan(100);
    const years = secs.map((s) => s.startY).filter((y): y is number => y !== null);
    expect([...years].sort((a, b) => a - b)).toEqual(years);
  });
  it('an event is revealed by the volume holding its chapter', () => {
    const e = (ds.events ?? []).find((x) => x.chapters.length && x.continuities.includes('one-piece-manga'))!;
    const vol = eventRevealUnit(e, scoped('one-piece', 'one-piece-manga'))!;
    expect(vol.unit.chapters!.some((c) => c.n === Math.min(...e.chapters))).toBe(true);
  });
  it('reading map: sagas over arcs over volumes along chapters', () => {
    const u = ds.universes.find((x) => x.id === 'one-piece')!;
    const m = readingMap(scoped('one-piece', 'one-piece-manga'), u.grouping_schemes, ds.events ?? [], 'one-piece-manga')!;
    expect(m.levels.map((l) => l.label)).toEqual(['Saga', 'Arc']);
    expect(m.levels[0]!.bands[0]!.label).toBe('East Blue Saga');
    expect(m.volumes[0]!.from).toBe(1);
  });
});

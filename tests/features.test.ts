import { beforeAll, describe, expect, it } from 'vitest';
import { loadDataset } from '../scripts/verify-data.ts';
import { buildRows, type Dataset, type Row } from '../src/domain/model.ts';
import { applyFilters, defaultState } from '../src/domain/filters.ts';
import { compareOrders, finishDate, remaining, similarTitles, sortRows } from '../src/domain/views.ts';
import { hasExactDay, upcomingIcs } from '../src/domain/ics.ts';
import { parseNotes } from '../src/state/watched.ts';
import { justWatchCountry } from '../src/domain/links.ts';

let rows: Row[];
beforeAll(async () => {
  const v = await loadDataset([]);
  const ds: Dataset = { ...v!, tags: Object.values(v!.tags).flat(), aliases: Object.assign({}, ...Object.values(v!.aliases)) };
  rows = buildRows(ds);
});
const mcu = () => applyFilters(rows, defaultState('marvel', 'mcu'), { scopeContinuity: true, scopeUniverse: true });

describe('planner', () => {
  it('counts only released, not-done entries; sums runtime only where known', () => {
    const rs = mcu();
    const all = remaining(rs, new Set());
    expect(all.entries).toBe(rs.filter((r) => r.unit.status === 'released').length);
    expect(all.timed).toBeLessThanOrEqual(all.entries);
    const im = rs.find((r) => r.key === 'iron-man')!;
    const less = remaining(rs, new Set([im.key]));
    expect(less.entries).toBe(all.entries - 1);
    expect(all.minutes - less.minutes).toBe(im.unit.runtime_min ?? 0);
  });
  it('finish date from entries a week', () => {
    expect(finishDate(6, 3, '2027-01-01')).toBe('2027-01-15');
    expect(finishDate(1, 3, '2027-01-01')).toBe('2027-01-04');
    expect(finishDate(0, 3, '2027-01-01')).toBeNull();
    expect(finishDate(5, 0, '2027-01-01')).toBeNull();
  });
});

describe('more like this', () => {
  it('finds titles sharing characters, never the title itself, best first', () => {
    const im = rows.find((r) => r.key === 'iron-man')!;
    const list = similarTitles(im, rows);
    expect(list.length).toBeGreaterThan(0);
    expect(list.some((s) => s.row.title.id === im.title.id)).toBe(false);
    expect(list.map((s) => s.score)).toEqual([...list.map((s) => s.score)].sort((a, b) => b - a));
    expect(new Set(list.map((s) => s.row.title.id)).size).toBe(list.length);
  });
});

describe('compare orders', () => {
  it('positions and moves; entries missing from one side are marked', () => {
    const rs = mcu().slice(0, 40);
    const a = sortRows(rs, 'release'), b = sortRows(rs, 'in-universe');
    const d = compareOrders(a, b);
    expect(d).toHaveLength(rs.length);
    for (const x of d) expect(x.moved).toBe(x.b! - x.a!);
    const partial = compareOrders(a, b.slice(1));
    expect(partial.find((x) => x.row.key === b[0]!.key)!.b).toBeNull();
  });
});

describe('calendar file', () => {
  it('has only exact days, all-day events, escaped text and CRLF lines', () => {
    const up = rows.filter((r) => r.unit.status === 'upcoming');
    const ics = upcomingIcs(up, '20270101T000000Z', 'https://example.org/TimeLiner/');
    const n = up.filter(hasExactDay).length;
    expect((ics.match(/BEGIN:VEVENT/g) ?? []).length).toBe(n);
    expect(ics.startsWith('BEGIN:VCALENDAR\r\n')).toBe(true);
    expect(ics).toMatch(/DTSTART;VALUE=DATE:\d{8}\r\n/);
    for (const line of ics.split('\r\n')) expect(line.length).toBeLessThanOrEqual(75);
  });
});

describe('notes and ratings', () => {
  it('keeps valid entries only; ratings clamped to 1–5', () => {
    expect(parseNotes({ 'iron-man': { rating: 9, note: 'x' }, 'bad key!': { rating: 3 }, empty: { note: '  ' }, zero: { rating: 0 } }))
      .toEqual({ 'iron-man': { rating: 5, note: 'x' } });
    expect(parseNotes(null)).toEqual({});
  });
});

describe('where to watch', () => {
  it('maps the browser language to a JustWatch country path', () => {
    expect(justWatchCountry('en-GB')).toBe('uk');
    expect(justWatchCountry('hi-IN')).toBe('in');
    expect(justWatchCountry('en')).toBe('us');
    expect(justWatchCountry(undefined)).toBe('us');
  });
});

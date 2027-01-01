import { beforeAll, describe, expect, it } from 'vitest';
import { loadDataset } from '../scripts/verify-data.ts';
import { buildRows, type Dataset, type Row } from '../src/domain/model.ts';
import { applyFilters, defaultState, fromQuery, toQuery } from '../src/domain/filters.ts';
import { splitCodes, unitCode } from '../src/domain/listCode.ts';
import { compareOrders, finishDate, isNewSince, remaining, similarTitles, sortRows, spine, zoomSections } from '../src/domain/views.ts';
import { yearReviews } from '../src/domain/review.ts';
import { checklistHtml } from '../src/domain/checklist.ts';
import { continueEntries } from '../src/state/continueIndex.ts';
import { hasExactDay, upcomingIcs } from '../src/domain/ics.ts';
import { parseEpisodes, parseNotes } from '../src/state/watched.ts';
import { justWatchCountry } from '../src/domain/links.ts';

let rows: Row[];
let ds: Dataset;
beforeAll(async () => {
  const v = await loadDataset([]);
  ds = { ...v!, tags: Object.values(v!.tags).flat(), aliases: Object.assign({}, ...Object.values(v!.aliases)) };
  rows = buildRows(ds);
});
const mcu = () => applyFilters(rows, defaultState('marvel', 'mcu'), { scopeContinuity: true, scopeUniverse: true });

describe('planner', () => {
  it('uses the running time without adverts where known (middle of the range)', () => {
    const f1 = rows.find((r) => r.key === 'friends-s1')!;
    expect(f1.unit.runtime_min).toBe(720); // TVmaze slot length, kept
    expect(f1.unit.runtime_ad_free).toMatchObject({ low: 480, high: 528 });
    const left = remaining([f1], new Set());
    expect(left).toMatchObject({ minutes: 504, timed: 1, adFree: 1 });
  });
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

describe('episodes, watch list, new since last visit', () => {
  it('partial episodes reduce the episodes left; bad values are dropped', () => {
    const rs = mcu();
    const s1 = rs.find((r) => (r.unit.episode_count ?? 0) > 3 && r.unit.status === 'released')!;
    expect(remaining(rs, new Set(), { [s1.key]: 2 }).episodes).toBe(remaining(rs, new Set()).episodes - 2);
    expect(parseEpisodes({ a: 3, b: 0, 'Bad!': 2, c: 2.7 })).toEqual({ a: 3, c: 2 });
  });
  it('the list filter shows only listed entries', () => {
    const ids = ['iron-man', 'thor'];
    const r = applyFilters(rows, { ...defaultState('marvel', 'mcu'), list: ids.map(unitCode) }, { scopeContinuity: true, scopeUniverse: true });
    expect(r.map((x) => x.key).sort()).toEqual(ids);
  });
  it('watch-list codes: no two units share one, links are short, old links still work', () => {
    const byCode = new Map<string, string>();
    for (const r of rows) {
      const c = unitCode(r.key);
      expect(c).toMatch(/^[0-9a-z]{6}$/);
      if (byCode.has(c) && byCode.get(c) !== r.key) throw new Error(`${r.key} and ${byCode.get(c)} share code ${c}`);
      byCode.set(c, r.key);
    }
    const s = { ...defaultState('marvel', 'mcu'), list: ['iron-man', 'thor', 'loki-s1'].map(unitCode) };
    const qs = toQuery(s);
    expect(qs).toMatch(/(^|&)l=[0-9a-z]{18}(&|$)/);
    expect(fromQuery(qs, 'marvel', 'mcu').list).toEqual(s.list);
    expect(fromQuery('u=marvel&c=mcu&list=iron-man,thor', 'marvel', 'mcu').list).toEqual(['iron-man', 'thor'].map(unitCode));
    expect(splitCodes('abc12!zzzzzzq')).toEqual(['zzzzzz']); // malformed chunks dropped
  });
  it('new = released after the previous visit, up to today', () => {
    const im = rows.find((r) => r.key === 'iron-man')!; // 2008-05-02
    expect(isNewSince(im, '2008-04-30', '2026-12-31')).toBe(true);
    expect(isNewSince(im, '2008-05-02', '2026-12-31')).toBe(false);
    expect(isNewSince(im, null, '2026-12-31')).toBe(false);
  });
});

describe('timeline zoom', () => {
  it('groups sections into decades without losing entries', () => {
    const res = spine(mcu(), 'in-universe');
    const z = zoomSections(res.sections, 10);
    expect(z.length).toBeLessThan(res.sections.length);
    expect(z.reduce((n, b) => n + b.count, 0)).toBe(res.sections.reduce((n, s) => n + s.rows.length, 0));
    expect(z.every((b) => b.label.length > 0)).toBe(true);
  });
});

describe('year in review and continue watching', () => {
  it('counts per year and month; unknown keys are reported', () => {
    const info = new Map([['iron-man', { universe: 'marvel', name: 'Marvel', accent: '#f00', minutes: 126, medium: 'screen' }]]);
    const r = yearReviews({ 'iron-man': '2026-03-05T10:00:00Z', gone: '2026-07-01T10:00:00Z', x: 'not a date' }, info);
    expect(r).toHaveLength(1);
    expect(r[0]!.total).toBe(2);
    expect(r[0]!.months[2]).toBe(1);
    expect(r[0]!.unknown).toBe(1);
    expect(r[0]!.universes).toEqual([{ name: 'Marvel', accent: '#f00', count: 1 }]);
  });
  it('continue entries: only started universes, next is the first not-done released entry in story order', () => {
    const marvel = ds.universes.filter((u) => u.id === 'marvel');
    expect(continueEntries(rows, marvel, {})).toEqual([]);
    const [e] = continueEntries(rows, marvel, { 'iron-man': '2026-01-01T00:00:00Z' });
    expect(e!.done).toBe(1);
    expect(e!.nextKey).not.toBe('iron-man');
    expect(e!.nextKey).toBeTruthy();
    // continues after the furthest entry done, not from the first gap
    const order = sortRows(rows.filter((r) => r.continuity.id === 'mcu' && r.unit.status === 'released'), 'in-universe');
    const late = order.at(-3)!;
    const [f] = continueEntries(rows, marvel, { [late.key]: '2026-01-01T00:00:00Z' });
    expect(order.findIndex((r) => r.key === f!.nextKey)).toBeGreaterThan(order.length - 3);
  });
});

describe('printable checklist', () => {
  it('escapes names and marks done entries', () => {
    const rs = mcu().slice(0, 3);
    const html = checklistHtml(rs, 'A <b>', 'Story order', new Set([rs[0]!.key]));
    expect(html).toContain('A &lt;b&gt;');
    expect(html.match(/☑/g)!.length).toBeGreaterThanOrEqual(2); // one done + the legend
    expect(html.match(/<li>/g)!.length).toBe(3);
  });
});

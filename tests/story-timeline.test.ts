import { beforeAll, describe, expect, it } from 'vitest';
import { loadDataset } from '../scripts/verify-data.ts';
import { buildRows, type Dataset, type Row } from '../src/domain/model.ts';
import { applyFilters, defaultState } from '../src/domain/filters.ts';
import { altSpine, isUnaired } from '../src/domain/views.ts';
import { filterStory, setUpBy, storyCharacters, storyCounts, storyTimeline } from '../src/domain/storyTimeline.ts';

let ds: Dataset;
let rows: Row[];
beforeAll(async () => {
  const v = await loadDataset([]);
  ds = { ...v!, tags: Object.values(v!.tags).flat(), aliases: Object.assign({}, ...Object.values(v!.aliases)) };
  rows = buildRows(ds);
});
const scoped = (u: string, c: string) => applyFilters(rows, defaultState(u, c), { scopeContinuity: true, scopeUniverse: true });
const ALL = { kinds: new Set(['event', 'mid-credits', 'post-credits'] as const), character: null, q: '' };

describe('Events & scenes', () => {
  it('puts each credit scene with its entry, in story order', () => {
    const cont = ds.continuities.find((c) => c.id === 'mcu')!;
    const secs = storyTimeline(scoped('marvel', 'mcu'), ds.events ?? [], cont);
    const flat = secs.flatMap((s) => s.items).filter((i) => i.kind !== 'event').map((i) => ('row' in i ? i.row.title.id : ''));
    // Captain America: The First Avenger (1940s) comes before Iron Man (2008) in story order, not release order.
    expect(flat.indexOf('captain-america-the-first-avenger')).toBeLessThan(flat.indexOf('iron-man'));
    expect(storyCounts(secs)['post-credits']).toBeGreaterThan(20);
    // Guardians Vol. 2's four mid-credits scenes are numbered within the entry.
    const g2 = secs.flatMap((s) => s.items).filter((i) => i.kind === 'mid-credits' && i.row.title.id === 'guardians-of-the-galaxy-vol-2');
    expect(g2.map((i) => (i.kind === 'event' ? 0 : `${i.n}/${i.of}`))).toEqual(['1/4', '2/4', '3/4', '4/4']);
  });
  it('filters by kind, character and text', () => {
    const cont = ds.continuities.find((c) => c.id === 'mcu')!;
    const secs = storyTimeline(scoped('marvel', 'mcu'), ds.events ?? [], cont);
    const post = filterStory(secs, { ...ALL, kinds: new Set(['post-credits'] as const) });
    expect(post.flatMap((s) => s.items).every((i) => i.kind === 'post-credits')).toBe(true);
    const fury = filterStory(secs, { ...ALL, character: 'nick-fury' });
    expect(fury.flatMap((s) => s.items).length).toBeGreaterThan(0);
    expect(fury.flatMap((s) => s.items).every((i) => i.kind !== 'event' && i.scene.characters.includes('nick-fury'))).toBe(true);
    expect(storyCharacters(secs).some((c) => c.id === 'nick-fury')).toBe(true);
    expect(filterStory(secs, { ...ALL, q: 'shawarma' }).flatMap((s) => s.items)).toHaveLength(1);
  });
  it('shows story events at their year where a universe has them', () => {
    for (const [id, min] of [['one-piece-manga', 100], ['mcu', 50], ['sw-canon', 80]] as const) {
      const cont = ds.continuities.find((c) => c.id === id)!;
      const secs = storyTimeline(rows.filter((r) => r.continuity.id === id), ds.events ?? [], cont);
      expect(storyCounts(secs).event, id).toBeGreaterThan(min);
    }
  });
  it('links film and series events to the entries that show them', () => {
    const wakanda = (ds.events ?? []).find((e) => e.id === 'mcu-wakanda-founded')!;
    expect(wakanda.shown_in).toContain('black-panther');
  });
  it('keeps branch-only events to their branch under the branch filter', () => {
    const id = 'terminator-main';
    const cont = ds.continuities.find((c) => c.id === id)!;
    const ids = (branches: string[]) => storyTimeline(rows.filter((r) => r.continuity.id === id), ds.events ?? [], cont, branches)
      .flatMap((s) => s.items).flatMap((it) => (it.kind === 'event' ? [it.event.id] : []));
    const all = ids([]);
    expect(all).toContain('term-tscc-judgment-day-2011');
    expect(all).toContain('term-dark-fate-legion-2020s');
    const df = ids(['dark-fate']);
    expect(df).toContain('term-dark-fate-legion-2020s');
    expect(df).not.toContain('term-tscc-judgment-day-2011');
    expect(df).toContain('term-t800-kyle-arrive-1984'); // no branch: shared history
  });
  it('puts entries outside a release-based order under their own release year', () => {
    const cont = ds.continuities.find((c) => c.id === 'mcu')!;
    const alt = cont.alt_orders.find((a) => a.kind === 'recommended')!;
    const res = altSpine(scoped('marvel', 'mcu'), alt.unit_ids, { headings: 'release' });
    const extras = res.sections.flatMap((s) => s.rows.filter((r) => res.notInOrder!.has(r.key)).map((r) => [s.label, r] as const));
    expect(extras.length).toBeGreaterThan(10);
    for (const [label, r] of extras) expect(label, r.name).toBe(r.unit.release.year !== null ? `Released ${r.unit.release.year}` : 'Release date unknown');
    const cap = extras.find(([, r]) => r.unit.id.startsWith('captain-america-first-vengeance'));
    if (cap) expect(cap[0]).toBe('Released 2011');
  });
  it('keeps never-released pilots apart from the timeline', () => {
    const pilot = rows.find((r) => r.unit.id === 'scalped-pilot')!;
    expect(pilot.unit.status).toBe('unaired');
    expect(isUnaired(pilot)).toBe(true);
    expect(isUnaired(rows.find((r) => r.unit.id === 'the-adventures-of-superpup')!)).toBe(false); // released on Blu-ray
  });
  it('finds the credit scenes that set up a title', () => {
    expect(setUpBy('thor', rows).map((x) => x.row.title.id)).toContain('iron-man-2');
  });
});

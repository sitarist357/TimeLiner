import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { cleanTitle, compare, dateFits, firstDate, lis, nameKey, parseList, parseTables, rowsFor, type DTitle, type RefSpec } from '../scripts/references/lib.ts';

const table = `
<div class="mw-heading"><h2 id="Films">Films</h2></div>
<table class="wikitable"><tbody>
<tr><th rowspan="2">Title</th><th colspan="2">Release</th></tr>
<tr><th>Year</th><th>Country</th></tr>
<tr><th scope="row"><i><a href="/wiki/Alpha_(film)" title="Alpha">Alpha</a></i><sup class="reference"><a href="#cite_note-1">[1]</a></sup></th><td rowspan="2">1999</td><td>UK</td></tr>
<tr><th scope="row"><i>Beta &amp; Gamma</i></th><td>US</td></tr>
<tr><td>Total of films</td><td></td><td></td></tr>
</tbody></table>
<table class="infobox"><tr><td>not a list</td></tr></table>`;

describe('reference page reading', () => {
  it('reads wikitables with merged headers, rowspans, links and footnotes removed', () => {
    const [t, ...rest] = parseTables(table);
    expect(rest).toHaveLength(0);
    expect(t!.section).toBe('Films');
    expect(t!.headers).toEqual(['Title', 'Release Year', 'Release Country']);
    expect(t!.rows.map((r) => r.map((c) => c.text))).toEqual([['Alpha', '1999', 'UK'], ['Beta & Gamma', '1999', 'US'], ['Total of films', '', '']]);
    expect(t!.rows[0]![0]!.link).toBe('Alpha (film)');
  });

  it('keeps a table nested in a cell as part of that cell', () => {
    const html = '<table class="wikitable"><tr><th>Title</th></tr><tr><td>Outer<table class="wikitable"><tr><td>inner</td></tr></table></td></tr></table>';
    const ts = parseTables(html);
    expect(ts).toHaveLength(1);
    expect(ts[0]!.rows[0]![0]!.text).toBe('Outerinner');
  });

  it('reads list items under a section, title from italics', () => {
    const html = '<h2>Original titles</h2><ul><li><i><a href="/wiki/Star_Brand">Star Brand</a></i> (1986–1989)</li></ul><h2>Later</h2><ul><li><i>Other</i></li></ul>';
    expect(parseList(html, /^Original/)).toEqual([{ section: 'Original titles', title: 'Star Brand', link: 'Star Brand', text: 'Star Brand (1986–1989)' }]);
  });

  it('parses the first date in the forms Wikipedia uses', () => {
    expect(firstDate('13 April 1953')).toBe('1953-04-13');
    expect(firstDate('May 5, 2017')).toBe('2017-05-05');
    expect(firstDate('March 1963 – November 1998')).toBe('1963-03');
    expect(firstDate('January–May 2010')).toBe('2010-01');
    expect(firstDate('1995, May')).toBe('1995-05');
    expect(firstDate('2016–2017')).toBe('2016');
    expect(firstDate('TBA')).toBeNull();
  });

  it('normalises names and listed titles', () => {
    expect(nameKey('The Beta & Gamma (1999 film)')).toBe(nameKey('Beta and Gamma'));
    expect(cleanTitle('Princess Leia #1–5')).toBe('Princess Leia');
    expect(cleanTitle('"Quantum of Solace"')).toBe('Quantum of Solace');
    expect(cleanTitle('Life Day one-shot')).toBe('Life Day');
  });

  it('treats dates within three months as agreeing (cover vs on-sale dates)', () => {
    expect(dateFits('2009-12', '2010')).toBe(true);
    expect(dateFits('1963-05-08', '1962')).toBe(false);
    expect(dateFits('2012-04', '2011-12')).toBe(false);
    expect(dateFits(null, null)).toBe(true);
  });

  it('finds the longest increasing run', () => {
    expect([...lis([10, 30, 20, 40])].sort()).toEqual([0, 2, 3].sort());
  });
});

describe('reference comparison', () => {
  const unit = (id: string, date: string | null, order: number, label: string | null = null) => ({ id, label, release: { date }, in_universe: { order_index: order } });
  const titles: DTitle[] = [
    { id: 'alpha', title: 'Alpha', type: 'film', continuity: 'main', external_ids: { enwiki: 'Alpha (film)' }, units: [unit('alpha', '1999-03-01', 20)] },
    { id: 'beta', title: 'Beta and Gamma', type: 'film', continuity: 'other', external_ids: {}, units: [unit('beta', '2004-06-01', 10)] },
    { id: 'delta', title: 'Delta', type: 'film', continuity: 'main', external_ids: {}, units: [unit('delta', '2001', 10)] },
    { id: 'alpha-comic', title: 'Alpha', type: 'comic', continuity: 'main', external_ids: {}, units: [unit('alpha-comic', '1980', 5)] },
    { id: 'specials', title: 'One-shots', type: 'film', continuity: 'main', external_ids: {}, units: [unit('specials-1', '2002', 30, 'Epsilon Special')] },
  ];
  const spec: RefSpec = { id: 't', universe: 'u', continuities: ['main'], types: ['film'], page: 'P', extract: { kind: 'table', title: 'Title' }, checks: ['missing', 'date', 'placement', 'order', 'extra'], note: 'test' };
  const row = (title: string, date: string | null, index: number, link: string | null = null) => ({ title, link, date, order: null, section: '', index });

  it('reports missing, date, placement, order and extra, within the listed media', () => {
    const rows = [row('Alpha', '1999', 0, 'Alpha (film)'), row('Delta', '2001', 1), row('Beta & Gamma', '2003', 2), row('Epsilon Special', '2002', 3), row('Zeta', '2005', 4)];
    const { findings, matched } = compare(spec, rows, titles, (id) => id);
    expect(matched).toBe(4);
    const by = (k: string) => findings.filter((f) => f.kind === k).map((f) => f.title ?? f.message);
    expect(by('missing')).toEqual([expect.stringContaining('"Zeta" (2005)')]);
    expect(by('placement')).toEqual(['beta']); // filed in "other", listed with "main"
    expect(by('date')).toEqual(['beta']); // listed 2003, dataset 2004-06 (more than 3 months off)
    expect(by('order')).toEqual(['alpha']); // listed before Delta, after it in the dataset
    expect(by('extra')).toEqual([]); // the comic "Alpha" is another medium; the grouped title matched by its unit label
  });

  it('treats a same-name work years away as another work, not a date error', () => {
    const { findings } = compare({ ...spec, checks: ['missing', 'date'] }, [row('Alpha', '2021', 0)], titles, (id) => id);
    expect(findings.map((f) => f.kind)).toEqual(['missing']);
    expect(findings[0]!.message).toContain('same-name work');
  });

  it('reads rows from a spec: section filter, header match, totals skipped', () => {
    const rows = rowsFor({ ...spec, extract: { kind: 'table', title: '^Title$', date: 'Year', section: '^Films$' } }, table);
    expect(rows.map((r) => [r.title, r.date])).toEqual([['Alpha', '1999'], ['Beta & Gamma', '1999']]);
  });
});

describe('data/references.json', () => {
  const specs: RefSpec[] = JSON.parse(readFileSync('data/references.json', 'utf8'));
  const manifest = existsSync('data/sources/references/manifest.json') ? JSON.parse(readFileSync('data/sources/references/manifest.json', 'utf8')) : {};
  it.each(specs.map((s) => [s.id, s] as const))('%s reads rows from its cached page', (_, s) => {
    const m = manifest[s.page];
    expect(m, `no cached copy of "${s.page}": run npx tsx scripts/check-references.ts`).toBeTruthy();
    expect(rowsFor(s, readFileSync(`data/sources/references/${m.file}`, 'utf8')).length).toBeGreaterThan(0);
  });
});

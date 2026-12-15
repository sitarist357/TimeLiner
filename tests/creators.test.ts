import { beforeAll, describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { CreatorIndexFile, CreatorWorksFile, MajorFilmsFile } from '../src/domain/schema.ts';
import { ACTOR_ROLES, ACTOR_SHARDS, CREATOR_SHARDS, boxOfficeText, creatorShard } from '../src/domain/creators.ts';
import { loadDataset } from '../scripts/verify-data.ts';
import { buildRows, type Dataset } from '../src/domain/model.ts';
import { creatorGroups, creatorIndex, creatorSections, creatorSummary, outsideSeriesId, type Creator } from '../src/domain/creators.ts';
import { NOT_A_SERIES, classify } from '../scripts/build/creator-works.ts';
import type { CreatorWork } from '../src/domain/schema.ts';
import { branchesConnect, branchLanes } from '../src/domain/views.ts';
import { defaultState, fromQuery, toQuery } from '../src/domain/filters.ts';

let ds: Dataset;
let people: Creator[];
beforeAll(async () => {
  const v = await loadDataset([]);
  ds = { ...v!, tags: Object.values(v!.tags).flat(), aliases: Object.assign({}, ...Object.values(v!.aliases)) };
  people = creatorIndex(ds.titles);
});
const named = (n: string) => people.find((p) => p.name === n)!;

describe('Directors & producers', () => {
  it('indexes directors and producers by Wikidata id, most titles first', () => {
    expect(people.length).toBeGreaterThan(1000);
    for (let i = 1; i < people.length; i++) expect(people[i - 1]!.titles.size).toBeGreaterThanOrEqual(people[i]!.titles.size);
    expect(people.every((p) => /^Q\d+$/.test(p.qid))).toBe(true);
    // cast-only people are not in the list
    expect(people.some((p) => p.name === 'Tobey Maguire')).toBe(false);
  });

  it('groups a person by the series they made more than once; one-offs go to the rest', () => {
    const raimi = named('Sam Raimi');
    const { groups, rest } = creatorGroups(raimi, ds.titles, ds.continuities, ds.universes);
    const ids = groups.map((g) => g.id);
    expect(ids).toContain('raimi-spider-man');
    expect(groups.find((g) => g.id === 'raimi-spider-man')!.titleIds.length).toBeGreaterThanOrEqual(3);
    for (const g of groups) expect(g.titleIds.length).toBeGreaterThanOrEqual(2);
    // every title is in exactly one place
    const all = [...groups.flatMap((g) => g.titleIds), ...rest];
    expect(new Set(all).size).toBe(all.length);
    expect(all.length).toBe(raimi.titles.size);
    expect(creatorSummary(raimi.roleCounts, raimi.titles.size)).toMatch(/^Director \(\d+\)/);
  });
});

describe('Directors & producers: works outside TimeLiner', () => {
  const work = (qid: string, series: string | null, year: number): CreatorWork => ({ qid, title: `Work ${qid}`, year, kind: 'film', roles: ['director'], series: series ? { qid: series, label: `Series ${series}` } : null, episodes: null, enwiki: null, title_id: null });
  it('groups two or more works of one Wikidata series; single ones go to Other titles', () => {
    const raimi = named('Sam Raimi');
    const { groups, rest } = creatorSections(raimi, [work('Q1', 'Q90', 1994), work('Q2', 'Q90', 1996), work('Q3', 'Q91', 2000), work('Q4', null, 1990)], ds.titles, ds.continuities, ds.universes);
    const outside = groups.find((g) => g.id === outsideSeriesId('Q90'))!;
    expect(outside.works.map((w) => w.qid)).toEqual(['Q1', 'Q2']);
    expect(groups.some((g) => g.id === outsideSeriesId('Q91'))).toBe(false);
    expect(rest.works.map((w) => w.qid).sort()).toEqual(['Q3', 'Q4']);
    // TimeLiner series come first
    expect(groups[0]!.titleIds.length).toBeGreaterThan(0);
  });
  it('works for someone with no credit in TimeLiner', () => {
    const { groups, rest } = creatorSections(null, [work('Q1', 'Q90', 1994), work('Q2', 'Q90', 1996)], ds.titles, ds.continuities, ds.universes);
    expect(groups).toHaveLength(1);
    expect(rest.titleIds).toEqual([]);
  });
  it('sorts Wikidata kinds: episodes fold into series, collections are dropped', () => {
    expect(classify(['film'])).toBe('film');
    expect(classify(['television film'])).toBe('film');
    expect(classify(['television series episode'])).toBe('episode');
    expect(classify(['television series season'])).toBe('episode');
    expect(classify(['television series'])).toBe('series');
    expect(classify(['miniseries'])).toBe('series');
    expect(classify(['film series'])).toBe('drop');
    expect(classify(['media franchise'])).toBe('drop');
    expect(classify(['Academy Awards ceremony'])).toBe('drop');
    expect(classify(['album'])).toBe('drop');
    expect(classify(['music video'])).toBe('music-video');
    expect(classify(['video game'])).toBe('game');
    expect(classify(['fictional film', 'internet meme'])).toBe('drop');
    expect(NOT_A_SERIES.test("BBC's 100 Greatest Films of the 21st Century")).toBe(true);
    expect(NOT_A_SERIES.test('list of Pixar films')).toBe(true);
    expect(NOT_A_SERIES.test('28 Days Later')).toBe(false);
    expect(NOT_A_SERIES.test('Kill Bill')).toBe(false);
  });
});

describe('Directors & producers data (data/registry/creators)', () => {
  const read = (f: string) => JSON.parse(readFileSync(`data/registry/creators/${f}`, 'utf8'));
  it('parses, is sharded by id, and lists everyone credited in TimeLiner', () => {
    const index = CreatorIndexFile.parse(read('index.json'));
    const files = readdirSync('data/registry/creators').filter((f) => f.startsWith('works-'));
    expect(files).toHaveLength(CREATOR_SHARDS);
    for (const f of files) {
      const shard = CreatorWorksFile.parse(read(f));
      for (const [qid, works] of Object.entries(shard)) {
        expect(`works-${creatorShard(qid)}.json`).toBe(f);
        for (const w of works) expect(w.title).not.toMatch(/^Q\d+$/); // no raw ids in the UI
      }
    }
    const listed = new Set(index.map((p) => p.qid));
    const missing = people.filter((p) => !listed.has(p.qid)).map((p) => p.name);
    expect(missing).toEqual([]);
    // people with no franchise credit are in too (D-111)
    expect(index.some((p) => p.name === 'Quentin Tarantino')).toBe(true);
  });
});

describe('Actors data (data/registry/actors)', () => {
  const dir = 'data/registry/actors';
  const read = (f: string) => JSON.parse(readFileSync(`${dir}/${f}`, 'utf8'));
  it('parses, is sharded by id, and has the leads of major films', () => {
    const index = CreatorIndexFile.parse(read('index.json'));
    const files = readdirSync(dir).filter((f) => f.startsWith('works-'));
    expect(files).toHaveLength(ACTOR_SHARDS);
    for (const f of files) {
      for (const [qid, works] of Object.entries(CreatorWorksFile.parse(read(f)))) {
        expect(`works-${creatorShard(qid, ACTOR_SHARDS)}.json`).toBe(f);
        for (const w of works) { expect(w.title).not.toMatch(/^Q\d+$/); expect(w.roles).toEqual(['actor']); }
      }
    }
    expect(index.every((p) => Object.keys(p.roles).every((r) => r === 'actor'))).toBe(true);
    for (const name of ['Tom Hanks', 'Amitabh Bachchan', 'Clark Gable']) expect(index.some((p) => p.name === name), name).toBe(true);
  });
});

describe('Major films (data/registry/major-films.json)', () => {
  const file = MajorFilmsFile.parse(JSON.parse(readFileSync('data/registry/major-films.json', 'utf8')));
  it('qualifies films at $50M / ₹50 crore adjusted for inflation, or for a record', () => {
    for (const f of file.films) {
      const big = (f.usd?.adjusted ?? 0) >= 50e6 || (f.inr?.adjusted ?? 0) >= 50;
      const unadjustable = (f.usd && f.usd.adjusted === null) || (f.inr && f.inr.adjusted === null);
      expect(big || unadjustable || f.records.length > 0, f.title).toBe(true);
    }
    const by = (t: string) => file.films.find((f) => f.title === t);
    expect(by('Gone with the Wind')?.usd?.adjusted).toBeGreaterThan(3e9);
    expect(by('Sholay')?.records.length).toBeGreaterThan(0);
    expect(file.films.some((f) => f.year !== null && f.year < 1930)).toBe(true); // from the oldest films on
  });
  it('shows the gross and, for older films, the amount in base-year money', () => {
    const f = { qid: 'Q1', title: 'x', year: 1939, enwiki: null, usd: { gross: 402e6, adjusted: 9.31e9 }, inr: null, records: [] };
    expect(boxOfficeText(f, file.base_year)).toEqual([`$402 million (about $9.31 billion in ${file.base_year.usd} money)`]);
    expect(boxOfficeText({ ...f, year: 2025, usd: { gross: 1e9, adjusted: 1e9 } }, file.base_year)).toEqual(['$1.00 billion']);
    expect(boxOfficeText({ ...f, usd: null, inr: { crore: 58, adjusted: 1685 } }, file.base_year)).toEqual([`₹58 crore (about ₹1,685 crore in ${file.base_year.inr} money)`]);
  });
  it('reads record sections and adjusts with the price index', async () => {
    const { sectionKind, adjust, starringLinks } = await import('../scripts/fetch/major-films.ts');
    const box = '{{Infobox film\n| name = X\n| starring = {{Plainlist|\n* [[Clark Gable]]\n* [[vivien_Leigh|Vivien Leigh]]<ref>[[Not Cast]]</ref>\n* Unlinked Name\n* [[Leslie Howard (actor)#Career|Leslie Howard]]\n}}\n| music = [[Max Steiner]]\n}}';
    expect(starringLinks(box)).toEqual(['Clark Gable', 'Vivien Leigh', 'Leslie Howard (actor)']);
    expect(starringLinks('{{Infobox film\n| starring = [[A B]]<br>[[C D]]\n}}')).toEqual(['A B', 'C D']);
    expect(starringLinks('{{Infobox film\n| name = X\n}}')).toEqual([]);
    expect(sectionKind('Timeline of highest-grossing films')).toBe('timeline');
    expect(sectionKind('Highest-grossing films adjusted for inflation')).toBe('adjusted');
    expect(sectionKind('Highest footfalls')).toBe('footfall');
    expect(sectionKind('Highest-grossing films by year')).toBe('by-year');
    expect(sectionKind('Opening weekend')).toBe('skip');
    const cpi = { 1960: 10, 2025: 100 };
    expect(adjust(5, 1960, cpi, 2025)).toBe(50);
    expect(adjust(5, 1950, cpi, 2025)).toBeNull();
    expect(adjust(5, 2026, cpi, 2025)).toBe(5);
    expect(adjust(5, null, cpi, 2025)).toBeNull();
  });
});

describe('Timeline graphic', () => {
  it('draws Fox X-Men as a branch graph (the revised timeline splits off the original)', () => {
    const rows = buildRows(ds).filter((r) => r.continuity.id === 'fox-x-men');
    const lanes = branchLanes(ds.continuities.find((c) => c.id === 'fox-x-men')!, rows);
    expect(lanes.map((l) => l.id)).toEqual(expect.arrayContaining(['original', 'revised']));
    expect(branchesConnect(lanes)).toBe(true);
  });
  it('a one-branch continuity is not a branch graph', () => {
    const rows = buildRows(ds).filter((r) => r.continuity.id === 'marvel-616-comics');
    expect(rows.length).toBeGreaterThan(10);
    expect(branchesConnect(branchLanes(ds.continuities.find((c) => c.id === 'marvel-616-comics')!, rows))).toBe(false);
  });
});

describe('URL', () => {
  it('keeps the person and series only in the Directors & producers view', () => {
    const s = { ...defaultState('marvel', 'mcu'), view: 'creators' as const, sort: 'release' as const, who: 'Q123', set: 'raimi-spider-man' };
    const back = fromQuery(toQuery(s), 'marvel', 'mcu');
    expect(back.view).toBe('creators');
    expect(back.who).toBe('Q123');
    expect(back.set).toBe('raimi-spider-man');
    expect(toQuery({ ...s, view: 'spine' })).not.toMatch(/who=/);
    const a = fromQuery(toQuery({ ...s, view: 'actors' }), 'marvel', 'mcu');
    expect([a.view, a.who]).toEqual(['actors', 'Q123']);
  });
  it('counts cast credits for the Actors view', () => {
    const actors = creatorIndex(ds.titles, ACTOR_ROLES);
    expect(actors.length).toBeGreaterThan(100);
    expect(creatorSummary({ actor: 3 }, 4)).toBe('Actor (3) · 4 titles');
    expect(creatorSummary({ cast: 2 }, 2)).toBe('Actor (2) · 2 titles');
  });
});

describe('Indian box office lists (major directors, D-112)', () => {
  it('reads gross figures in every format the lists use; ranges count at their lower figure', async () => {
    const { rowCrore, rowFilm } = await import('../scripts/fetch/creator-extra.ts');
    expect(rowCrore("|''[[Baahubali 2: The Conclusion]]'' | {{INR|1,810.6 crore}}")).toBeCloseTo(1810.6);
    expect(rowCrore('| {{INRConvert|107|c}}')).toBe(107);
    expect(rowCrore('| ₹614–702 crore')).toBe(614);
    expect(rowCrore('| {{INR}}708.50{{nbsp}}crore')).toBeCloseTo(708.5);
    expect(rowCrore('| {{INR|625.28}} crore')).toBeCloseTo(625.28);
    expect(rowCrore('| {{INR|265{{ndash}}268 crore}}')).toBe(265);
    expect(rowCrore('| {{INR|81{{ndash}}90 crore}}')).toBe(81);
    expect(rowCrore('| {{BDTConvert|75|c|year=2025}}')).toBe(0);
    expect(rowCrore('| {{INRConvert|70|l}}')).toBeCloseTo(0.7);
    expect(rowCrore('| ₹97 crore <ref>grossed ₹500 crore</ref>')).toBe(97);
    expect(rowFilm("|''[[Dangal (2016 film)|Dangal]]'' (2016)")).toBe('Dangal (2016 film)');
  });
});

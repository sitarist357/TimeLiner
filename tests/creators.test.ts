import { beforeAll, describe, expect, it } from 'vitest';
import { loadDataset } from '../scripts/verify-data.ts';
import { buildRows, type Dataset } from '../src/domain/model.ts';
import { creatorGroups, creatorIndex, creatorSummary, type Creator } from '../src/domain/creators.ts';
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
    expect(creatorSummary(raimi)).toMatch(/^Director \(\d+\)/);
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
  });
});

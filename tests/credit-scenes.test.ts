import { describe, expect, it } from 'vitest';
import { stayFor, stayForText, creditSceneSources } from '../src/domain/creditScenes.ts';
import { loadDataset } from '../scripts/verify-data.ts';
import { checkIntegrity, type Dataset, type Issue } from '../src/domain/integrity.ts';
import type { CreditScene } from '../src/domain/schema.ts';

const SRC = 'https://en.wikipedia.org/w/index.php?title=Iron_Man_(2008_film)&oldid=1';
const scene = (kind: CreditScene['kind'], extra: Partial<CreditScene> = {}): CreditScene =>
  ({ kind, summary: 'Someone appears.', characters: [], pays_off: [], note: '', source_url: null, ...extra });
const unit = (scenes: CreditScene[] | null) => ({ credit_scenes: scenes ? { scenes, source_url: SRC, note: '' } : undefined });

describe('credit scenes: stay for the credits', () => {
  it('is unknown until checked, and "none" when the source says none', () => {
    expect(stayFor(unit(null))).toBeNull();
    expect(stayForText(unit(null))).toBeNull();
    expect(stayFor(unit([]))).toBe('none');
    expect(stayForText(unit([]))).toBe('No mid- or post-credits scenes.');
  });
  it('names the kinds and counts without saying what happens', () => {
    expect(stayFor(unit([scene('post-credits')]))).toBe('post');
    expect(stayFor(unit([scene('mid-credits')]))).toBe('mid');
    const five = unit([scene('mid-credits'), scene('mid-credits'), scene('mid-credits'), scene('mid-credits'), scene('post-credits')]);
    expect(stayFor(five)).toBe('both');
    expect(stayForText(five)).toBe('4 mid-credits scenes and 1 post-credits scene.');
  });
  it('lists the sources the scenes cite', () => {
    const other = 'https://en.wikipedia.org/w/index.php?title=X&oldid=2';
    expect(creditSceneSources(unit([scene('post-credits', { source_url: other })]))).toEqual([SRC, other]);
  });
});

describe('credit scenes: integrity', () => {
  const TODAY = '2026-12-10';
  const fresh = async (): Promise<Dataset> => { const issues: Issue[] = []; const ds = await loadDataset(issues); return structuredClone(ds!); };
  const codes = (ds: Dataset) => checkIntegrity(ds, TODAY).filter((i) => i.level === 'error').map((i) => i.code);
  it('checks payoff titles, characters and scene order', async () => {
    const ds = await fresh();
    const u = ds.titles.find((t) => t.id === 'iron-man')!.units[0]!;
    u.credit_scenes = { scenes: [scene('post-credits', { pays_off: ['the-avengers'] })], source_url: SRC, note: '' };
    expect(codes(ds)).toEqual([]);
    u.credit_scenes.scenes[0]!.pays_off = ['no-such-title'];
    u.credit_scenes.scenes[0]!.characters = ['no-such-character'];
    u.credit_scenes.scenes.push(scene('mid-credits'));
    expect(codes(ds)).toEqual(expect.arrayContaining(['ref-link', 'ref-character', 'credit-scene-order']));
  });
});

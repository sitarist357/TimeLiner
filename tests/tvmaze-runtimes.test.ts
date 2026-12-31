import { describe, expect, it } from 'vitest';
import { airdateAgrees, unitRuntime, type TvmazeEpisode, type TvUnit } from '../scripts/fetch/tvmaze-runtimes-parse';

const ep = (season: number, number: number, runtime: number | null = 30, airdate = `200${season}-01-${String(number).padStart(2, '0')}`): TvmazeEpisode =>
  ({ season, number, runtime, airdate });
const episodes = [ep(1, 1), ep(1, 2, 31), ep(1, 3, 32), ep(2, 1, 40), ep(2, 2, 41)];
const unit = (over: Partial<TvUnit> = {}): TvUnit =>
  ({ id: 'a-s1', season: 1, episode_range: null, episode_count: 3, status: 'released', release: { date: '2001-01-01', end_date: '2001-01-03' }, ...over });
const run = (u: TvUnit, eps = episodes, siblings: TvUnit[] = [u]) => {
  const r = unitRuntime(u, siblings, eps, '2026-12-31');
  return 'skip' in r ? r.skip : r.minutes;
};

describe('TVmaze season runtimes', () => {
  it('sums a whole season', () => {
    expect(run(unit())).toBe(93);
  });
  it('is all or nothing', () => {
    expect(run(unit(), [ep(1, 1), ep(1, 2, null), ep(1, 3)])).toBe('episode without runtime');
  });
  it('requires the episode count to match when the unit has one', () => {
    expect(run(unit({ episode_count: 4 }))).toBe('episode count differs');
    expect(run(unit({ episode_count: null }))).toBe(93);
  });
  it('without a count, needs the end of the season confirmed', () => {
    const u = (end_date: string | null) => unit({ episode_count: null, release: { date: '2001-01-01', end_date } });
    expect(run(u('2001-06-01'))).toBe('no episode count and end of season not confirmed');
    expect(run(u(null))).toBe('no episode count and end of season not confirmed');
    expect(run(u(null), [ep(1, 1, 30, '2001-01-01'), ep(1, 2, 30, '2001-01-01')])).toBe(60);
  });
  it('rejects a season that is still airing', () => {
    expect(run(unit({ episode_count: null }), [ep(1, 1), ep(1, 2, 30, '2027-01-05')])).toBe('episode not aired or undated');
  });
  it('sums exactly the episodes in a range, also across seasons', () => {
    const range = { from: { season: 1, episode: 3 }, to: { season: 2, episode: 1 } };
    expect(run(unit({ episode_range: range, episode_count: 2, release: { date: '2001-01-03' } }))).toBe(72);
    expect(run(unit({ episode_range: { ...range, to: { season: 3, episode: 1 } }, episode_count: 2 }))).toBe('episode range not in TVmaze');
  });
  it('does not guess the part of a split season without a count', () => {
    const a = unit({ episode_count: null });
    expect(run(a, episodes, [a, unit({ id: 'a-s1b', episode_count: null })])).toBe('season split across units, no episode count');
  });
  it('matches a single unit with no season number against the whole show by count only', () => {
    expect(run(unit({ season: null, episode_count: 5 }))).toBe(174);
    expect(run(unit({ season: null, episode_count: null }))).toBe('no season number and no episode count');
    const a = unit({ season: null, episode_count: 5 });
    expect(run(a, episodes, [a, unit({ id: 'other' })])).toBe('no season number and title has several units');
  });
  it('rejects a season whose air date disagrees (renumbered or wrong show)', () => {
    expect(run(unit({ release: { date: '2010-09-01' } }))).toBe('air date differs');
    expect(run(unit({ release: { date: null } }))).toBe('unit has no release date');
  });
  it('skips unreleased units', () => {
    expect(run(unit({ status: 'upcoming' }))).toBe('not released');
  });
  it('compares dates at the unit date precision', () => {
    expect(airdateAgrees('2001-01-01', '2001-02-10')).toBe(true);
    expect(airdateAgrees('2001-01-01', '2001-03-01')).toBe(false);
    expect(airdateAgrees('2001-02', '2001-01-31')).toBe(true);
    expect(airdateAgrees('2001', '2001-12-31')).toBe(true);
    expect(airdateAgrees('2001', '2002-01-01')).toBe(false);
  });
});

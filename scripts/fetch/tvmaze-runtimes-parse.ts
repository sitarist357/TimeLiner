// Pure rules for season runtimes from TVmaze episode lists (see data/DATA_NOTES.md, "TV runtimes from TVmaze").
// All or nothing: a unit gets a runtime only when every one of its episodes is known, aired and timed.

export interface TvmazeEpisode { season: number; number: number | null; airdate: string | null; runtime: number | null }
export interface TvUnit {
  id: string;
  season: number | null;
  episode_range: { from: { season: number; episode: number }; to: { season: number; episode: number } } | null;
  episode_count: number | null;
  status: string;
  release: { date: string | null; end_date?: string | null };
}
export type RuntimeResult = { minutes: number; episodes: TvmazeEpisode[] } | { skip: string };

/** Largest gap allowed between the unit's release date and the first episode TVmaze lists for it (day-precision dates). */
export const MAX_DAY_GAP = 45;

/** Does TVmaze's first air date agree with the unit's release date, at the date's own precision? Guards against a wrong
 *  show or a season numbered differently (e.g. a title that is one series of a longer-running show). */
export function airdateAgrees(release: string, first: string): boolean {
  const r = release.split('-').map(Number);
  const f = first.split('-').map(Number);
  if (r.length === 3) return Math.abs(Date.UTC(r[0]!, r[1]! - 1, r[2]) - Date.UTC(f[0]!, f[1]! - 1, f[2])) <= MAX_DAY_GAP * 86_400_000;
  if (r.length === 2) return Math.abs((r[0]! * 12 + r[1]!) - (f[0]! * 12 + f[1]!)) <= 1;
  return r[0] === f[0];
}

const at = (e: TvmazeEpisode, s: number, n: number) => e.season === s && e.number === n;

/** `siblings` are all units of the unit's title (itself included); `today` is the day the episode list was fetched. */
export function unitRuntime(unit: TvUnit, siblings: TvUnit[], episodes: TvmazeEpisode[], today: string): RuntimeResult {
  if (unit.status !== 'released') return { skip: 'not released' };
  const sorted = episodes.filter((e) => e.number != null).sort((a, b) => a.season - b.season || a.number! - b.number!);
  let chosen: TvmazeEpisode[];
  if (unit.episode_range) {
    const { from, to } = unit.episode_range;
    const i = sorted.findIndex((e) => at(e, from.season, from.episode));
    const j = sorted.findIndex((e) => at(e, to.season, to.episode));
    if (i < 0 || j < i) return { skip: 'episode range not in TVmaze' };
    chosen = sorted.slice(i, j + 1);
  } else if (unit.season != null) {
    // another unit holding part of the same season means this one is only part of it too
    const shared = siblings.some((s) => s.id !== unit.id && (s.season === unit.season
      || (s.episode_range != null && s.episode_range.from.season <= unit.season! && s.episode_range.to.season >= unit.season!)));
    if (shared && unit.episode_count == null) return { skip: 'season split across units, no episode count' };
    chosen = sorted.filter((e) => e.season === unit.season);
    if (!chosen.length) return { skip: 'season not in TVmaze' };
  } else {
    // no season number: only a title that is one unit, matched against the whole show by episode count
    if (siblings.length !== 1) return { skip: 'no season number and title has several units' };
    if (unit.episode_count == null) return { skip: 'no season number and no episode count' };
    chosen = sorted;
    if (!chosen.length) return { skip: 'no episodes in TVmaze' };
  }
  if (unit.episode_count != null && chosen.length !== unit.episode_count) return { skip: 'episode count differs' };
  if (!unit.release.date) return { skip: 'unit has no release date' };
  if (chosen.some((e) => !e.airdate || e.airdate > today)) return { skip: 'episode not aired or undated' };
  const first = chosen.reduce((m, e) => (e.airdate! < m ? e.airdate! : m), chosen[0]!.airdate!);
  if (!airdateAgrees(unit.release.date, first)) return { skip: 'air date differs' };
  // With no episode count to check against, TVmaze's list could be partial (a season still running, or a unit that
  // covers more than one season): its last air date must match the unit's end date, or the season came out in one day.
  if (unit.episode_count == null) {
    const last = chosen.reduce((m, e) => (e.airdate! > m ? e.airdate! : m), first);
    const end = unit.release.end_date;
    if (end ? !airdateAgrees(end, last) : last !== first) return { skip: 'no episode count and end of season not confirmed' };
  }
  if (chosen.some((e) => e.runtime == null || e.runtime <= 0)) return { skip: 'episode without runtime' };
  return { minutes: chosen.reduce((s, e) => s + e.runtime!, 0), episodes: chosen };
}

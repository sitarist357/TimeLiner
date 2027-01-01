// Usage: tsx scripts/migrations/2027-01-01-tv-adfree-runtimes.ts [-v]
// Sets units' runtime_ad_free (a low–high season total without adverts) from the Wikipedia infobox cache
// (scripts/fetch/tv-adfree-runtimes.ts), next to the TVmaze runtime_min, which is not touched. Idempotent.
import { readFileSync, writeFileSync } from 'node:fs';
import { unitRuntime, type TvmazeEpisode, type TvUnit } from '../fetch/tvmaze-runtimes-parse.ts';
import { articleRuntime, median, slotProblem } from '../fetch/tv-adfree-runtimes-parse.ts';

/* eslint-disable @typescript-eslint/no-explicit-any */
const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const cache = read('data/sources/tv-adfree-runtimes.json').titles;
const tvmaze = read('data/sources/tvmaze/manifest.json');
const universes = read('data/universes.json');
const dirs: string[] = (universes.universes ?? universes).map((u: any) => u.data_dir);
const data = dirs.map((dir) => ({ dir, titles: read(`data/${dir}/titles.json`) as any[] }));

// an article shared by several titles describes none of them for certain
const pageUses = new Map<string, number>();
for (const e of Object.values<any>(cache)) if (e.page) pageUses.set(e.page, (pageUses.get(e.page) ?? 0) + 1);

const counts = new Map<string, number>();
const count = (what: string) => counts.set(what, (counts.get(what) ?? 0) + 1);

/** The unit's advert-free figure, why it has none, or null when the unit is not a TVmaze network season. */
function adFree(dir: string, title: any, unit: any, showId: number, show: any): { value: object } | { skip: string } | null {
  if (!show?.network || unit.runtime_min == null || !unit.source_urls.includes(`https://www.tvmaze.com/shows/${showId}`)) return null;
  const season = unitRuntime(unit as TvUnit, title.units as TvUnit[], show.episodes as TvmazeEpisode[], show.fetched_at.slice(0, 10));
  if ('skip' in season || season.minutes !== unit.runtime_min) return { skip: 'episodes no longer match runtime_min' };
  const entry = cache[`${dir}/${title.id}`];
  if ((pageUses.get(entry.page) ?? 0) > 1) return { skip: 'article shared by several titles' };
  const r = articleRuntime(entry.boxes);
  if ('skip' in r) return r;
  const problem = slotProblem(r, median(season.episodes.map((e) => e.runtime!)));
  if (problem) return { skip: problem };
  const n = season.episodes.length;
  return {
    value: {
      low: r.low * n, high: r.high * n, episode_low: r.low, episode_high: r.high, episodes: n, text: r.text,
      source_url: `https://en.wikipedia.org/w/index.php?title=${encodeURIComponent(entry.page.replace(/ /g, '_'))}&oldid=${entry.revid}`,
      confidence: 'inferred',
    },
  };
}

for (const { dir, titles } of data) {
  let changed = false;
  for (const t of titles) {
    const key = `${dir}/${t.id}`;
    const showId = tvmaze.titles[key]?.show_id;
    const show = cache[key] && showId ? read(`data/sources/tvmaze/${showId}.json`) : null;
    for (const unit of t.units) {
      const before = JSON.stringify(unit.runtime_ad_free);
      const result = adFree(dir, t, unit, showId, show);
      if (result && 'value' in result) {
        // key order: right after runtime_min
        const entries = Object.entries(unit).filter(([k]) => k !== 'runtime_ad_free');
        entries.splice(entries.findIndex(([k]) => k === 'runtime_min') + 1, 0, ['runtime_ad_free', result.value]);
        for (const k of Object.keys(unit)) delete unit[k];
        Object.assign(unit, Object.fromEntries(entries));
        count('set');
      } else {
        delete unit.runtime_ad_free;
        if (result) {
          count(`skipped: ${result.skip}`);
          if (process.argv.includes('-v')) console.log(`  ${dir} ${unit.id}: ${result.skip}`);
        }
      }
      if (JSON.stringify(unit.runtime_ad_free) !== before) changed = true;
    }
  }
  if (changed) writeFileSync(`data/${dir}/titles.json`, JSON.stringify(titles, null, 2) + '\n');
}
for (const [k, v] of [...counts].sort((a, b) => b[1] - a[1])) console.log(`  ${k}: ${v}`);

// Usage: tsx scripts/migrations/2026-12-31-tv-runtimes.ts [-v]
// Season runtimes for series and animated series from the TVmaze cache (scripts/fetch/tvmaze-runtimes.ts).
// Only fills units whose runtime_min is null, and adds the TVmaze show page to their source_urls. Idempotent.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { unitRuntime, type TvmazeEpisode, type TvUnit } from '../fetch/tvmaze-runtimes-parse.ts';

/* eslint-disable @typescript-eslint/no-explicit-any */
const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const DIR = 'data/sources/tvmaze';
const manifest = read(`${DIR}/manifest.json`);
const universes = read('data/universes.json');
const dirs: string[] = (universes.universes ?? universes).map((u: any) => u.data_dir);
const data = dirs.map((dir) => ({ dir, titles: read(`data/${dir}/titles.json`) as any[] }));

interface Candidate { unit: any; dir: string; showId: number; minutes: number; key: string }
const candidates: Candidate[] = [];
const counts = new Map<string, Map<string, number>>();
const count = (dir: string, what: string) => {
  const m = counts.get(dir) ?? counts.set(dir, new Map()).get(dir)!;
  m.set(what, (m.get(what) ?? 0) + 1);
};
const skip = (dir: string, unit: any, why: string) => {
  count(dir, `skipped: ${why}`);
  if (process.argv.includes('-v')) console.log(`  ${dir} ${unit.id}: ${why}`);
};

for (const { dir, titles } of data) {
  for (const t of titles) {
    if (t.type !== 'series' && t.type !== 'animated-series') continue;
    const m = manifest.titles[`${dir}/${t.id}`];
    const file = m?.show_id ? `${DIR}/${m.show_id}.json` : null;
    const show = file && existsSync(file) ? read(file) : null;
    for (const unit of t.units) {
      if (unit.runtime_min != null) { count(dir, 'already set'); continue; }
      if (unit.status !== 'released') { skip(dir, unit, 'not released'); continue; }
      if (!show) { skip(dir, unit, m?.reason ?? 'not fetched'); continue; }
      const r = unitRuntime(unit as TvUnit, t.units as TvUnit[], show.episodes as TvmazeEpisode[], show.fetched_at.slice(0, 10));
      if ('skip' in r) { skip(dir, unit, r.skip); continue; }
      candidates.push({ unit, dir, showId: m.show_id, minutes: r.minutes, key: `${m.show_id}:${r.episodes.map((e) => `${e.season}x${e.number}`).join(',')}` });
    }
  }
}

// The same episodes claimed by two units (two titles sharing one Wikidata item) describe neither for certain.
const claims = new Map<string, number>();
for (const c of candidates) claims.set(c.key, (claims.get(c.key) ?? 0) + 1);
const changed = new Set<string>();
for (const c of candidates) {
  if (claims.get(c.key)! > 1) { skip(c.dir, c.unit, 'same episodes matched by several units'); continue; }
  c.unit.runtime_min = c.minutes;
  const url = `https://www.tvmaze.com/shows/${c.showId}`;
  if (!c.unit.source_urls.includes(url)) c.unit.source_urls.push(url);
  changed.add(c.dir);
  count(c.dir, 'set');
}

for (const { dir, titles } of data) {
  if (changed.has(dir)) writeFileSync(`data/${dir}/titles.json`, JSON.stringify(titles, null, 2) + '\n');
}

const total = new Map<string, number>();
for (const [dir, m] of [...counts].sort()) {
  console.log(`${dir}: ${[...m].map(([k, v]) => `${k} ${v}`).join('; ')}`);
  for (const [k, v] of m) total.set(k, (total.get(k) ?? 0) + v);
}
console.log('\nTOTAL');
for (const [k, v] of [...total].sort((a, b) => b[1] - a[1])) console.log(`  ${k}: ${v}`);

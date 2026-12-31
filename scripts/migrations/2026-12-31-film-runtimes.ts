// Usage: tsx scripts/migrations/2026-12-31-film-runtimes.ts
// Film and special runtimes from data/sources/wikidata/film-runtimes.json. Only fills empty values; the source is
// film_stats.runtime_source where the unit has film_stats, else source_urls. Idempotent.
import { readFileSync, writeFileSync } from 'node:fs';

/* eslint-disable @typescript-eslint/no-explicit-any */
const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const { entries } = read('data/sources/wikidata/film-runtimes.json') as { entries: Record<string, { minutes: number | null; source_url?: string; reason?: string }> };
const universes = read('data/universes.json');
const total = new Map<string, number>();
for (const { data_dir: dir } of universes.universes ?? universes) {
  const titles = read(`data/${dir}/titles.json`) as any[];
  const counts = new Map<string, number>();
  const count = (k: string) => { counts.set(k, (counts.get(k) ?? 0) + 1); total.set(k, (total.get(k) ?? 0) + 1); };
  let changed = false;
  for (const t of titles) for (const u of t.units) {
    const e = entries[`${dir}/${u.id}`];
    if (!e) continue;
    if (e.minutes === null) { if (u.runtime_min === null) count(`skipped: ${e.reason!.replace(/ \(.*/, '')}`); continue; }
    if (u.runtime_min !== null) { count('already set'); continue; }
    u.runtime_min = e.minutes;
    if (u.film_stats) u.film_stats.runtime_source = e.source_url;
    else if (!u.source_urls.includes(e.source_url)) u.source_urls.push(e.source_url);
    changed = true;
    count('set');
  }
  if (changed) writeFileSync(`data/${dir}/titles.json`, JSON.stringify(titles, null, 2) + '\n');
  if (counts.size) console.log(`${dir}: ${[...counts].map(([k, v]) => `${k} ${v}`).join('; ')}`);
}
console.log('\nTOTAL');
for (const [k, v] of [...total].sort((a, b) => b[1] - a[1])) console.log(`  ${k}: ${v}`);

// Usage: tsx scripts/fetch/film-runtimes.ts
// Runtimes (Wikidata P2047, CC0) for released films and specials that still have none. Same rules as film-stats.ts:
// only a title of one unit whose Wikidata item no other such title shares, and only an unambiguous figure.
// Writes data/sources/wikidata/film-runtimes.json; scripts/migrations/2026-12-31-film-runtimes.ts applies it.
import { readFile, writeFile } from 'node:fs/promises';
import { getJson, politePause } from './http.ts';
import { wdQuantities, wdRuntime } from './film-stats-parse.ts';

/* eslint-disable @typescript-eslint/no-explicit-any */
const TYPES = ['film', 'animated-film', 're-edit', 'special', 'one-shot'];
const OUT = 'data/sources/wikidata/film-runtimes.json';
const universes = JSON.parse(await readFile('data/universes.json', 'utf8'));
const all: { unit: string; universe: string; qid: string | null; units: number; status: string; missing: boolean }[] = [];
for (const u of universes.universes ?? universes) {
  for (const t of JSON.parse(await readFile(`data/${u.data_dir}/titles.json`, 'utf8'))) {
    if (!TYPES.includes(t.type)) continue;
    for (const unit of t.units) {
      all.push({ unit: unit.id, universe: u.data_dir, qid: t.external_ids.wikidata, units: t.units.length, status: unit.status, missing: unit.runtime_min === null });
    }
  }
}
// an item shared by several titles describes none of them alone (counted over all of them, filled or not)
const uses = new Map<string, number>();
for (const f of all) if (f.qid) uses.set(f.qid, (uses.get(f.qid) ?? 0) + 1);

const previous: any = JSON.parse(await readFile(OUT, 'utf8').catch(() => '{"entries":{}}'));
const entries: Record<string, any> = previous.entries;
const want = all.filter((f) => f.missing && f.status === 'released');
const usable = want.filter((f) => f.qid && f.units === 1 && uses.get(f.qid) === 1);
const entities = new Map<string, any>();
for (let i = 0; i < usable.length; i += 50) {
  const q = new URLSearchParams({ action: 'wbgetentities', ids: usable.slice(i, i + 50).map((f) => f.qid!).join('|'), props: 'claims|info', format: 'json' });
  const j: any = await getJson(`https://www.wikidata.org/w/api.php?${q}`, 5);
  for (const [id, e] of Object.entries<any>(j.entities ?? {})) entities.set(id, e);
  await politePause(1000);
}
for (const f of want) {
  const key = `${f.universe}/${f.unit}`;
  if (!f.qid) { entries[key] = { minutes: null, reason: 'no Wikidata item' }; continue; }
  if (f.units !== 1) { entries[key] = { minutes: null, reason: 'title has several units' }; continue; }
  if (uses.get(f.qid) !== 1) { entries[key] = { minutes: null, reason: 'Wikidata item shared by several titles' }; continue; }
  const e = entities.get(f.qid);
  const r = wdRuntime(wdQuantities(e, 'P2047'));
  entries[key] = r.value !== null && r.value > 0
    ? { minutes: r.value, source_url: `https://www.wikidata.org/w/index.php?title=${f.qid}&oldid=${e.lastrevid}` }
    : { minutes: null, reason: r.candidates.length > 1 ? `Wikidata disagrees (${r.candidates.join(' / ')} min)` : 'no duration on Wikidata' };
}
await writeFile(OUT, JSON.stringify({ license: 'CC0', entries }, null, 2) + '\n', 'utf8');
console.log(`${want.length} units without a runtime; ${Object.values(entries).filter((e) => e.minutes).length} with one on Wikidata`);

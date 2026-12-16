// Usage: tsx scripts/fetch/creator-works.ts [--actors] [--refetch] [--limit N]
// Full filmographies from Wikidata (CC0) for the Directors & producers view (R-115) and, with --actors, the Actors
// view (R-118).
//   Directors & producers: everyone with a director, producer or executive-producer credit in TimeLiner, plus major
//     directors (creator-extra.ts). Works: director (P57), producer (P162), executive producer (P1431).
//   Actors: the top 10 billed cast of every major film (major-films.ts). Works: cast member (P161).
// Raw rows are cached per person in data/sources/wikidata/{creator,actor}-works.json; scripts/build/creator-works.ts
// turns them into data/registry/{creators,actors}/.
import { existsSync } from 'node:fs';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { USER_AGENT, getJson, politePause } from './http.ts';
import { EXTRA_CACHE, fetchExtra, type ExtraCache } from './creator-extra.ts';
import { MAJOR_PEOPLE } from './major-films.ts';


const ACTORS = process.argv.includes('--actors');
const CACHE = ACTORS ? 'data/sources/wikidata/actor-works.json' : 'data/sources/wikidata/creator-works.json';
const ENDPOINT = 'https://query.wikidata.org/sparql';
const PROPS: Record<string, 'director' | 'producer' | 'executive-producer' | 'actor'> = ACTORS ? { P161: 'actor' } : { P57: 'director', P162: 'producer', P1431: 'executive-producer' };

export interface RawWork { qid: string; label: string; roles: string[]; types: string[]; typeLabels: string[]; date: string | null; series: { qid: string; label: string }[]; enwiki: string | null }
export interface RawPerson { qid: string; name: string; extra: boolean; fetched: string; works: RawWork[] }
export type Cache = Record<string, RawPerson>;

/* eslint-disable @typescript-eslint/no-explicit-any */
async function sparql(query: string): Promise<any[]> {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'User-Agent': USER_AGENT, Accept: 'application/sparql-results+json', 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `query=${encodeURIComponent(query)}`,
    });
    if (res.ok) return ((await res.json()) as any).results.bindings;
    if (attempt >= 4 || (res.status < 500 && res.status !== 429)) throw new Error(`SPARQL -> ${res.status} ${res.statusText}`);
    await politePause(5000 * 2 ** attempt);
  }
}
const id = (b: any, k: string): string | null => (b[k]?.value ? String(b[k].value).replace('http://www.wikidata.org/entity/', '') : null);
const lit = (b: any, k: string): string | null => b[k]?.value ?? null;

/** People with a director / producer / executive-producer credit in the committed titles. */
async function peopleInData(): Promise<Map<string, string>> {
  const out = new Map<string, string>();
  for (const dir of await readdir('data', { withFileTypes: true })) {
    const f = path.join('data', dir.name, 'titles.json');
    if (!dir.isDirectory() || !existsSync(f)) continue;
    for (const t of JSON.parse(await readFile(f, 'utf8')) as { credits?: { role: string; qid: string | null; name: string }[] }[]) {
      for (const c of t.credits ?? []) if (c.qid && Object.values(PROPS).includes(c.role as never) && !out.has(c.qid)) out.set(c.qid, c.name);
    }
  }
  return out;
}

/** Major directors beyond TimeLiner's credits (D-111, D-112): read from the cache, fetched first if missing or --refetch. */
async function majorDirectors(refetch: boolean): Promise<Map<string, string>> {
  let x: ExtraCache;
  if (!refetch && existsSync(EXTRA_CACHE)) x = JSON.parse(await readFile(EXTRA_CACHE, 'utf8'));
  else { x = await fetchExtra(); await writeFile(EXTRA_CACHE, JSON.stringify(x, null, 1) + '\n'); }
  return new Map(x.people.map((p) => [p.qid, p.name]));
}

/** Actors: the top-billed cast of every major film, with English names. */
async function majorActors(): Promise<Map<string, string>> {
  const people = JSON.parse(await readFile(MAJOR_PEOPLE, 'utf8')) as Record<string, { cast: string[] }>;
  const ids = [...new Set(Object.values(people).flatMap((p) => p.cast))];
  const names = new Map<string, string>();
  for (let i = 0; i < ids.length; i += 50) {
    const j: any = await getJson(`https://www.wikidata.org/w/api.php?${new URLSearchParams({ action: 'wbgetentities', ids: ids.slice(i, i + 50).join('|'), props: 'labels|sitelinks', languages: 'en', languagefallback: '1', sitefilter: 'enwiki', format: 'json' })}`);
    for (const [q, e] of Object.entries<any>(j.entities ?? {})) {
      // no English label: the English Wikipedia title without its "(actor)" qualifier (e.g. Nassar)
      const name = e.labels?.en?.value ?? String(e.sitelinks?.enwiki?.title ?? '').replace(/\s*\([^)]*\)$/, '');
      if (name && !/^Q\d+$/.test(name)) names.set(q, name);
    }
    await politePause(500);
  }
  // still unnamed: a name in any language written in Latin script; people with no name at all are left out
  const rest = ids.filter((q) => !names.has(q));
  for (let i = 0; i < rest.length; i += 50) {
    const j: any = await getJson(`https://www.wikidata.org/w/api.php?${new URLSearchParams({ action: 'wbgetentities', ids: rest.slice(i, i + 50).join('|'), props: 'labels', format: 'json' })}`);
    for (const [q, e] of Object.entries<any>(j.entities ?? {})) {
      const name = Object.values<any>(e.labels ?? {}).map((l) => String(l.value)).find((v) => /^[\p{Script=Latin}\s.'-]+$/u.test(v) && !/^Q\d+$/.test(v));
      if (name) names.set(q, name);
    }
    await politePause(500);
  }
  return names;
}

async function worksOf(qids: string[]): Promise<Map<string, RawWork[]>> {
  const rows = await sparql(`SELECT ?p ?w ?wLabel ?prop ?type ?typeLabel ?date ?series ?seriesLabel ?article WHERE {
    VALUES ?p { ${qids.map((q) => `wd:${q}`).join(' ')} }
    VALUES ?prop { ${Object.keys(PROPS).map((p) => `wdt:${p}`).join(' ')} }
    ?w ?prop ?p .
    OPTIONAL { ?w wdt:P31 ?type }
    OPTIONAL { ?w wdt:P577 ?date }
    OPTIONAL { ?w wdt:P179 ?series }
    OPTIONAL { ?article schema:about ?w ; schema:isPartOf <https://en.wikipedia.org/> }
    SERVICE wikibase:label { bd:serviceParam wikibase:language "en,mul". }
  }`);
  const by = new Map<string, Map<string, RawWork>>();
  for (const b of rows) {
    const p = id(b, 'p')!, w = id(b, 'w')!;
    const prop = String(b.prop.value).split('/').pop()!;
    const m = by.get(p) ?? new Map<string, RawWork>(); by.set(p, m);
    const x = m.get(w) ?? { qid: w, label: lit(b, 'wLabel') ?? w, roles: [], types: [], typeLabels: [], date: null, series: [], enwiki: null };
    m.set(w, x);
    const role = PROPS[prop]; if (role && !x.roles.includes(role)) x.roles.push(role);
    const t = id(b, 'type'); if (t && !x.types.includes(t)) { x.types.push(t); x.typeLabels.push(lit(b, 'typeLabel') ?? t); }
    const d = lit(b, 'date'); if (d && (!x.date || d < x.date)) x.date = d.slice(0, 10);
    const s = id(b, 'series'); if (s && !x.series.some((y) => y.qid === s)) x.series.push({ qid: s, label: lit(b, 'seriesLabel') ?? s });
    const a = lit(b, 'article'); if (a && !x.enwiki) x.enwiki = decodeURIComponent(a.replace('https://en.wikipedia.org/wiki/', '')).replace(/_/g, ' ');
  }
  return new Map([...by].map(([p, m]) => [p, [...m.values()]]));
}

async function main() {
  const args = process.argv.slice(2);
  const refetch = args.includes('--refetch');
  const limit = args.includes('--limit') ? Number(args[args.indexOf('--limit') + 1]) : Infinity;
  const cache: Cache = existsSync(CACHE) && !refetch ? JSON.parse(await readFile(CACHE, 'utf8')) : {};
  const people = ACTORS ? new Map<string, string>() : await peopleInData();
  const extra = ACTORS ? await majorActors() : await majorDirectors(refetch);
  console.log(`people in data: ${people.size}; major ${ACTORS ? 'actors' : 'directors'}: ${extra.size} (${[...extra.keys()].filter((q) => !people.has(q)).length} new)`);
  const all = new Map<string, { name: string; extra: boolean }>([...people].map(([q, n]) => [q, { name: n, extra: false }]));
  for (const [q, n] of extra) if (!all.has(q)) all.set(q, { name: n, extra: true });
  const todo = [...all.keys()].filter((q) => !cache[q]).slice(0, limit);
  console.log(`to fetch: ${todo.length}`);
  await mkdir(path.dirname(CACHE), { recursive: true });
  const today = new Date().toISOString().slice(0, 10);
  // Small batches: prolific producers have thousands of credits (TV episodes) and the endpoint times out at 60 s.
  for (let i = 0, n = 8; i < todo.length; i += n) {
    const batch = todo.slice(i, i + n);
    let got: Map<string, RawWork[]>;
    const failed = new Set<string>();
    try { got = await worksOf(batch); } catch {
      // retry one by one so a single huge filmography doesn't sink the batch; failures stay uncached (retried next run)
      got = new Map();
      for (const q of batch) { try { for (const [k, v] of await worksOf([q])) got.set(k, v); } catch (e2) { failed.add(q); console.warn(`  ${q} ${all.get(q)!.name}: ${(e2 as Error).message}`); } await politePause(2000); }
    }
    for (const q of batch) if (!failed.has(q)) cache[q] = { qid: q, name: all.get(q)!.name, extra: all.get(q)!.extra, fetched: today, works: got.get(q) ?? [] };
    if ((i / n) % 10 === 0) { await writeFile(CACHE, JSON.stringify(cache)); console.log(`  ${Math.min(i + n, todo.length)}/${todo.length}`); }
    await politePause(1200);
  }
  // drop people no longer credited
  for (const q of Object.keys(cache)) if (!all.has(q)) delete cache[q];
  await writeFile(CACHE, JSON.stringify(cache));
  console.log(`cached ${Object.keys(cache).length} people, ${Object.values(cache).reduce((n, p) => n + p.works.length, 0)} works`);
}
main().catch((e) => { console.error(e); process.exit(1); });

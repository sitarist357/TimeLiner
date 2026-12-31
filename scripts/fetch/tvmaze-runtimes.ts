// Usage: tsx scripts/fetch/tvmaze-runtimes.ts [--refetch]
// Episode runtimes from TVmaze (https://www.tvmaze.com, CC BY-SA 4.0, no key) for every series and animated series.
// A title is mapped through its Wikidata item only: P8600 (TVmaze series ID), else P345 (IMDb ID) via TVmaze's
// lookup. Never by name. Writes data/sources/tvmaze/<show>.json and data/sources/tvmaze/manifest.json;
// scripts/migrations/2026-12-31-tv-runtimes.ts applies them to titles.json.
// TVmaze has its own manifest because data/sources/manifest.json records MediaWiki page revisions.
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { getJson, politePause, USER_AGENT } from './http.ts';

/* eslint-disable @typescript-eslint/no-explicit-any */
const DIR = 'data/sources/tvmaze';
const API = 'https://api.tvmaze.com';
const PAUSE = 550; // TVmaze allows about 20 calls per 10 s
const refetch = process.argv.includes('--refetch');

const universes = JSON.parse(await readFile('data/universes.json', 'utf8'));
const titles: { id: string; universe: string; qid: string | null }[] = [];
for (const u of universes.universes ?? universes) {
  for (const t of JSON.parse(await readFile(`data/${u.data_dir}/titles.json`, 'utf8'))) {
    if (t.type === 'series' || t.type === 'animated-series') titles.push({ id: t.id, universe: u.data_dir, qid: t.external_ids.wikidata });
  }
}

// ---- Wikidata: TVmaze and IMDb ids ----
const entities = new Map<string, any>();
const qids = [...new Set(titles.map((t) => t.qid).filter((q): q is string => !!q))];
for (let i = 0; i < qids.length; i += 50) {
  const q = new URLSearchParams({ action: 'wbgetentities', ids: qids.slice(i, i + 50).join('|'), props: 'claims', format: 'json' });
  const j: any = await getJson(`https://www.wikidata.org/w/api.php?${q}`, 5);
  for (const [id, e] of Object.entries<any>(j.entities ?? {})) entities.set(id, e);
  await politePause(1000);
}
/** The preferred-rank values of a property if there are any, else all non-deprecated ones. */
function ids(qid: string, pid: string): string[] {
  const claims = (entities.get(qid)?.claims?.[pid] ?? []).filter((c: any) => c.rank !== 'deprecated' && c.mainsnak?.datavalue);
  const preferred = claims.filter((c: any) => c.rank === 'preferred');
  return [...new Set<string>((preferred.length ? preferred : claims).map((c: any) => String(c.mainsnak.datavalue.value)))];
}

/** /lookup/shows answers with a redirect to the show, or 404 when TVmaze does not know the id. */
async function lookupImdb(imdb: string): Promise<number | null> {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(`${API}/lookup/shows?imdb=${imdb}`, { headers: { 'User-Agent': USER_AGENT } });
    await politePause(PAUSE * 2); // the redirect is a second call
    if (res.ok) return ((await res.json()) as any).id;
    if (res.status === 404) return null;
    if (attempt >= 4) throw new Error(`lookup ${imdb} -> ${res.status}`);
    await politePause(5000);
  }
}

await mkdir(DIR, { recursive: true });
const manifestFile = `${DIR}/manifest.json`;
const previous: any = existsSync(manifestFile) ? JSON.parse(await readFile(manifestFile, 'utf8')) : { titles: {} };
const mapped: Record<string, any> = {};
for (const t of titles.sort((a, b) => `${a.universe}/${a.id}`.localeCompare(`${b.universe}/${b.id}`))) {
  const key = `${t.universe}/${t.id}`;
  if (!t.qid) { mapped[key] = { qid: null, show_id: null, via: null, reason: 'no Wikidata item' }; continue; }
  const direct = ids(t.qid, 'P8600');
  const imdb = ids(t.qid, 'P345').filter((v) => v.startsWith('tt'));
  if (direct.length === 1) mapped[key] = { qid: t.qid, show_id: Number(direct[0]), via: 'P8600' };
  else if (direct.length > 1) mapped[key] = { qid: t.qid, show_id: null, via: null, reason: 'several TVmaze ids on Wikidata' };
  else if (imdb.length === 1) {
    const old = previous.titles[key];
    const id = !refetch && old?.qid === t.qid && old?.imdb === imdb[0] ? old.show_id : await lookupImdb(imdb[0]!);
    mapped[key] = { qid: t.qid, show_id: id, via: id ? 'P345' : null, imdb: imdb[0], ...(id ? {} : { reason: 'IMDb id unknown to TVmaze' }) };
  } else mapped[key] = { qid: t.qid, show_id: null, via: null, reason: imdb.length ? 'several IMDb ids on Wikidata' : 'no TVmaze or IMDb id on Wikidata' };
}

// ---- one file per show ----
const shows = [...new Set(Object.values(mapped).map((m) => m.show_id).filter(Boolean))] as number[];
let fetched = 0;
const failed: string[] = [];
for (const id of shows.sort((a, b) => a - b)) {
  const file = `${DIR}/${id}.json`;
  if (!refetch && existsSync(file)) continue;
  try {
    const s: any = await getJson(`${API}/shows/${id}?embed=episodes`, 5);
    // only the fields used (and checked) here are kept; summaries and images are not
    const show = {
      show_id: id, url: `https://www.tvmaze.com/shows/${id}`, api_url: `${API}/shows/${id}?embed=episodes`,
      fetched_at: new Date().toISOString(), license: 'CC BY-SA 4.0',
      name: s.name, premiered: s.premiered, network: s.network?.name ?? null, web_channel: s.webChannel?.name ?? null,
      episodes: (s._embedded?.episodes ?? []).map((e: any) => ({ season: e.season, number: e.number, airdate: e.airdate || null, runtime: e.runtime })),
    };
    await writeFile(file, JSON.stringify(show) + '\n', 'utf8');
    if (++fetched % 50 === 0) console.log(`${fetched} shows fetched`);
  } catch (e) {
    failed.push(`${id}: ${(e as Error).message}`);
  }
  await politePause(PAUSE);
}
await writeFile(manifestFile, JSON.stringify({ license: 'CC BY-SA 4.0', source: 'https://www.tvmaze.com/api', titles: mapped }, null, 2) + '\n', 'utf8');
const via = (v: string | null) => Object.values(mapped).filter((m) => m.via === v).length;
console.log(`${titles.length} titles: ${via('P8600')} mapped by P8600, ${via('P345')} by IMDb id, ${via(null)} unmapped. ${shows.length} shows, ${fetched} fetched now.`);
if (failed.length) { console.log(`failed:\n${failed.join('\n')}`); process.exitCode = 1; }

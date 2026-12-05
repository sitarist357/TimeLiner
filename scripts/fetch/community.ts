// Usage: tsx scripts/fetch/community.ts [universe…]
// Fan communities per universe: subreddits, Discord servers and fan wikis. Nothing is typed in by hand:
//  - Wikidata (CC0) gives subreddits (P3984, with the language P407 and characteristic P1552 qualifiers, e.g. parody),
//    Fandom wikis (P4073) and Discord invites (P9078) on each title's item and on the franchises / series (P8345 / P179)
//    that at least 2 of the universe's titles belong to.
//  - A fan wiki's own Discord server: invites linked from its "<wiki>:Discord" project page or its main page.
// Checked before use: each wiki through its own API (name, article count), each Discord invite through Discord's
// public invite API (server name, member count, expiry; "VERIFIED" servers are the official ones). Reddit refuses
// unauthenticated requests (its pages and API answer bots with a block page), so subreddits rest on the Wikidata statement.
// Caches to data/sources/community/community.json (one entry per universe, re-run replaces the universes named);
// scripts/build/apply-community.ts writes data/<universe>/community.json from it.
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { USER_AGENT, politePause } from './http.ts';
import { checkInvite, getJson, wikiFacts, wikiInvites, type Invite } from './community-lib.ts';

/* eslint-disable @typescript-eslint/no-explicit-any */
const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const today = new Date().toISOString().slice(0, 10);

async function sparql(q: string): Promise<any[]> {
  for (let k = 0; k < 5; k++) {
    await sleep(k ? 20000 * k : 1000);
    const r = await fetch('https://query.wikidata.org/sparql', { method: 'POST', headers: { 'User-Agent': USER_AGENT, Accept: 'application/sparql-results+json', 'Content-Type': 'application/x-www-form-urlencoded' }, body: `query=${encodeURIComponent(q)}` });
    if (r.ok) return (await r.json()).results.bindings;
  }
  throw new Error('Wikidata query failed');
}
const qid = (uri: string) => uri.replace('http://www.wikidata.org/entity/', '');

export interface Sub { name: string; item: string; item_label: string; level: 'franchise' | 'title'; since: string | null; language: string | null; characteristic: string | null }
export interface Wiki { id: string; item: string; level: 'franchise' | 'title'; ok: boolean; name: string | null; lang: string | null; articles: number | null; url: string }
export type { Invite };
export interface Entry { fetched_at: string; groups: { qid: string; label: string; shared_by: number }[]; subreddits: Sub[]; wikis: Wiki[]; invites: Invite[] }

// Options: --shard=i/n fetches every n-th universe (several shards can run at once; each writes
// community.shard-i.json, so they never overwrite each other); --merge folds the shard files into community.json.
// A universe already fetched today is skipped unless named.
const universes = read('data/universes.json') as { id: string; data_dir: string; enabled: boolean }[];
const args = process.argv.slice(2);
const shardArg = args.find((a) => a.startsWith('--shard='))?.slice(8);
const [shard, shards] = shardArg ? shardArg.split('/').map(Number) as [number, number] : [0, 1];
const only = args.filter((a) => !a.startsWith('--'));
const dir = 'data/sources/community'; mkdirSync(dir, { recursive: true });
const main = `${dir}/community.json`;
const LICENSE = 'Wikidata facts CC0; server names and counts from Discord and Fandom APIs';
const mainCache: Record<string, Entry> = existsSync(main) ? read(main).universes : {};
if (args.includes('--merge')) {
  for (const f of readdirSync(dir).filter((x) => /^community\.shard-\d+\.json$/.test(x))) {
    Object.assign(mainCache, read(`${dir}/${f}`).universes);
    rmSync(`${dir}/${f}`);
  }
  writeFileSync(main, JSON.stringify({ license: LICENSE, universes: mainCache }, null, 1) + '\n');
  console.log(`merged: ${Object.keys(mainCache).length} universes in community.json`);
  process.exit(0);
}
const file = shardArg ? `${dir}/community.shard-${shard}.json` : main;
const cache: Record<string, Entry> = existsSync(file) ? read(file).universes : {};
const done = (id: string) => (cache[id] ?? mainCache[id])?.fetched_at === today;
const save = () => writeFileSync(file, JSON.stringify({ license: LICENSE, universes: cache }, null, 1) + '\n');


for (const [ix, u] of universes.entries()) {
  if (only.length ? !only.includes(u.id) : !u.enabled || ix % shards !== shard || done(u.id)) continue;
  const f = `data/${u.data_dir}/titles.json`; if (!existsSync(f)) continue;
  const tq = [...new Set((read(f) as any[]).map((t) => t.external_ids?.wikidata).filter(Boolean))] as string[];
  if (!tq.length) { cache[u.id] = { fetched_at: today, groups: [], subreddits: [], wikis: [], invites: [] }; continue; }
  // franchises / series shared by at least 2 titles
  const counts = new Map<string, { label: string; n: Set<string> }>();
  for (let i = 0; i < tq.length; i += 250) {
    const rows = await sparql(`SELECT ?t ?g ?gLabel WHERE { VALUES ?t { ${tq.slice(i, i + 250).map((q) => `wd:${q}`).join(' ')} } ?t wdt:P8345|wdt:P179 ?g. SERVICE wikibase:label { bd:serviceParam wikibase:language "en". } }`);
    for (const r of rows) { const g = qid(r.g.value); const c = counts.get(g) ?? { label: r.gLabel?.value ?? g, n: new Set() }; c.n.add(qid(r.t.value)); counts.set(g, c); }
  }
  const groups = [...counts.entries()].filter(([, c]) => c.n.size >= 2).map(([q, c]) => ({ qid: q, label: c.label, shared_by: c.n.size })).sort((a, b) => b.shared_by - a.shared_by);
  const level = (q: string): 'franchise' | 'title' => (groups.some((g) => g.qid === q) ? 'franchise' : 'title');
  const items = [...new Set([...groups.map((g) => g.qid), ...tq])];
  const subreddits: Sub[] = [], wikiIds = new Map<string, string>(), invites: Invite[] = [];
  for (let i = 0; i < items.length; i += 250) {
    const vals = items.slice(i, i + 250).map((q) => `wd:${q}`).join(' ');
    const subs = await sparql(`SELECT ?i ?iLabel ?s ?d ?lang ?ch WHERE { VALUES ?i { ${vals} } ?i p:P3984 ?st. ?st ps:P3984 ?s; wikibase:rank ?rk. FILTER(?rk != wikibase:DeprecatedRank) OPTIONAL { ?st pq:P580 ?d } OPTIONAL { ?st pq:P407 ?lang } OPTIONAL { ?st pq:P1552 ?ch } SERVICE wikibase:label { bd:serviceParam wikibase:language "en". } }`);
    for (const r of subs) subreddits.push({ name: r.s.value, item: qid(r.i.value), item_label: r.iLabel?.value ?? '', level: level(qid(r.i.value)), since: r.d ? r.d.value.slice(0, 10) : null, language: r.lang ? qid(r.lang.value) : null, characteristic: r.ch ? qid(r.ch.value) : null });
    const other = await sparql(`SELECT ?i ?w ?dc WHERE { VALUES ?i { ${vals} } OPTIONAL { ?i wdt:P4073 ?w } OPTIONAL { ?i wdt:P9078 ?dc } FILTER(BOUND(?w) || BOUND(?dc)) }`);
    for (const r of other) {
      if (r.w && !wikiIds.has(r.w.value)) wikiIds.set(r.w.value, qid(r.i.value));
      if (r.dc) invites.push(await checkInvite(r.dc.value, `https://www.wikidata.org/wiki/${qid(r.i.value)}`, 'wikidata'));
    }
  }
  // English Fandom wikis only (ids without a language prefix like "de.")
  const wikis: Wiki[] = [];
  for (const [id, item] of wikiIds) {
    if (id.includes('.')) continue;
    await politePause(400);
    const w = await wikiFacts(id);
    wikis.push({ id, item, level: level(item), ok: w.ok, name: w.name, lang: w.lang, articles: w.articles, url: `${w.base}/` });
    if (w.ok && w.lang === 'en' && w.mainpage) for (const x of await wikiInvites(w.base, w.name!, w.mainpage)) invites.push(await checkInvite(x.code, x.page, 'wiki'));
  }
  cache[u.id] = { fetched_at: today, groups, subreddits, wikis, invites };
  save();
  console.log(`${u.id}: ${subreddits.length} subreddits, ${wikis.filter((w) => w.ok).length}/${wikis.length} wikis, ${invites.filter((i) => i.ok).length}/${invites.length} live invites`);
}
save();

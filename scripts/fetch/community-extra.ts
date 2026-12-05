// Usage: tsx scripts/fetch/community-extra.ts [--only=reddit|wikidata] [universe…]
// Second pass over the fan-community sources, after scripts/fetch/community.ts and community-research.ts:
//  - Subreddit check. Reddit refuses unauthenticated requests, so every subreddit we list (from Wikidata or the web
//    research) is looked up in Arctic Shift (arctic-shift.photon-reddit.com), a public archive of Reddit that keeps
//    each subreddit's "about" data: subscribers, public / private / restricted, quarantine, NSFW, when it was seen.
//    A name the archive does not know is recorded as missing (likely mistyped or deleted).
//  - More places from Wikidata, on the same items (each title, and franchises / series shared by 2+ titles):
//    wiki.gg (P11988) and Miraheze (P11250) wikis, checked through their own MediaWiki API (name, language, articles);
//    Stack Exchange tags (P1482), checked through the Stack Exchange API (question count);
//    Steam games (P1733), whose community hub has discussion forums, checked through the Steam store API.
// Writes data/sources/community/extra.json; scripts/build/apply-community.ts uses it.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { USER_AGENT } from './http.ts';
import type { Entry } from './community.ts';
import type { Checked } from './community-research.ts';

/* eslint-disable @typescript-eslint/no-explicit-any */
const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const today = new Date().toISOString().slice(0, 10);
const dir = 'data/sources/community';
const out = `${dir}/extra.json`;
const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7);
const onlyUniverses = process.argv.slice(2).filter((a) => !a.startsWith('--')); // limit the Wikidata pass to these universes

export interface SubCheck { name: string; found: boolean | null; display_name: string | null; subscribers: number | null; type: string | null; nsfw: boolean; quarantine: boolean; seen: string | null; checked: string }
export interface ExtraWiki { host: string; item: string; level: 'franchise' | 'title'; ok: boolean; name: string | null; lang: string | null; articles: number | null; url: string; via: 'wiki.gg' | 'miraheze' }
export interface SeTag { site: string; site_name: string | null; tag: string; item: string; level: 'franchise' | 'title'; questions: number | null; url: string }
export interface SteamApp { appid: string; item: string; level: 'franchise' | 'title'; ok: boolean; name: string | null; type: string | null; recommendations: number | null }
export interface ExtraEntry { wikis: ExtraWiki[]; se: SeTag[]; steam: SteamApp[] }
export interface Extra { checked_at: string; subreddits: Record<string, SubCheck>; universes: Record<string, ExtraEntry> }

const prev: Extra = existsSync(out) ? read(out) : { checked_at: '', subreddits: {}, universes: {} };
const save = () => writeFileSync(out, JSON.stringify({ ...prev, checked_at: today }, null, 1) + '\n');

async function get(url: string, tries = 6): Promise<{ status: number; body: any }> {
  for (let k = 0; k < tries; k++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' } });
      if (r.status === 429 || r.status >= 500) { await sleep(Number(r.headers.get('retry-after') ?? 0) * 1000 || 4000 * (k + 1)); continue; }
      let body: any = null; try { body = await r.json(); } catch { /* not JSON */ }
      return { status: r.status, body };
    } catch { await sleep(4000 * (k + 1)); }
  }
  return { status: 0, body: null };
}

const cache: Record<string, Entry> = read(`${dir}/community.json`).universes;
const research: Record<string, Checked> = existsSync(`${dir}/research-checked.json`) ? read(`${dir}/research-checked.json`).universes : {};
const universes = read('data/universes.json') as { id: string; data_dir: string; enabled: boolean }[];

// 1. Subreddits
if (only !== 'wikidata') {
  const names = new Set<string>();
  for (const e of Object.values(cache)) for (const s of e.subreddits) names.add(s.name);
  for (const r of Object.values(research)) for (const s of r.subreddits) names.add(s.name);
  const todo = [...names].filter((n) => prev.subreddits[n.toLowerCase()]?.checked !== today || prev.subreddits[n.toLowerCase()]?.found === null);
  console.log(`subreddits: ${todo.length} to check`);
  let n = 0;
  for (const name of todo) {
    await sleep(1500);
    let found: boolean | null = null, x: any = null;
    for (let k = 0; k < 5 && found === null; k++) {
      const { status, body } = await get(`https://arctic-shift.photon-reddit.com/api/subreddits/search?subreddit=${encodeURIComponent(name)}`);
      if (status === 200 && Array.isArray(body?.data)) { x = body.data.find((d: any) => String(d.display_name).toLowerCase() === name.toLowerCase()) ?? null; found = !!x; }
      else await sleep(5000 * (k + 1)); // "Timeout. Maybe slow down a bit"
    }
    prev.subreddits[name.toLowerCase()] = { name, found, display_name: x?.display_name ?? null, subscribers: x?.subscribers ?? null, type: x?.subreddit_type ?? null,
      nsfw: !!x?.over18, quarantine: !!x?.quarantine, seen: x?.retrieved_on ? new Date(x.retrieved_on * 1000).toISOString().slice(0, 10) : null, checked: today };
    if (++n % 25 === 0) { save(); console.log(`  ${n}/${todo.length}`); }
  }
  save();
}

// 2. More places from Wikidata
async function sparql(q: string): Promise<any[]> {
  for (let k = 0; k < 5; k++) {
    await sleep(k ? 20000 * k : 1000);
    const r = await fetch('https://query.wikidata.org/sparql', { method: 'POST', headers: { 'User-Agent': USER_AGENT, Accept: 'application/sparql-results+json', 'Content-Type': 'application/x-www-form-urlencoded' }, body: `query=${encodeURIComponent(q)}` }).catch(() => null);
    if (r?.ok) return (await r.json()).results.bindings;
  }
  throw new Error('Wikidata query failed');
}
const qid = (uri: string) => uri.replace('http://www.wikidata.org/entity/', '');
const wikiSeen = new Map<string, Omit<ExtraWiki, 'item' | 'level'>>();
async function mediawiki(host: string, api: string, via: ExtraWiki['via']) {
  if (wikiSeen.has(host)) return wikiSeen.get(host)!;
  await sleep(500);
  const { status, body } = await get(`${api}?action=query&meta=siteinfo&siprop=general|statistics&format=json`);
  const ok = status === 200 && !!body?.query;
  const w = { host, ok, name: ok ? body.query.general.sitename : null, lang: ok ? body.query.general.lang ?? null : null,
    articles: ok ? body.query.statistics.articles : null, url: ok ? body.query.general.base.replace(/\/wiki\/.*$/, '/') : `https://${host}/`, via };
  wikiSeen.set(host, w);
  return w;
}
const steamSeen = new Map<string, Omit<SteamApp, 'item' | 'level'>>();
async function steam(appid: string) {
  if (steamSeen.has(appid)) return steamSeen.get(appid)!;
  await sleep(1600); // the store API allows about 200 requests per 5 minutes
  const { status, body } = await get(`https://store.steampowered.com/api/appdetails?appids=${appid}&l=english`);
  const d = status === 200 && body?.[appid]?.success ? body[appid].data : null;
  const s = { appid, ok: !!d, name: d?.name ?? null, type: d?.type ?? null, recommendations: d?.recommendations?.total ?? null };
  steamSeen.set(appid, s);
  return s;
}
let seSites: Map<string, string> | null = null;
async function seSiteName(site: string) {
  if (!seSites) {
    seSites = new Map();
    for (let page = 1; page < 5; page++) {
      const { body } = await get(`https://api.stackexchange.com/2.3/sites?pagesize=500&page=${page}`);
      for (const s of body?.items ?? []) seSites.set(s.api_site_parameter, s.name);
      if (!body?.has_more) break;
    }
  }
  return seSites.get(site) ?? null;
}

if (only !== 'reddit') {
  for (const u of universes) {
    if (!u.enabled || !existsSync(`data/${u.data_dir}/titles.json`) || (onlyUniverses.length && !onlyUniverses.includes(u.id))) continue;
    const groups = cache[u.id]?.groups ?? [];
    const tq = [...new Set((read(`data/${u.data_dir}/titles.json`) as any[]).map((t) => t.external_ids?.wikidata).filter(Boolean))] as string[];
    const level = (q: string): 'franchise' | 'title' => (groups.some((g) => g.qid === q) ? 'franchise' : 'title');
    const items = [...new Set([...groups.map((g) => g.qid), ...tq])];
    const entry: ExtraEntry = { wikis: [], se: [], steam: [] };
    const seTodo = new Map<string, { tag: string; item: string; url: string }[]>();
    for (let i = 0; i < items.length; i += 250) {
      const vals = items.slice(i, i + 250).map((q) => `wd:${q}`).join(' ');
      const rows = await sparql(`SELECT ?i ?p ?v WHERE { VALUES ?i { ${vals} } VALUES ?p { wdt:P11988 wdt:P11250 wdt:P1482 wdt:P1733 } ?i ?p ?v }`);
      for (const r of rows) {
        const item = qid(r.i.value), p = r.p.value.split('/').pop()!, v = r.v.value as string;
        if (p === 'P11988' || p === 'P11250') {
          const sub = v.split(':')[0]!.toLowerCase();
          if (!/^[a-z0-9-]+$/.test(sub) || /:[a-z]{2,3}(-[a-z]+)?\//.test(v)) continue; // non-English article ids carry a language code
          const via = p === 'P11988' ? 'wiki.gg' : 'miraheze';
          const host = via === 'wiki.gg' ? `${sub}.wiki.gg` : `${sub}.miraheze.org`;
          if (entry.wikis.some((w) => w.host === host)) continue;
          const w = await mediawiki(host, via === 'wiki.gg' ? `https://${host}/api.php` : `https://${host}/w/api.php`, via);
          entry.wikis.push({ ...w, item, level: level(item) });
        } else if (p === 'P1482') {
          const m = v.match(/^https?:\/\/([a-z0-9.]+)\/(?:questions\/)?tags\/([^/?#]+)/i);
          if (!m) continue;
          const hostName = m[1]!.toLowerCase();
          const site = hostName.endsWith('.stackexchange.com') ? hostName.replace('.stackexchange.com', '') : hostName.replace(/\.com$/, '');
          const list = seTodo.get(site) ?? []; if (!list.some((x) => x.tag === m[2])) list.push({ tag: decodeURIComponent(m[2]!), item, url: v }); seTodo.set(site, list);
        } else if (p === 'P1733') {
          if (entry.steam.some((s) => s.appid === v)) continue;
          entry.steam.push({ ...(await steam(v)), item, level: level(item) });
        }
      }
    }
    for (const [site, tags] of seTodo) {
      await sleep(500);
      const { body } = await get(`https://api.stackexchange.com/2.3/tags/${tags.map((t) => encodeURIComponent(t.tag)).join(';')}/info?site=${site}`);
      const counts = new Map<string, number>((body?.items ?? []).map((x: any) => [x.name, x.count]));
      const siteName = await seSiteName(site);
      for (const t of tags) entry.se.push({ site, site_name: siteName, tag: t.tag, item: t.item, level: level(t.item), questions: counts.get(t.tag) ?? null, url: t.url });
    }
    prev.universes[u.id] = entry;
    save();
    if (entry.wikis.length || entry.se.length || entry.steam.length) console.log(`${u.id}: ${entry.wikis.filter((w) => w.ok).length}/${entry.wikis.length} wikis, ${entry.se.length} SE tags, ${entry.steam.filter((s) => s.ok).length}/${entry.steam.length} Steam`);
  }
}
console.log('done');

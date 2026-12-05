// Usage: tsx scripts/fetch/community-discover.ts [universe…]
// Finds fan communities that Wikidata does not link, without web searches (the shared search budget runs out):
//  - Subreddits: the Arctic Shift Reddit archive (arctic-shift.photon-reddit.com) looked up by name prefix, for each
//    form of the universe's name ("James Bond" → jamesbond…, "Rick Riordan (Riordanverse)" → riordanverse…) and the
//    franchise shared by most of its titles. Every candidate comes with its subscribers, status, title and description.
//  - Fandom wikis: Fandom's own wiki search (services.fandom.com unified-search, English), the results whose name
//    relates to the universe; each then checked through its own API (name, language, articles) and searched for its
//    own Discord server like the Wikidata-linked wikis (community-lib.ts).
// Writes data/sources/community/discovered.json (all candidates, unfiltered). scripts/build/apply-community.ts picks
// from it with its rules and the reviewed rejections in data/community-reject.json.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { checkInvite, compact, getJson, related, wikiFacts, wikiInvites, wikiNameFits, type Invite } from './community-lib.ts';
import type { Entry } from './community.ts';

const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const today = new Date().toISOString().slice(0, 10);
const dir = 'data/sources/community';
const outFile = `${dir}/discovered.json`;

export interface FoundSub { name: string; prefix: string; subscribers: number | null; type: string | null; nsfw: boolean; quarantine: boolean; title: string; description: string; seen: string | null }
export interface FoundWiki { name: string; url: string; search: string; pages: number | null; hub: string | null; ok: boolean; lang: string | null; articles: number | null }
export interface Discovered { fetched_at: string; prefixes: string[]; subreddits: FoundSub[]; wikis: FoundWiki[]; invites: Invite[] }

const prev: { universes: Record<string, Discovered> } = existsSync(outFile) ? read(outFile) : { universes: {} };
const save = () => writeFileSync(outFile, JSON.stringify({ license: 'Subreddit facts from the Arctic Shift archive; wiki facts from Fandom APIs', universes: prev.universes }, null, 1) + '\n');
const cache: Record<string, Entry> = read(`${dir}/community.json`).universes;
const universes = read('data/universes.json') as { id: string; name: string; short_name: string; enabled: boolean }[];
const only = process.argv.slice(2);
const safeGet = (url: string) => getJson(url).catch(() => ({ status: 0, body: null }));

/** The forms of a universe's name to look up: name, short name, the part in brackets, each side of "&", and the
 *  franchise / series shared by most of its titles when it is named for the universe. */
function names(u: { id: string; name: string; short_name: string }): string[] {
  const out = new Set<string>();
  const add = (s: string) => { const t = s.replace(/^the\s+/i, '').trim(); if (t) out.add(t); };
  for (const n of [u.name, u.short_name]) {
    add(n.replace(/\s*\(.*?\)\s*/g, ' '));
    for (const m of n.matchAll(/\(([^)]+)\)/g)) add(m[1]!);
    if (/[&+]/.test(n)) for (const part of n.replace(/\s*\(.*?\)\s*/g, ' ').split(/\s*[&+]\s*/)) add(part);
  }
  const top = cache[u.id]?.groups?.[0];
  if (top && related(top.label, u.name, u.short_name)) add(top.label.replace(/\s*\(.*?\)\s*/g, ' '));
  return [...out];
}

async function archive(prefix: string): Promise<FoundSub[]> {
  for (let k = 0; k < 6; k++) {
    await sleep(1500 + 4000 * k);
    const { status, body } = await safeGet(`https://arctic-shift.photon-reddit.com/api/subreddits/search?subreddit_prefix=${encodeURIComponent(prefix)}&limit=25`);
    if (status === 200 && Array.isArray(body?.data)) {
      return body.data.map((x: Record<string, unknown>) => ({ name: String(x.display_name), prefix, subscribers: (x.subscribers as number) ?? null, type: (x.subreddit_type as string) ?? null,
        nsfw: !!x.over18, quarantine: !!x.quarantine, title: String(x.title ?? ''), description: String(x.public_description ?? '').slice(0, 300),
        seen: x.retrieved_on ? new Date((x.retrieved_on as number) * 1000).toISOString().slice(0, 10) : null }));
    }
  }
  throw new Error(`archive lookup failed for ${prefix}`);
}

for (const u of universes) {
  if (only.length ? !only.includes(u.id) : !u.enabled || prev.universes[u.id]?.fetched_at === today) continue;
  const ns = names(u);
  const prefixes = [...new Set(ns.map(compact).filter((p) => p.length >= 4 && p.length <= 21))]; // subreddit names have at most 21 characters
  const subreddits: FoundSub[] = [];
  for (const p of prefixes) for (const s of await archive(p)) if (!subreddits.some((x) => x.name.toLowerCase() === s.name.toLowerCase())) subreddits.push(s);
  const wikis: FoundWiki[] = [], invites: Invite[] = [];
  // Fandom's search: only results named for the universe (the rules apply-community.ts uses) are checked, the
  // two with the most pages; the wiki's own Discord only for the first that passes (the one that will be shown).
  const results: { name: string; url: string; search: string; pages: number | null; hub: string | null }[] = [];
  for (const q of ns.slice(0, 2)) {
    await sleep(800);
    const { body } = await safeGet(`https://services.fandom.com/unified-search/community-search?query=${encodeURIComponent(q)}&lang=en&limit=10`);
    for (const r of (body?.results ?? []) as { name: string; url: string; pageCount?: number; hub?: string; language?: string }[]) {
      if (r.language !== 'en' || results.some((w) => w.url === r.url) || !wikiNameFits(r.name, r.hub ?? null, prefixes)) continue;
      if (new URL(r.url).hostname.replace(/\.fandom\.com$/, '').includes('.')) continue;
      results.push({ name: r.name, url: r.url, search: q, pages: r.pageCount ?? null, hub: r.hub ?? null });
    }
  }
  for (const r of results.sort((a, b) => (b.pages ?? 0) - (a.pages ?? 0)).slice(0, 2)) {
    await sleep(400);
    const f = await wikiFacts(new URL(r.url).hostname.replace(/\.fandom\.com$/, ''));
    wikis.push({ ...r, ok: f.ok, lang: f.lang, articles: f.articles });
    if (!invites.length && f.ok && f.lang === 'en' && (f.articles ?? 0) >= 100 && f.mainpage) for (const x of await wikiInvites(f.base, f.name!, f.mainpage)) invites.push(await checkInvite(x.code, x.page, 'wiki'));
  }
  prev.universes[u.id] = { fetched_at: today, prefixes, subreddits, wikis, invites };
  save();
  console.log(`${u.id}: ${prefixes.join(',')} → ${subreddits.length} subreddits, ${wikis.filter((w) => w.ok).length} wikis, ${invites.filter((i) => i.ok).length} invites`);
}
save();
console.log('done');

// Shared by the community fetchers (scripts/fetch/community*.ts): polite JSON GET, Discord invite check, Fandom wiki facts
// and a wiki's own Discord invites.
import { USER_AGENT, politePause } from './http.ts';

/* eslint-disable @typescript-eslint/no-explicit-any */
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const today = new Date().toISOString().slice(0, 10);
export interface Invite { code: string; found_on: string; via: 'wikidata' | 'wiki'; ok: boolean; name: string | null; members: number | null; verified: boolean; checked: string }

export async function getJson(url: string): Promise<{ status: number; body: any }> {
  for (let k = 0; k < 4; k++) {
    const r = await fetch(url, { headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' } });
    if (r.status === 429) { const wait = Number(r.headers.get('retry-after') ?? 5); await sleep(Math.ceil(wait * 1000) + 500); continue; }
    let body: any = null; try { body = await r.json(); } catch { /* not JSON */ }
    return { status: r.status, body };
  }
  return { status: 429, body: null };
}

const inviteSeen = new Map<string, Invite>();
export async function checkInvite(code: string, found_on: string, via: Invite['via']): Promise<Invite> {
  const prev = inviteSeen.get(code);
  if (prev) return { ...prev, found_on, via };
  await politePause(1200);
  const { status, body } = await getJson(`https://discord.com/api/v10/invites/${encodeURIComponent(code)}?with_counts=true`);
  const ok = status === 200 && !!body?.guild && !body.expires_at;
  const inv: Invite = { code, found_on, via, ok, name: ok ? body.guild.name : null, members: ok ? body.approximate_member_count ?? null : null,
    verified: ok ? (body.guild.features ?? []).includes('VERIFIED') : false, checked: today };
  inviteSeen.set(code, inv);
  return inv;
}
export const INVITE = /discord(?:\.gg|(?:app)?\.com\/invite)\/([A-Za-z0-9-]{2,32})(?![A-Za-z0-9-])/g;

export async function wikiFacts(id: string): Promise<{ ok: boolean; name: string | null; lang: string | null; articles: number | null; mainpage: string | null; base: string }> {
  const base = `https://${id}.fandom.com`;
  const { status, body } = await getJson(`${base}/api.php?action=query&meta=siteinfo&siprop=general|statistics&format=json`);
  if (status !== 200 || !body?.query) return { ok: false, name: null, lang: null, articles: null, mainpage: null, base };
  return { ok: true, name: body.query.general.sitename, lang: body.query.general.lang ?? null, articles: body.query.statistics.articles, mainpage: body.query.general.mainpage, base };
}
/** The wiki's own server: invites on its "<sitename>:Discord" project page (or any project page ending ":Discord"), else its main page. */
export async function wikiInvites(base: string, sitename: string, mainpage: string): Promise<{ code: string; page: string }[]> {
  const out: { code: string; page: string }[] = [];
  const pageUrl = (t: string) => `${base}/wiki/${encodeURIComponent(t.replace(/ /g, '_'))}`;
  for (const q of ['discord.gg', 'discord.com/invite', 'discordapp.com/invite']) {
    await politePause(500);
    const { body } = await getJson(`${base}/api.php?action=query&list=exturlusage&euquery=${encodeURIComponent(q)}&eunamespace=4&eulimit=100&format=json`);
    for (const x of body?.query?.exturlusage ?? []) {
      if (!/:Discord$/i.test(x.title)) continue;
      for (const m of String(x.url).matchAll(INVITE)) out.push({ code: m[1]!, page: pageUrl(x.title) });
    }
  }
  if (out.length) return out;
  await politePause(500);
  const { body } = await getJson(`${base}/api.php?action=parse&page=${encodeURIComponent(mainpage)}&prop=externallinks&redirects=1&format=json`);
  for (const l of body?.parse?.externallinks ?? []) for (const m of String(l).matchAll(INVITE)) out.push({ code: m[1]!, page: pageUrl(mainpage) });
  void sitename;
  return out;
}

// Relevance by name: a significant word (4+ letters, not a generic one) or an acronym of a name ("MCU", "FGO").
export const GENERIC = new Set(['wiki', 'wikis', 'fandom', 'official', 'discord', 'server', 'community', 'universe', 'the', 'chat', 'fans', 'central', 'series', 'franchise', 'hub', 'world']);
export const PLATFORM = new Set(['wiki', 'wikis', 'fandom', 'official', 'discord', 'server', 'community', 'chat', 'fans', 'central', 'hub']);
export const keys = (name: string) => {
  const words = name.toLowerCase().normalize('NFKD').split(/[^a-z0-9]+/).filter(Boolean);
  const sig = words.filter((w) => w.length >= 4 && !GENERIC.has(w));
  const small = ['of', 'the', 'and', 'a'];
  // without generic words, and without platform words only: "Marvel Cinematic Universe Wiki" gives "mc" and "mcu"
  const acros = [words.filter((w) => !GENERIC.has(w) && !small.includes(w)), words.filter((w) => !PLATFORM.has(w) && !small.includes(w))]
    .map((ws) => ws.map((w) => w[0]).join('')).filter((x) => x.length >= 2);
  return { sig, acros };
};
export const compact = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]/g, '');
// a significant word anywhere in the label ("starwarsfans"); an acronym only as a whole word ("MCU Hub", not "transfoRMation")
export const related = (label: string, ...names: string[]) => {
  const words = label.toLowerCase().normalize('NFKD').split(/[^a-z0-9]+/);
  return names.map(keys).some(({ sig, acros }) => sig.some((k) => compact(label).includes(k)) || acros.some((x) => words.includes(x)));
};

// Discovery by name (community-discover.ts) finds look-alikes ("Cars" → r/cars, the car enthusiasts), so its matches are
// strict: the name must be a form of the universe's name, alone or with one of these endings ("DuneTV", "WitcherGame").
export const SUFFIXES = new Set(['', 'tv', 'show', 'shows', 'series', 'movie', 'movies', 'film', 'films', 'fans', 'fandom', 'official', 'universe', 'franchise',
  'book', 'books', 'novel', 'novels', 'comic', 'comics', 'anime', 'manga', 'saga', 'verse', 'hq', 'sub', 'lore']);
export const NOISE = /circlejerk|meme|porn|nsfw|leak|trade|trading|swap|rule34|r34|hentai|gonewild|shitpost|cosplay|irl$|cj$/i;
export const CONTEXT = /\b(films?|movies?|series|shows?|tv|anime|manga|games?|novels?|books?|comics?|franchise|saga|seasons?|episodes?|characters?|cartoons?|animated|trilogy|sequel|prequel)\b/i;
// a subreddit that only points elsewhere ("Moved to r/…", "Don't post here")
export const MOVED = /moved to|don.t post here|go to r\/|head over to r\//i;
export const ENT_HUBS = new Set(['movies', 'tv', 'games', 'anime', 'books', 'comics']);
export const nameFits = (name: string, prefix: string) => {
  const c = compact(name);
  return c.startsWith(prefix) && SUFFIXES.has(c.slice(prefix.length).replace(/^the/, ''));
};
/** A wiki found by Fandom's search: in an entertainment hub, and named for the universe (for a short name, exactly, with an ending above). */
export function wikiNameFits(name: string, hub: string | null, prefixes: string[]) {
  // the name itself, nothing more ("Fairy Tail Fanon Wiki", "Despicable Me: Minion Rush Wiki" are other wikis)
  const bare = compact(name).replace(/(fandom)?wikia?$/, '').replace(/^the/, '');
  return (!hub || ENT_HUBS.has(hub)) && prefixes.some((p) => bare.startsWith(p) && SUFFIXES.has(bare.slice(p.length)));
}

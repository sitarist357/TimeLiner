// Usage: tsx scripts/build/apply-community.ts [universe…]
// Writes data/<universe>/community.json from data/sources/community/community.json (scripts/fetch/community.ts).
// from the checked web research in data/sources/community/research-checked.json (scripts/fetch/community-research.ts),
// and from the second pass in data/sources/community/extra.json (scripts/fetch/community-extra.ts).
// Kept, at most a few of each kind so the list stays useful:
//  - Discord: live invites only (not expired, server found), with at least MIN_MEMBERS members. Official: verified by
//    Discord, or linked from an official franchise page. Others: servers a fan wiki links on its Discord page or its
//    main page (shown as "Linked from <wiki>"). Official first, then largest.
//  - Reddit: the main subreddits found by the research first (in its order), then Wikidata subreddit statements,
//    minus those Wikidata marks with a characteristic (parody / circlejerk) or a language other than English, largest
//    first. Each must pass the Arctic Shift archive check (exists, public or restricted, not NSFW or quarantined,
//    at least MIN_MEMBERS subscribers).
//  - Forums: from the research when the site answered; Stack Exchange tags with at least MIN_QUESTIONS questions;
//    Steam community hubs of the most reviewed games.
//  - Wikis: English Fandom, wiki.gg and Miraheze wikis that answered their API, with at least MIN_ARTICLES articles.
//    Franchise-wide first, then by article count.
// A universe with nothing left gets no file (the app then shows no Community button).
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { CommunityFile, type CommunityLink } from '../../src/domain/schema.ts';
import type { Entry } from '../fetch/community.ts';
import type { Checked } from '../fetch/community-research.ts';
import type { Extra, ExtraEntry } from '../fetch/community-extra.ts';

const MIN_ARTICLES = 100;
const MIN_MEMBERS = 100, MIN_QUESTIONS = 10, MAX = { discord: 3, reddit: 4, wiki: 3, se: 2, steam: 2 };
const ENGLISH = 'Q1860';
const RESEARCH_DATE = '2026-12-04';
const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const cache: Record<string, Entry> = read('data/sources/community/community.json').universes;
const researchFile = 'data/sources/community/research-checked.json';
const research: Record<string, Checked> = existsSync(researchFile) ? read(researchFile).universes : {};
const extraFile = 'data/sources/community/extra.json';
const extra: Extra = existsSync(extraFile) ? read(extraFile) : { checked_at: '', subreddits: {}, universes: {} };
const decode = (s: string) => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');
const host = (u: string) => new URL(u).hostname.replace(/^www\./, '');
const universes = read('data/universes.json') as { id: string; name: string; short_name: string; data_dir: string }[];
const GENERIC = new Set(['wiki', 'wikis', 'fandom', 'official', 'discord', 'server', 'community', 'universe', 'the', 'chat', 'fans', 'central', 'series', 'franchise', 'hub', 'world']);
const PLATFORM = new Set(['wiki', 'wikis', 'fandom', 'official', 'discord', 'server', 'community', 'chat', 'fans', 'central', 'hub']);
const only = process.argv.slice(2);
const wd = (q: string) => `https://www.wikidata.org/wiki/${q}`;

let written = 0, removed = 0;
for (const u of universes) {
  if (only.length && !only.includes(u.id)) continue;
  const e: Entry = cache[u.id] ?? { fetched_at: '', groups: [], subreddits: [], wikis: [], invites: [] };
  const r: Checked = research[u.id] ?? { subreddits: [], invites: [], forums: [] };
  if (!cache[u.id] && !research[u.id]) continue;
  const titles = read(`data/${u.data_dir}/titles.json`) as { title: string; units: unknown[]; external_ids: { wikidata: string | null } }[];
  const weight = new Map<string, number>();
  for (const t of titles) if (t.external_ids.wikidata) weight.set(t.external_ids.wikidata, (weight.get(t.external_ids.wikidata) ?? 0) + t.units.length);
  const titleName = new Map(titles.filter((t) => t.external_ids.wikidata).map((t) => [t.external_ids.wikidata!, t.title]));
  const group = new Map(e.groups.map((g) => [g.qid, g]));
  // What a link covers, when narrower than the universe: the title's name, or the franchise / series label.
  const aboutOf = (q: string, fallback = '') => {
    const name = [titleName.get(q), group.get(q)?.label, fallback].find((x) => x && !/^Q\d+$/.test(x)) ?? ''; // never a bare Wikidata id
    return name && name.toLowerCase() !== u.name.toLowerCase() ? name : '';
  };
  const reach = (q: string) => group.get(q)?.shared_by ?? weight.get(q) ?? 0;
  // Relevance by name: a significant word (4+ letters, not a generic one) or the acronym of a name ("MCU", "FGO").
  const keys = (name: string) => {
    const words = name.toLowerCase().normalize('NFKD').split(/[^a-z0-9]+/).filter(Boolean);
    const sig = words.filter((w) => w.length >= 4 && !GENERIC.has(w));
    const small = ['of', 'the', 'and', 'a'];
    // without generic words, and without platform words only: "Marvel Cinematic Universe Wiki" gives "mc" and "mcu"
    const acros = [words.filter((w) => !GENERIC.has(w) && !small.includes(w)), words.filter((w) => !PLATFORM.has(w) && !small.includes(w))]
      .map((ws) => ws.map((w) => w[0]).join('')).filter((x) => x.length >= 2);
    return { sig, acros };
  };
  const compact = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]/g, '');
  // a significant word anywhere in the label ("starwarsfans"); an acronym only as a whole word ("MCU Hub", not "transfoRMation")
  const related = (label: string, ...names: string[]) => {
    const words = label.toLowerCase().normalize('NFKD').split(/[^a-z0-9]+/);
    return names.map(keys).some(({ sig, acros }) => sig.some((k) => compact(label).includes(k)) || acros.some((x) => words.includes(x)));
  };
  const uniKeys = [u.name, u.short_name];
  const out: CommunityLink[] = [];

  // Discord
  const wikiOf = (page: string) => e.wikis.find((w) => w.ok && page.startsWith(w.url.replace(/\/$/, '')));
  const seenGuild = new Set<string>();
  type Cand = { code: string; name: string; members: number | null; official: boolean | null; run_by: string; about: string; source: string; checked: string };
  const cands: Cand[] = [];
  for (const i of r.invites.filter((x) => x.ok)) {
    const official = i.verified || i.claimed_official;
    cands.push({ code: i.code, name: i.name!, members: i.members, official: official ? true : null,
      run_by: i.verified ? 'Official server (verified by Discord)' : i.claimed_official ? `Official server (linked from ${host(i.evidence)})` : '', about: '', source: i.evidence, checked: i.checked });
  }
  for (const i of e.invites.filter((x) => x.ok)) {
    const wiki = i.via === 'wiki' ? wikiOf(i.found_on) : undefined;
    // A wiki's Discord page can also list clans, role-play and partner servers; keep only a server named for the
    // universe or the wiki. Same for Wikidata invites (e.g. a streaming service's general server on an anime item).
    if (!related(i.name!, ...uniKeys, ...(wiki ? [wiki.name!] : []))) continue;
    const about = wiki && !related(wiki.name!, ...uniKeys) ? aboutOf(wiki.item) : '';
    cands.push({ code: i.code, name: i.name!, members: i.members, official: i.verified ? true : null,
      run_by: i.verified ? 'Official server (verified by Discord)' : wiki ? `Linked from ${wiki.name}` : '', about, source: i.found_on, checked: i.checked });
  }
  cands.sort((a, b) => Number(b.official === true) - Number(a.official === true) || (b.members ?? 0) - (a.members ?? 0));
  for (const i of cands) {
    if ((i.members ?? 0) < MIN_MEMBERS || seenGuild.has(i.name.toLowerCase()) || out.filter((x) => x.kind === 'discord').length >= MAX.discord) continue;
    seenGuild.add(i.name.toLowerCase());
    out.push({ kind: 'discord', label: i.name, url: `https://discord.gg/${i.code}`, official: i.official, run_by: i.run_by, about: i.about,
      members: i.members, articles: null, questions: null, source: i.source, checked: i.checked });
  }

  // Reddit: every subreddit checked in the Arctic Shift archive (scripts/fetch/community-extra.ts). Dropped: unknown to
  // the archive, private / banned, quarantined, NSFW, or under MIN_MEMBERS subscribers. Not reached (archive error): kept unchecked.
  const seenSub = new Set<string>();
  const subOk = (name: string) => {
    const c = extra.subreddits[name.toLowerCase()];
    if (!c || c.found === null) return { ok: true, c: undefined };
    return { ok: !!c.found && ['public', 'restricted'].includes(c.type ?? '') && !c.nsfw && !c.quarantine && (c.subscribers ?? 0) >= MIN_MEMBERS, c };
  };
  const pushSub = (name: string, about: string, source: string, checked: string) => {
    const { ok, c } = subOk(name);
    if (!ok) return;
    const shown = c?.display_name ?? name;
    out.push({ kind: 'reddit', label: `r/${shown}`, url: `https://www.reddit.com/r/${shown}/`, official: null, run_by: '', about,
      members: c?.subscribers ?? null, articles: null, questions: null, source, checked: c?.seen ?? checked });
  };
  const redditFull = () => out.filter((x) => x.kind === 'reddit').length >= MAX.reddit;
  for (const s of r.subreddits) { // the research's main subreddits first, in its order
    const k = s.name.toLowerCase();
    if (seenSub.has(k) || redditFull()) continue;
    seenSub.add(k);
    pushSub(s.name, s.about && s.about.toLowerCase() !== u.name.toLowerCase() ? s.about : '', s.evidence, RESEARCH_DATE);
  }
  const subsOf = (name: string) => extra.subreddits[name.toLowerCase()]?.subscribers ?? -1;
  const subs = e.subreddits.filter((s) => !s.characteristic && (!s.language || s.language === ENGLISH))
    .sort((a, b) => subsOf(b.name) - subsOf(a.name) || Number(b.level === 'franchise') - Number(a.level === 'franchise') || reach(b.item) - reach(a.item));
  const subItems = new Set<string>(); // one subreddit per Wikidata item (an item can list an old and a new one)
  for (const s of subs) {
    const k = s.name.toLowerCase();
    if (seenSub.has(k) || subItems.has(s.item) || redditFull() || !subOk(s.name).ok) continue;
    seenSub.add(k); subItems.add(s.item);
    pushSub(s.name, aboutOf(s.item, s.item_label), wd(s.item), e.fetched_at);
  }

  // Fan wikis: Fandom (community.ts), wiki.gg and Miraheze (community-extra.ts)
  const x: ExtraEntry = extra.universes[u.id] ?? { wikis: [], se: [], steam: [] };
  const allWikis = [
    ...e.wikis.map((w) => ({ ...w, farm: 'Fandom', checked: e.fetched_at })),
    // an article id can sit on a general wiki (e.g. a wiki about a theme, with one page on the title): keep only a wiki named for the universe or the title
    ...x.wikis.filter((w) => w.name && related(w.name, ...uniKeys, titleName.get(w.item) ?? group.get(w.item)?.label ?? ''))
      .map((w) => ({ ...w, farm: w.via === 'wiki.gg' ? 'wiki.gg' : 'Miraheze', checked: extra.checked_at })),
  ];
  const wikis = allWikis.filter((w) => w.ok && w.lang === 'en' && (w.articles ?? 0) >= MIN_ARTICLES)
    .sort((a, b) => Number(b.level === 'franchise') - Number(a.level === 'franchise') || (b.articles ?? 0) - (a.articles ?? 0));
  const wikiNames = new Set<string>(); // two wikis can share a name (an old and a new one, or a Fandom wiki and its wiki.gg move); keep the larger
  for (const w of wikis.filter((y) => !wikiNames.has(y.name!.toLowerCase()) && wikiNames.add(y.name!.toLowerCase())).slice(0, MAX.wiki)) {
    out.push({ kind: 'wiki', label: w.name!, url: w.url, official: w.farm === 'Fandom' ? false : null, run_by: `Fans (${w.farm})`,
      about: related(w.name!, ...uniKeys) ? '' : aboutOf(w.item), members: null, articles: w.articles, questions: null, source: wd(w.item), checked: w.checked });
  }

  // Forums: the research's forums, Stack Exchange tags (Q&A), Steam community hubs (games)
  for (const fo of r.forums.slice(0, 2)) out.push({ kind: 'forum', label: fo.label, url: fo.url, official: null, run_by: '', about: '', members: null, articles: null, questions: null, source: fo.evidence, checked: fo.checked });
  const se = x.se.filter((t) => t.site !== 'stackoverflow' && (t.questions ?? 0) >= MIN_QUESTIONS) // Stack Overflow tags are about programming (e.g. game add-ons), not the story
    .sort((a, b) => Number(b.level === 'franchise') - Number(a.level === 'franchise') || (b.questions ?? 0) - (a.questions ?? 0));
  for (const t of se.slice(0, MAX.se)) {
    out.push({ kind: 'forum', label: `${decode(t.site_name ?? t.site)}: [${t.tag}]`, url: t.url, official: false, run_by: 'Q&A site (Stack Exchange)',
      about: aboutOf(t.item), members: null, articles: null, questions: t.questions, source: wd(t.item), checked: extra.checked_at });
  }
  const steam = x.steam.filter((s) => s.ok && s.type === 'game').sort((a, b) => (b.recommendations ?? 0) - (a.recommendations ?? 0));
  for (const s of steam.slice(0, MAX.steam)) {
    out.push({ kind: 'forum', label: `${s.name!.replace(/[™®©]/g, '').replace(/\s+/g, ' ').trim()} discussions`, url: `https://steamcommunity.com/app/${s.appid}/discussions/`, official: null, run_by: 'Steam community hub',
      about: '', members: null, articles: null, questions: null, source: wd(s.item), checked: extra.checked_at });
  }

  const file = `data/${u.data_dir}/community.json`;
  if (!out.length) { if (existsSync(file)) { rmSync(file); removed++; } continue; }
  writeFileSync(file, JSON.stringify(CommunityFile.parse(out), null, 2) + '\n', 'utf8');
  written++;
}
console.log(`community.json written for ${written} universes${removed ? `, removed for ${removed}` : ''}`);

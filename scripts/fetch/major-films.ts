// Usage: tsx scripts/fetch/major-films.ts
// "Major films" for the Directors & producers and Actors views (R-118): a film qualifies when its box office, adjusted
// for inflation to the latest full year, is at least US$50 million or ₹50 crore, or when it is a record breaker
// (record breakers qualify at any amount). Sources:
//   - Wikidata box office (P2142) in US dollars, with the publication year (P577);
//   - Wikipedia's highest-grossing lists for Indian films (gross in crore; Wikidata has box office for only a few
//     dozen Indian films);
//   - record sections of those lists and of "List of highest-grossing films": the timeline of all-time record
//     holders, the top film of each year, box office milestones, highest footfalls, and the inflation-adjusted lists.
// Inflation: data/registry/inflation.json (US CPI-U from BLS; India CPI from the World Bank, from 1960).
// Writes data/registry/major-films.json (shipped: shown in the views) and data/sources/wikidata/major-films-people.json
// (directors and the main cast of each film: the first 10 Wikidata cast statements plus the people linked from the
// Wikipedia infobox "Starring" list, D-113; read by the people fetchers).
import { readFile, writeFile } from 'node:fs/promises';
import { USER_AGENT, getJson, politePause } from './http.ts';
import { rowCrore, rowFilm } from './creator-extra.ts';
import type { InflationFile } from './inflation.ts';

export const MIN_USD_ADJUSTED = 50_000_000;
export const MIN_CRORE_ADJUSTED = 50;
export const TOP_BILLED = 10;
export const MAJOR_FILMS = 'data/registry/major-films.json';
export const MAJOR_PEOPLE = 'data/sources/wikidata/major-films-people.json';
const USD = 'Q4917';

export const WORLD_PAGE = 'List of highest-grossing films';
export const INDIAN_PAGES = [
  'List of highest-grossing Indian films', 'List of highest-grossing films in India', '100 Crore Club',
  'List of highest-grossing Hindi films', 'List of highest-grossing Telugu films', 'List of highest-grossing Tamil films',
  'List of highest-grossing Malayalam films', 'List of highest-grossing Kannada films', 'List of highest-grossing Marathi films',
  'List of highest-grossing Bengali films', 'List of highest-grossing Punjabi films',
];

export type SectionKind = 'timeline' | 'by-year' | 'milestone' | 'footfall' | 'adjusted' | 'gross' | 'skip';
/** What a section of a box office list is: a record list, a plain gross ranking, or something to ignore
 *  (per-market, opening-day / weekend / week / month, franchises, notes). */
export function sectionKind(name: string): SectionKind {
  const n = name.toLowerCase();
  if (/timeline/.test(n)) return 'timeline';
  if (/adjusted for inflation/.test(n)) return 'adjusted';
  if (/footfall/.test(n)) return 'footfall';
  if (/milestone/.test(n)) return 'milestone';
  if (/by year/.test(n)) return 'by-year';
  if (/opening|by month|by market|single-day|overseas|by country|franchise|director|see also|notes|references|sources|bibliography|external|key|overview|by language/.test(n)) return 'skip';
  if (/^(india|andhra|karnataka|tamil nadu|kerala|north america|australia|rest of india|international|canada|united kingdom|worldwide|domestic)/.test(n)) return 'skip';
  return 'gross';
}

/** Short description of a record for the UI. `scope` is "worldwide", "Indian", "Telugu"… */
export function recordText(kind: SectionKind, scope: string, year: number | null): string {
  switch (kind) {
    case 'timeline': return `Highest-grossing film of all time (${scope}), record set${year ? ` in ${year}` : ''}`;
    // the year is filled in from the film's release year when the file is written (table rows can carry re-release years)
    case 'by-year': return `Highest-grossing ${scope === 'worldwide' ? '' : `${scope} `}film of {year}${scope === 'worldwide' ? ' worldwide' : ''}`;
    case 'milestone': return `${scope} box office milestone`;
    case 'footfall': return `Most tickets sold (${scope})`;
    case 'adjusted': return `All-time top grosser adjusted for inflation (${scope})`;
    default: return '';
  }
}

/** First plausible release year in a table row (1900–2099), ignoring references and footnotes. */
export function rowYear(row: string): number | null {
  const text = row.replace(/<ref[^>]*\/>/g, '').replace(/<ref[\s\S]*?<\/ref>/g, '').replace(/\{\{\s*efn[\s\S]*?\}\}/gi, '').replace(/\[\[[^\]]*\]\]/g, (m) => m.replace(/\d/g, ''));
  const m = /(?:^|[^\d])((?:19|20)\d\d)(?:[^\d]|$)/.exec(text);
  return m ? Number(m[1]) : null;
}

const scopeOf = (page: string) => page === WORLD_PAGE ? 'worldwide' : page === 'List of highest-grossing films in India' || page === 'List of highest-grossing Indian films' || page === '100 Crore Club' ? 'Indian'
  : page.replace('List of highest-grossing ', '').replace(' films', '');

/** Linked article titles in an infobox's "starring" parameter: the main cast as Wikipedia lists it (D-113). */
export function starringLinks(wikitext: string): string[] {
  const m = /\|\s*starring\s*=([\s\S]*?)(?=\n\s*\|\s*[a-z_ ]+=|\n\}\})/i.exec(wikitext);
  if (!m) return [];
  const v = m[1]!.replace(/<!--[\s\S]*?-->/g, '').replace(/<ref[^>]*\/>/g, '').replace(/<ref[\s\S]*?<\/ref>/g, '');
  const out: string[] = [];
  for (const x of v.matchAll(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]/g)) {
    const t = x[1]!.trim().replace(/_/g, ' ');
    if (!t || /^(file|image|category|wikt|wiktionary):/i.test(t)) continue;
    const title = t.charAt(0).toUpperCase() + t.slice(1);
    if (!out.includes(title)) out.push(title);
  }
  return out;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
async function sparql(query: string): Promise<any[]> {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch('https://query.wikidata.org/sparql', {
      method: 'POST',
      headers: { 'User-Agent': USER_AGENT, Accept: 'application/sparql-results+json', 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `query=${encodeURIComponent(query)}`,
    });
    if (res.ok) return ((await res.json()) as any).results.bindings;
    if (attempt >= 4 || (res.status < 500 && res.status !== 429)) throw new Error(`SPARQL -> ${res.status} ${res.statusText}`);
    await politePause(5000 * 2 ** attempt);
  }
}

export interface MajorFilm {
  qid: string; title: string; year: number | null; enwiki: string | null;
  usd: { gross: number; adjusted: number | null } | null;
  inr: { crore: number; adjusted: number | null } | null;
  records: string[];
}
export interface MajorFilmsFile { fetched: string; base_year: { usd: number; inr: number }; min: { usd: number; crore: number }; pages: Record<string, number>; films: MajorFilm[] }

/** Amount in base-year money. Null when the year is unknown or before the index starts (e.g. Indian films before
 *  1960); a year after the base year is already in current money. */
export function adjust(amount: number, year: number | null, cpi: Record<string, number>, base: number): number | null {
  if (year === null) return null;
  if (year > base) return amount;
  const y = cpi[String(year)];
  if (y === undefined || cpi[String(base)] === undefined) return null;
  return amount * (cpi[String(base)]! / y);
}

async function main() {
  const infl = JSON.parse(await readFile('data/registry/inflation.json', 'utf8')) as InflationFile;
  const baseUsd = Math.max(...Object.keys(infl.usd.years).map(Number));
  const baseInr = Math.max(...Object.keys(infl.inr.years).map(Number));

  // 1. Wikidata: every film with a box office in US dollars
  const byQid = new Map<string, { qid: string; usd: number | null; year: number | null; records: Set<string>; inr: { crore: number; year: number | null } | null; enwiki: string | null }>();
  for (const b of await sparql(`SELECT ?f (MAX(?a) AS ?gross) (MIN(YEAR(?d)) AS ?y) WHERE { ?f p:P2142/psv:P2142 [ wikibase:quantityAmount ?a ; wikibase:quantityUnit wd:${USD} ] . OPTIONAL { ?f wdt:P577 ?d } } GROUP BY ?f`)) {
    const qid = String(b.f.value).split('/').pop()!;
    byQid.set(qid, { qid, usd: Number(b.gross.value), year: b.y ? Number(b.y.value) : null, records: new Set(), inr: null, enwiki: null });
  }
  console.log(`Wikidata films with a US-dollar box office: ${byQid.size}`);

  // 2. Wikipedia lists: Indian grosses and record breakers, keyed by enwiki title for now
  const pages: Record<string, number> = {};
  const byTitle = new Map<string, { records: Set<string>; crore: number; year: number | null }>();
  for (const page of [WORLD_PAGE, ...INDIAN_PAGES]) {
    const meta: any = await getJson(`https://en.wikipedia.org/w/api.php?${new URLSearchParams({ action: 'parse', page, prop: 'sections|revid', format: 'json', redirects: '1', formatversion: '2' })}`);
    if (!meta.parse) { console.warn(`  missing page: ${page}`); continue; }
    pages[meta.parse.title] = meta.parse.revid;
    const scope = scopeOf(page);
    const sections: { index: string; line: string }[] = meta.parse.sections;
    // the lead table (before the first heading) of the Bengali / Punjabi lists is the gross ranking too
    for (const s of [{ index: '0', line: 'Highest-grossing films' }, ...sections]) {
      const kind = sectionKind(s.line);
      if (kind === 'skip' || (kind === 'gross' && page === WORLD_PAGE)) continue; // the worldwide ranking is in Wikidata
      const j: any = await getJson(`https://en.wikipedia.org/w/api.php?${new URLSearchParams({ action: 'parse', page: meta.parse.title, section: s.index, prop: 'wikitext', format: 'json', formatversion: '2' })}`);
      const text = String(j.parse?.wikitext ?? '');
      for (const table of text.split(/\n\{\|/).slice(1)) {
        for (const row of table.split(/\n\|-/)) {
          const film = rowFilm(row);
          if (!film) continue;
          const year = rowYear(row);
          const e = byTitle.get(film) ?? { records: new Set<string>(), crore: 0, year: null };
          // any Indian table row with a gross in rupees gives the film's gross (record tables too, e.g. Sholay by year)
          if (page !== WORLD_PAGE) { const c = rowCrore(row); if (c > e.crore) { e.crore = c; e.year = year ?? e.year; } }
          if (kind !== 'gross') e.records.add(recordText(kind, scope, year));
          byTitle.set(film, e);
        }
      }
      await politePause(400);
    }
  }
  console.log(`films on the Wikipedia lists: ${byTitle.size}`);

  // 3. Resolve the Wikipedia titles to Wikidata
  const titles = [...byTitle.keys()];
  for (let i = 0; i < titles.length; i += 50) {
    const chunk = titles.slice(i, i + 50);
    const j: any = await getJson(`https://www.wikidata.org/w/api.php?${new URLSearchParams({ action: 'wbgetentities', sites: 'enwiki', titles: chunk.join('|'), props: 'sitelinks|claims', sitefilter: 'enwiki', redirects: 'yes', format: 'json' })}`);
    const norm = new Map<string, string>((j.normalized ?? []).map((n: any) => [n.to, n.from]));
    const redir = new Map<string, string>((j.redirects ?? []).map((n: any) => [n.to, n.from]));
    for (const e of Object.values<any>(j.entities ?? {})) {
      const t = e.sitelinks?.enwiki?.title;
      if (!t || !e.id) continue;
      const src = byTitle.get(t) ?? byTitle.get(redir.get(t) ?? '') ?? byTitle.get(norm.get(redir.get(t) ?? t) ?? '');
      if (!src) continue;
      const year = (e.claims?.P577 ?? []).map((c: any) => Number(String(c.mainsnak?.datavalue?.value?.time ?? '').slice(1, 5))).filter((y: number) => y > 1800).sort()[0] ?? null;
      const x = byQid.get(e.id) ?? { qid: e.id, usd: null, year, records: new Set<string>(), inr: null, enwiki: t };
      x.enwiki = t; x.year ??= year;
      for (const r of src.records) x.records.add(r);
      if (src.crore > 0) x.inr = { crore: src.crore, year: src.year ?? x.year };
      byQid.set(e.id, x);
    }
    await politePause(600);
  }

  // 4. Qualify
  const qualifying = [...byQid.values()].filter((x) => {
    const au = x.usd !== null ? adjust(x.usd, x.year, infl.usd.years, baseUsd) : null;
    const ai = x.inr ? adjust(x.inr.crore, x.inr.year ?? x.year, infl.inr.years, baseInr) : null;
    return x.records.size > 0 || (au ?? (x.usd ?? 0)) >= MIN_USD_ADJUSTED || (ai ?? 0) >= MIN_CRORE_ADJUSTED;
  });
  console.log(`major films: ${qualifying.length} (records: ${qualifying.filter((x) => x.records.size).length})`);

  // 5. Titles, enwiki, directors and top-billed cast for the qualifying films
  const people: Record<string, { directors: string[]; cast: string[] }> = {};
  const labels = new Map<string, string>();
  const fullCast = new Map<string, Set<string>>(); // every Wikidata cast member, for the Starring check below
  const ids = qualifying.map((x) => x.qid);
  for (let i = 0; i < ids.length; i += 50) {
    const j: any = await getJson(`https://www.wikidata.org/w/api.php?${new URLSearchParams({ action: 'wbgetentities', ids: ids.slice(i, i + 50).join('|'), props: 'labels|sitelinks|claims', languages: 'en', languagefallback: '1', sitefilter: 'enwiki', format: 'json' })}`);
    for (const e of Object.values<any>(j.entities ?? {})) {
      if (e.labels?.en?.value) labels.set(e.id, e.labels.en.value);
      const x = byQid.get(e.id)!;
      x.enwiki ??= e.sitelinks?.enwiki?.title ?? null;
      const ok = (c: any) => c.rank !== 'deprecated' && c.mainsnak?.datavalue?.value?.id;
      fullCast.set(e.id, new Set((e.claims?.P161 ?? []).filter(ok).map((c: any) => c.mainsnak.datavalue.value.id)));
      people[e.id] = {
        directors: (e.claims?.P57 ?? []).filter(ok).map((c: any) => c.mainsnak.datavalue.value.id),
        cast: [...new Set<string>((e.claims?.P161 ?? []).filter(ok).map((c: any) => c.mainsnak.datavalue.value.id))].slice(0, TOP_BILLED),
      };
    }
    await politePause(700);
  }

  // 6. The main cast as Wikipedia lists it (infobox "Starring"), added to the top 10 (D-113). Linked names only; each
  //    must be a cast member on Wikidata or a human there (so links to characters or "ensemble cast" are dropped).
  const starringOf = new Map<string, string[]>(); // film qid → linked titles
  const withWiki = qualifying.filter((x) => x.enwiki);
  for (let i = 0; i < withWiki.length; i += 20) {
    const chunk = withWiki.slice(i, i + 20);
    const j: any = await getJson(`https://en.wikipedia.org/w/api.php?${new URLSearchParams({ action: 'query', prop: 'revisions', rvprop: 'content', rvslots: 'main', titles: chunk.map((x) => x.enwiki!).join('|'), redirects: '1', format: 'json', formatversion: '2' })}`);
    const back = new Map<string, string>();
    for (const n of [...(j.query?.normalized ?? []), ...(j.query?.redirects ?? [])]) back.set(n.to, back.get(n.from) ?? n.from);
    for (const p of j.query?.pages ?? []) {
      const text = String(p.revisions?.[0]?.slots?.main?.content ?? '').slice(0, 30000);
      const film = chunk.find((x) => x.enwiki === p.title || x.enwiki === back.get(p.title));
      if (film) starringOf.set(film.qid, starringLinks(text));
    }
    if (i % 500 === 0) console.log(`  starring: ${i}/${withWiki.length}`);
    if (j.continue) console.warn(`  starring: batch at ${i} was cut short`);
    await politePause(500);
  }
  const linkTitles = [...new Set([...starringOf.values()].flat())];
  const qidOfTitle = new Map<string, string>();
  for (let i = 0; i < linkTitles.length; i += 50) {
    const chunk = linkTitles.slice(i, i + 50);
    const j: any = await getJson(`https://en.wikipedia.org/w/api.php?${new URLSearchParams({ action: 'query', prop: 'pageprops', ppprop: 'wikibase_item', titles: chunk.join('|'), redirects: '1', format: 'json', formatversion: '2' })}`);
    const fwd = new Map<string, string>();
    for (const n of [...(j.query?.normalized ?? []), ...(j.query?.redirects ?? [])]) fwd.set(n.from, n.to);
    const resolve = (t: string) => { let x = t; for (let k = 0; k < 3 && fwd.has(x); k++) x = fwd.get(x)!; return x; };
    const qByPage = new Map<string, string>();
    for (const p of j.query?.pages ?? []) if (p.pageprops?.wikibase_item) qByPage.set(p.title, p.pageprops.wikibase_item);
    for (const t of chunk) { const q = qByPage.get(resolve(t)); if (q) qidOfTitle.set(t, q); }
    await politePause(400);
  }
  // people linked from Starring who are not in the film's Wikidata cast: keep only humans
  const unsure = new Set<string>();
  for (const [film, ts] of starringOf) for (const t of ts) { const q = qidOfTitle.get(t); if (q && !fullCast.get(film)?.has(q)) unsure.add(q); }
  const humans = new Set<string>();
  const unsureList = [...unsure];
  for (let i = 0; i < unsureList.length; i += 200) {
    for (const b of await sparql(`SELECT ?x WHERE { VALUES ?x { ${unsureList.slice(i, i + 200).map((q) => `wd:${q}`).join(' ')} } ?x wdt:P31 wd:Q5 }`)) humans.add(String(b.x.value).split('/').pop()!);
    await politePause(1000);
  }
  let added = 0;
  for (const [film, ts] of starringOf) {
    const p = people[film];
    if (!p) continue;
    for (const t of ts) {
      const q = qidOfTitle.get(t);
      if (q && !p.cast.includes(q) && (fullCast.get(film)?.has(q) || humans.has(q))) { p.cast.push(q); added++; }
    }
  }
  console.log(`starring: ${starringOf.size} infoboxes read; ${added} cast added beyond the top ${TOP_BILLED}`);

  const films: MajorFilm[] = qualifying.map((x) => ({
    qid: x.qid, title: labels.get(x.qid) ?? x.enwiki ?? x.qid, year: x.year, enwiki: x.enwiki,
    usd: x.usd !== null ? { gross: Math.round(x.usd), adjusted: (() => { const a = adjust(x.usd!, x.year, infl.usd.years, baseUsd); return a === null ? null : Math.round(a); })() } : null,
    inr: x.inr ? { crore: Math.round(x.inr.crore * 100) / 100, adjusted: (() => { const a = adjust(x.inr!.crore, x.inr!.year ?? x.year, infl.inr.years, baseInr); return a === null ? null : Math.round(a * 100) / 100; })() } : null,
    records: [...new Set([...x.records].map((r) => r.replace('{year}', x.year ? String(x.year) : 'its year')))].sort(),
  })).filter((f) => !/^Q\d+$/.test(f.title)).sort((a, b) => (a.year ?? 9999) - (b.year ?? 9999) || a.title.localeCompare(b.title));
  const out: MajorFilmsFile = { fetched: new Date().toISOString().slice(0, 10), base_year: { usd: baseUsd, inr: baseInr }, min: { usd: MIN_USD_ADJUSTED, crore: MIN_CRORE_ADJUSTED }, pages, films };
  await writeFile(MAJOR_FILMS, JSON.stringify(out) + '\n');
  await writeFile(MAJOR_PEOPLE, JSON.stringify(people) + '\n');
  const dirs = new Set(Object.values(people).flatMap((p) => p.directors));
  const cast = new Set(Object.values(people).flatMap((p) => p.cast));
  console.log(`written: ${films.length} films; directors ${dirs.size}; top-${TOP_BILLED} actors ${cast.size}`);
}
if (process.argv[1]?.replace(/\\/g, '/').endsWith('scripts/fetch/major-films.ts')) main().catch((e) => { console.error(e); process.exit(1); });

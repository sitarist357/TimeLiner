// Major directors for the Directors & producers view (D-111, R-118), beyond the people credited in TimeLiner:
//   - nominated for or awarded the Academy Award for Best Director (Wikidata);
//   - directed a major film (scripts/fetch/major-films.ts: US$50 million or ₹50 crore adjusted for inflation, or a
//     record breaker).
// Writes the people and the reason each is listed to data/sources/wikidata/creator-extra.json, which
// scripts/fetch/creator-works.ts reads. Also holds the parsers for Wikipedia's Indian box office tables.
import { writeFile } from 'node:fs/promises';
import { readFile } from 'node:fs/promises';
import { USER_AGENT, getJson, politePause } from './http.ts';
import type { MajorFilmsFile } from './major-films.ts';

export const EXTRA_CACHE = 'data/sources/wikidata/creator-extra.json';
const BEST_DIRECTOR = 'Q103360';

export interface ExtraPerson { qid: string; name: string; reasons: string[] }
export interface ExtraCache { fetched: string; people: ExtraPerson[] }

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
const qidOf = (v: string) => v.replace('http://www.wikidata.org/entity/', '');

/** Largest amount in crore in one table row of a highest-grossing list ({{INR|1,810.6 crore}}, {{INRConvert|107|c}},
 *  ₹250 crore, {{INR}}708.50{{nbsp}}crore, {{INR|625.28}} crore; lakh and billion are converted). For a range
 *  ("₹614–702 crore") the lower figure counts, so a film qualifies only if every source puts it over the bar.
 *  References and footnotes are ignored; other currencies (Bangladeshi taka, Pakistani rupee) never match. */
export function rowCrore(row: string): number {
  const text = row.replace(/<ref[^>]*\/>/g, '').replace(/<ref[\s\S]*?<\/ref>/g, '').replace(/\{\{\s*efn[\s\S]*?\}\}/gi, '')
    .replace(/\{\{\s*(?:ndash|snd|spaced ndash)\s*\}\}/gi, '–').replace(/\{\{\s*nbsp\s*\}\}|&nbsp;/gi, ' ')
    .replace(/\{\{\s*INR\s*\}\}/gi, '₹').replace(/\{\{\s*INR\s*\|\s*([^{}|]*?)\s*\}\}/gi, '₹$1');
  let best = 0;
  const num = (s: string) => Number(s.replace(/,/g, ''));
  const unit = (u: string) => (/^(c|cr|crore)$/i.test(u) ? 1 : /^(l|lakh)$/i.test(u) ? 0.01 : /^(b|billion)$/i.test(u) ? 100 : /^(m|million)$/i.test(u) ? 0.1 : NaN);
  const keep = (v: number) => { if (Number.isFinite(v) && v > best) best = v; };
  for (const m of text.matchAll(/\{\{\s*INRConvert\s*\|\s*([\d.,]+)\s*\|\s*([a-z]+)/gi)) keep(num(m[1]!) * unit(m[2]!));
  for (const m of text.matchAll(/₹\s*([\d.,]+)(?:\s*[–-]\s*[\d.,]+)?\s*(crore|cr|lakh|billion)\b/gi)) keep(num(m[1]!) * unit(m[2]!));
  return best;
}

/** The film linked in a table row: the first italic wikilink (''[[Title]]'' or ''[[Title|Shown]]''). */
export function rowFilm(row: string): string | null {
  const m = /''\s*\[\[([^\]|#]+)(?:\|[^\]]*)?\]\]\s*''/.exec(row);
  return m ? m[1]!.trim().replace(/_/g, ' ') : null;
}

async function labels(qids: string[]): Promise<Map<string, string>> {
  const out = new Map<string, string>();
  for (let i = 0; i < qids.length; i += 50) {
    const j: any = await getJson(`https://www.wikidata.org/w/api.php?${new URLSearchParams({ action: 'wbgetentities', ids: qids.slice(i, i + 50).join('|'), props: 'labels', languages: 'en', languagefallback: '1', format: 'json' })}`);
    for (const [id, e] of Object.entries<any>(j.entities ?? {})) if (e.labels?.en?.value) out.set(id, e.labels.en.value);
    await politePause(700);
  }
  return out;
}

export async function fetchExtra(): Promise<ExtraCache> {
  const found = new Map<string, ExtraPerson>();
  const add = (qid: string, name: string | null, reason: string) => {
    const p = found.get(qid) ?? { qid, name: name ?? '', reasons: [] };
    if (!p.name && name) p.name = name;
    if (!p.reasons.includes(reason) && p.reasons.length < 3) p.reasons.push(reason);
    found.set(qid, p);
  };
  for (const b of await sparql(`SELECT DISTINCT ?p ?pLabel WHERE { { ?p wdt:P166 wd:${BEST_DIRECTOR} } UNION { ?p wdt:P1411 wd:${BEST_DIRECTOR} } ?p wdt:P31 wd:Q5 . SERVICE wikibase:label { bd:serviceParam wikibase:language "en". } }`)) {
    add(qidOf(b.p.value), b.pLabel?.value ?? null, 'Academy Award for Best Director (nominated or won)');
  }
  // directors of major films (major-films.ts must have run first)
  const films = JSON.parse(await readFile('data/registry/major-films.json', 'utf8')) as MajorFilmsFile;
  const people = JSON.parse(await readFile('data/sources/wikidata/major-films-people.json', 'utf8')) as Record<string, { directors: string[] }>;
  for (const f of films.films) for (const d of people[f.qid]?.directors ?? []) add(d, null, `${f.title}${f.year ? ` (${f.year})` : ''}`);
  const unnamed = [...found.values()].filter((p) => !p.name || /^Q\d+$/.test(p.name)).map((p) => p.qid);
  const names = await labels(unnamed);
  for (const q of unnamed) found.get(q)!.name = names.get(q) ?? '';
  const list = [...found.values()].filter((p) => p.name && !/^Q\d+$/.test(p.name)).sort((a, b) => a.name.localeCompare(b.name));
  return { fetched: new Date().toISOString().slice(0, 10), people: list };
}

if (process.argv[1]?.replace(/\\/g, '/').endsWith('scripts/fetch/creator-extra.ts')) {
  const x = await fetchExtra();
  await writeFile(EXTRA_CACHE, JSON.stringify(x, null, 1) + '\n');
  console.log(`major directors: ${x.people.length}`);
}

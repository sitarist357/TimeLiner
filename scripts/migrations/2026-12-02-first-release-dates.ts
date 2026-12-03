// Films are dated by their first release, in whichever country it came first (user decision D-97, 2026-12-02,
// "for all movies, for all franchises"). Source: the `released` field of each film's English Wikipedia infobox.
// - Only dates whose place is a country (or no place / "worldwide") count. Festival screenings, premieres at a venue
//   or city ("Cannes Film Festival", "Odeon Leicester Square", "London") are not a release in a country and are skipped.
// - Only full dates (day known) are used. Our date is changed only when the infobox gives an EARLIER country date;
//   where ours is earlier than every infobox date (e.g. a sourced single-city release), it is listed, not changed.
// - Applies to single-unit titles of type film / animated-film that have an enwiki id.
// Phase 1 (network, cached): infobox text per page into data/sources/research/first-release-2026-12-02.json.
// Phase 2 (offline, idempotent): apply. Usage: tsx scripts/migrations/2026-12-02-first-release-dates.ts [--refetch] [--dry]
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { getJson, politePause } from '../fetch/http.ts';

const CACHE = 'data/sources/research/first-release-2026-12-02.json';
const REPORT = 'data/sources/research/first-release-report-2026-12-02.json';
const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const write = (f: string, v: unknown) => writeFileSync(f, JSON.stringify(v, null, 2) + '\n');
const dry = process.argv.includes('--dry');
const FILM = new Set(['film', 'animated-film']);

interface Cached { page: string; resolved: string; revid: number | null; released: string | null }
const cache: Record<string, Cached> = existsSync(CACHE) && !process.argv.includes('--refetch') ? read(CACHE) : {};
const universes: { id: string; data_dir: string }[] = read('data/universes.json');
type Unit = { id: string; release: { date: string | null; year?: number | null; note?: string | null } };
type T = { id: string; title: string; type: string; external_ids?: { enwiki?: string | null }; units: Unit[] };
const files = universes.map((u) => `data/${u.data_dir}/titles.json`).filter(existsSync);
const films: { file: string; t: T }[] = files.flatMap((f) => (read(f) as T[]).filter((t) => FILM.has(t.type) && t.units.length === 1 && t.external_ids?.enwiki).map((t) => ({ file: f, t })));

// ---- phase 1: fetch the infobox `released` field (50 pages per request)
const todo = [...new Set(films.map((x) => x.t.external_ids!.enwiki!))].filter((p) => !cache[p]);
for (let i = 0; i < todo.length; i += 50) {
  const batch = todo.slice(i, i + 50);
  const url = 'https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&redirects=1&prop=revisions&rvprop=ids|content&rvslots=main&titles=' + encodeURIComponent(batch.join('|'));
  const r = await getJson<{ query: { pages: { title: string; missing?: boolean; revisions?: { revid: number; slots: { main: { content: string } } }[] }[]; redirects?: { from: string; to: string; tofragment?: string }[]; normalized?: { from: string; to: string }[] } }>(url);
  const alias = new Map<string, string>(); const toSection = new Set<string>();
  for (const n of r.query.normalized ?? []) alias.set(n.from, n.to);
  for (const n of r.query.redirects ?? []) { alias.set(n.from, n.to); if (n.tofragment) toSection.add(n.from); }
  const final = (p: string) => { let x = p; for (let k = 0; k < 4 && alias.has(x); k++) x = alias.get(x)!; return x; };
  for (const p of batch) {
    const page = r.query.pages.find((x) => x.title === final(p));
    const rev = page?.revisions?.[0];
    // a redirect to a section of another article (an upcoming film inside its franchise page) is not the film's own infobox
    let viaSection = false; for (let x = p, k = 0; k < 4 && alias.has(x); k++) { if (toSection.has(x)) viaSection = true; x = alias.get(x)!; }
    cache[p] = { page: p, resolved: page?.title ?? p, revid: rev?.revid ?? null, released: rev && !viaSection ? releasedField(rev.slots.main.content) : null };
  }
  write(CACHE, cache);
  console.log(`fetched ${Math.min(i + 50, todo.length)}/${todo.length}`);
  await politePause(1000);
}

/** Raw text of the `released` parameter of the page's FIRST infobox (up to the next top-level parameter). */
function releasedField(src: string): string | null {
  const ib = /\{\{\s*Infobox/i.exec(src);
  if (!ib) return null;
  let d = 0; let end = ib.index;
  for (; end < src.length; end++) {
    if (src.startsWith('{{', end)) { d++; end++; } else if (src.startsWith('}}', end)) { d--; end++; if (d === 0) break; }
  }
  src = src.slice(ib.index + 2, end - 1);
  const m = /\|\s*released\s*=/i.exec(src);
  if (!m) return null;
  let depth = 0; let i = m.index + m[0].length; const start = i;
  for (; i < src.length; i++) {
    const two = src.slice(i, i + 2);
    if (two === '{{' || two === '[[') { depth++; i++; continue; }
    if (two === '}}' || two === ']]') { if (depth === 0) break; depth--; i++; continue; }
    if (depth === 0 && src[i] === '|') break;
  }
  return src.slice(start, i).trim() || null;
}

// ---- phase 2: earliest country release per page
const regionNames = (() => {
  const dn = new Intl.DisplayNames(['en'], { type: 'region' }); const out = new Set<string>();
  for (let a = 65; a <= 90; a++) for (let b = 65; b <= 90; b++) {
    const code = String.fromCharCode(a, b);
    try { const n = dn.of(code); if (n && n !== code) out.add(n.toLowerCase()); } catch { /* not a region */ }
  }
  for (const x of ['united states', 'us', 'u.s.', 'usa', 'united kingdom', 'uk', 'u.k.', 'soviet union', 'west germany', 'east germany', 'hong kong', 'south korea', 'north korea', 'taiwan', 'czechoslovakia', 'yugoslavia', 'worldwide', 'international', 'north america', 'turkey', 'ivory coast', 'republic of ireland', 'ireland', 'england', 'scotland', 'wales', 'macau', 'russia', 'iran', 'vietnam', 'bolivia', 'venezuela', 'syria', 'laos', 'moldova', 'tanzania']) out.add(x);
  return out;
})();
const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
const pad = (n: number) => String(n).padStart(2, '0');
const clean = (s: string) => s.replace(/<ref[^>]*\/>/gi, '').replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '').replace(/<!--[\s\S]*?-->/g, '')
  .replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1').replace(/'{2,}/g, '').replace(/&nbsp;/g, ' ').trim();
// a country (or several: "United States and United Kingdom"), or a general-release medium with no place ("digital",
// "DVD and Blu-ray release"). Festivals, conventions, venues, cities and "premiere" are not.
const MEDIUM = /^(digital( download)?|physical|dvd|blu-ray|home video|home media|streaming|wide|general|limited|digital download and blu-ray|dvd and blu-ray( release)?|vod)$/i;
const isCountry = (loc: string) => {
  const l = clean(loc).replace(/[()]/g, '').trim().toLowerCase();
  if (l === '' || MEDIUM.test(l)) return true;
  return l.split(/\s*(?:,|\/|\band\b|&)\s*/).every((p) => regionNames.has(p.replace(/^the\s+/, '').trim()));
};

export interface Dated { date: string; place: string }
export function releaseDates(raw: string): Dated[] {
  const out: Dated[] = [];
  let text = clean(raw);
  // {{Film date|y|m|d|place|y|m|d|place|…}}
  text = text.replace(/\{\{\s*film date\s*\|([^{}]*)\}\}/gi, (_, body: string) => {
    const pos = body.split('|').map((s) => s.trim()).filter((s) => !/^\w+\s*=/.test(s));
    for (let k = 0; k + 2 < pos.length; k += 4) {
      const [y, m, d, place = ''] = pos.slice(k, k + 4);
      if (/^\d{4}$/.test(y!) && /^\d{1,2}$/.test(m!) && /^\d{1,2}$/.test(d!)) out.push({ date: `${y}-${pad(+m!)}-${pad(+d!)}`, place });
    }
    return ' ';
  });
  // {{Start date|y|m|d}} (place in text after it)
  text = text.replace(/\{\{\s*start date[^|]*\|\s*(\d{4})\s*\|\s*(\d{1,2})\s*\|\s*(\d{1,2})[^{}]*\}\}\s*(\(([^)]*)\))?/gi, (_, y, m, d, _p, place) => {
    out.push({ date: `${y}-${pad(+m)}-${pad(+d)}`, place: place ?? '' }); return ' ';
  });
  // plain "October 5, 1962 (United Kingdom)" / "5 October 1962 (UK)"
  const plain = text.replace(/\{\{[^{}]*\}\}/g, ' ').replace(/<br\s*\/?>/gi, '\n');
  const re = /(?:([A-Z][a-z]+)\s+(\d{1,2}),?\s+(\d{4})|(\d{1,2})\s+([A-Z][a-z]+)\s+(\d{4}))\s*(?:\(([^)]*)\))?/g;
  for (const m of plain.matchAll(re)) {
    const mon = MONTHS.indexOf((m[1] ?? m[5] ?? '').toLowerCase()); if (mon < 0) continue;
    const day = +(m[2] ?? m[4]!); const y = m[3] ?? m[6]!;
    out.push({ date: `${y}-${pad(mon + 1)}-${pad(day)}`, place: m[7] ?? '' });
  }
  return out;
}

const report: { changed: unknown[]; ours_earlier: unknown[]; no_country_date: string[] } = { changed: [], ours_earlier: [], no_country_date: [] };
const byFile = new Map<string, T[]>();
const shared = new Map<string, number>();
for (const { t } of films) shared.set(t.external_ids!.enwiki!, (shared.get(t.external_ids!.enwiki!) ?? 0) + 1);
// Reviewed exceptions: the infobox's earliest country date is not a general release (D-99), so the later date stays.
const KEEP: Record<string, string> = {
  'tekken-blood-vengeance': 'The 2011-07-26 US/Australia date in the infobox was a one-night event screening; the first general release is Japan, 2011-09-03.',
};
for (const { file, t } of films) {
  if (shared.get(t.external_ids!.enwiki!)! > 1) continue; // one article for several films: its dates are not this film's
  if (KEEP[t.id]) continue;
  const c = cache[t.external_ids!.enwiki!];
  if (!c?.released) continue;
  const all = releaseDates(c.released);
  const country = all.filter((d) => isCountry(d.place)).sort((a, b) => a.date.localeCompare(b.date));
  if (!country.length) { if (all.length) report.no_country_date.push(`${t.id}: ${all.map((d) => `${d.date} ${d.place}`).join('; ')}`); continue; }
  const first = country[0]!; const u = t.units[0]!; const ours = u.release.date;
  if (ours && ours.length === 10 && ours <= first.date) { if (ours < first.date) report.ours_earlier.push({ id: t.id, ours, infobox_first: first }); continue; }
  if (ours && ours.length < 10 && !first.date.startsWith(ours.slice(0, 4)) && ours < first.date) continue; // year-only and earlier: leave
  const src = `https://en.wikipedia.org/w/index.php?title=${encodeURIComponent(c.resolved.replace(/ /g, '_'))}&oldid=${c.revid}`;
  const where = clean(first.place) || 'first release';
  const note = `First release (rule: earliest country): ${first.date}, ${where}, per the Wikipedia infobox (${src}). Previously ${ours ?? 'undated'}${u.release.note ? `; earlier note: ${u.release.note}` : ''}`;
  report.changed.push({ id: t.id, title: t.title, from: ours, to: first.date, place: where });
  if (!byFile.has(file)) byFile.set(file, read(file));
  const tt = byFile.get(file)!.find((x) => x.id === t.id)!;
  tt.units[0]!.release.date = first.date;
  if ('year' in tt.units[0]!.release) tt.units[0]!.release.year = +first.date.slice(0, 4);
  tt.units[0]!.release.note = note;
}
if (!dry) for (const [f, ts] of byFile) write(f, ts);
write(REPORT, report);
console.log(`films with enwiki: ${films.length}; changed ${report.changed.length}; ours earlier (left) ${report.ours_earlier.length}; no country date ${report.no_country_date.length}${dry ? ' (dry run)' : ''}`);

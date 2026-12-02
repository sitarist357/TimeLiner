// Star Wars comics (R-87): canon (Marvel 2015–, IDW, Dark Horse 2022–) and selected Legends series (Marvel 1977–86,
// Dark Horse), from data/sources/research/comics-star-wars-2026-12-02.json. Source for every date and placement:
// Wikipedia's "List of Star Wars comic books" (Publishing Date and Timeline cells, quoted per unit). The Timeline column
// partly rests on a fan site, so placements are `inferred`. Comics are inserted into the canon / Legends BBY/ABY
// timelines after the existing entries of the same start year; existing entries keep their relative order.
// Re-runnable: titles from this script are rebuilt each run (ids are stable). Usage: tsx scripts/migrations/2026-12-02-star-wars-comics.ts
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
// Sort key for partial dates: a year-only or month-only date sorts at the end of its period (as the app does), never
// before the dated items of that year (a raw string sort put "2011" before "2011-01").
const sk = (d: string | null | undefined) => (!d ? "9999" : d.length === 4 ? `${d}-13` : d.length === 7 ? `${d}-99` : d);
const write = (f: string, v: unknown) => writeFileSync(f, JSON.stringify(v, null, 2) + '\n');
const slug = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const LIST = 'https://en.wikipedia.org/wiki/List_of_Star_Wars_comic_books';
const MARK = 'Star Wars comic (list of Star Wars comic books).';

interface IU { start_y: number; end_y: number; label: string; quote: string; url: string; confidence: string }
interface Vol { key: string; label: string; issues: string | null; issue_count: number | null; start: string | null; end: string | null; status: string; date_quote: string; source_url: string; in_universe?: IU | null; in_universe_note?: string }
interface RT { key: string; title: string; continuity: 'canon' | 'legends'; publisher: string; imprint?: string | null; volumes: Vol[] }
const research: { titles: RT[] } = read('data/sources/research/comics-star-wars-2026-12-02.json');

const PUB: Record<string, string> = { 'Marvel Comics': 'marvel-comics', 'Dark Horse Comics': 'dark-horse-comics', 'IDW Publishing': 'idw-publishing' };
const reg = read('data/registry/studios.json'); const studios = Array.isArray(reg) ? reg : reg.studios;
if (!studios.some((x: { id: string }) => x.id === 'idw-publishing')) studios.push({ id: 'idw-publishing', label: 'IDW Publishing', short_label: 'IDW', kind: 'publisher', parent: null, group: null, active: null, note: '' });
write('data/registry/studios.json', reg);

// ids already used anywhere (other than by this script's own titles), to keep ids unique across universes
const taken = new Set<string>();
for (const u of read('data/universes.json')) {
  const f = `data/${u.data_dir}/titles.json`; if (!existsSync(f)) continue;
  const t = read(f); for (const x of (Array.isArray(t) ? t : t.titles)) if (!(x.notes ?? '').includes(MARK)) { taken.add(x.id); for (const un of x.units) taken.add(un.id); }
}

const tf = 'data/star-wars/titles.json'; const tRaw = read(tf);
let titles = (Array.isArray(tRaw) ? tRaw : tRaw.titles).filter((t: { notes: string }) => !(t.notes ?? '').includes(MARK));
const CONT = { canon: 'sw-canon', legends: 'sw-legends' } as const;
const fmtY = (y: number) => (y < 0 ? `${-y} BBY` : `${y} ABY`);
const log: string[] = [];
const built: any[] = [];
for (const rt of research.titles) {
  const vols = rt.volumes.filter((v) => v.start || v.status === 'upcoming');
  for (const v of rt.volumes.filter((v) => !vols.includes(v))) log.push(`left out ${rt.key} ${v.key}: no date`);
  if (!vols.length) continue;
  let id = `${slug(rt.key)}-comic`;
  if (taken.has(id)) id = `${slug(rt.title)}-comic`;
  if (taken.has(id)) { log.push(`id clash ${id}, skipped`); continue; }
  taken.add(id);
  const units = vols.map((v, i) => {
    const uid = vols.length === 1 ? id : `${id}-${slug(v.key || `vol-${i + 1}`)}`;
    const iu = v.in_universe;
    // Years are whole numbers in the calendar; a "0.5 ABY" bound is kept in the label and rounded toward year 0.
    const sy = iu ? Math.trunc(iu.start_y) : null; const ey = iu ? Math.trunc(iu.end_y ?? iu.start_y) : null;
    return {
      id: uid, label: vols.length === 1 ? 'Comic' : v.label, season: null, episode_range: null, episode_count: v.issue_count ?? null, runtime_min: null, pages: null, word_count: null, word_count_source: null,
      timeline_branch: 'main', canon_tier: null,
      in_universe: iu && sy !== null && ey !== null
        ? { start: { y: Math.min(sy, ey) }, end: { y: Math.max(sy, ey) }, label: iu.label || (sy === ey ? fmtY(sy) : `${fmtY(sy)}–${fmtY(ey)}`), precision: sy === ey ? 'year' : 'range', confidence: 'inferred',
            note: `List of Star Wars comic books, Timeline column: "${iu.quote}". The column partly rests on a fan source, so this is not an official date.`, order_index: 0, relative_to: null }
        : { start: null, end: null, label: 'No year given', precision: 'relative', confidence: 'inferred', note: v.in_universe_note ? `List of Star Wars comic books: ${v.in_universe_note}` : 'The source gives no in-universe year (anthology or unplaced).', order_index: 0, relative_to: null },
      release: { date: v.start, end_date: v.end && v.end !== v.start ? v.end : null, year: v.start ? Number(v.start.slice(0, 4)) : null, note: [v.issues ? `Issues ${v.issues}.` : '', `Wikipedia list, Publishing Date: ${v.date_quote}`].join(' ').trim() },
      status: v.status === 'upcoming' ? 'upcoming' : 'released', groupings: {}, platform_or_network: null, source_keys: {}, source_urls: [v.source_url || LIST], notes: '',
    };
  });
  built.push({
    id, title: rt.title, sort_title: null, type: 'comic', universe: 'star-wars', continuity: CONT[rt.continuity],
    studio_brand: PUB[rt.publisher] ?? 'marvel-comics', label: rt.imprint === 'Star Comics' ? 'star-comics' : null, also_labels: [],
    platform_or_network: 'print-comic', canon_tier: 'core', characters: [], franchises: [],
    status: units.some((u) => u.status === 'released') ? 'released' : 'upcoming',
    external_ids: { enwiki: null, wikidata: null, tmdb: null, imdb: null }, source_urls: [LIST],
    notes: `${MARK} Publisher: ${rt.publisher}.`, units, links: [], constituents: [], credits: [],
  });
}

// Insert into each timeline: keep existing order, place a comic after the last entry starting in the same or an
// earlier year; undated comics go last (they show under "No confirmed placement").
for (const cid of Object.values(CONT)) {
  const existing = titles.filter((t: any) => t.continuity === cid).flatMap((t: any) => t.units).sort((a: any, b: any) => a.in_universe.order_index - b.in_universe.order_index);
  const comics = built.filter((t) => t.continuity === cid).flatMap((t) => t.units.map((u: any) => ({ u, d: t.units[0].release.date ?? '9999' })))
    .sort((a, b) => (a.u.in_universe.start?.y ?? 1e9) - (b.u.in_universe.start?.y ?? 1e9) || sk(a.d).localeCompare(sk(b.d)) || a.u.id.localeCompare(b.u.id)).map((x) => x.u);
  const seq: any[] = [...existing];
  for (const c of comics) {
    const y = c.in_universe.start?.y;
    if (y === undefined) { seq.push(c); continue; }
    let at = -1;
    seq.forEach((u, i) => { const s = u.in_universe.start?.y; if (s !== undefined && s <= y) at = i; });
    seq.splice(at + 1, 0, c);
  }
  seq.forEach((u, i) => { u.in_universe.order_index = (i + 1) * 10; });
}
titles.push(...built);
if (Array.isArray(tRaw)) write(tf, titles); else write(tf, { ...tRaw, titles });
console.log([...log, `star wars comics: ${built.length} titles, ${built.reduce((n, t) => n + t.units.length, 0)} units`].join('\n'));

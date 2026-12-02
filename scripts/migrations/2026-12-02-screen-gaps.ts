// Screen titles missing from the dataset (R-92), from data/sources/research/screen-missing-2026-12-02.json (found by
// scripts/fetch/missing-titles.ts and the "out of scope" list; release dates quoted from Wikipedia, a few from Wikidata).
// - Non-MCU Marvel films and TV (each film series its own continuity), Scooby-Doo TV and direct-to-video films, Doctor Who
//   specials, the Young Indiana Jones feature re-edit, Showa / Geats Kamen Rider films, Walking Dead web series.
// - New continuities have no calendar unless a source gives a year (Captain America 1990); story order = release order.
// - In existing continuities: placed by a sourced year, by being a re-edit of a placed title (Once Upon a Deadpool), or
//   after the last entry released before it (no-calendar continuities); otherwise "No confirmed placement".
// Re-runnable: titles from this script are rebuilt each run (marked in notes). Usage: tsx scripts/migrations/2026-12-02-screen-gaps.ts
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const write = (f: string, v: unknown) => writeFileSync(f, JSON.stringify(v, null, 2) + '\n');
const slug = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const sk = (d: string | null | undefined) => (!d ? '9999' : d.length === 4 ? `${d}-13` : d.length === 7 ? `${d}-99` : d);
const plain = (s: string) => s.replace(/<ref[^>]*\/>/g, '').replace(/<ref[^>]*>[\s\S]*?<\/ref>/g, '').replace(/<[^>]+>/g, ' ').replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1').replace(/\{\{[^{}]*\}\}/g, '').replace(/\{\{|\}\}|\[\[|\]\]/g, '').replace(/'{2,}/g, '').replace(/\s+/g, ' ').trim();
const MARK = 'Added from the screen-gaps research.';

interface RT { id: string; title: string; type: string; universe: string; continuity: string; release: { date: string | null; quote: string; url: string }; end_date?: string | null; episode_count?: number | null; studio?: string; network?: string; in_universe?: { start_y: number | null; end_y: number | null; label: string; quote: string; url: string; confidence?: string } | null; notes?: string; precision?: string }
const R: { _meta: { new_continuities: { id: string; universe: string; name: string; reason: string }[] }; titles: RT[] } = read('data/sources/research/screen-missing-2026-12-02.json');

// --- registries: studios (first company named) and platforms (first network named)
const reg = read('data/registry/studios.json'); const studios = Array.isArray(reg) ? reg : reg.studios;
const preg = read('data/registry/platforms.json'); const platforms = Array.isArray(preg) ? preg : preg.platforms;
const STUDIO: Record<string, string> = { '20th-century-fox': '20th-century-fox', 'hanna-barbera-cartoons': 'hanna-barbera', 'bbc': 'bbc', 'amc': 'amc-studios', 'amc-networks': 'amc-studios' };
const studioId = (s: string | undefined) => {
  if (!s) return 'studio-not-stated';
  const name = s.split(/[;(]/)[0]!.trim(); const id = STUDIO[slug(name)] ?? slug(name);
  if (!studios.some((x: { id: string }) => x.id === id)) studios.push({ id, label: name, short_label: null, kind: 'studio', parent: null, group: null, active: null, note: '' });
  return id;
};
const PLAT: [RegExp, string, string, string][] = [
  [/^theatrical/i, 'theatrical', 'Theatrical', 'theatrical'], [/direct-to-video|vhs|home video/i, 'home-media', 'Home media', 'home-media'],
  [/^spike/i, 'spike', 'Spike', 'cable'], [/sci fi/i, 'sci-fi', 'Sci Fi Channel', 'cable'], [/^fox/i, 'fox', 'Fox', 'broadcast'], [/^cbs/i, 'cbs', 'CBS', 'broadcast'],
  [/^nbc/i, 'nbc', 'NBC', 'broadcast'], [/syndicat/i, 'first-run-syndication', 'First-run syndication', 'broadcast'], [/cartoon network/i, 'cartoon-network', 'Cartoon Network', 'cable'],
  [/^bbc one/i, 'bbc-one', 'BBC One', 'broadcast'], [/red button/i, 'bbc-red-button', 'BBC Red Button', 'streaming'], [/^amc\+/i, 'amc-plus', 'AMC+', 'streaming'],
  [/amc\.com/i, 'amc-com', 'AMC.com', 'streaming'], [/digital vod/i, 'digital-video', 'Digital video', 'streaming'],
];
const platformId = (n: string | undefined, type: string) => {
  const hit = n ? PLAT.find(([re]) => re.test(n)) : undefined;
  const [, id, label, kind] = hit ?? [null, type.includes('film') ? 'theatrical' : 'platform-not-stated', '', ''];
  if (!platforms.some((x: { id: string }) => x.id === id)) platforms.push({ id, label, kind, note: '' });
  return id;
};

const universes = read('data/universes.json');
const taken = new Set<string>();
for (const u of universes) { const f = `data/${u.data_dir}/titles.json`; if (!existsSync(f)) continue; const t = read(f); for (const x of (Array.isArray(t) ? t : t.titles)) if (!(x.notes ?? '').includes(MARK)) { taken.add(x.id); for (const un of x.units) taken.add(un.id); } }

const log: string[] = [];
const byUni = new Map<string, RT[]>();
for (const t of R.titles) byUni.set(t.universe, [...(byUni.get(t.universe) ?? []), t]);
for (const [uni, list] of byUni) {
  const cf = `data/${uni}/continuities.json`; const C = read(cf); const cs: any[] = Array.isArray(C) ? C : C.continuities;
  let order = Math.max(0, ...cs.map((c) => c.order));
  for (const nc of R._meta.new_continuities.filter((c) => c.universe === uni)) {
    if (cs.some((c) => c.id === nc.id)) continue;
    const dated = list.some((t) => t.continuity === nc.id && typeof t.in_universe?.start_y === 'number');
    cs.push({ id: nc.id, universe: uni, name: nc.name, short_name: nc.name.replace(/\s*\(.*\)$/, ''), order: ++order, kind: 'shared',
      calendar: dated ? { kind: 'gregorian' } : { kind: 'ordered-only', note: 'The sources give no in-universe years; entries follow release order.' },
      branches: [{ id: 'main', label: 'Main', marker: 'dot', description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }],
      grouping_schemes: [], alt_orders: [], description: plain(nc.reason).slice(0, 300), source_urls: [], notes: '' });
  }
  write(cf, C);
  const tf = `data/${uni}/titles.json`; const T = read(tf);
  let ts: any[] = (Array.isArray(T) ? T : T.titles).filter((t: any) => !(t.notes ?? '').includes(MARK));
  const fresh: any[] = [];
  for (const r of list) {
    const c = cs.find((x) => x.id === r.continuity);
    if (!c) { log.push(`${uni}: skip ${r.id}: unknown continuity ${r.continuity}`); continue; }
    let id = slug(r.id); if (taken.has(id)) id = `${id}-${r.release.date?.slice(0, 4) ?? 'x'}`;
    if (taken.has(id)) { log.push(`${uni}: id clash ${r.id}`); continue; }
    taken.add(id);
    const iu = r.in_universe; const cal = c.calendar.kind;
    const srcNote = (q: string, url: string) => `${url.includes('wikipedia') ? 'Wikipedia' : url.includes('wikidata') ? 'Wikidata' : 'Source'}: "${plain(q).slice(0, 200)}".`;
    let in_universe: any = cal === 'gregorian' && iu && typeof iu.start_y === 'number'
      ? { start: { y: iu.start_y }, end: { y: iu.end_y ?? iu.start_y }, label: iu.label, precision: iu.start_y === (iu.end_y ?? iu.start_y) ? 'year' : 'range', confidence: 'stated', note: srcNote(iu.quote, iu.url), order_index: 0, relative_to: null }
      : { start: null, end: null, label: iu?.label?.replace(/\s*\(no year( stated)?\)/i, '') || (cal === 'ordered-only' ? 'Release order' : 'No year given'), precision: 'relative', confidence: 'inferred',
          note: iu ? `${srcNote(iu.quote, iu.url)} No in-universe year is given.` : cal === 'ordered-only' ? 'No in-universe year in the sources; placed by release order.' : 'The sources give no in-universe year.', order_index: 0, relative_to: null };
    const date = r.release.date;
    const unit = {
      id, label: r.type === 'series' ? 'Series' : r.type === 'special' ? 'Special' : 'Film', season: null, episode_range: null, episode_count: r.episode_count ?? null, runtime_min: null, pages: null, word_count: null, word_count_source: null,
      timeline_branch: c.branches.find((b: any) => b.is_main)?.id ?? 'main', canon_tier: null, in_universe,
      release: { date, end_date: r.end_date && r.end_date !== date ? r.end_date : null, year: date ? Number(date.slice(0, 4)) : null, note: srcNote(r.release.quote, r.release.url) },
      status: date && sk(date) <= '2026-12-02' ? 'released' : 'upcoming', groupings: {}, platform_or_network: null, source_keys: {}, source_urls: [r.release.url], notes: '',
    };
    const enwiki = r.release.url.includes('en.wikipedia.org/wiki/') ? decodeURIComponent(r.release.url.split('/wiki/')[1]!).replace(/_/g, ' ') : null;
    const title = {
      id, title: r.title, sort_title: /^(The|A|An)\s/.test(r.title) ? r.title.replace(/^(The|A|An)\s+/, '') : null, type: r.type, universe: uni, continuity: r.continuity,
      studio_brand: studioId(r.studio), label: null, also_labels: [], platform_or_network: platformId(r.network, r.type), canon_tier: r.continuity.includes('non-canon') ? 'adjacent' : 'core',
      characters: [], franchises: [], status: unit.status, external_ids: { enwiki, wikidata: null, tmdb: null, imdb: null },
      source_urls: [r.release.url], notes: [MARK, plain(r.notes ?? '').slice(0, 600)].filter(Boolean).join(' '), units: [unit], links: [] as any[], constituents: [], credits: [],
    };
    // A re-edit of a placed title shares its in-universe placement.
    if (r.id === 'once-upon-a-deadpool') {
      const base = ts.find((x) => x.id === 'deadpool-2');
      if (base) { unit.in_universe = { ...base.units[0].in_universe, order_index: 0, note: `A re-edit of Deadpool 2, so the same placement. ${base.units[0].in_universe.note}`.slice(0, 600), confidence: base.units[0].in_universe.confidence === 'stated' ? 'inferred' : base.units[0].in_universe.confidence }; title.links.push({ to: 'deadpool-2', kind: 're-edit-of', note: '' }); }
    }
    fresh.push(title);
  }
  // Order: new continuities by release; existing ones keep their order, new units go by year (calendar) or after the
  // last entry released before them (no calendar); undated calendar units go last (No confirmed placement).
  for (const cid of new Set(fresh.map((t) => t.continuity))) {
    const c = cs.find((x) => x.id === cid);
    const seq: any[] = ts.filter((t) => t.continuity === cid).flatMap((t) => t.units).sort((a, b) => a.in_universe.order_index - b.in_universe.order_index);
    for (const u of fresh.filter((t) => t.continuity === cid).flatMap((t) => t.units).sort((a: any, b: any) => sk(a.release.date).localeCompare(sk(b.release.date)))) {
      let at = seq.length;
      if (u.in_universe.start) { at = 0; seq.forEach((x, i) => { if (x.in_universe.start && x.in_universe.start.y <= u.in_universe.start.y) at = i + 1; }); }
      else if (c.calendar.kind === 'ordered-only') { at = 0; seq.forEach((x, i) => { if (sk(x.release.date) <= sk(u.release.date)) at = i + 1; }); }
      seq.splice(at, 0, u);
    }
    seq.forEach((u, i) => { u.in_universe.order_index = (i + 1) * 10; });
  }
  ts = [...ts, ...fresh];
  if (Array.isArray(T)) write(tf, ts); else write(tf, { ...T, titles: ts });
  log.push(`${uni}: ${fresh.length} titles`);
}
write('data/registry/studios.json', reg); write('data/registry/platforms.json', preg);
console.log(log.join('\n'));

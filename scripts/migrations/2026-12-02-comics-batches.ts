// Comics for comics-origin universes (R-90): data/sources/research/comics-batch-*.json (same format as
// comics-marvel-gaps.json, plus per-title `universe` and `publisher`, optional per-volume `in_universe`).
// - New comics continuities from each file's _meta.new_continuities (ordered-only: no calendar in the sources).
// - Titles flagged `existing_title` keep their id; in an ordered-only continuity their single unit is split into the
//   researched volumes, the first volume keeping the old unit id (watched state stays). In a calendar continuity a
//   split would push undated volumes off the timeline, so the existing unit is kept as is.
// - In a calendar continuity, a volume with a sourced in-universe year is placed by it (inferred); undated ones show
//   under "No confirmed placement". In an ordered-only one, a sourced year is shown in the label ("Set in 1952").
// Re-runnable: titles created here are rebuilt each run (marked in notes). Usage: tsx scripts/migrations/2026-12-02-comics-batches.ts
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
// Sort key for partial dates: a year-only or month-only date sorts at the end of its period (as the app does), never
// before the dated items of that year (a raw string sort put "2011" before "2011-01").
const sk = (d: string | null | undefined) => (!d ? "9999" : d.length === 4 ? `${d}-13` : d.length === 7 ? `${d}-99` : d);
const write = (f: string, v: unknown) => writeFileSync(f, JSON.stringify(v, null, 2) + '\n');
const slug = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const W = (p: string) => `https://en.wikipedia.org/wiki/${p.replace(/ /g, '_')}`;
const MARK = 'Comic added from research (comics batches).';
const plain = (s: string) => s.replace(/<[^>]+>/g, ' ').replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1').replace(/\{\{[^{}]*\}\}/g, '').replace(/\{\{|\}\}|\[\[|\]\]/g, '').replace(/'{2,}/g, '').replace(/\s+/g, ' ').trim();

interface IU { start_y: number; end_y?: number | null; label: string; quote: string; url: string; confidence: string }
interface Vol { key: string; label: string; issues?: string | null; issue_count?: number | null; start: string | null; end: string | null; status?: string; imprint?: string | null; date_quote?: string; source_url?: string; note?: string; in_universe?: IU | null }
interface RT { id: string; title: string; type?: string; universe: string; continuity: string; enwiki?: string | null; imprint?: string | null; publisher?: string; existing_title?: boolean; notes?: string; volumes: Vol[] }
interface NC { id: string; universe: string; name: string; reason: string }
interface Batch { _meta: { new_continuities?: NC[] }; imprints?: { id: string; name: string; parent?: string; from?: number | null; to?: number | null; quote?: string }[]; titles: RT[] }

const files = readdirSync('data/sources/research').filter((f) => /^comics-batch-.*\.json$/.test(f)).map((f) => `data/sources/research/${f}`);
const batches: Batch[] = files.map(read);

// --- registry: publishers and imprints
const reg = read('data/registry/studios.json'); const studios = Array.isArray(reg) ? reg : reg.studios;
const has = (id: string) => studios.some((x: { id: string }) => x.id === id);
const PUB_ALIAS: Record<string, string> = { 'idw': 'idw-publishing', 'idw-publishing': 'idw-publishing', 'dark-horse': 'dark-horse-comics', 'dark-horse-comics': 'dark-horse-comics', 'marvel': 'marvel-comics', 'marvel-comics': 'marvel-comics', 'dc': 'dc-comics', 'dc-comics': 'dc-comics' };
const pubId = (name: string | undefined) => {
  if (!name) return null;
  const s = slug(name.split(/[;,/]| and /)[0]!.trim());
  const id = PUB_ALIAS[s] ?? s;
  if (!has(id)) studios.push({ id, label: name.split(/[;,/]/)[0]!.trim(), short_label: null, kind: 'publisher', parent: null, group: null, active: null, note: '' });
  return id;
};
for (const b of batches) for (const im of b.imprints ?? []) if (!has(im.id)) studios.push({ id: im.id, label: im.name, short_label: im.name, kind: 'imprint', parent: im.parent && has(im.parent) ? im.parent : null, group: null, active: im.from ? { from: im.from, to: im.to ?? null } : null, note: im.quote ? `Wikipedia: "${plain(im.quote).slice(0, 300)}"` : '' });

// --- ids used anywhere outside this script's own titles
const universes = read('data/universes.json');
const taken = new Set<string>();
for (const u of universes) {
  const f = `data/${u.data_dir}/titles.json`; if (!existsSync(f)) continue;
  const t = read(f); for (const x of (Array.isArray(t) ? t : t.titles)) if (!(x.notes ?? '').includes(MARK)) { taken.add(x.id); for (const un of x.units) taken.add(un.id); }
}

const log: string[] = [];
const byUniverse = new Map<string, RT[]>();
for (const b of batches) for (const t of b.titles) byUniverse.set(t.universe, [...(byUniverse.get(t.universe) ?? []), t]);
// A new continuity's universe is the universe of the titles that use it, when the file doesn't say.
const newConts = batches.flatMap((b) => (b._meta.new_continuities ?? []).map((c) => ({ ...c, universe: c.universe ?? b.titles.find((t) => t.continuity === c.id)?.universe ?? '' })));

for (const [uni, list] of byUniverse) {
  const cf = `data/${uni}/continuities.json`; const tf = `data/${uni}/titles.json`;
  if (!existsSync(cf)) { log.push(`skip universe ${uni}: not in dataset`); continue; }
  const cRaw = read(cf); const conts = Array.isArray(cRaw) ? cRaw : cRaw.continuities;
  let corder = Math.max(0, ...conts.map((c: { order: number }) => c.order));
  for (const nc of newConts.filter((c) => c.universe === uni)) if (!conts.some((c: { id: string }) => c.id === nc.id)) conts.push({
    id: nc.id, universe: uni, name: nc.name, short_name: nc.name.replace(/\s*\(.*\)$/, ''), order: ++corder, kind: 'shared',
    calendar: { kind: 'ordered-only', note: 'No in-universe calendar in the sources; entries follow publication order.' },
    branches: [{ id: 'main', label: 'Main', marker: 'dot', description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }],
    grouping_schemes: [], alt_orders: [], description: nc.reason.replace(/\s*\(.*?\)/g, '').slice(0, 300), source_urls: [], notes: '',
  });
  write(cf, cRaw);
  const contOf = (id: string) => conts.find((c: { id: string }) => c.id === id);

  const tRaw = read(tf); let titles = (Array.isArray(tRaw) ? tRaw : tRaw.titles).filter((t: { notes: string }) => !(t.notes ?? '').includes(MARK));
  const touched = new Set<string>(); const fresh = new Set<string>();
  for (const rt of list) {
    const c = contOf(rt.continuity);
    if (!c) { log.push(`${uni}: skip ${rt.id}: unknown continuity ${rt.continuity}`); continue; }
    const ordered = c.calendar.kind === 'ordered-only';
    const vols = rt.volumes.filter((v) => v.start || v.status === 'upcoming');
    for (const v of rt.volumes.filter((v) => !vols.includes(v))) log.push(`${uni}: left out ${rt.id} ${v.key}: no date`);
    if (!vols.length) continue;
    const existing = rt.existing_title ? titles.find((t: { id: string }) => t.id === rt.id) : null;
    if (rt.existing_title && !existing) { log.push(`${uni}: existing title ${rt.id} not found`); continue; }
    if (existing && !ordered) { log.push(`${uni}: ${rt.id} kept as one unit (calendar continuity; volumes have no in-universe years)`); continue; }
    let id = existing ? existing.id : slug(rt.id);
    if (!existing && taken.has(id)) id = `${id}-${slug(rt.continuity)}`;
    if (!existing && taken.has(id)) { log.push(`${uni}: id clash ${id}`); continue; }
    if (!existing) taken.add(id);
    const keepId = existing?.units[0]?.id as string | undefined;
    const units = vols.map((v, i) => {
      const uid = i === 0 && keepId ? keepId : vols.length === 1 ? id : `${id}-${slug(v.key || `vol-${i + 1}`)}`;
      const iu = v.in_universe;
      const sy = iu && typeof iu.start_y === 'number' ? Math.trunc(iu.start_y) : null;
      const ey = iu && sy !== null ? Math.trunc(typeof iu.end_y === 'number' ? iu.end_y : iu.start_y) : null;
      const iuNote = iu ? `${(iu.url ?? '').includes('wikipedia') ? 'Wikipedia' : 'Source'}: "${plain(iu.quote ?? '').slice(0, 200)}".` : '';
      // A relative placement only ("between Voyager and Nemesis"): shown as the label, no date.
      const rel = iu && sy === null && iu.label ? iu.label : null;
      const in_universe = !ordered && iu && sy !== null && ey !== null
        ? { start: { y: Math.min(sy, ey) }, end: { y: Math.max(sy, ey) }, label: iu.label, precision: sy === ey ? 'year' : 'range', confidence: iu.confidence === 'stated' ? 'stated' : 'inferred', note: iuNote, order_index: 0, relative_to: null }
        : { start: null, end: null, label: rel ?? (ordered ? (iu ? (/^\d/.test(iu.label) ? `Set in ${iu.label}` : iu.label.charAt(0).toUpperCase() + iu.label.slice(1)) : 'Publication order') : 'No year given'), precision: 'relative', confidence: 'inferred',
            note: ordered ? `${iuNote} No in-universe calendar: story order follows publication.`.trim() : rel ? `${iuNote} No year is given, so it has no fixed point on the timeline.` : 'The sources give no in-universe year for this comic.', order_index: 0, relative_to: null };
      return {
        id: uid, label: vols.length === 1 ? 'Comic' : v.label, season: null, episode_range: null, episode_count: v.issue_count ?? null, runtime_min: null, pages: null, word_count: null, word_count_source: null,
        timeline_branch: 'main', canon_tier: null, in_universe,
        release: { date: v.start, end_date: v.end && v.start && !(v.end.length < v.start.length && v.start.startsWith(v.end)) && v.end !== v.start ? v.end : null, year: v.start ? Number(v.start.slice(0, 4)) : null,
          note: [v.issues ? `Issues ${v.issues}.` : '', v.date_quote ? `Source: ${plain(v.date_quote).slice(0, 300)}` : '', v.note ? plain(v.note).slice(0, 300) : ''].filter(Boolean).join(' ') },
        status: v.status === 'upcoming' || v.status === 'announced' ? 'upcoming' : 'released', groupings: {}, platform_or_network: null, source_keys: {},
        source_urls: [v.source_url ?? (rt.enwiki ? W(rt.enwiki) : null)].filter(Boolean), notes: v.imprint && has(v.imprint) ? `Imprint: ${studios.find((x: { id: string }) => x.id === v.imprint)!.label}.` : '',
      };
    });
    touched.add(rt.continuity);
    if (existing) {
      // The volumes take the old unit's place in story order (in publication order among themselves); the title
      // keeps its other fields. Fractional indexes are renumbered below.
      const at = Math.min(...existing.units.map((u: any) => u.in_universe.order_index));
      units.forEach((u, i) => { u.in_universe.order_index = at + i / 1000; });
      existing.units = units;
      existing.source_urls = [...new Set([...existing.source_urls, ...units.flatMap((u) => u.source_urls)])];
      log.push(`${uni}: ${id} split into ${units.length} volumes`);
      continue;
    }
    fresh.add(id);
    // Only labels and imprints can be a title's label (a company such as a studio is not).
    const isLabel = (id: string | null | undefined) => !!id && ['label', 'imprint'].includes(studios.find((x: { id: string }) => x.id === id)?.kind);
    const volImprints = [...new Set(vols.map((v) => (isLabel(v.imprint) ? v.imprint! : null)))];
    const lbl = isLabel(rt.imprint) ? rt.imprint! : volImprints.length === 1 ? volImprints[0] : null;
    titles.push({
      id, title: rt.title, sort_title: /^(The|A|An)\s/.test(rt.title) ? rt.title.replace(/^(The|A|An)\s+/, '') : null,
      type: rt.type === 'graphic-novel' ? 'graphic-novel' : 'comic', universe: uni, continuity: rt.continuity,
      studio_brand: pubId(rt.publisher) ?? 'not-stated', label: lbl, also_labels: [], platform_or_network: 'print-comic', canon_tier: 'core', characters: [], franchises: [],
      status: units.some((u) => u.status === 'released') ? 'released' : 'upcoming',
      external_ids: { enwiki: rt.enwiki ?? null, wikidata: null, tmdb: null, imdb: null },
      source_urls: [...new Set([rt.enwiki ? W(rt.enwiki) : null, ...units.flatMap((u) => u.source_urls)].filter(Boolean))],
      notes: [MARK, plain(rt.notes ?? '').slice(0, 800)].filter(Boolean).join(' '), units, links: [], constituents: [], credits: [],
    });
  }
  // Same name twice in one continuity: add the start year (shown as "[year]").
  const byName = new Map<string, any[]>();
  for (const t of titles.filter((t: any) => fresh.has(t.id))) { const k = `${t.continuity}::${t.title.toLowerCase()}::${t.type}`; byName.set(k, [...(byName.get(k) ?? []), t]); }
  for (const t of titles.filter((t: any) => !fresh.has(t.id))) { const k = `${t.continuity}::${t.title.toLowerCase()}::${t.type}`; if (byName.has(k)) byName.get(k)!.push(t); }
  for (const g of byName.values()) if (g.length > 1) for (const t of g) if (fresh.has(t.id) && t.units[0].release.year) t.title = `${t.title} (${t.units[0].release.year})`;

  // Order: existing entries keep their relative order (a split title's volumes stay at its place, by date); new
  // comics are appended by publication date (ordered-only) or inserted by in-universe year (calendar continuities).
  for (const cid of touched) {
    const all = titles.filter((t: any) => t.continuity === cid);
    const byDate = (a: any, b: any) => sk(a.release.date).localeCompare(sk(b.release.date)) || a.id.localeCompare(b.id);
    const seq: any[] = all.filter((t: any) => !fresh.has(t.id)).flatMap((t: any) => t.units).sort((a: any, b: any) => a.in_universe.order_index - b.in_universe.order_index);
    const add = all.filter((t: any) => fresh.has(t.id)).flatMap((t: any) => t.units).sort(byDate);
    for (const u of add) {
      const y = u.in_universe.start?.y;
      if (y === undefined) { seq.push(u); continue; }
      let at = -1; seq.forEach((x, i) => { const s = x.in_universe.start?.y; if (s !== undefined && s <= y) at = i; });
      seq.splice(at + 1, 0, u);
    }
    seq.forEach((u, i) => { u.in_universe.order_index = (i + 1) * 10; });
  }
  if (Array.isArray(tRaw)) write(tf, titles); else write(tf, { ...tRaw, titles });
  log.push(`${uni}: ${fresh.size} new comics titles`);
}
write('data/registry/studios.json', reg);
console.log(log.join('\n'));

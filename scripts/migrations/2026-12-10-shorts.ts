// Usage: tsx scripts/migrations/2026-12-10-shorts.ts
// Official shorts, one-shots, OVAs, minisodes and web shorts missing across universes (audit of 2026-12-10).
// The reviewed list is data/sources/research/shorts-2026-12-10.json; every release date there was matched against the
// Wikipedia revision named in its source URL (the oldid). In-universe placement is relative unless a source states a
// date: `after`/`before` name an existing unit (or an earlier short of the list), and the new unit gets an order_index
// between its neighbours. Branch and groupings are copied from the anchor unit. Idempotent: existing ids are skipped.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

/* eslint-disable @typescript-eslint/no-explicit-any */
const read = (p: string) => JSON.parse(readFileSync(p, 'utf8'));
const save = (p: string, v: unknown) => DRY ? undefined : writeFileSync(p, JSON.stringify(v, null, 2) + '\n', 'utf8');

interface Placement {
  label: string; precision?: string; confidence?: string; note: string;
  start?: any; end?: any; after?: string | null; before?: string | null;
}
interface UnitSpec { id: string; label: string; date: string | null; year?: number; note: string; runtime_min?: number | null; in_universe?: Placement }
interface Spec {
  universe: string; id: string; title: string; type: string; continuity: string; studio: string; platform: string;
  label?: string; canon_tier?: string; franchises?: string[]; enwiki?: string | null; wikidata?: string | null;
  source_urls: string[]; notes: string; runtime_min?: number | null;
  release?: { date: string | null; year?: number; note: string }; in_universe: Placement; units?: UnitSpec[];
  links?: { to: string; kind: string; note: string }[];
  /** Default released. "unaired": made but never released (e.g. unsold pilots); kept off every timeline. */
  status?: 'released' | 'unaired';
}
// --spec <file> applies another list; --dry checks it against the dataset without writing (used while reviewing).
const arg = (k: string) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const DRY = process.argv.includes('--dry');
// The second list (R-109) adds shorts that needed new continuities; it carries those and new platforms too.
const SPECS = arg('--spec') ? [arg('--spec')!] : ['data/sources/research/shorts-2026-12-10.json', 'data/sources/research/shorts-d104-2026-12-10.json', 'data/sources/research/shorts-whih-2026-12-10.json', 'data/sources/research/shorts-extras-2026-12-10.json', 'data/sources/research/shorts-dc-extras-2026-12-11.json', 'data/sources/research/unaired-dc-pilots-2026-12-11.json', 'data/sources/research/shorts-wot-2026-12-12.json'];
for (const SPEC of SPECS) {
const spec: { new_studios: any[]; new_platforms?: any[]; new_continuities?: any[]; shorts: Spec[] } = read(SPEC);

const platformsFile = 'data/registry/platforms.json';
const platformList: any[] = read(platformsFile);
const newPlatforms = (spec.new_platforms ?? []).filter((p) => !platformList.some((x) => x.id === p.id));
if (newPlatforms.length) save(platformsFile, [...platformList, ...newPlatforms]);
const dirOf0 = new Map<string, string>((read('data/universes.json') as any[]).map((u) => [u.id, u.data_dir]));
for (const c of spec.new_continuities ?? []) {
  const cfile = `data/${dirOf0.get(c.universe) ?? c.universe}/continuities.json`;
  const raw = read(cfile); const list: any[] = Array.isArray(raw) ? raw : raw.continuities;
  if (list.some((x) => x.id === c.id)) continue;
  list.push(c);
  save(cfile, Array.isArray(raw) ? list : { ...raw, continuities: list });
}

const studiosFile = 'data/registry/studios.json';
const studios: any[] = read(studiosFile);
let studiosAdded = 0;
for (const s of spec.new_studios ?? []) {
  if (studios.some((x) => x.id === s.id)) continue;
  studios.push({ short_label: null, kind: 'studio', parent: null, group: null, active: null, note: '', ...s });
  studiosAdded++;
}
if (studiosAdded) save(studiosFile, studios);

const platforms = new Set<string>((read('data/registry/platforms.json') as any[]).map((p) => p.id));
const dirOf = new Map<string, string>((read('data/universes.json') as any[]).map((u) => [u.id, u.data_dir]));
const byUniverse = new Map<string, Spec[]>();
for (const s of spec.shorts) byUniverse.set(s.universe, [...(byUniverse.get(s.universe) ?? []), s]);

const yearOf = (d: string | null, y?: number) => (d ? Number(d.slice(0, 4)) : y ?? null);
let added = 0;
for (const [u, list] of byUniverse) {
  const dir = `data/${dirOf.get(u) ?? u}`;
  const tfile = `${dir}/titles.json`;
  if (!existsSync(tfile)) throw new Error(`no titles for ${u}`);
  const raw = read(tfile); const titles: any[] = Array.isArray(raw) ? raw : raw.titles;
  const conts: any[] = (() => { const c = read(`${dir}/continuities.json`); return Array.isArray(c) ? c : c.continuities; })();
  let changed = false;
  // Anchor → id of the last short placed after it, so several shorts after one anchor keep list order.
  const chain = new Map<string, string>();
  const allUnits = () => titles.flatMap((t) => t.units.map((x: any) => ({ t, x })));
  const place = (cont: string, p: Placement) => {
    const inCont = allUnits().filter(({ t }) => t.continuity === cont).map(({ x }) => x)
      .sort((a: any, b: any) => a.in_universe.order_index - b.in_universe.order_index);
    const find = (id: string) => inCont.find((x: any) => x.id === id) ?? (() => { throw new Error(`${u}: anchor ${id} not in ${cont}`); })();
    let after = p.after ? find(chain.get(p.after) ?? p.after) : null;
    let before = p.before ? find(p.before) : null;
    // The new unit goes right after `after` (or right before `before` when only that is given): never past a unit that
    // already sits between the two anchors.
    if (after) before = inCont.find((x: any) => x.in_universe.order_index > after.in_universe.order_index) ?? null;
    else if (before) after = [...inCont].reverse().find((x: any) => x.in_universe.order_index < before.in_universe.order_index) ?? null;
    const lo = after ? after.in_universe.order_index : (before ? before.in_universe.order_index - 10 : (inCont.at(-1)?.in_universe.order_index ?? 0));
    const hi = before ? before.in_universe.order_index : lo + 20;
    if (!(hi > lo)) throw new Error(`${u}: no room between ${after?.id} and ${before?.id}`);
    const order = Math.round(((lo + hi) / 2) * 1000) / 1000;
    const anchor = after ?? before;
    const c = conts.find((x) => x.id === cont);
    const main = c?.branches?.find((b: any) => b.is_main)?.id ?? c?.branches?.[0]?.id ?? 'main';
    return { order, branch: anchor?.timeline_branch ?? main, groupings: anchor ? { ...anchor.groupings } : {} };
  };
  const unitOf = (s: Spec, id: string, label: string, date: string | null, year: number | undefined, note: string, runtime: number | null, p: Placement) => {
    const pos = place(s.continuity, p);
    if (p.after) chain.set(p.after, id);
    const rel = p.start ? null : { after: p.after ?? null, before: p.before ?? null };
    return {
      id, label, season: null, episode_range: null, episode_count: null, runtime_min: runtime ?? null, pages: null,
      word_count: null, word_count_source: null, timeline_branch: pos.branch, canon_tier: null,
      in_universe: {
        start: p.start ?? null, end: p.end ?? p.start ?? null, label: p.label, precision: p.precision ?? 'relative',
        confidence: p.confidence ?? 'inferred', note: p.note, order_index: pos.order, relative_to: rel,
      },
      release: { date, end_date: null, year: yearOf(date, year), note },
      status: s.status ?? 'released', groupings: pos.groupings, platform_or_network: null, source_keys: {}, source_urls: s.source_urls, notes: '',
    };
  };
  for (const s of list) {
    if (titles.some((t) => t.id === s.id)) continue;
    if (!conts.some((c) => c.id === s.continuity)) throw new Error(`${s.id}: unknown continuity ${s.continuity}`);
    if (!studios.some((x) => x.id === s.studio)) throw new Error(`${s.id}: unknown studio ${s.studio}`);
    if (!platforms.has(s.platform)) throw new Error(`${s.id}: unknown platform ${s.platform}`);
    if (titles.some((t) => t.units.some((x: any) => [s.id, ...(s.units ?? []).map((y) => y.id)].includes(x.id)))) throw new Error(`${s.id}: unit id already used`);
    // Pushed before its units are placed, so a later unit (or short) can be placed after an earlier one.
    const title = {
      id: s.id, title: s.title, sort_title: null, type: s.type, universe: u, continuity: s.continuity, studio_brand: s.studio,
      label: null, also_labels: [], platform_or_network: s.platform, canon_tier: s.canon_tier ?? 'core', characters: [],
      franchises: s.franchises ?? [], status: s.status ?? 'released',
      external_ids: { enwiki: s.enwiki ?? null, wikidata: s.wikidata ?? null, tmdb: null, imdb: null },
      source_urls: s.source_urls, notes: s.notes, units: [] as any[], links: s.links ?? [], credits: [], constituents: [],
    };
    titles.push(title);
    if (s.units?.length) for (const x of s.units) title.units.push(unitOf(s, x.id, x.label, x.date, x.year, x.note, x.runtime_min ?? null, x.in_universe ?? s.in_universe));
    else title.units.push(unitOf(s, s.id, s.label ?? 'Short film', s.release!.date, s.release!.year, s.release!.note, s.runtime_min ?? null, s.in_universe));
    added++; changed = true;
  }
  if (changed) save(tfile, Array.isArray(raw) ? titles : { ...raw, titles });
}
console.log(`${DRY ? '[dry] ' : ''}${SPEC}: studios added: ${studiosAdded}; shorts added: ${added}`);
}

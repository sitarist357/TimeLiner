// Official screen tie-in comics, added to the screen continuity they belong to (D-90, "add and flag"), from
// data/sources/research/tie-ins-2026-12-02.json (Wikipedia and DC Database; quotes are in each unit's note).
// - MCU prelude / tie-in comics (those that tell their own story; plain film adaptations are left out), Arrowverse
//   comics, Smallville Season Eleven and its miniseries.
// - DCAU comics already exist (with sourced dates) in "DC Animated Universe comics"; they are moved into the screen
//   continuity (ids, dates and sources unchanged) and the old continuity is dropped once empty.
// Flagging (as with the MonsterVerse and Kelvin comics): type "comic", notes start with "Tie-in comic", the unit's
// in-universe note says where the placement comes from. Canon tier is "core" when the source says it is in continuity
// and "adjacent" when it says the comic does not directly tie in (Adventures of Supergirl).
// Placement: only a stated setting gets "stated"; otherwise the comic sits next to the film or season it ties into
// ("inferred", with a note) and has no year. order_index values are slotted between existing ones.
// Re-runnable: titles from this script are rebuilt each run (marked in notes). Usage: tsx scripts/migrations/2026-12-02-screen-tie-in-comics.ts
import { readFileSync, writeFileSync } from 'node:fs';

const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const write = (f: string, v: unknown) => writeFileSync(f, JSON.stringify(v, null, 2) + '\n');
const MARK = 'Added from the screen tie-in comics research.';
const TODAY = '2026-12-02';
const sk = (d: string) => (d.length === 4 ? `${d}-13` : d.length === 7 ? `${d}-99` : d);

const R = read('data/sources/research/tie-ins-2026-12-02.json');
const universes = read('data/universes.json');
const file = (uni: string) => `data/${universes.find((u: any) => u.id === uni).data_dir}/titles.json`;
const load = (uni: string) => { const T = read(file(uni)); return { T, titles: (Array.isArray(T) ? T : T.titles) as any[] }; };
const save = (uni: string, T: any, titles: any[]) => write(file(uni), Array.isArray(T) ? titles : { ...T, titles });

const taken = new Set<string>();
const data: Record<string, { T: any; titles: any[] }> = {};
for (const u of universes) {
  let d;
  try { d = load(u.id); } catch { continue; }
  for (const x of d.titles) if (!(x.notes ?? '').includes(MARK)) { taken.add(x.id); for (const un of x.units) taken.add(un.id); }
}
for (const uni of ['marvel', 'dc']) { const d = load(uni); d.titles = d.titles.filter((t) => !(t.notes ?? '').includes(MARK)); data[uni] = d; }

const findUnit = (uni: string, titleId: string, unitId?: string) => {
  const t = data[uni]!.titles.find((x) => x.id === titleId);
  const u = t?.units.find((x: any) => x.id === (unitId ?? titleId)) ?? t?.units[0];
  if (!u) throw new Error(`anchor ${titleId}/${unitId ?? ''} missing in ${uni}`);
  return { t, u };
};
const continuityName = (uni: string, cid: string) => { const C = read(`data/${universes.find((u: any) => u.id === uni).data_dir}/continuities.json`); return (Array.isArray(C) ? C : C.continuities).find((c: any) => c.id === cid)?.name ?? cid; };

const movedIds = new Set<string>(R.dcau_copies.map((c: any) => c.from));
const used = new Map<string, Set<number>>(); // continuity -> order indexes (existing, then mine)
const orders = (uni: string, cid: string) => {
  if (!used.has(cid)) used.set(cid, new Set(data[uni]!.titles.filter((t) => t.continuity === cid && !movedIds.has(t.id)).flatMap((t) => t.units.map((u: any) => u.in_universe.order_index))));
  return used.get(cid)!;
};
const claim = (uni: string, cid: string, order: number, what: string) => {
  const s = orders(uni, cid);
  if (s.has(order)) throw new Error(`order ${order} clash in ${cid} for ${what}`);
  s.add(order);
};
const uniq = (id: string, what: string) => { if (taken.has(id)) throw new Error(`id clash ${id} (${what})`); taken.add(id); return id; };

const log: string[] = [];
const fresh: Record<string, any[]> = { marvel: [], dc: [] };

const baseTitle = (id: string, r: any) => ({
  id, title: r.title, sort_title: null, type: 'comic', universe: r.universe, continuity: r.continuity, studio_brand: r.studio, label: null, also_labels: [],
  platform_or_network: 'print-comic', canon_tier: r.tier, characters: [], franchises: [], external_ids: { enwiki: r.enwiki ?? null, wikidata: null, tmdb: null, imdb: null },
  links: [] as any[], constituents: [], credits: [],
});

// --- new tie-in titles
for (const r of R.titles) {
  const uni = r.universe as string;
  const { t: at, u: au } = findUnit(uni, r.anchor.title, r.anchor.unit);
  const id = uniq(`${r.id_base}-tie-in-comic`, r.title);
  claim(uni, r.continuity, r.order, id);
  const date: string = r.release.date; const status = sk(date) <= TODAY ? 'released' : 'upcoming';
  const iu = {
    start: r.place.start, end: r.place.end, label: r.place.label, precision: r.place.precision, confidence: r.place.confidence, note: r.place.note, order_index: r.order,
    relative_to: r.relative ?? null,
  };
  const unit = {
    id, label: r.unit_label, season: null, episode_range: null, episode_count: r.issues, runtime_min: null, pages: null, word_count: null, word_count_source: null,
    timeline_branch: au.timeline_branch, canon_tier: null, in_universe: iu,
    release: { date, end_date: r.release.end_date ?? null, year: Number(date.slice(0, 4)), note: r.release.note },
    status, groupings: r.continuity === 'mcu' ? { ...au.groupings } : {}, platform_or_network: null, source_keys: {}, source_urls: r.source_urls, notes: '',
  };
  const tie = `Tie-in comic: an official comic that ties into ${at.title} (${continuityName(uni, r.continuity)}).`;
  fresh[uni]!.push({ ...baseTitle(id, r), status, source_urls: r.source_urls, notes: [MARK, tie, r.notes].filter(Boolean).join(' '), units: [unit] });
}

// --- DCAU comics: the titles already in "DC Animated Universe comics" move into the dcau continuity (ids unchanged)
const OLD = 'dc-animated-universe-comics';
const TIE = 'Tie-in comic: an official comic that ties into the DC Animated Universe shows.';
let moved = 0;
for (const c of R.dcau_copies) {
  const t = data.dc!.titles.find((x) => x.id === c.from);
  if (!t) { log.push(`dcau: ${c.from} not found, skipped`); continue; }
  const dcauUnits = data.dc!.titles.filter((x) => x.continuity === 'dcau' && !movedIds.has(x.id)).flatMap((x) => x.units);
  t.continuity = 'dcau';
  for (const u of t.units) {
    const p = c.units[u.id]; if (!p) throw new Error(`no placement for ${u.id}`);
    const au = data.dc!.titles.flatMap((x) => x.units).find((x: any) => x.id === p.anchor);
    if (!au) throw new Error(`anchor ${p.anchor} missing`);
    claim('dc', 'dcau', p.order, u.id);
    const next = dcauUnits.map((x: any) => x.in_universe.order_index).filter((o: number) => o > p.order).sort((x: number, y: number) => x - y)[0];
    u.timeline_branch = au.timeline_branch;
    u.in_universe = { start: null, end: null, label: p.label, precision: 'relative', confidence: 'inferred', note: `Placed after the show it ties into (${p.label.replace(/^After /, '')}); comics run on a sliding timescale and no in-universe date is given. Release order is the only basis.`, order_index: p.order, relative_to: { after: p.anchor, before: dcauUnits.find((x: any) => x.in_universe.order_index === next)?.id ?? null } };
  }
  if (!t.notes.startsWith(TIE)) t.notes = `${TIE} Moved from "DC Animated Universe comics" by the screen tie-in comics migration. ${t.notes}`;
  moved++;
}
log.push(`dcau: ${moved} comics moved into the screen continuity`);
{ // drop the old comics continuity once nothing is left in it
  const cf = 'data/dc/continuities.json'; const C = read(cf); const cs: any[] = Array.isArray(C) ? C : C.continuities;
  if (!data.dc!.titles.some((x) => x.continuity === OLD) && cs.some((x) => x.id === OLD)) { const rest = cs.filter((x) => x.id !== OLD); write(cf, Array.isArray(C) ? rest : { ...C, continuities: rest }); log.push('removed empty continuity ' + OLD); }
}

for (const uni of ['marvel', 'dc']) {
  const { T, titles } = data[uni]!;
  save(uni, T, [...titles, ...fresh[uni]!]);
  log.push(`${uni}: ${fresh[uni]!.length} titles (${fresh[uni]!.flatMap((t) => t.units).length} units)`);
}
console.log(log.join('\n'));

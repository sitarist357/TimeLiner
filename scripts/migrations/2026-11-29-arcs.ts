// Story arcs, sagas and eras (wave 8). Each research file (archived as data/sources/research/arcs-<universe>.json, every
// boundary cited to a revision permalink) gives: grouping schemes (replaced wholesale, e.g. saga + arc with arc.parent =
// saga), which continuities use them, whole-unit values, and `segments`: cited episode/chapter ranges inside a unit (an
// arc inside an anime season or a manga run). Unit ids and story order are never changed. Idempotent.
// Usage: tsx scripts/migrations/2026-11-29-arcs.ts data/sources/research/arcs-*.json
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { plainWikitext } from '../../src/domain/wikitext.ts';

const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const write = (f: string, v: unknown) => writeFileSync(f, JSON.stringify(v, null, 2) + '\n');
const unisFile = 'data/universes.json';
const unis: any[] = read(unisFile);
let changes = 0;
const set = (o: any, k: string, v: unknown) => { if (JSON.stringify(o[k]) !== JSON.stringify(v)) { o[k] = v; changes++; } };

for (const file of process.argv.slice(2)) {
  const R = read(file);
  const u = unis.find((x) => x.id === R.universe);
  if (!u) throw new Error(`${file}: unknown universe ${R.universe}`);
  const cf = `data/${u.data_dir}/continuities.json`, tf = `data/${u.data_dir}/titles.json`;
  const conts: any[] = read(cf), titles: any[] = read(tf);
  const units = new Map<string, any>();
  for (const t of titles) for (const x of t.units) units.set(x.id, x);

  // Schemes: parents first, so the universe lists them in a natural order.
  const incoming: any[] = R.schemes ?? [];
  const depth = (s: any): number => (s.parent_scheme ? 1 + depth(incoming.find((x) => x.id === s.parent_scheme) ?? { parent_scheme: null }) : 0);
  for (const s of [...incoming].sort((a, b) => depth(a) - depth(b))) {
    const scheme = { id: s.id, label: s.label, parent_scheme: s.parent_scheme ?? null,
      values: s.values.map((v: any) => ({ id: v.id, label: plainWikitext(v.label), order: v.order, parent: v.parent ?? null })) };
    const i = u.grouping_schemes.findIndex((g: any) => g.id === scheme.id);
    if (i < 0) { u.grouping_schemes.push(scheme); changes++; }
    else if (JSON.stringify(u.grouping_schemes[i]) !== JSON.stringify(scheme)) { u.grouping_schemes[i] = scheme; changes++; }
  }
  for (const [cid, ids] of Object.entries<string[]>(R.continuity_schemes ?? {})) {
    const c = conts.find((x) => x.id === cid);
    if (!c) throw new Error(`${file}: unknown continuity ${cid}`);
    for (const id of ids) if (!c.grouping_schemes.includes(id)) { c.grouping_schemes.push(id); changes++; }
  }
  for (const k of R.replace_unit_groupings ?? []) {
    for (const x of units.values()) if (k in x.groupings && !(R.unit_groupings?.[x.id] && k in R.unit_groupings[x.id])) { delete x.groupings[k]; changes++; }
  }
  for (const [uid, g] of Object.entries<Record<string, string>>(R.unit_groupings ?? {})) {
    const x = units.get(uid);
    if (!x) throw new Error(`${file}: unknown unit ${uid}`);
    for (const [k, v] of Object.entries(g)) if (x.groupings[k] !== v) { x.groupings[k] = v; changes++; }
    // a whole-unit value needs its scheme enabled on the unit's continuity
    const cont = conts.find((c) => c.id === titles.find((tt) => tt.units.includes(x)).continuity);
    for (const k of Object.keys(g)) if (cont && !cont.grouping_schemes.includes(k)) { cont.grouping_schemes.push(k); changes++; }
  }
  // Units split later (e.g. a manga run into volumes) are aliases now; their segments were carried over by the split.
  const aliased = new Set(Object.keys(existsSync(`data/${u.data_dir}/aliases.json`) ? read(`data/${u.data_dir}/aliases.json`) : {}));
  for (const [uid, segs] of Object.entries<any[]>(R.segments ?? {})) {
    if (aliased.has(uid)) continue;
    // a single-unit title's unit id is the title id: tolerate research that named it "<title>-s1"
    const x = units.get(uid) ?? (uid.endsWith('-s1') ? units.get(uid.slice(0, -3)) : undefined);
    if (!x) throw new Error(`${file}: unknown unit ${uid}`);
    set(x, 'segments', segs.map((s) => ({
      label: plainWikitext(s.label),
      range: { kind: s.range.kind, from: s.range.from, to: s.range.to ?? null },
      groupings: s.groupings,
      filler: Boolean(s.filler),
      source_url: s.source_url,
      note: plainWikitext(s.note ?? ''),
    })));
  }
  write(cf, conts);
  write(tf, titles);
}
write(unisFile, unis);
console.log(`arcs: ${changes} change(s)`);

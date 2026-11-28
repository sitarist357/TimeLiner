// In-universe years and groupings from research that also reads fan wikis (Fandom, Coppermind, TARDIS Data Core)
// alongside Wikipedia. Each research file (archived in data/sources/research/dates-<universe>.json, with quotes and
// revision permalinks) proposes: calendar changes for continuities that were ordered-only, per-unit dates, and
// grouping schemes (e.g. One Piece sagas). Story order (order_index) is never changed here. Idempotent.
// Usage: tsx scripts/migrations/2026-11-28-fan-wiki-dates.ts data/sources/research/dates-*.json
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { plainWikitext } from '../../src/domain/wikitext.ts';

const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const write = (f: string, v: unknown) => writeFileSync(f, JSON.stringify(v, null, 2) + '\n');
const unisFile = 'data/universes.json';
const unis = read(unisFile);
const uniList: any[] = Array.isArray(unis) ? unis : unis.universes;
let dated = 0, calendars = 0, grouped = 0;

for (const file of process.argv.slice(2)) {
  const R = read(file);
  const uni = R.universe as string;
  const u = uniList.find((x) => x.id === uni);
  if (!u || !existsSync(`data/${u.data_dir}/titles.json`)) throw new Error(`${file}: unknown universe ${uni}`);
  const cf = `data/${u.data_dir}/continuities.json`, tf = `data/${u.data_dir}/titles.json`;
  const conts: any[] = read(cf), titles: any[] = read(tf);
  const units = new Map<string, { unit: any; title: any }>();
  for (const t of titles) for (const x of t.units) units.set(x.id, { unit: x, title: t });

  for (const [cid, c] of Object.entries<any>(R.continuities ?? {})) {
    const dc = conts.find((x) => x.id === cid);
    if (!dc) throw new Error(`${file}: unknown continuity ${cid}`);
    if (c.calendar && JSON.stringify(dc.calendar) !== JSON.stringify(c.calendar)) { dc.calendar = c.calendar; calendars++; }
    for (const s of c.source_urls ?? []) if (!dc.source_urls.includes(s)) dc.source_urls.push(s);
  }
  const calOf = (t: any) => conts.find((x) => x.id === t.continuity)!.calendar.kind;

  for (const [uid, d] of Object.entries<any>(R.units ?? {})) {
    const hit = units.get(uid);
    if (!hit) throw new Error(`${file}: unknown unit ${uid}`);
    if (calOf(hit.title) === 'ordered-only') throw new Error(`${file}: ${uid} is in an ordered-only continuity`);
    const iu = hit.unit.in_universe;
    const clean = (p: any) => (p ? Object.fromEntries(Object.entries({ y: p.y, m: p.m, d: p.d }).filter(([, v]) => v != null)) : null);
    const next = { ...iu, start: clean(d.start), end: clean(d.end ?? d.start), label: plainWikitext(d.label), precision: d.precision, confidence: d.confidence, note: plainWikitext(d.note), relative_to: null };
    if (JSON.stringify(next) !== JSON.stringify(iu)) { hit.unit.in_universe = next; dated++; }
    hit.unit.source_urls = [...new Set([...(hit.unit.source_urls ?? []), ...(d.source_urls ?? [])])];
  }

  // Optional `order_after: {unit: anchor}`: an undated unit placed just after the anchor (fixes upcoming seasons that a
  // release-date sort had put first).
  for (const [uid, anchor] of Object.entries<any>(R.order_after ?? {})) {
    const a = units.get(anchor)?.unit, x = units.get(uid)?.unit;
    if (!a || !x) throw new Error(`${file}: order_after ${uid} → ${anchor}: unknown unit`);
    x.in_universe.order_index = a.in_universe.order_index + 1;
  }
  // Optional `reorder: [continuity ids]`: story order re-sorted by the new dates (start, then old order). An undated
  // unit keeps its place right after the unit that preceded it before, so relative placements survive.
  for (const cid of R.reorder ?? []) {
    const list = [...units.values()].filter((x) => x.title.continuity === cid).map((x) => x.unit)
      .sort((a, b) => a.in_universe.order_index - b.in_universe.order_index);
    const key = (s: any) => (s ? s.y * 10000 + (s.m ?? 0) * 100 + (s.d ?? 0) : null);
    const datedSorted = list.filter((x) => x.in_universe.start).sort((a, b) => key(a.in_universe.start)! - key(b.in_universe.start)! || a.in_universe.order_index - b.in_universe.order_index);
    const out: any[] = [...datedSorted];
    list.forEach((x, i) => {
      if (x.in_universe.start) return;
      const prev = list.slice(0, i).reverse().find((p) => out.includes(p));
      out.splice(prev ? out.indexOf(prev) + 1 : 0, 0, x);
    });
    out.forEach((x, i) => { x.in_universe.order_index = (i + 1) * 10; });
  }

  // Continuities that gained a calendar: their undated units already had a known story position (ordered-only), so
  // anchor each one to its neighbours (relative_to) and it stays on the timeline instead of dropping to "no placement".
  for (const cid of Object.keys(R.continuities ?? {})) {
    const list = [...units.values()].filter((x) => x.title.continuity === cid).map((x) => x.unit)
      .sort((a, b) => a.in_universe.order_index - b.in_universe.order_index);
    list.forEach((x, i) => {
      if (x.in_universe.start || x.in_universe.relative_to) return;
      x.in_universe.relative_to = { after: list[i - 1]?.id ?? null, before: list[i + 1]?.id ?? null };
    });
  }

  for (const g of R.groupings ?? []) {
    const scheme = { id: g.scheme.id, label: g.scheme.label, parent_scheme: g.scheme.parent_scheme ?? null,
      values: g.scheme.values.map((v: any) => ({ id: v.id, label: v.label, order: v.order, parent: v.parent ?? null })) };
    const i = u.grouping_schemes.findIndex((s: any) => s.id === scheme.id);
    if (i >= 0) u.grouping_schemes[i] = scheme; else u.grouping_schemes.push(scheme);
    for (const cid of g.continuities) {
      const dc = conts.find((x) => x.id === cid);
      if (!dc) throw new Error(`${file}: unknown continuity ${cid}`);
      if (!dc.grouping_schemes.includes(scheme.id)) dc.grouping_schemes.push(scheme.id);
    }
    for (const [uid, v] of Object.entries<any>(g.assign)) {
      const hit = units.get(uid);
      if (!hit) throw new Error(`${file}: unknown unit ${uid}`);
      if (hit.unit.groupings[scheme.id] !== v) { hit.unit.groupings[scheme.id] = v; grouped++; }
    }
  }
  write(cf, conts);
  write(tf, titles);
}
write(unisFile, unis);
console.log(`fan-wiki dates: ${dated} unit date(s), ${calendars} calendar change(s), ${grouped} grouping assignment(s)`);

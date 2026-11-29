// Split a whole-run manga unit into one unit per collected volume (plus one for chapters not yet collected), from a
// cited volume list (archived in data/sources/research/<file>.json: volume number, title, Japanese release date, chapter
// list with titles, source revision). Each volume gets its chapters, the run's arc segments clipped to its chapter
// range, and an in-universe year from a cited story boundary. The old unit id becomes an alias of all the new ones, so
// a reader who had marked the whole run keeps every volume marked. Idempotent.
// Usage: tsx scripts/migrations/2026-11-29-manga-volumes.ts one-piece one-piece-manga data/sources/research/op-volumes.json
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const [universe, titleId, file] = process.argv.slice(2);
if (!universe || !titleId || !file) throw new Error('usage: <universe> <title id> <volumes file>');
const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const write = (f: string, v: unknown) => writeFileSync(f, JSON.stringify(v, null, 2) + '\n');
const u = (read('data/universes.json') as any[]).find((x) => x.id === universe);
const tf = `data/${u.data_dir}/titles.json`, af = `data/${u.data_dir}/aliases.json`;
const titles: any[] = read(tf);
const aliases: Record<string, string[]> = existsSync(af) ? read(af) : {};
const t = titles.find((x) => x.id === titleId);
if (!t) throw new Error(`unknown title ${titleId}`);
const V = read(file);
const today = new Date().toISOString().slice(0, 10);

// The template: the whole-run unit (first run), or the first volume (re-runs).
const template = t.units.find((x: any) => x.id === titleId) ?? t.units[0];
const runSegments: any[] = t.units.find((x: any) => x.id === titleId)?.segments
  ?? t.units.flatMap((x: any) => x.segments ?? []).reduce((acc: any[], s: any) => {
    // re-run: merge clipped segments back into run segments (same arc and source, contiguous)
    const last = acc.at(-1);
    if (last && last.groupings.arc === s.groupings.arc && last.filler === s.filler && last.note === s.note && last.range.to !== null && s.range.from === last.range.to + 1) last.range.to = s.range.to;
    else acc.push(structuredClone(s));
    return acc;
  }, []);
// Re-run: a segment reaching the last known chapter is still running.
const lastChapter = Math.max(...t.units.flatMap((x: any) => (x.chapters ?? []).map((c: any) => c.n)), 0);
if (!t.units.some((x: any) => x.id === titleId)) for (const s of runSegments) if (s.range.to === lastChapter) s.range.to = null;

// In-universe, from the volumes file:
// - `boundary`: {arc, before, after, era, source}, e.g. One Piece. Volumes before the first chapter of `arc` get the
//   year `before`, volumes after it get `after`, and a volume that straddles it gets the range.
// - no boundary: each volume keeps the whole run's in-universe data (dated runs note that the range is the run's).
const B = V.boundary ?? null;
const baseNote = template.in_universe.note.replace(/\s*Volumes are dated.*$/, '').replace(/\s*\(The whole run's dates; volumes are not dated one by one\.\)$/, '');
const boundary = B ? runSegments.find((s) => s.groupings.arc === B.arc) : null;
if (B && !boundary) throw new Error(`no ${B.arc} segment to place the boundary`);
const skip = boundary ? (boundary.range.from as number) : Infinity;
const iu = (from: number, to: number, order: number) => {
  if (!B) {
    const t = template.in_universe;
    return { ...structuredClone(t), note: t.start ? `${baseNote} (The whole run's dates; volumes are not dated one by one.)` : t.note, order_index: order, relative_to: null };
  }
  const pre = to < skip, post = from >= skip;
  const [a, b] = pre ? [B.before, B.before] : post ? [B.after, B.after] : [B.before, B.after];
  const label = a === b ? `${a} (${B.era})` : `${a}–${b} (${B.era})`;
  return {
    start: { y: a }, end: { y: b }, label, precision: a === b ? 'year' : 'range', confidence: 'inferred',
    note: `${baseNote} Volumes are dated by which side of the boundary their chapters fall: ${boundary!.label} starts at chapter ${skip} (${B.source}).`,
    order_index: order, relative_to: null,
  };
};
// A run segment belongs to a volume when one of the volume's chapters falls inside it; its range is clipped to the
// volume's chapters in it (by membership, so side chapters numbered 88.5 or -108 never drag in unrelated arcs).
const clip = (nums: number[], last = false) => runSegments.flatMap((s) => {
  const inside = nums.filter((n) => n >= s.range.from && n <= (s.range.to ?? Infinity));
  if (!inside.length) return [];
  return [{ ...structuredClone(s), range: { kind: 'chapter', from: Math.min(...inside), to: last && s.range.to === null ? null : Math.max(...inside) } }];
});
const pad = (n: number) => String(n).padStart(3, '0');
const units: any[] = V.volumes.map((v: any, i: number) => {
  const nums: number[] = v.chapters.map((c: any) => c.n);
  const main = nums.filter((n) => Number.isInteger(n) && n > 0);
  const from = main.length ? Math.min(...main) : null, to = main.length ? Math.max(...main) : null;
  return {
    ...structuredClone(template),
    id: `${titleId}-v${pad(v.n)}`,
    label: v.title ? `Volume ${v.n}: ${v.title}` : `Volume ${v.n}`,
    episode_count: null, pages: null,
    in_universe: iu(from ?? 0, to ?? 0, (i + 1) * 10),
    release: { date: v.release_date, end_date: null, year: Number(v.release_date.slice(0, 4)), note: `Japanese release${V.publisher ? ` (${V.publisher})` : ''}.${from !== null ? ` Chapters ${from}–${to}.` : ''}` },
    status: v.release_date <= today ? 'released' : 'upcoming',
    source_urls: [v.source_url],
    notes: '',
    segments: clip(nums),
    chapters: v.chapters.map((c: any) => ({ n: c.n, title: c.title })),
  };
});
const un = V.uncollected_chapters ?? [];
if (un.length && !V.uncollected_first_month) console.log(`  ${un.length} uncollected chapter(s) left out: the source gives them no publication date`);
if (un.length && V.uncollected_first_month) {
  const nums: number[] = un.map((c: any) => c.n);
  const from = Math.min(...nums), to = Math.max(...nums);
  units.push({
    ...structuredClone(template),
    id: `${titleId}-uncollected`,
    label: `Chapters ${from}–${to} (not yet in a volume)`,
    episode_count: null, pages: null,
    in_universe: iu(from, to, (units.length + 1) * 10),
    release: { date: V.uncollected_first_month, end_date: V.uncollected_last_month ?? null, year: Number(V.uncollected_first_month.slice(0, 4)), note: V.uncollected_note },
    status: 'released',
    source_urls: [un[0].source_url],
    notes: '',
    segments: clip(nums, true),
    chapters: un.map((c: any) => ({ n: c.n, title: c.title })),
  });
}
for (const x of units) { delete x.segments_note; if (!x.segments.length) delete x.segments; }

// Story order: the volumes take the run's place among the continuity's other units (on ties the other titles keep
// precedence), then the continuity is renumbered; references to the old run id move to the first/last volume.
const pos = Math.min(...t.units.map((u: any) => u.in_universe.order_index));
const others = titles.filter((x) => x.continuity === t.continuity && x.id !== t.id).flatMap((x) => x.units)
  .sort((a: any, b: any) => a.in_universe.order_index - b.in_universe.order_index);
const at = others.findIndex((u: any) => u.in_universe.order_index > pos);
const seq = at < 0 ? [...others, ...units] : [...others.slice(0, at), ...units, ...others.slice(at)];
seq.forEach((u: any, i: number) => { u.in_universe.order_index = (i + 1) * 10; });
for (const x of titles.flatMap((tt) => tt.units)) {
  const r = x.in_universe.relative_to;
  if (r?.after === titleId) r.after = units.at(-1).id;
  if (r?.before === titleId) r.before = units[0].id;
}
const before = JSON.stringify(t.units);
t.units = units;
const ids = units.map((x) => x.id);
const prevAliases = JSON.stringify(aliases[titleId]);
aliases[titleId] = ids;
write(tf, titles);
write(af, aliases);
console.log(`manga volumes: ${units.length} unit(s); ${before === JSON.stringify(t.units) && prevAliases === JSON.stringify(ids) ? 'no change' : 'changed'}`);

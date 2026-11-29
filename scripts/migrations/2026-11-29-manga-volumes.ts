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

// In-universe: the story present per the continuity (One Piece: SBS vol. 113, 1541; pre-timeskip 1539). The timeskip
// boundary is the first chapter of the first post-timeskip arc, from the cited arc list.
const boundaryArc = 'return-to-sabaody-arc';
const boundary = runSegments.find((s) => s.groupings.arc === boundaryArc);
if (!boundary) throw new Error(`no ${boundaryArc} segment to place the timeskip`);
const skip = boundary.range.from as number;
const baseNote = template.in_universe.note.replace(/\s*Volumes are dated.*$/, '');
const iu = (from: number, to: number, order: number) => {
  const pre = to < skip, post = from >= skip;
  const [a, b] = pre ? [1539, 1539] : post ? [1541, 1541] : [1539, 1541];
  const label = a === b ? `${a} (Sea Circle)` : `${a}–${b} (Sea Circle)`;
  return {
    start: { y: a }, end: { y: b }, label, precision: a === b ? 'year' : 'range', confidence: 'inferred',
    note: `${baseNote} Volumes are dated by which side of the timeskip their chapters fall: the post-timeskip story starts with the ${boundary.label} at chapter ${skip} (One Piece Wiki, Story Arcs).`,
    order_index: order, relative_to: null,
  };
};
const clip = (from: number, to: number, last = false) => runSegments
  .filter((s) => s.range.from <= to && (s.range.to ?? Infinity) >= from)
  .map((s) => ({ ...structuredClone(s), range: { kind: 'chapter', from: Math.max(s.range.from, from), to: last && s.range.to === null ? null : Math.min(s.range.to ?? to, to) } }));

const pad = (n: number) => String(n).padStart(3, '0');
const units: any[] = V.volumes.map((v: any, i: number) => {
  const from = v.chapters[0].n, to = v.chapters.at(-1).n;
  return {
    ...structuredClone(template),
    id: `${titleId}-v${pad(v.n)}`,
    label: `Volume ${v.n}: ${v.title}`,
    episode_count: null, pages: null,
    in_universe: iu(from, to, (i + 1) * 10),
    release: { date: v.release_date, end_date: null, year: Number(v.release_date.slice(0, 4)), note: `Japanese release (Shueisha). Chapters ${from}–${to}.` },
    status: v.release_date <= today ? 'released' : 'upcoming',
    source_urls: [v.source_url],
    notes: '',
    segments: clip(from, to),
    chapters: v.chapters.map((c: any) => ({ n: c.n, title: c.title })),
  };
});
const un = V.uncollected_chapters ?? [];
if (un.length) {
  const from = un[0].n, to = un.at(-1).n;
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
    segments: clip(from, to, true),
    chapters: un.map((c: any) => ({ n: c.n, title: c.title })),
  });
}
for (const x of units) { delete x.segments_note; if (!x.segments.length) delete x.segments; }

const before = JSON.stringify(t.units);
t.units = units;
const ids = units.map((x) => x.id);
const prevAliases = JSON.stringify(aliases[titleId]);
aliases[titleId] = ids;
write(tf, titles);
write(af, aliases);
console.log(`manga volumes: ${units.length} unit(s); ${before === JSON.stringify(t.units) && prevAliases === JSON.stringify(ids) ? 'no change' : 'changed'}`);

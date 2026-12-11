// Story events for more universes (R-112 stage D) from reviewed research archived as
// data/sources/research/events-<universe>.json (an array of StoryEvent objects, each naming its own continuities and
// citing a pinned wiki revision). Writes data/<data_dir>/events.json. Idempotent (rewrites the file from the archive).
// Usage: tsx scripts/migrations/2026-12-10-story-events.ts [universe…]   (default: every events-*.json archive)
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { EventsFile } from '../../src/domain/schema.ts';
import { plainWikitext } from '../../src/domain/wikitext.ts';

const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const dir = 'data/sources/research';
const wanted = process.argv.slice(2);
const all = readdirSync(dir).filter((f) => /^events-.+\.json$/.test(f)).map((f) => f.slice(7, -5));
const universes = read('data/universes.json') as { id: string; data_dir: string }[];
for (const id of wanted.length ? wanted : all) {
  const u = universes.find((x) => x.id === id);
  if (!u) throw new Error(`unknown universe ${id}`);
  const raw = read(`${dir}/events-${id}.json`) as any[];
  const out = EventsFile.parse(raw.map((e) => ({
    id: e.id, continuities: e.continuities, label: plainWikitext(e.label),
    start: e.start, end: e.end ?? e.start, precision: e.precision, confidence: e.confidence,
    note: plainWikitext(e.note ?? ''), chapters: e.chapters ?? [], episodes: e.episodes ?? [],
    groupings: e.groupings ?? {}, place: e.place ?? null,
    ...(e.shown_in?.length ? { shown_in: e.shown_in } : {}), ...(e.branches?.length ? { branches: e.branches } : {}), source_url: e.source_url,
  })));
  writeFileSync(`data/${u.data_dir}/events.json`, JSON.stringify(out, null, 2) + '\n');
  console.log(`${id}: ${out.length} events`);
}

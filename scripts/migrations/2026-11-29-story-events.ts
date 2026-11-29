// Story events from cited research (archived as data/sources/research/<file>.json) into data/<universe>/events.json.
// Each event applies to the listed continuities (default: all given on the command line); events whose only source is
// an anime-only special (disputed, note names it) go to the anime continuity only. Idempotent (rewrites the file).
// Usage: tsx scripts/migrations/2026-11-29-story-events.ts one-piece data/sources/research/op-events.json one-piece-manga one-piece-anime
import { readFileSync, writeFileSync } from 'node:fs';
import { plainWikitext } from '../../src/domain/wikitext.ts';

const [universe, file, ...conts] = process.argv.slice(2);
if (!universe || !file || !conts.length) throw new Error('usage: <universe> <research file> <continuity ids…>');
const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const u = (read('data/universes.json') as any[]).find((x) => x.id === universe);
const R = read(file);
const animeOnly = conts.find((c) => /anime/.test(c));
const out = R.events.map((e: any) => {
  const onlyAnime = animeOnly && e.confidence === 'disputed' && /Strong World/i.test(e.note ?? '');
  const extra = (e.extra_source_urls ?? []).filter((x: string) => x !== e.source_url);
  return {
    id: e.id, continuities: onlyAnime ? [animeOnly] : conts, label: plainWikitext(e.label),
    start: e.start, end: e.end ?? e.start, precision: e.precision, confidence: e.confidence,
    note: plainWikitext(e.note ?? '') + (extra.length ? ` Also: ${extra.join(' ')}` : ''),
    chapters: e.chapters ?? [], episodes: e.episodes ?? [], groupings: e.arc ? { arc: e.arc } : {}, place: e.place ?? null, source_url: e.source_url,
  };
});
writeFileSync(`data/${u.data_dir}/events.json`, JSON.stringify(out, null, 2) + '\n');
console.log(`story events: ${out.length}`);

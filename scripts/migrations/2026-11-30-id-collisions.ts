// Ids that collided across universes built in separate batches (continuity ids must be unique across the dataset),
// plus a crossover title researched twice. Renames touch only the later-built universe. Idempotent.
// Usage: tsx scripts/migrations/2026-11-30-id-collisions.ts
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const write = (f: string, v: unknown) => writeFileSync(f, JSON.stringify(v, null, 2) + '\n');
let n = 0;

const RENAMES: [universe: string, from: string, to: string][] = [
  ['peaky-blinders', 'pb-main', 'peaky-main'], // Prison Break keeps pb-main
  ['squid-game', 'sg-main', 'squid-main'], // Steins;Gate keeps sg-main
  ['scooby-doo', 'sd-live-action', 'scooby-live-action'], // Sakamoto Days keeps sd-live-action
];
const unis: any[] = read('data/universes.json');
for (const [u, from, to] of RENAMES) {
  const cf = `data/${u}/continuities.json`, tf = `data/${u}/titles.json`;
  if (!existsSync(cf)) continue;
  const C: any[] = read(cf), T: any[] = read(tf);
  for (const c of C) if (c.id === from) { c.id = to; n++; }
  for (const t of T) if (t.continuity === from) { t.continuity = to; n++; }
  const uu = unis.find((x) => x.id === u);
  if (uu?.default_continuity === from) { uu.default_continuity = to; n++; }
  write(cf, C); write(tf, T);
}
write('data/universes.json', unis);

// Freddy vs. Jason already lives in friday-the-13th; the Elm Street research added a second copy. Keep one.
const ef = 'data/a-nightmare-on-elm-street/titles.json';
if (existsSync(ef) && existsSync('data/friday-the-13th/titles.json') && read('data/friday-the-13th/titles.json').some((t: any) => t.id === 'freddy-vs-jason')) {
  const T: any[] = read(ef);
  const keep = T.filter((t) => t.id !== 'freddy-vs-jason');
  if (keep.length !== T.length) {
    n++;
    for (const t of keep) {
      for (const x of t.units) {
        const r = x.in_universe.relative_to;
        if (r?.after === 'freddy-vs-jason') r.after = null;
        if (r?.before === 'freddy-vs-jason') r.before = null;
      }
    }
    write(ef, keep);
  }
}

// Studio labels that were raw ids.
const S: any[] = read('data/registry/studios.json');
for (const [id, label] of [['5pb', '5pb.'], ['3hz', '3Hz']]) {
  const s = S.find((x) => x.id === id);
  if (s && s.label === s.id) { s.label = label; n++; }
}
write('data/registry/studios.json', S);
console.log(`id collisions: ${n} change(s)`);

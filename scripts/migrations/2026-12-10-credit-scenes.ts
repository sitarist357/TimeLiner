// Usage: tsx scripts/migrations/2026-12-10-credit-scenes.ts
// Mid- and post-credits scenes (R-112) from the reviewed research files data/sources/research/credit-scenes-<universe>.json:
//   { "universe": "marvel", "units": [ { "unit": "<unit id>", "source_url": "…&oldid=…", "note": "",
//       "scenes": [ { "kind": "mid-credits"|"post-credits", "summary": "…", "characters": [], "pays_off": [], "note": "", "source_url": null } ] } ] }
// Each listed unit's `credit_scenes` is set from the file (so re-running is idempotent, and a corrected file re-applies).
// Units not listed are left alone (absent = not checked yet).
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

/* eslint-disable @typescript-eslint/no-explicit-any */
const read = (p: string) => JSON.parse(readFileSync(p, 'utf8'));
const DIR = 'data/sources/research';
const dirOf = new Map<string, string>((read('data/universes.json') as any[]).map((u) => [u.id, u.data_dir]));

let set = 0;
for (const f of readdirSync(DIR).filter((x) => /^credit-scenes-.+\.json$/.test(x)).sort()) {
  const spec = read(`${DIR}/${f}`);
  const tfile = `data/${dirOf.get(spec.universe) ?? spec.universe}/titles.json`;
  const raw = read(tfile);
  const titles: any[] = Array.isArray(raw) ? raw : raw.titles;
  const units = new Map<string, any>(titles.flatMap((t) => t.units.map((u: any) => [u.id, u])));
  for (const e of spec.units) {
    const u = units.get(e.unit);
    if (!u) throw new Error(`${f}: unknown unit ${e.unit}`);
    u.credit_scenes = {
      scenes: e.scenes.map((s: any) => ({
        kind: s.kind, summary: s.summary, characters: s.characters ?? [], pays_off: s.pays_off ?? [],
        note: s.note ?? '', source_url: s.source_url ?? null,
      })),
      source_url: e.source_url, note: e.note ?? '',
    };
    set++;
  }
  writeFileSync(tfile, JSON.stringify(Array.isArray(raw) ? titles : { ...raw, titles }, null, 2) + '\n', 'utf8');
}
console.log(`units with credit scenes set: ${set}`);

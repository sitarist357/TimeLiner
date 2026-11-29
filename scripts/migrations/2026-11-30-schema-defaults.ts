// Production reads the data JSON as is (no schema, so no defaults). Any field the schema would default must be present
// in the file itself, or the app sees undefined (a title without `constituents` blanked the app, 2026-11-29). This writes
// the missing defaulted fields into every data file, keeping existing keys and their order (new keys are appended).
// `npm run verify` reports any field still missing (raw-missing-field). Idempotent.
// Usage: tsx scripts/migrations/2026-11-30-schema-defaults.ts
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import type { z } from 'zod';
import {
  AliasesFile, ContinuitiesFile, EventsFile, MapsFile, PlacesFile, PlatformsFile, StudiosFile, TagsFile, TitlesFile, UniversesFile,
} from '../../src/domain/schema.ts';

let added = 0;
/** Add keys present in `parsed` but missing in `raw` (recursively), preserving raw's key order. */
function fill(raw: any, parsed: any): any {
  if (Array.isArray(parsed) && Array.isArray(raw)) return raw.map((x, i) => fill(x, parsed[i]));
  if (parsed && typeof parsed === 'object' && raw && typeof raw === 'object' && !Array.isArray(raw)) {
    for (const [k, v] of Object.entries(parsed)) {
      if (v === undefined) continue;
      if (!(k in raw)) { raw[k] = v; added++; } else raw[k] = fill(raw[k], v);
    }
  }
  return raw;
}
function fix(file: string, schema: z.ZodTypeAny) {
  if (!existsSync(file)) return;
  const raw = JSON.parse(readFileSync(file, 'utf8'));
  const r = schema.safeParse(raw);
  if (!r.success) { console.log(`  skip ${file}: does not parse (${r.error.issues[0]?.message})`); return; }
  const before = added;
  const out = fill(raw, r.data);
  if (added !== before) writeFileSync(file, JSON.stringify(out, null, 2) + '\n');
}

fix('data/universes.json', UniversesFile);
fix('data/registry/studios.json', StudiosFile);
fix('data/registry/platforms.json', PlatformsFile);
for (const u of JSON.parse(readFileSync('data/universes.json', 'utf8'))) {
  const d = path.join('data', u.data_dir);
  fix(path.join(d, 'continuities.json'), ContinuitiesFile);
  fix(path.join(d, 'titles.json'), TitlesFile);
  fix(path.join(d, 'tags.json'), TagsFile);
  fix(path.join(d, 'aliases.json'), AliasesFile);
  fix(path.join(d, 'maps.json'), MapsFile);
  fix(path.join(d, 'places.json'), PlacesFile);
  fix(path.join(d, 'events.json'), EventsFile);
}
console.log(`schema defaults: ${added} field(s) added`);

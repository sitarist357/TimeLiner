import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { ALL_KEYS, CATEGORIES } from '../src/state/storage.ts';

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? files(p) : /\.tsx?$/.test(f) ? [p] : []; });
}

describe('your data on this device', () => {
  it('every timeliner.* key used in the app is listed (so it can be seen and cleared)', () => {
    const used = new Set<string>();
    for (const f of files('src')) for (const m of readFileSync(f, 'utf8').matchAll(/['"`](timeliner\.[a-z0-9.-]+\.v\d+)['"`]/g)) used.add(m[1]!);
    expect(used.size).toBeGreaterThan(5);
    for (const k of used) expect(ALL_KEYS, `${k} is missing from CATEGORIES in src/state/storage.ts`).toContain(k);
  });
  it('descriptions count entries and say nothing when empty', () => {
    const done = CATEGORIES.find((c) => c.id === 'done')!;
    expect(done.describe([null])).toBeNull();
    expect(done.describe([JSON.stringify({ a: '2026-01-01', b: '2026-02-01' })])).toMatch(/^2 entries marked done/);
    const history = CATEGORIES.find((c) => c.id === 'history')!;
    expect(history.describe([JSON.stringify({ last: '2026-12-31', previous: null }), null])).toBe('Last visit on 2026-12-31');
  });
});

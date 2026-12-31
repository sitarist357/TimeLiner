// "Continue watching": per universe, how far you are and what comes next in its default continuity's story order.
// Recomputed for loaded universes whenever progress changes; universes not loaded keep their last stored entry.
import type { Row } from '../domain/model.ts';
import type { Universe } from '../domain/schema.ts';
import { nextUp, sortRows } from '../domain/views.ts';

export const CONTINUE_KEY = 'timeliner.continue.v1';
export interface ContinueEntry { u: string; c: string; name: string; accent: string; nextKey: string | null; nextName: string | null; done: number; total: number; at: string }

export function readContinue(): Record<string, ContinueEntry> {
  try { const j = JSON.parse(localStorage.getItem(CONTINUE_KEY) ?? '{}'); return j && typeof j === 'object' && !Array.isArray(j) ? j : {}; } catch { return {}; }
}

/** Entries for the universes in `rows` where at least one entry is done (pure). */
export function continueEntries(rows: Row[], universes: Universe[], watched: Record<string, string>): ContinueEntry[] {
  const out: ContinueEntry[] = [];
  for (const u of universes) {
    const mine = rows.filter((r) => r.universe.id === u.id && r.continuity.id === u.default_continuity && r.unit.status === 'released');
    const doneAt = mine.map((r) => watched[r.key]).filter((x): x is string => Boolean(x)).sort();
    if (!doneAt.length) continue;
    // Continue after the furthest entry you've finished; earlier gaps don't count (fall back to the first not done).
    const order = sortRows(mine, 'in-universe');
    const done = new Set(Object.keys(watched));
    const furthest = order.map((r) => done.has(r.key)).lastIndexOf(true);
    const next = order.slice(furthest + 1).find((r) => !done.has(r.key)) ?? nextUp(order, done);
    out.push({ u: u.id, c: u.default_continuity, name: u.short_name, accent: u.accent.primary, nextKey: next?.key ?? null, nextName: next?.name ?? null, done: doneAt.length, total: mine.length, at: doneAt.at(-1)! });
  }
  return out;
}

export function storeContinue(entries: ContinueEntry[], loaded: string[]) {
  const all = readContinue();
  for (const id of loaded) delete all[id];
  for (const e of entries) all[e.u] = e;
  try { localStorage.setItem(CONTINUE_KEY, JSON.stringify(all)); } catch { /* storage unavailable */ }
}

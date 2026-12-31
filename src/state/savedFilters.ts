// Named filter sets saved in this browser (one click to re-apply). Stored as the URL query, minus the open title.
import { useCallback, useEffect, useState } from 'react';

export const SAVED_KEY = 'timeliner.saved-filters.v1';
export interface SavedFilter { name: string; qs: string }

/** Drops per-visit keys (open title, panel size) so a saved set only holds filters, sort, view and scope. */
export function savedQuery(qs: string): string {
  const p = new URLSearchParams(qs);
  for (const k of ['unit', 'full']) p.delete(k);
  return p.toString();
}

export function parseSaved(raw: string | null): SavedFilter[] {
  try {
    const j = JSON.parse(raw ?? '[]');
    return Array.isArray(j) ? j.filter((x) => x && typeof x.name === 'string' && typeof x.qs === 'string').map((x) => ({ name: x.name.slice(0, 80), qs: x.qs })) : [];
  } catch { return []; }
}

/** Same name replaces the older entry (case-insensitive), newest first. */
export function addSaved(list: SavedFilter[], name: string, qs: string): SavedFilter[] {
  const n = name.trim().slice(0, 80);
  if (!n) return list;
  return [{ name: n, qs: savedQuery(qs) }, ...list.filter((x) => x.name.toLowerCase() !== n.toLowerCase())];
}

export function useSavedFilters() {
  const [list, setList] = useState<SavedFilter[]>(() => { try { return parseSaved(localStorage.getItem(SAVED_KEY)); } catch { return []; } });
  useEffect(() => { try { localStorage.setItem(SAVED_KEY, JSON.stringify(list)); } catch { /* storage unavailable */ } }, [list]);
  const save = useCallback((name: string, qs: string) => setList((l) => addSaved(l, name, qs)), []);
  const remove = useCallback((name: string) => setList((l) => l.filter((x) => x.name !== name)), []);
  return { list, save, remove };
}

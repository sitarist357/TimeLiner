// "Watched" tracking in localStorage, with export/import and alias migration.
import { useCallback, useEffect, useMemo, useState } from 'react';

export const STORAGE_KEY = 'timeliner.watched.v1';
export const NOTES_KEY = 'timeliner.notes.v1';
export const EPISODES_KEY = 'timeliner.episodes.v1';
/** A personal rating (1–5) and/or note for one entry, kept in this browser and included in export. */
export interface UnitNote { rating?: number; note?: string }
export interface WatchedFile { app: 'timeliner'; version: 1; exported_at?: string; watched: Record<string, string>; notes?: Record<string, UnitNote>; episodes?: Record<string, number> }

/** Episodes done per season (partial progress): positive whole numbers only. */
export function parseEpisodes(raw: unknown): Record<string, number> {
  const out: Record<string, number> = {};
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) if (/^[a-z0-9-]+$/.test(k) && typeof v === 'number' && v >= 1) out[k] = Math.floor(v);
  return out;
}

/** Notes from an export file or storage: unknown keys and empty entries are dropped, ratings clamped to 1–5. */
export function parseNotes(raw: unknown): Record<string, UnitNote> {
  const out: Record<string, UnitNote> = {};
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (!/^[a-z0-9-]+$/.test(k) || !v || typeof v !== 'object') continue;
    const { rating, note } = v as UnitNote;
    const n: UnitNote = {};
    if (typeof rating === 'number' && rating >= 1) n.rating = Math.min(5, Math.round(rating));
    if (typeof note === 'string' && note.trim()) n.note = note.slice(0, 5000);
    if (n.rating || n.note) out[k] = n;
  }
  return out;
}

/** Apply alias map (old unit id -> replacement ids). Unknown ids are kept, never dropped. */
export function migrate(watched: Record<string, string>, aliases: Record<string, string[]>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [id, at] of Object.entries(watched)) {
    const targets = aliases[id];
    if (targets) for (const t of targets) out[t] ??= at;
    else out[id] = at;
  }
  return out;
}

export function parseImport(text: string): Record<string, string> {
  const j = JSON.parse(text);
  if (!j || typeof j !== 'object') throw new Error('Not a JSON object');
  const w = j.watched ?? j; // accept bare maps too
  if (typeof w !== 'object' || Array.isArray(w)) throw new Error('Missing "watched" map');
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(w)) {
    if (!/^[a-z0-9-]+$/.test(k)) continue;
    out[k] = typeof v === 'string' ? v : new Date().toISOString();
  }
  return out;
}

function load(): Record<string, string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return parseImport(raw);
  } catch {
    return {};
  }
}
function save(w: Record<string, string>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ app: 'timeliner', version: 1, watched: w } satisfies WatchedFile));
  } catch {
    /* storage unavailable (private mode): keep in memory only */
  }
}

function migrateNotes(notes: Record<string, UnitNote>, aliases: Record<string, string[]>): Record<string, UnitNote> {
  const out: Record<string, UnitNote> = {};
  for (const [id, n] of Object.entries(notes)) for (const t of aliases[id] ?? [id]) out[t] ??= n;
  return out;
}
function loadEpisodes(): Record<string, number> {
  try { return parseEpisodes(JSON.parse(localStorage.getItem(EPISODES_KEY) ?? '{}')); } catch { return {}; }
}
function migrateEpisodes(eps: Record<string, number>, aliases: Record<string, string[]>): Record<string, number> {
  const out: Record<string, number> = {};
  for (const [id, n] of Object.entries(eps)) { const t = aliases[id]; if (!t || t.length === 1) out[t?.[0] ?? id] ??= n; } // split seasons lose partial counts
  return out;
}
function loadNotes(): Record<string, UnitNote> {
  try { return parseNotes(JSON.parse(localStorage.getItem(NOTES_KEY) ?? '{}')); } catch { return {}; }
}

export function useWatched(aliases: Record<string, string[]>) {
  const [map, setMap] = useState<Record<string, string>>(() => migrate(load(), aliases));
  const [notes, setNotes] = useState<Record<string, UnitNote>>(() => migrateNotes(loadNotes(), aliases));
  const [episodes, setEpisodesMap] = useState<Record<string, number>>(() => migrateEpisodes(loadEpisodes(), aliases));
  useEffect(() => { try { localStorage.setItem(EPISODES_KEY, JSON.stringify(episodes)); } catch { /* storage unavailable */ } }, [episodes]);
  const setEpisodes = useCallback((id: string, n: number) => setEpisodesMap((all) => {
    const next = { ...all };
    if (n >= 1) next[id] = Math.floor(n); else delete next[id];
    return next;
  }), []);
  useEffect(() => { save(map); }, [map]);
  useEffect(() => { try { localStorage.setItem(NOTES_KEY, JSON.stringify(notes)); } catch { /* storage unavailable */ } }, [notes]);
  const setNote = useCallback((id: string, patch: UnitNote) => setNotes((all) => {
    const next = { ...all };
    const merged = parseNotes({ [id]: { ...all[id], ...patch } })[id];
    if (merged) next[id] = merged; else delete next[id];
    return next;
  }), []);
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setMap(migrate(load(), aliases));
      if (e.key === NOTES_KEY) setNotes(migrateNotes(loadNotes(), aliases));
      if (e.key === EPISODES_KEY) setEpisodesMap(migrateEpisodes(loadEpisodes(), aliases));
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [aliases]);
  const set = useMemo(() => new Set(Object.keys(map)), [map]);
  const toggle = useCallback((id: string, on?: boolean) => setMap((m) => {
    const next = { ...m };
    const want = on ?? !next[id];
    if (want) next[id] = new Date().toISOString(); else delete next[id];
    return next;
  }), []);
  const setMany = useCallback((ids: string[], on: boolean) => setMap((m) => {
    const next = { ...m };
    for (const id of ids) { if (on) next[id] ??= new Date().toISOString(); else delete next[id]; }
    return next;
  }), []);
  const exportJson = useCallback(() => JSON.stringify({ app: 'timeliner', version: 1, exported_at: new Date().toISOString(), watched: map, ...(Object.keys(notes).length ? { notes } : {}), ...(Object.keys(episodes).length ? { episodes } : {}) } satisfies WatchedFile, null, 2), [map, notes, episodes]);
  const importJson = useCallback((text: string, mode: 'merge' | 'replace') => {
    const incoming = migrate(parseImport(text), aliases);
    const parsed = JSON.parse(text) as { notes?: unknown; episodes?: unknown };
    const incomingNotes = migrateNotes(parseNotes(parsed.notes), aliases);
    const incomingEps = migrateEpisodes(parseEpisodes(parsed.episodes), aliases);
    if (mode === 'replace' || Object.keys(incomingEps).length) setEpisodesMap((m) => (mode === 'replace' ? incomingEps : { ...m, ...incomingEps }));
    setMap((m) => (mode === 'replace' ? incoming : { ...m, ...incoming }));
    if (mode === 'replace' || Object.keys(incomingNotes).length) setNotes((n) => (mode === 'replace' ? incomingNotes : { ...n, ...incomingNotes }));
    return Object.keys(incoming).length;
  }, [aliases]);
  const clear = useCallback(() => setMap({}), []);
  return { set, map, toggle, setMany, exportJson, importJson, clear, notes, setNote, episodes, setEpisodes };
}

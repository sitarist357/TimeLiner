// Everything TimeLiner keeps in this browser, and the ways to keep it safe.
//  - All personal data lives in localStorage under "timeliner.*" (one key per feature).
//  - A copy is mirrored into IndexedDB. If localStorage comes back empty (cleared on its own, or by a tool that
//    only clears that), the copy is put back before the app starts.
//  - Clearing "cookies and site data" for this site in the browser wipes both: no browser storage survives that.
//    Only a file on disk does, so there is a full backup file (download / restore anywhere) and, where the
//    browser allows it (Chrome, Edge), an automatic backup that rewrites a file you choose after every change.
//  - navigator.storage.persist() asks the browser not to evict the data when the disk runs low.
// Nothing here leaves the device.

export const PREFIX = 'timeliner.';
const DB = 'timeliner';
const STORE = 'kv';

export interface Category {
  id: string;
  label: string;
  keys: string[];
  /** One line on what is stored, from the raw values. */
  describe: (raw: (string | null)[]) => string | null;
}

const count = (raw: string | null | undefined): number => {
  if (!raw) return 0;
  try { const j = JSON.parse(raw); return Array.isArray(j) ? j.length : j && typeof j === 'object' ? Object.keys(j).length : 0; } catch { return 0; }
};
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

export const CATEGORIES: Category[] = [
  { id: 'done', label: 'Done list', keys: ['timeliner.watched.v1'], describe: ([w]) => (count(w) ? `${plural(count(w), 'entry', 'entries')} marked done, with the dates` : null) },
  { id: 'episodes', label: 'Episodes ticked', keys: ['timeliner.episodes.v1'], describe: ([e]) => (count(e) ? `${plural(count(e), 'season')} part-way through` : null) },
  { id: 'notes', label: 'Ratings and notes', keys: ['timeliner.notes.v1'], describe: ([n]) => (count(n) ? `${plural(count(n), 'entry', 'entries')} rated or with a note` : null) },
  { id: 'watchlist', label: 'Watch list', keys: ['timeliner.watchlist.v1'], describe: ([l]) => (count(l) ? plural(count(l), 'entry', 'entries') : null) },
  { id: 'saved', label: 'Saved filters', keys: ['timeliner.saved-filters.v1'], describe: ([s]) => (count(s) ? plural(count(s), 'saved filter') : null) },
  {
    id: 'settings', label: 'Settings', keys: ['timeliner.prefs.v1', 'timeliner.display.v1', 'timeliner.pace.v1'],
    describe: (raw) => (raw.some(Boolean) ? 'Theme, spoiler-safe mode, high contrast, text size and planner pace' : null),
  },
  {
    id: 'history', label: 'Visit history', keys: ['timeliner.visit.v1', 'timeliner.continue.v1'],
    describe: ([v, c]) => {
      if (!v && !c) return null;
      let last: string | null = null;
      try { last = (JSON.parse(v ?? 'null') as { last?: string } | null)?.last ?? null; } catch { /* ignore */ }
      return [last && `last visit on ${last}`, c && 'where "Continue watching" left off'].filter(Boolean).join('; ').replace(/^./, (x) => x.toUpperCase()) || null;
    },
  },
];
export const ALL_KEYS = CATEGORIES.flatMap((c) => c.keys);

export function snapshot(): Record<string, string> {
  const out: Record<string, string> = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k?.startsWith(PREFIX)) out[k] = localStorage.getItem(k) ?? '';
    }
  } catch { /* storage unavailable */ }
  return out;
}

// ---- IndexedDB (tiny key-value wrapper) ----
function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
async function idb<T>(mode: IDBTransactionMode, run: (s: IDBObjectStore) => IDBRequest): Promise<T> {
  const db = await openDb();
  try {
    return await new Promise<T>((resolve, reject) => {
      const req = run(db.transaction(STORE, mode).objectStore(STORE));
      req.onsuccess = () => resolve(req.result as T);
      req.onerror = () => reject(req.error);
    });
  } finally { db.close(); }
}
const idbGet = <T>(k: string) => idb<T | undefined>('readonly', (s) => s.get(k)).catch(() => undefined);
const idbSet = (k: string, v: unknown) => idb('readwrite', (s) => s.put(v, k)).catch(() => undefined);
const idbDel = (k: string) => idb('readwrite', (s) => s.delete(k)).catch(() => undefined);

interface Mirror { saved: string; data: Record<string, string> }

/** Number of entries put back from the IndexedDB copy at start-up (0 = nothing needed). */
export let restoredAtStart = 0;

/** Before the app starts: if localStorage holds nothing of ours but the IndexedDB copy does, put it back. */
export async function restoreFromMirror(): Promise<void> {
  if (typeof indexedDB === 'undefined' || Object.keys(snapshot()).length) return;
  const m = await Promise.race([idbGet<Mirror>('mirror'), new Promise<undefined>((r) => setTimeout(() => r(undefined), 1500))]);
  if (!m?.data) return;
  try {
    for (const [k, v] of Object.entries(m.data)) if (k.startsWith(PREFIX) && typeof v === 'string') localStorage.setItem(k, v);
    restoredAtStart = Object.keys(m.data).length;
  } catch { /* storage unavailable */ }
}

// ---- automatic backup file (File System Access API: Chrome, Edge) ----
interface FsHandle {
  name: string;
  queryPermission(o: { mode: 'readwrite' }): Promise<PermissionState>;
  requestPermission(o: { mode: 'readwrite' }): Promise<PermissionState>;
  createWritable(): Promise<{ write(d: string): Promise<void>; close(): Promise<void> }>;
}
export const autoBackupSupported = (): boolean => typeof window !== 'undefined' && 'showSaveFilePicker' in window;
export interface AutoBackup { state: 'off' | 'on' | 'needs-permission'; name?: string; last?: string }

export function backupJson(data = snapshot()): string {
  return JSON.stringify({ app: 'timeliner', kind: 'full-backup', version: 1, saved_at: new Date().toISOString(), data }, null, 2);
}

async function writeFile(h: FsHandle, text: string) {
  const w = await h.createWritable();
  await w.write(text);
  await w.close();
  await idbSet('backup-last', new Date().toISOString());
}

export async function autoBackupStatus(): Promise<AutoBackup> {
  const h = await idbGet<FsHandle>('backup-handle');
  if (!h) return { state: 'off' };
  const last = await idbGet<string>('backup-last');
  const p = await h.queryPermission({ mode: 'readwrite' }).catch(() => 'denied' as PermissionState);
  return { state: p === 'granted' ? 'on' : 'needs-permission', name: h.name, last };
}

/** Pick (or create) the backup file; writes it at once. Must run from a click. */
export async function chooseBackupFile(): Promise<boolean> {
  const pick = (window as unknown as { showSaveFilePicker: (o: object) => Promise<FsHandle> }).showSaveFilePicker;
  let h: FsHandle;
  try {
    h = await pick({ suggestedName: 'timeliner-backup.json', types: [{ description: 'TimeLiner backup', accept: { 'application/json': ['.json'] } }] });
  } catch { return false; } // cancelled
  await idbSet('backup-handle', h);
  await writeFile(h, backupJson());
  void keepData();
  return true;
}

/** After a restart the browser may ask again before writing. Must run from a click. */
export async function reconnectBackup(): Promise<boolean> {
  const h = await idbGet<FsHandle>('backup-handle');
  if (!h || (await h.requestPermission({ mode: 'readwrite' }).catch(() => 'denied')) !== 'granted') return false;
  await writeFile(h, backupJson());
  return true;
}
export const stopAutoBackup = async () => { await idbDel('backup-handle'); await idbDel('backup-last'); };

// ---- keeping the copy current ----
let lastSaved = '';
async function sync(force = false) {
  const data = snapshot();
  const text = JSON.stringify(data);
  if (!force && text === lastSaved) return;
  lastSaved = text;
  await idbSet('mirror', { saved: new Date().toISOString(), data } satisfies Mirror);
  const h = await idbGet<FsHandle>('backup-handle');
  if (h && (await h.queryPermission({ mode: 'readwrite' }).catch(() => 'denied')) === 'granted') await writeFile(h, backupJson(data)).catch(() => undefined);
}

/** Starts mirroring: a cheap check every few seconds and when the page is hidden. */
export function startMirror(): void {
  if (typeof indexedDB === 'undefined') return;
  lastSaved = JSON.stringify(snapshot());
  void idbGet<Mirror>('mirror').then((m) => { if (!m || JSON.stringify(m.data) !== lastSaved) void sync(true); });
  setInterval(() => void sync(), 4000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') void sync(); });
  window.addEventListener('storage', () => void sync());
}

// ---- clearing ----
/** Removes keys here and from the copy (so they don't come back), then the caller reloads. */
export async function clearKeys(keys: string[]): Promise<void> {
  try { keys.forEach((k) => localStorage.removeItem(k)); } catch { /* storage unavailable */ }
  await sync(true);
}
export async function clearEverything(): Promise<void> {
  await clearKeys(Object.keys(snapshot()));
  await idbDel('mirror');
  await stopAutoBackup();
  await clearOfflineCopy();
}

export async function offlineFiles(): Promise<number> {
  if (typeof caches === 'undefined') return 0;
  let n = 0;
  for (const name of await caches.keys()) if (name.startsWith('timeliner-')) n += (await (await caches.open(name)).keys()).length;
  return n;
}
export async function clearOfflineCopy(): Promise<void> {
  if (typeof caches === 'undefined') return;
  for (const name of await caches.keys()) if (name.startsWith('timeliner-')) await caches.delete(name);
}

// ---- restore from a backup file ----
/** Replaces everything with a backup file's contents. Returns the number of items, or an error message. */
export async function restoreBackup(text: string): Promise<number | string> {
  let j: { app?: string; kind?: string; data?: Record<string, unknown>; watched?: unknown };
  try { j = JSON.parse(text); } catch { return 'That file is not a TimeLiner backup.'; }
  if (j?.app !== 'timeliner') return 'That file is not a TimeLiner backup.';
  if (j.kind !== 'full-backup') return j.watched ? 'That is a done-list export: use Import in the done-list menu instead.' : 'That file is not a TimeLiner backup.';
  const entries = Object.entries(j.data ?? {}).filter(([k, v]) => k.startsWith(PREFIX) && typeof v === 'string') as [string, string][];
  try {
    Object.keys(snapshot()).forEach((k) => localStorage.removeItem(k));
    entries.forEach(([k, v]) => localStorage.setItem(k, v));
  } catch { return 'This browser would not store the data.'; }
  await sync(true);
  return entries.length;
}

// ---- protection from eviction ----
export async function isKept(): Promise<boolean | null> {
  return navigator.storage?.persisted ? navigator.storage.persisted() : null;
}
export async function keepData(): Promise<boolean> {
  return navigator.storage?.persist ? navigator.storage.persist().catch(() => false) : false;
}

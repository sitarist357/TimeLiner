// "My watch list": entries picked from the detail panel, kept in this browser. Showing it puts the list in the URL
// (the `list` filter), so the link can be shared: everyone who opens it ticks off their own progress.
import { useEffect, useState } from 'react';

export const LIST_KEY = 'timeliner.watchlist.v1';
const subs = new Set<() => void>();

export function readList(): string[] {
  try { const j = JSON.parse(localStorage.getItem(LIST_KEY) ?? '[]'); return Array.isArray(j) ? j.filter((x) => typeof x === 'string' && /^[a-z0-9-]+$/.test(x)) : []; } catch { return []; }
}
function write(list: string[]) {
  try { localStorage.setItem(LIST_KEY, JSON.stringify(list)); } catch { /* storage unavailable */ }
  subs.forEach((f) => f());
}

export function useWatchList() {
  const [list, setList] = useState<string[]>(readList);
  useEffect(() => { const f = () => setList(readList()); subs.add(f); return () => { subs.delete(f); }; }, []);
  return {
    list,
    has: (key: string) => list.includes(key),
    toggle: (key: string) => write(list.includes(key) ? list.filter((k) => k !== key) : [...list, key]),
    replace: (keys: string[]) => write([...new Set(keys)]),
  };
}

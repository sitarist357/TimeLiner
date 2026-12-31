import { useEffect, useState } from 'react';
import { useApp } from '@/app/context';
import { continueEntries, readContinue, storeContinue, type ContinueEntry } from '@/state/continueIndex';
import { Play } from 'lucide-react';

/** Your other started universes, most recent first, each with its next entry (one click opens it). */
export function ContinueStrip() {
  const { rows, ds, watched, state, update } = useApp();
  const [all, setAll] = useState<Record<string, ContinueEntry>>(readContinue);
  useEffect(() => {
    storeContinue(continueEntries(rows, ds.universes, watched.map), ds.universes.map((u) => u.id));
    setAll(readContinue());
  }, [rows, ds.universes, watched.map]);
  const list = Object.values(all).filter((e) => e.u !== state.u && e.done < e.total && e.nextKey).sort((a, b) => b.at.localeCompare(a.at)).slice(0, 4);
  if (!list.length) return null;
  return (
    <nav aria-label="Continue watching" className="mb-3 flex flex-wrap items-center gap-1.5 text-sm">
      <span className="text-muted-foreground">Continue:</span>
      {list.map((e) => (
        <button key={e.u} type="button" onClick={() => update({ u: e.u, c: e.c, unit: e.nextKey }, true)}
          className="inline-flex max-w-full items-center gap-1.5 border border-border bg-card px-2 py-0.5 hover:border-foreground">
          <span aria-hidden className="size-2.5 shrink-0 ring-1 ring-foreground/60" style={{ background: e.accent }} />
          <span className="font-medium">{e.name}</span>
          <Play className="size-3 shrink-0" aria-hidden />
          <span className="truncate">{e.nextName}</span>
          <span className="shrink-0 text-xs text-muted-foreground">{Math.round((e.done / e.total) * 100)}%</span>
        </button>
      ))}
    </nav>
  );
}

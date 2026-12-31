import { useMemo } from 'react';
import { useApp } from '@/app/context';
import { isNewSince, sortRows } from '@/domain/views';
import { PREVIOUS_VISIT, TODAY } from '@/state/visit';
import { formatRelease } from '@/domain/dates';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Sparkle } from 'lucide-react';

/** Entries released since the previous visit, in the universes currently loaded. */
export function NewSinceVisit() {
  const { rows, state, update } = useApp();
  const fresh = useMemo(() => sortRows(rows.filter((r) => (state.u === 'all' || r.universe.id === state.u) && isNewSince(r, PREVIOUS_VISIT, TODAY)), 'release'), [rows, state.u]);
  if (!fresh.length) return null;
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm"><Sparkle className="size-4" aria-hidden />New since your last visit ({fresh.length})</Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="max-h-80 w-80 overflow-y-auto text-sm">
        <p className="mb-2 text-xs text-muted-foreground">Released since {formatRelease(PREVIOUS_VISIT)}.</p>
        <ul className="space-y-1">
          {fresh.map((r) => (
            <li key={r.key}><button type="button" className="text-left underline" onClick={() => update({ unit: r.key })}>{r.name}</button> <span className="text-xs text-muted-foreground">{formatRelease(r.unit.release.date)}</span></li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  );
}

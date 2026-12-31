import { toast } from 'sonner';
import { useApp } from '@/app/context';
import { useWatchList } from '@/state/watchList';
import type { Row } from '@/domain/model';
import { Button } from '@/components/ui/button';
import { ListPlus, ListChecks, Users } from 'lucide-react';

/** Detail panel: add to / remove from my watch list. */
export function WatchListButton({ row }: { row: Row }) {
  const wl = useWatchList();
  const on = wl.has(row.key);
  return (
    <Button variant="outline" aria-pressed={on} onClick={() => wl.toggle(row.key)}>
      {on ? <ListChecks className="size-4" aria-hidden /> : <ListPlus className="size-4" aria-hidden />}{on ? 'In my watch list' : 'Add to watch list'}
    </Button>
  );
}

/** Toolbar: show or hide my watch list (as a shareable filter). */
export function WatchListToggle() {
  const { state, update } = useApp();
  const wl = useWatchList();
  if (!wl.list.length && !state.list.length) return null;
  const showing = state.list.length > 0;
  return (
    <Button variant={showing ? 'secondary' : 'outline'} size="sm" aria-pressed={showing}
      onClick={() => update(showing ? { list: [] } : { list: wl.list, view: 'release', sort: 'release', alt: null, unit: null })}>
      <ListChecks className="size-4" aria-hidden />{showing ? 'Showing a watch list' : `My watch list (${wl.list.length})`}
    </Button>
  );
}

/** Above the results while a watch list is shown: how sharing works, and saving a friend's list as mine. */
export function WatchListBanner() {
  const { state, update } = useApp();
  const wl = useWatchList();
  if (!state.list.length) return null;
  const mine = state.list.length === wl.list.length && state.list.every((k) => wl.list.includes(k));
  const copy = async () => {
    try { await navigator.clipboard.writeText(location.href); toast.success('Watch-list link copied. Everyone who opens it ticks off their own progress.'); }
    catch { toast.error('Could not copy. Copy the address from the browser bar instead.'); }
  };
  return (
    <div className="mb-3 flex flex-wrap items-center gap-2 border border-[var(--u-primary)] bg-card p-2 text-sm" role="status">
      <Users className="size-4 shrink-0" aria-hidden />
      <span>Watch list of {state.list.length} {state.list.length === 1 ? 'entry' : 'entries'}. Share the link for a watch party: everyone ticks off their own progress.</span>
      <span className="ml-auto flex flex-wrap gap-1">
        <Button size="sm" variant="outline" onClick={copy}>Copy party link</Button>
        {!mine && <Button size="sm" variant="outline" onClick={() => { wl.replace(state.list); toast.success('Saved as your watch list.'); }}>Save as my list</Button>}
        <Button size="sm" variant="ghost" onClick={() => update({ list: [] })}>Close</Button>
      </span>
    </div>
  );
}

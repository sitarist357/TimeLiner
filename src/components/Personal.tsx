// Detail-panel extras: the viewer's own rating and note, "More like this", and an outside "where to watch" search.
import { useMemo } from 'react';
import { useApp } from '@/app/context';
import type { Row } from '@/domain/model';
import { similarTitles } from '@/domain/views';
import { justWatchCountry } from '@/domain/links';
import { Textarea } from '@/components/ui/textarea';
import { ExternalLink, Star } from 'lucide-react';

export function MyNote({ row }: { row: Row }) {
  const { watched } = useApp();
  const n = watched.notes[row.key] ?? {};
  const rate = (v: number) => watched.setNote(row.key, { rating: n.rating === v ? 0 : v });
  return (
    <div className="space-y-2">
      <div role="radiogroup" aria-label="My rating" className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((v) => (
          <button key={v} type="button" role="radio" aria-checked={n.rating === v} aria-label={`${v} star${v > 1 ? 's' : ''}`} onClick={() => rate(v)}
            className="p-0.5 text-muted-foreground hover:text-foreground">
            <Star aria-hidden className={`size-5 ${n.rating && v <= n.rating ? 'fill-[var(--u-primary)] text-[var(--u-primary)]' : ''}`} />
          </button>
        ))}
        {n.rating ? <button type="button" onClick={() => watched.setNote(row.key, { rating: 0 })} className="ml-2 text-xs text-muted-foreground underline">Clear</button> : null}
      </div>
      <Textarea value={n.note ?? ''} onChange={(e) => watched.setNote(row.key, { note: e.target.value })} placeholder="My notes (only stored in this browser)"
        aria-label="My notes" className="min-h-16 text-sm" />
    </div>
  );
}

export const useSimilar = (row: Row) => { const { rows } = useApp(); return useMemo(() => similarTitles(row, rows), [row, rows]); };

/** Spoiler-safe mode: later entries of the same continuity you haven't done are not suggested (their names can spoil). */
export function spoilerHidden(row: Row, r: Row, done: Set<string>): boolean {
  return r.continuity.id === row.continuity.id && !done.has(r.key) && r.unit.in_universe.order_index > row.unit.in_universe.order_index;
}

export function MoreLikeThis({ row, list, go }: { row: Row; list: ReturnType<typeof similarTitles>; go: (key: string) => void }) {
  const { label, watched, spoilerSafe } = useApp();
  const shown = spoilerSafe ? list.filter((s) => !spoilerHidden(row, s.row, watched.set)) : list;
  const hidden = list.length - shown.length;
  return (
    <>
    {hidden > 0 && <p className="text-xs text-muted-foreground">{hidden} later {hidden === 1 ? 'entry is' : 'entries are'} hidden by spoiler-safe mode.</p>}
    <ul className="space-y-1.5 text-sm">
      {shown.map(({ row: r, shared }) => {
        const why = [...shared.tags.slice(0, 3).map(label.tag), ...shared.people.slice(0, 3)].join(', ');
        return (
          <li key={r.title.id}>
            <button type="button" className="text-left underline" onClick={() => go(r.key)}>{r.titleName}</button>
            {r.universe.id !== row.universe.id && <span className="text-muted-foreground"> · {r.universe.short_name}</span>}
            {watched.set.has(r.key) && <span className="text-muted-foreground"> · done</span>}
            <span className="block text-xs text-muted-foreground">Shares {why}</span>
          </li>
        );
      })}
    </ul>
    </>
  );
}

/** Outside search only: screen titles go to JustWatch, books and comics to WorldCat (libraries). Nothing is stored. */
export function WhereToWatch({ row }: { row: Row }) {
  const q = encodeURIComponent(row.title.title);
  const link = row.medium === 'screen'
    ? { href: `https://www.justwatch.com/${justWatchCountry(typeof navigator !== 'undefined' ? navigator.language : undefined)}/search?q=${q}`, text: 'Find where to watch', via: 'JustWatch' }
    : row.medium === 'print' || row.medium === 'comic' ? { href: `https://search.worldcat.org/search?q=${q}`, text: 'Find in a library', via: 'WorldCat' } : null;
  if (!link) return null;
  return (
    <a href={link.href} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1 text-sm underline">
      {link.text}<ExternalLink aria-hidden className="size-3" /><span className="sr-only">(opens {link.via} in a new tab)</span>
    </a>
  );
}

/** Partial progress through a season: episodes done, one click each way; the last one marks the season done. */
export function EpisodeProgress({ row }: { row: Row }) {
  const { watched } = useApp();
  const total = row.unit.episode_count ?? 0;
  if (total < 2 || row.unit.status !== 'released' || watched.set.has(row.key)) return null;
  const n = watched.episodes[row.key] ?? 0;
  const setN = (v: number) => {
    if (v >= total) { watched.setEpisodes(row.key, 0); watched.toggle(row.key, true); return; }
    watched.setEpisodes(row.key, Math.max(0, v));
  };
  return (
    <div className="flex items-center gap-2 text-sm" role="group" aria-label="Episodes done">
      <span className="text-muted-foreground">Episodes done</span>
      <button type="button" onClick={() => setN(n - 1)} disabled={n === 0} aria-label="One episode fewer" className="size-7 border border-border disabled:opacity-40">−</button>
      <span className="min-w-16 text-center tabular-nums" aria-live="polite">{n} of {total}</span>
      <button type="button" onClick={() => setN(n + 1)} aria-label="One more episode" className="size-7 border border-border">+</button>
    </div>
  );
}

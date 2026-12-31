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

export function MoreLikeThis({ row, list, go }: { row: Row; list: ReturnType<typeof similarTitles>; go: (key: string) => void }) {
  const { label, watched } = useApp();
  return (
    <ul className="space-y-1.5 text-sm">
      {list.map(({ row: r, shared }) => {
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

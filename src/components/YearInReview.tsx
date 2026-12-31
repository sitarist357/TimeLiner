import { useEffect, useState } from 'react';
import { useApp } from '@/app/context';
import { loadDataset } from '@/state/data';
import { buildRows } from '@/domain/model';
import { yearReviews, type KeyInfo, type YearReview } from '@/domain/review';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const nf = new Intl.NumberFormat('en');

/** Every universe is loaded here (done entries can be from any of them), once, when the dialog opens. */
export function YearInReview({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const { watched } = useApp();
  const [reviews, setReviews] = useState<YearReview[] | null>(null);
  useEffect(() => {
    if (!open) return;
    let live = true;
    loadDataset().then((ds) => {
      const info = new Map<string, KeyInfo>();
      for (const r of buildRows(ds)) info.set(r.key, { universe: r.universe.id, name: r.universe.short_name, accent: r.universe.accent.primary, minutes: r.unit.runtime_min, medium: r.medium });
      if (live) setReviews(yearReviews(watched.map, info));
    });
    return () => { live = false; };
  }, [open, watched.map]);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Year in review</DialogTitle>
          <DialogDescription>What you marked done each year, from the dates stored in this browser.</DialogDescription>
        </DialogHeader>
        {!reviews ? <p className="text-sm text-muted-foreground" aria-busy="true">Loading every universe…</p>
          : !reviews.length ? <p className="text-sm text-muted-foreground">Nothing marked done yet.</p>
          : reviews.map((r) => {
            const peak = Math.max(...r.months, 1);
            return (
              <section key={r.year} aria-labelledby={`yr-${r.year}`} className="space-y-2 border-t border-border pt-3">
                <h3 id={`yr-${r.year}`} className="font-heading text-xl font-bold">{r.year}</h3>
                <p className="text-sm">{nf.format(r.total)} entries done{r.timed ? ` · ${nf.format(Math.round(r.minutes / 60))} hours known for ${nf.format(r.timed)} of them` : ''}.</p>
                <div className="flex h-16 items-end gap-1" role="img" aria-label={`Per month: ${r.months.map((n, i) => `${MONTHS[i]} ${n}`).join(', ')}`}>
                  {r.months.map((n, i) => (
                    <div key={i} className="flex flex-1 flex-col items-center gap-0.5">
                      <div className="w-full" style={{ height: `${(n / peak) * 48}px`, background: 'var(--u-primary)', minHeight: n ? 2 : 0 }} />
                      <span className="text-[0.65rem] text-muted-foreground">{MONTHS[i]![0]}</span>
                    </div>
                  ))}
                </div>
                <ul className="flex flex-wrap gap-1.5 text-sm">
                  {r.universes.map((u) => (
                    <li key={u.name} className="inline-flex items-center gap-1.5 border border-border px-2 py-0.5">
                      <span aria-hidden className="size-2.5 ring-1 ring-foreground/60" style={{ background: u.accent }} />{u.name} <span className="text-muted-foreground">{u.count}</span>
                    </li>
                  ))}
                  {r.unknown > 0 && <li className="px-2 py-0.5 text-muted-foreground">{r.unknown} no longer in the data</li>}
                </ul>
              </section>
            );
          })}
      </DialogContent>
    </Dialog>
  );
}

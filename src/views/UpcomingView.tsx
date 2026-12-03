import { useApp } from '@/app/context';
import { sortRows, upcomingFacts } from '@/domain/views';
import type { Row } from '@/domain/model';
import type { Status } from '@/domain/schema';
import { typeText } from '@/domain/labels';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CalendarClock } from 'lucide-react';

/** Announced and in-production entries: separate cards, never on a timeline (they have no settled place until they
 *  are released). Each card says what is known and what is not known yet. */
export function UpcomingSection({ rows }: { rows: Row[] }) {
  const { state, update, label, multiUniverse } = useApp();
  if (!rows.length) return null;
  const onlyUpcoming = state.status.length > 0 && state.status.every((s) => s === 'upcoming' || s === 'in-production');
  const sorted = sortRows(rows, 'release');
  return (
    <section aria-labelledby="upcoming-heading" className="mt-8 border-t border-border pt-6" data-testid="upcoming-section">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="upcoming-heading" className="font-heading flex items-center gap-2 text-lg font-bold" style={{ color: 'var(--u-primary)' }}>
          <CalendarClock className="size-5" aria-hidden />Upcoming ({rows.length})
        </h2>
        <Button size="sm" variant="outline" onClick={() => update({ status: onlyUpcoming ? [] : ['upcoming', 'in-production'] as Status[] })}>
          {onlyUpcoming ? 'Show everything' : 'Show only upcoming'}
        </Button>
        <p className="basis-full text-sm text-muted-foreground">Announced but not released yet, so not placed on the timeline. Each one takes its place once it is out.</p>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {sorted.map((r) => {
          const f = upcomingFacts(r, { platform: label.platform, studio: label.studio, type: typeText });
          return (
            <li key={r.key} className="flex flex-col border border-dashed border-border bg-card p-3" data-testid="upcoming-card">
              <div className="flex items-start justify-between gap-2">
                <button type="button" className="text-left font-semibold hover:underline" onClick={() => update({ unit: r.key })}>{r.name}</button>
                <Badge variant="secondary" className="shrink-0">{f.status}</Badge>
              </div>
              <p className="text-xs text-muted-foreground">{multiUniverse ? `${r.universe.name} · ` : ''}{r.continuity.name}</p>
              <p className="mt-1 text-sm font-medium">{f.release}</p>
              <div className="mt-2 grid gap-2 text-xs">
                <div>
                  <h3 className="font-semibold text-foreground">Known</h3>
                  <ul className="ml-4 list-disc text-muted-foreground">{f.known.map((k) => <li key={k}>{k}</li>)}</ul>
                </div>
                {f.unknown.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-foreground">Not known yet</h3>
                    <ul className="ml-4 list-disc text-muted-foreground">{f.unknown.map((k) => <li key={k}>{k}</li>)}</ul>
                  </div>
                )}
                {r.unit.release.note && <p className="text-muted-foreground"><span className="font-semibold text-foreground">Release notes: </span>{r.unit.release.note}</p>}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

import { useApp } from '@/app/context';
import { included } from '@/domain/filters';
import { sortRows, upcomingFacts } from '@/domain/views';
import type { Row } from '@/domain/model';
import type { Status } from '@/domain/schema';
import { typeText } from '@/domain/labels';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Archive, CalendarClock, CalendarPlus } from 'lucide-react';
import { hasExactDay, upcomingIcs } from '@/domain/ics';
import { Tip } from '@/components/Tip';

/** Announced and in-production entries: separate cards, never on a timeline (they have no settled place until they
 *  are released). Each card says what is known and what is not known yet. */
export function UpcomingSection({ rows }: { rows: Row[] }) {
  const { state, update, label, multiUniverse } = useApp();
  if (!rows.length) return null;
  const onlyUpcoming = included(state.status).length > 0 && included(state.status).every((s) => s === 'upcoming' || s === 'in-production');
  const sorted = sortRows(rows, 'release');
  const dated = sorted.filter(hasExactDay).length;
  const downloadIcs = () => {
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    const site = `${location.origin}${location.pathname}`;
    const blob = new Blob([upcomingIcs(sorted, stamp, site)], { type: 'text/calendar' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'timeliner-upcoming.ics';
    a.click();
    URL.revokeObjectURL(a.href);
  };
  return (
    <section aria-labelledby="upcoming-heading" className="mt-8 border-t border-border pt-6" data-testid="upcoming-section">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="upcoming-heading" className="font-heading flex items-center gap-2 text-lg font-bold" style={{ color: 'var(--u-primary)' }}>
          <CalendarClock className="size-5" aria-hidden />Upcoming ({rows.length})
        </h2>
        <div className="flex flex-wrap gap-2">
          {dated > 0 && (
            <Tip content={`Downloads a calendar file with the ${dated} upcoming ${dated === 1 ? 'entry that has' : 'entries that have'} an exact release day. Entries with only a month or year are left out.`}>
              <Button size="sm" variant="outline" onClick={downloadIcs}><CalendarPlus className="size-4" aria-hidden />Add to calendar ({dated})</Button>
            </Tip>
          )}
          <Button size="sm" variant="outline" onClick={() => update({ status: onlyUpcoming ? [] : ['upcoming', 'in-production'] as Status[] })}>
            {onlyUpcoming ? 'Show everything' : 'Show only upcoming'}
          </Button>
        </div>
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

/** Entries that were made but never released (status "unaired", e.g. unsold pilots): not on any timeline, since
 *  nobody could watch them in order; listed with what happened to them. */
export function UnairedSection({ rows }: { rows: Row[] }) {
  const { update, multiUniverse } = useApp();
  if (!rows.length) return null;
  const sorted = sortRows(rows, 'release');
  const dated = sorted.filter(hasExactDay).length;
  const downloadIcs = () => {
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    const site = `${location.origin}${location.pathname}`;
    const blob = new Blob([upcomingIcs(sorted, stamp, site)], { type: 'text/calendar' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'timeliner-upcoming.ics';
    a.click();
    URL.revokeObjectURL(a.href);
  };
  return (
    <section aria-labelledby="unaired-heading" className="mt-8 border-t border-border pt-6" data-testid="unaired-section">
      <div className="mb-3">
        <h2 id="unaired-heading" className="font-heading flex items-center gap-2 text-lg font-bold" style={{ color: 'var(--u-primary)' }}>
          <Archive className="size-5" aria-hidden />Never released ({rows.length})
        </h2>
        <p className="text-sm text-muted-foreground">Made but never officially released, such as unsold pilots, so not placed on the timeline.</p>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {sorted.map((r) => (
          <li key={r.key} className="flex flex-col border border-dashed border-border bg-card p-3" data-testid="unaired-card">
            <div className="flex items-start justify-between gap-2">
              <button type="button" className="text-left font-semibold hover:underline" onClick={() => update({ unit: r.key })}>{r.name}</button>
              <Badge variant="secondary" className="shrink-0">Unaired</Badge>
            </div>
            <p className="text-xs text-muted-foreground">{multiUniverse ? `${r.universe.name} · ` : ''}{r.continuity.name}{r.unit.release.year ? ` · made ${r.unit.release.year}` : ''}</p>
            {r.unit.release.note && <p className="mt-2 text-xs text-muted-foreground">{r.unit.release.note}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

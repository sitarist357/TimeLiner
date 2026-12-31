import { useState } from 'react';
import { included } from '@/domain/filters';
import { useApp } from '@/app/context';
import { altPosition, branchesConnect, branchLanes, eventBranchLabels, eventRevealUnit, spine, withEvents, zoomSections } from '@/domain/views';
import { BranchMap } from './LaneViews';
import { ReadingMapCard } from './ReadingMap';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Badge } from '@/components/ui/badge';
import type { Row } from '@/domain/model';
import { UnitItem } from '@/components/UnitItem';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ChevronDown } from 'lucide-react';
import { ConfidenceBadge } from '@/components/Badges';
import { formatRelease } from '@/domain/dates';
import { SpoilerText } from '@/components/SpoilerText';
import { Switch } from '@/components/ui/switch';
import { Tip } from '@/components/Tip';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { CompareOrders } from '@/components/CompareOrders';
import type { Continuity, StoryEvent } from '@/domain/schema';

/** In-universe chronology of one continuity, drawn as a vertical spine (as in the reference image). With
 *  `cont` it draws that continuity inside the "All continuities" overview (no watch-order card of its own). */
export function SpineView({ rows, cont: only }: { rows: Row[]; cont?: Continuity }) {
  const { state, altOrder, alt, watched, ds } = useApp();
  const cont = only ?? ds.continuities.find((c) => c.id === state.c);
  const optional = new Set(state.sort === 'alt' ? alt?.optional_unit_ids ?? [] : []);
  /** Recommended orders: which guides recommend this entry (shown on hover). */
  const support = (key: string) => {
    if (state.sort !== 'alt' || !alt || alt.kind !== 'recommended') return undefined;
    const names = (alt.unit_sources[key] ?? []).map((i) => alt.sources[i]).filter((x) => x !== undefined).map((x) => host(x.url));
    return names.length ? `Recommended by: ${names.join(', ')}` : 'No guide covers this entry; kept at its release position.';
  };
  const res0 = spine(rows, state.sort, { altOrder, watched: watched.set, alt: { headings: alt?.kind === 'recommended' ? 'release' : 'in-universe', optional, essentialsOnly: state.ess } });
  // Story events sit at their year on the in-universe timeline (never on release or alternate orders).
  const contEvents = cont ? (ds.events ?? []).filter((e) => e.continuities.includes(cont.id)) : [];
  const [showEvents, setShowEvents] = useState(true);
  const [zoomLevel, setZoomLevel] = useState<1 | 10 | 100>(1);
  const res = cont && state.sort === 'in-universe' && showEvents && contEvents.length ? { ...res0, sections: withEvents(res0.sections, contEvents, cont, included(state.branches)) } : res0;
  const hasChapters = rows.some((r) => r.unit.chapters?.length);
  const calendarless = cont?.calendar.kind === 'ordered-only';
  // Ages calendars (e.g. Tolkien): explain an "T.A. 2941"-style heading on hover (R-47).
  const ageHint = (label: string) => {
    if (cont?.calendar.kind !== 'ages') return null;
    const age = cont.calendar.ages.find((a) => label.startsWith(`${a.label} `));
    return age ? `${age.name} (${age.label}): years are counted from the start of each Age${age.length ? `, which lasted ${age.length} years` : ''}.` : null;
  };
  // The timeline as a graphic above the list: branched continuities (e.g. Fox X-Men's revised timeline) as a branch
  // graph, and continuities without a calendar (comics' sliding timescale) as a story strip labelled by section.
  const lanes = cont && state.sort === 'in-universe' ? branchLanes(cont, rows) : [];
  const connected = branchesConnect(lanes);
  const sectionOf = new Map<string, string>();
  if (calendarless) for (const s of res0.sections) for (const r of s.rows) if (s.label) sectionOf.set(r.key, s.label);
  const canZoom = state.sort === 'in-universe' && !calendarless && res.sections.filter((x) => x.startY !== null).length > 8;
  const zoom = canZoom ? zoomLevel : 1;
  const renderSection = (s: (typeof res.sections)[number]) => (
          <li key={s.id} className="relative mb-4">
            <span aria-hidden className="absolute -left-[33px] top-1 size-4 rounded-full border-2 bg-background" style={{ borderColor: 'var(--u-secondary)' }} />
            <div className="flex flex-wrap items-baseline gap-x-3">
              {s.label && (ageHint(s.label)
                ? <Tip content={ageHint(s.label)!}><h3 className="font-heading w-fit cursor-help text-lg font-bold" style={{ color: 'var(--u-primary)' }}>{s.label}</h3></Tip>
                : <h3 className="font-heading text-lg font-bold" style={{ color: 'var(--u-primary)' }}>{s.label}</h3>)}
              <MarkAllDone rows={s.rows} what={s.label || 'this section'} />
            </div>
            {s.events?.length ? (
              <ul className="mt-1 space-y-0.5" aria-label="Story events">
                {s.events.map((e) => <EventItem key={e.id} e={e} rows={rows} />)}
              </ul>
            ) : null}
            <ul className="mt-1 space-y-0.5">
              {s.rows.map((r) => <SpineEntry key={r.key} row={r} position={altPosition(state.sort === 'alt' ? altOrder : undefined, r.key)} optional={optional.has(r.key)} support={res.notInOrder?.has(r.key) ? undefined : support(r.key)} notInOrder={res.notInOrder?.has(r.key) ? (alt?.kind === 'recommended' ? 'release' : 'story') : null} />)}
            </ul>
          </li>
  );
  if (!rows.length) return <Empty />;
  return (
    <div className="space-y-8">
      {!only && <WatchOrderCard rows={rows} />}
      {cont && (connected || (calendarless && lanes.length > 0)) && (
        <div data-testid="timeline-graphic">
          <BranchMap branches={lanes} calendar={cont.calendar} always={calendarless} tickFor={calendarless ? (r) => sectionOf.get(r.key) : undefined} />
        </div>
      )}
      {cont && hasChapters && <ReadingMapCard rows={rows} cont={cont} />}
      {cont && state.sort === 'in-universe' && contEvents.length > 0 && (
        <label className="flex w-fit items-center gap-2 text-sm">
          <Checkbox checked={showEvents} onCheckedChange={(v) => setShowEvents(v === true)} />
          Show story events ({contEvents.length}) at their in-universe year
        </label>
      )}
      {canZoom && (
        <div role="radiogroup" aria-label="Timeline zoom" className="flex flex-wrap items-center gap-1 text-sm">
          <span className="mr-1 text-muted-foreground">Zoom:</span>
          {([[1, 'Every year'], [10, 'Decades'], [100, 'Centuries']] as const).map(([v, t]) => (
            <button key={v} type="button" role="radio" aria-checked={zoomLevel === v} onClick={() => setZoomLevel(v)}
              className={`border px-2 py-0.5 ${zoomLevel === v ? 'border-[var(--u-primary)] bg-accent font-medium' : 'border-border text-muted-foreground hover:text-foreground'}`}>{t}</button>
          ))}
        </div>
      )}
      {calendarless && (
        <p className="border border-border bg-muted/40 p-3 text-sm text-muted-foreground">
          {cont!.calendar.kind === 'ordered-only' && cont!.calendar.note ? cont!.calendar.note : `${cont!.name} has no in-universe calendar in the sources, so entries are shown in story order only.`}
        </p>
      )}
      <ol className="relative ml-2 border-l-2 pl-6" style={{ borderColor: 'var(--u-secondary)' }} aria-label={`${cont?.name ?? 'Timeline'}: in-universe order`}>
        {zoom === 1 ? res.sections.map(renderSection) : zoomSections(res.sections, zoom).map((b) => (
          <li key={b.id} className="relative mb-2">
            <span aria-hidden className="absolute -left-[33px] top-1 size-4 rounded-full border-2 bg-background" style={{ borderColor: 'var(--u-secondary)' }} />
            <details>
              <summary className="font-heading cursor-pointer text-lg font-bold" style={{ color: 'var(--u-primary)' }}>{b.label} <span className="text-sm font-normal text-muted-foreground">({[b.count ? `${b.count} ${b.count === 1 ? 'entry' : 'entries'}` : '', b.events ? `${b.events} story ${b.events === 1 ? 'event' : 'events'}` : ''].filter(Boolean).join(', ')})</span></summary>
              <ol className="mt-2">{b.sections.map(renderSection)}</ol>
            </details>
          </li>
        ))}
      </ol>
      {res.unplaced.map((lane) => (
        <section key={lane.lane} aria-labelledby={`lane-${cont?.id ?? ''}-${lane.lane}`} className="border border-dashed border-border p-4">
          <h3 id={`lane-${cont?.id ?? ''}-${lane.lane}`} className="font-heading text-base font-semibold text-muted-foreground">{lane.label}</h3>
          <p className="mb-2 text-xs text-muted-foreground">{lane.lane === 'not-in-order' ? (state.ess ? 'These entries do not appear in the selected order (for example titles not available on that service).' : 'Unreleased entries that the selected order does not list yet.') : lane.lane === 'optional' ? 'The guides behind this order treat these as optional on a first watch. They are listed in order.' : 'No fixed point on this timeline. Shown in relative order where sources give one.'}</p>
          <MarkAllDone rows={lane.rows} what={lane.label} />
          <ul className="space-y-0.5">{lane.rows.map((r) => <SpineEntry key={r.key} row={r} position={lane.lane === 'optional' ? altPosition(altOrder, r.key) : null} optional={lane.lane === 'optional'} support={support(r.key)} />)}</ul>
        </section>
      ))}
    </div>
  );
}

/** A story event on the timeline: not a unit (no done checkbox); the label is hidden in spoiler-safe mode until the
 *  volume or season that shows it is done. */
export function EventItem({ e, rows }: { e: StoryEvent; rows: Row[] }) {
  const { update, ds } = useApp();
  const reveal = eventRevealUnit(e, rows);
  const branchLabels = eventBranchLabels(e, ds.continuities);
  const where = [e.chapters.length ? `ch. ${e.chapters.slice(0, 3).join(', ')}${e.chapters.length > 3 ? '…' : ''}` : '', e.episodes.length ? `ep. ${e.episodes.slice(0, 3).join(', ')}${e.episodes.length > 3 ? '…' : ''}` : '', !e.chapters.length && !e.episodes.length && reveal ? `in ${reveal.name}` : ''].filter(Boolean).join(' · ');
  return (
    <li className="flex flex-wrap items-baseline gap-x-2 px-1 py-0.5 text-sm" data-event={e.id}>
      <span aria-hidden className="inline-block size-2.5 rotate-45 self-center" style={{ background: 'var(--u-primary)' }} />
      <span className="sr-only">Story event:</span>
      <span className="italic">{reveal ? <SpoilerText unitKey={reveal.key}>{e.label}</SpoilerText> : e.label}</span>
      {e.place && <span className="text-xs text-muted-foreground">{e.place}</span>}
      {branchLabels.length > 0 && <Badge variant="outline" className="text-xs font-normal text-muted-foreground">{branchLabels.join(' / ')}</Badge>}
      {where && (reveal
        ? <button type="button" className="text-xs text-muted-foreground underline" onClick={() => update({ unit: reveal.key })}>{where}</button>
        : <span className="text-xs text-muted-foreground">{where}</span>)}
      {e.confidence !== 'stated' && <ConfidenceBadge c={e.confidence} small note={e.note} unitKey={reveal?.key} />}
      <a href={e.source_url} target="_blank" rel="noreferrer" className="text-xs text-muted-foreground underline">source</a>
    </li>
  );
}

const host = (url: string) => new URL(url).hostname.replace(/^www\./, '');

function SpineEntry({ row, position = null, optional = false, support, notInOrder = null }: { row: Row; position?: number | null; optional?: boolean; support?: string; notInOrder?: 'story' | 'release' | null }) {
  const [open, setOpen] = useState(false);
  const iu = row.unit.in_universe;
  const kind = optional ? 'Optional' : 'Essential';
  return (
    <Collapsible open={open} onOpenChange={setOpen} asChild>
      <li className="list-none">
        <div className="flex items-start">
          {position !== null && (support
            ? <Tip content={`${kind}. ${support}`}><Badge variant="secondary" className="mr-1 mt-0.5 min-w-9 cursor-help justify-center tabular-nums" aria-label={`Position ${position}. ${kind}. ${support}`}>#{position}</Badge></Tip>
            : <Badge variant="secondary" className="mr-1 mt-0.5 min-w-9 justify-center tabular-nums" aria-label={`Position ${position}`}>#{position}</Badge>)}
          <ul className="min-w-0 flex-1"><UnitItem row={row} meta="both" /></ul>
          {optional && <Tip content={support ? `Optional on a first watch. ${support}` : 'Optional on a first watch, per the guides behind this order'}><Badge variant="outline" className="ml-1 mt-0.5 shrink-0 text-muted-foreground">Optional</Badge></Tip>}
          {notInOrder && <Tip content={`The selected order does not list this entry. It is shown after the nearest entry before it in ${notInOrder === 'release' ? 'release' : 'story'} order.`}><Badge variant="outline" className="ml-1 mt-0.5 shrink-0 cursor-help text-muted-foreground">Not in this order</Badge></Tip>}
          <CollapsibleTrigger className="ml-1 rounded p-1 text-muted-foreground hover:text-foreground" aria-label={`${open ? 'Hide' : 'Show'} details for ${row.name}`}>
            <ChevronDown className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
          </CollapsibleTrigger>
        </div>
        <CollapsibleContent className="mb-2 ml-12 bg-muted/40 p-2 text-xs text-muted-foreground">
          <div className="mb-1 flex flex-wrap items-center gap-2 text-foreground">
            <span>{iu.label}</span><ConfidenceBadge c={iu.confidence} small note={iu.note} unitKey={row.key} /><span className="text-muted-foreground">Released {formatRelease(row.unit.release.date)}</span>
          </div>
          <SpoilerText unitKey={row.key}>{iu.note}</SpoilerText>
        </CollapsibleContent>
      </li>
    </Collapsible>
  );
}

/** "All continuities": every continuity of the universe that has entries, each in its own card with its own
 *  timeline (never one merged order). The card body scrolls so long timelines don't bury the ones after them. */
export function AllContinuities({ rows, render }: { rows: Row[]; render?: (rows: Row[], cont: Continuity) => React.ReactNode }) {
  const { ds, update } = useApp();
  const conts = ds.continuities.filter((c) => rows.some((r) => r.continuity.id === c.id)).sort((a, b) => a.order - b.order);
  if (!rows.length) return <Empty />;
  return (
    <div className="space-y-4">
      {!render && <WatchOrderCard />}
      <p className="text-sm text-muted-foreground">{conts.length} continuities, each with its own timeline. In-universe order is never mixed between them.</p>
      <div className="grid items-start gap-4 xl:grid-cols-2">
        {conts.map((c) => {
          const rs = rows.filter((r) => r.continuity.id === c.id);
          const years = rs.map((r) => r.unit.release.year).filter((y): y is number => y !== null);
          return (
            <section key={c.id} aria-labelledby={`cont-${c.id}`} className="min-w-0 border border-border bg-card" data-testid="continuity-card">
              <header className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-b border-border p-3">
                <h2 id={`cont-${c.id}`} className="font-heading text-lg font-bold" style={{ color: 'var(--u-primary)' }}>{c.name}</h2>
                <span className="text-sm text-muted-foreground">{rs.length} {rs.length === 1 ? 'entry' : 'entries'}{years.length ? ` · released ${Math.min(...years)}–${Math.max(...years)}` : ''}</span>
                {c.description && <p className="basis-full text-sm text-muted-foreground">{c.description}</p>}
                <Button size="sm" variant="outline" onClick={() => update({ c: c.id, unit: null }, true)}>Open on its own</Button>
              </header>
              <div className="max-h-[40rem] overflow-y-auto p-3">{render ? render(rs, c) : <SpineView rows={rs} cont={c} />}</div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

/** One click marks every released entry of a section done (or, when all are, not done). */
export function MarkAllDone({ rows, what }: { rows: Row[]; what: string }) {
  const { watched } = useApp();
  const keys = rows.filter((r) => r.unit.status === 'released').map((r) => r.key);
  if (keys.length < 2) return null;
  const left = keys.filter((k) => !watched.set.has(k)).length;
  const allDone = left === 0;
  const verb = rows.every((r) => r.medium === 'print' || r.medium === 'comic') ? 'read' : rows.some((r) => r.medium === 'print' || r.medium === 'comic') ? 'done' : 'watched';
  return (
    <button type="button" onClick={() => watched.setMany(keys, !allDone)}
      className="text-xs text-muted-foreground underline-offset-2 hover:text-foreground hover:underline">
      {allDone ? <>All {verb}, undo<span className="sr-only"> for {what}</span></> : <>Mark all {verb} ({left})<span className="sr-only"> in {what}</span></>}
    </button>
  );
}

export function Empty() {
  return <p className="py-12 text-center text-muted-foreground">Nothing matches the current filters.</p>;
}

/** Watch-order chooser: story order, release order and any official orders the continuity defines (with sources). */
function WatchOrderCard({ rows }: { rows?: Row[] }) {
  const { state, update, ds } = useApp();
  const cont = ds.continuities.find((c) => c.id === state.c);
  const alts = cont?.alt_orders ?? [];
  const value = state.sort === 'alt' && state.alt ? `alt:${state.alt}` : state.sort === 'release' ? 'release' : 'in-universe';
  const current = alts.find((a) => `alt:${a.id}` === value);
  const describe = value === 'release'
    ? 'Release order: the order in which the titles were first released.'
    : current?.kind === 'recommended' ? `${current.label}: collated from ${current.sources.length} published guides for new viewers. ${current.note}`
    : current ? `${current.label}: the official order published for this continuity. ${current.note}`
    : state.c === 'all' ? 'Story order: chronological by when events happen in-universe, inside each continuity (continuities are never merged).'
    : 'Story order: chronological by when events happen in-universe (this continuity only).';
  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle>Watch order</CardTitle>
        <CardDescription>
          {describe}
          {current && current.kind !== 'recommended' && <> Source: <a className="underline" href={current.source_url} target="_blank" rel="noreferrer noopener">{new URL(current.source_url).hostname}</a> (as of {current.as_of}).</>}
          {current?.kind === 'recommended' && (
            <span className="mt-2 block space-y-2">
              {current.criteria && (
                <span className="block border-l-2 pl-2" style={{ borderColor: 'var(--u-secondary)' }}>
                  <strong className="font-semibold text-foreground">How essentials are chosen:</strong> {current.criteria}
                </span>
              )}
              <span className="block">Guides used (as of {current.as_of}). Hover a #position to see which of them recommend that entry.</span>
              <span className="block">
                <ol className="ml-5 list-decimal">
                  {current.sources.map((src) => (
                    <li key={src.url}><a className="underline" href={src.url} target="_blank" rel="noreferrer noopener">{host(src.url)}</a>: {src.title}{src.date ? ` (${src.date})` : ''}</li>
                  ))}
                </ol>
              </span>
            </span>
          )}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ToggleGroup type="single" variant="outline" className="flex-wrap" value={value} aria-label="Watch order"
          onValueChange={(v) => { if (!v) return; if (v.startsWith('alt:')) update({ sort: 'alt', alt: v.slice(4) }); else update({ sort: v as 'release' | 'in-universe', alt: null }); }}>
          <ToggleGroupItem value="in-universe">Story (in-universe)</ToggleGroupItem>
          <ToggleGroupItem value="release">Release</ToggleGroupItem>
          {alts.map((a) => <ToggleGroupItem key={a.id} value={`alt:${a.id}`}>{a.label}</ToggleGroupItem>)}
        </ToggleGroup>
        {cont && rows && rows.length > 1 && <div className="mt-3"><CompareOrders rows={rows} cont={cont} /></div>}
        {current && current.optional_unit_ids.length > 0 && (
          <div className="mt-3 flex items-center gap-2">
            <Switch id="essentials-only" checked={state.ess} onCheckedChange={(v) => update({ ess: v })} />
            <Label htmlFor="essentials-only">Essentials only (hide {current.optional_unit_ids.length} optional)</Label>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

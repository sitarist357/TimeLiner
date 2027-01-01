import { useEffect, useMemo } from 'react';
import { useApp } from '@/app/context';
import { formatRelease } from '@/domain/dates';
import { connectionsFor, describeConnection, readingMinutes } from '@/domain/views';
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { ChevronLeft, ChevronRight, ExternalLink, Check, SkipForward, Link2, Maximize2, Minimize2, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { isTyping } from '@/app/Shortcuts';
import { openFeedback } from './Feedback';
import { ConfidenceBadge } from './Badges';
import { RowMarker, markerMeaning } from './Marker';
import { CreditScenesSection } from './CreditScenes';
import { creditSceneSources, SCENE_KIND_LABEL } from '@/domain/creditScenes';
import { setUpBy } from '@/domain/storyTimeline';
import { SpoilerText } from './SpoilerText';
import { Credits } from './Credits';
import { WatchListButton } from './WatchList';
import { EpisodeProgress, MoreLikeThis, MyNote, useSimilar, WhereToWatch } from './Personal';
import { PlatformReleases } from './PlatformReleases';
import { FilmStats, filmStatSources, formatRuntime } from './FilmStats';
import { Viewership } from './Viewership';
import { doneVerb, isPrintMedium, releaseWord } from '@/domain/model';
import { tierText, typeText } from '@/domain/labels';
import { rangeText, withAncestors } from '@/domain/groupings';
import type { Row } from '@/domain/model';

type AdFree = NonNullable<import('@/domain/schema').Unit['runtime_ad_free']>;
/** Season watch time without adverts (D-120): a range from the per-episode figure. */
const adFreeText = (a: AdFree) => (a.low === a.high ? `about ${formatRuntime(a.low)}` : `${formatRuntime(a.low)} to ${formatRuntime(a.high)}`);
const adFreeEpisode = (a: AdFree) => (a.episode_low === a.episode_high ? `${a.episode_low} min` : `${a.episode_low}–${a.episode_high} min`);

function Field({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-0.5 py-1.5 text-sm sm:grid-cols-[9rem_1fr] sm:gap-2">
      <dt className="text-muted-foreground">{k}</dt>
      <dd className="min-w-0">{children}</dd>
    </div>
  );
}

/** A unit's arcs (or other cited sub-ranges), under their parent value (e.g. saga) when the scheme has one. */
function Segments({ row, cite }: { row: Row; cite: (url: string | null) => React.ReactNode }) {
  const segs = row.unit.segments ?? [];
  if (!segs.length) return null;
  const schemes = row.universe.grouping_schemes;
  const leafScheme = schemes.find((g) => g.id === Object.keys(segs[0]!.groupings)[0]);
  const valueLabel = (id: string) => schemes.flatMap((g) => g.values).find((v) => v.id === id)?.label ?? null;
  // One line per arc (consecutive segments with the same value: an arc with gaps or filler stretches), and lines
  // sharing a parent value (e.g. saga) form one block.
  type Line = { value: string | null; label: string; parts: typeof segs };
  const lines: Line[] = [];
  for (const x of segs) {
    const v = Object.values(x.groupings)[0] ?? null;
    const last = lines.at(-1);
    if (last && v && last.value === v) last.parts.push(x); else lines.push({ value: v, label: x.label, parts: [x] });
  }
  const blocks: { parent: string | null; lines: Line[] }[] = [];
  for (const l of lines) {
    const parent = l.value ? withAncestors(l.value, schemes)[1] ?? null : null;
    const last = blocks.at(-1);
    if (last && last.parent === parent) last.lines.push(l); else blocks.push({ parent, lines: [l] });
  }
  const noun = leafScheme ? `${leafScheme.label}s` : 'Parts';
  const arcCount = new Set(lines.map((l) => l.value ?? l.label)).size;
  return (
    <Section title={`${noun} (${arcCount})`}>
      <div className="space-y-2 text-sm">
        {blocks.map((b, i) => (
          <div key={i}>
            {b.parent && <p className="text-xs font-semibold text-muted-foreground">{valueLabel(b.parent)}</p>}
            <ul className="space-y-1">
              {b.lines.map((l, j) => {
                const allFiller = l.parts.every((x) => x.filler);
                const notes = [...new Set(l.parts.map((x) => x.note).filter(Boolean))];
                return (
                  <li key={j}>
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <span>{l.label}</span>
                      {allFiller && <Badge variant="outline" className="text-[0.7rem]">Filler</Badge>}
                      <span className="text-xs text-muted-foreground">
                        {l.parts.map((x, k) => (
                          <span key={k}>{k > 0 && ', '}{k > 0 ? rangeText(x.range).replace(/^\S+ /, '') : rangeText(x.range)}{x.filler && !allFiller ? ' (filler)' : ''}</span>
                        ))}
                        {[...new Set(l.parts.map((x) => x.source_url))].map((u) => <span key={u}>{cite(u)}</span>)}
                      </span>
                    </div>
                    {notes.map((n, k) => <p key={k} className="text-xs text-muted-foreground"><SpoilerText unitKey={row.key}>{n}</SpoilerText></p>)}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-1.5">
      <Separator className="my-3" />
      <h3 className="text-sm font-semibold">{title}</h3>
      {children}
    </section>
  );
}

function MoreLikeThisSection({ row, go }: { row: Row; go: (key: string) => void }) {
  const list = useSimilar(row);
  if (!list.length) return null;
  return <Section title="More like this"><MoreLikeThis row={row} list={list} go={go} /></Section>;
}

export function DetailDrawer() {
  const { rows, state, update, watched, label, ds, ordered, detailFull, setDetailFull } = useApp();
  const row = state.unit ? rows.find((r) => r.key === state.unit) : undefined;
  const open = Boolean(row);
  const idx = row ? ordered.findIndex((r) => r.key === row.key) : -1;
  const prev = idx > 0 ? ordered[idx - 1] : undefined;
  const next = idx >= 0 && idx < ordered.length - 1 ? ordered[idx + 1] : undefined;
  const go = (key?: string) => { if (key) update({ unit: key }); };
  // Full window or side panel: an explicit choice in the URL wins, else the viewer's saved preference.
  const full = state.full ?? detailFull;
  const setFull = (v: boolean) => { setDetailFull(v); update({ full: v }); };
  const isWatched = row ? watched.set.has(row.key) : false;

  // Panel shortcuts (listed in the shortcuts dialog): Alt+←/→ or k/j step through the order, f expands,
  // d marks done, Shift+D marks done and moves on.
  useEffect(() => {
    if (!open || !row) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey) return;
      if (e.altKey) {
        if (e.key === 'ArrowLeft' && prev) { e.preventDefault(); go(prev.key); }
        if (e.key === 'ArrowRight' && next) { e.preventDefault(); go(next.key); }
        return;
      }
      if (isTyping(e) || document.querySelector('[data-slot="dialog-content"]')) return;
      const k = e.key;
      if (k === 'j' && next) { e.preventDefault(); go(next.key); }
      else if (k === 'k' && prev) { e.preventDefault(); go(prev.key); }
      else if (k === 'f' || k === 'F') { if (window.matchMedia('(min-width: 640px)').matches) { e.preventDefault(); setFull(!full); } }
      else if (k === 'd') { e.preventDefault(); watched.toggle(row.key); }
      else if (k === 'D' && next) { e.preventDefault(); if (!isWatched) watched.toggle(row.key, true); go(next.key); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const conns = useMemo(() => (row ? connectionsFor(row.title.id, ds) : []), [row, ds]);
  // Credit scenes elsewhere that say they are followed up here (R-112).
  const setUp = useMemo(() => (row ? setUpBy(row.title.id, rows) : []), [row, rows]);
  const studio = row ? ds.studios.find((s) => s.id === row.studio) : undefined;
  const lbls = (row?.labels ?? []).map((id) => ds.studios.find((s) => s.id === id)).filter((s) => s !== undefined);
  const iu = row?.unit.in_universe;
  const siblings = row ? row.title.units.filter((u) => u.id !== row.key) : [];
  const verb = row ? doneVerb(row.type) : 'watched';
  const Verb = verb[0]!.toUpperCase() + verb.slice(1);
  const isPrint = row ? isPrintMedium(row.medium) : false;
  // Numbered source list; facts with their own source (e.g. word counts) cite it Wikipedia-style: [n].
  const sources = row ? [...new Set([...row.unit.source_urls, ...(row.unit.word_count_source ? [row.unit.word_count_source] : []), ...filmStatSources(row.unit), ...(row.unit.runtime_ad_free ? [row.unit.runtime_ad_free.source_url] : []), ...(row.unit.segments ?? []).map((x) => x.source_url), ...creditSceneSources(row.unit), ...row.title.source_urls])] : [];
  const cite = (url: string | null) => {
    const n = url ? sources.indexOf(url) + 1 : 0;
    if (!row || !n) return null;
    return <sup className="ml-0.5"><a href={`#src-${row.key}-${n}`} className="text-primary underline" aria-label={`Source ${n}`}>[{n}]</a></sup>;
  };

  return (
    <Sheet open={open} onOpenChange={(o) => { if (!o) update({ unit: null, full: null }); }}>
      {/* Focus the panel itself on open, not the first button: focusing "Previous" popped its tooltip open unasked. */}
      <SheetContent side="right" showCloseButton={false} data-detail-panel data-full={full || undefined}
        className={cn('gap-0 overflow-y-auto transition-[max-width] data-[side=right]:w-full', full ? 'text-sm data-[side=right]:sm:max-w-none' : 'data-[side=right]:sm:max-w-xl')}
        onOpenAutoFocus={(e) => { e.preventDefault(); (e.currentTarget as HTMLElement | null)?.focus?.(); }}>
        {row && iu && (
          <>
            <SheetHeader className={cn('relative border-b border-border', full && 'sticky top-0 z-10 bg-popover')}>
              <div className={cn('w-full space-y-1', full && 'mx-auto max-w-6xl')}>
              {/* Expand / collapse, left of the close button (sm and up: phones already get the whole width). */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon-sm" className="absolute top-3 right-11 max-sm:hidden" onClick={() => setFull(!full)}
                    aria-label={full ? 'Back to side panel' : 'Expand to full window'} aria-pressed={full} aria-keyshortcuts="F" data-testid="detail-expand">
                    {full ? <Minimize2 aria-hidden /> : <Maximize2 aria-hidden />}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>{full ? 'Back to side panel (F)' : 'Expand to full window (F)'}</TooltipContent>
              </Tooltip>
              {/* Close lives in the header so it stays in reach when the full-window header is pinned. */}
              <SheetClose asChild>
                <Button variant="ghost" size="icon-sm" className="absolute top-3 right-3" aria-keyshortcuts="Escape"><X aria-hidden /><span className="sr-only">Close</span></Button>
              </SheetClose>
              <div className="flex items-center gap-1 pr-16 text-xs text-muted-foreground">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" disabled={!prev} onClick={() => go(prev?.key)} aria-label={prev ? `Previous: ${prev.name}` : 'No previous entry'} aria-keyshortcuts="Alt+ArrowLeft K"><ChevronLeft className="size-4" /></Button>
                  </TooltipTrigger>
                  <TooltipContent>{prev ? `Previous: ${prev.name} (Alt+← or K)` : 'Start of this order'}</TooltipContent>
                </Tooltip>
                <span className="tabular-nums">{idx >= 0 ? `${idx + 1} of ${ordered.length} in this view` : 'Not in the current filtered view'}</span>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" disabled={!next} onClick={() => go(next?.key)} aria-label={next ? `Next: ${next.name}` : 'No next entry'} aria-keyshortcuts="Alt+ArrowRight J"><ChevronRight className="size-4" /></Button>
                  </TooltipTrigger>
                  <TooltipContent>{next ? `Next: ${next.name} (Alt+→ or J)` : 'End of this order'}</TooltipContent>
                </Tooltip>
              </div>
              <SheetTitle className={cn('font-heading', full ? 'text-2xl' : 'text-xl')} style={{ color: 'var(--u-primary)' }}>{row.name}</SheetTitle>
              <SheetDescription className="flex flex-wrap items-center gap-2">
                <RowMarker row={row} /> <span>{markerMeaning(row)}</span>
                <span aria-hidden>·</span> <span>{row.continuity.name}</span>
              </SheetDescription>
              <div className="flex flex-wrap gap-2 pt-2">
                <Button variant={isWatched ? 'secondary' : 'default'} onClick={() => watched.toggle(row.key)} aria-pressed={isWatched} aria-keyshortcuts="D">
                  <Check className="size-4" aria-hidden />{isWatched ? Verb : `Mark as ${verb}`}
                </Button>
                {next && !isWatched && (
                  <Button variant="outline" onClick={() => { watched.toggle(row.key, true); go(next.key); }} aria-keyshortcuts="Shift+D">
                    <SkipForward className="size-4" aria-hidden />{Verb}, go to next
                  </Button>
                )}
                <WatchListButton row={row} />
                <span className="self-center"><WhereToWatch row={row} /></span>
              </div>
              <div className="pt-2"><EpisodeProgress row={row} /></div>
              </div>
            </SheetHeader>
            {/* Full window: two columns on wide screens (facts left, longer reading right), lines kept readable. */}
            <div className={cn('px-4 pb-8 pt-3', full && 'mx-auto grid w-full max-w-6xl gap-x-12 lg:grid-cols-2')}>
              <div className="min-w-0">
              <dl>
                <Field k="In-universe">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium">{iu.label}</span>
                    <ConfidenceBadge c={iu.confidence} note={iu.note} unitKey={row.key} />
                  </div>
                  {iu.note && <p className="mt-1 text-xs leading-relaxed text-muted-foreground"><SpoilerText unitKey={row.key}>{iu.note}</SpoilerText></p>}
                </Field>
                <Field k={releaseWord(row.type)}>{formatRelease(row.unit.release.date)}{row.unit.release.end_date ? ` – ${formatRelease(row.unit.release.end_date)}` : ''} <span className="text-muted-foreground">({row.unit.status})</span>
                  {row.unit.release.note && <p className="text-xs text-muted-foreground">{row.unit.release.note}</p>}</Field>
                <Field k="Type">{typeText(row.type)}{row.unit.episode_count ? ` · ${row.unit.episode_count} episode${row.unit.episode_count > 1 ? 's' : ''}` : ''}{row.unit.runtime_min ? <> · {formatRuntime(row.unit.runtime_min)}{row.unit.runtime_ad_free ? ' with adverts' : ''}{cite(row.unit.film_stats?.runtime_source ?? null)}</> : ''}{row.unit.runtime_ad_free ? <> · {adFreeText(row.unit.runtime_ad_free)} without adverts ({adFreeEpisode(row.unit.runtime_ad_free)} an episode){cite(row.unit.runtime_ad_free.source_url)}</> : ''}{row.unit.pages ? ` · ${row.unit.pages} pages` : ''}{row.unit.word_count ? <> · {row.unit.word_count.toLocaleString('en-US')} words{cite(row.unit.word_count_source)} (about {Math.round(readingMinutes(row.unit.word_count) / 60)} h at 250 words/min)</> : null}</Field>
                <FilmStats unit={row.unit} cite={cite} />
                <Field k={isPrint ? 'First edition' : row.medium === 'stage' ? 'Venue' : row.medium === 'audio' ? 'Broadcaster / platform' : row.medium === 'game' ? 'First released on' : 'Original platform'}>{label.platform(row.platform)}</Field>
                <Field k={studio?.kind === 'publisher' || studio?.kind === 'imprint' ? 'Publisher' : 'Studio'}>
                  <span className="flex flex-col gap-0.5">
                    <span>{studio?.label ?? row.studio}</span>
                    {lbls.length > 0 && <span className="text-xs text-muted-foreground">{lbls.length > 1 ? 'Labels' : 'Label / banner'}: {lbls.map((l) => l.label).join(' · ')}</span>}
                  </span>
                </Field>
                <Field k="Continuity">{row.continuity.name} · {row.branch.label}</Field>
                <Field k="Canon tier">{tierText(row.tier)}</Field>
                {Object.values(row.unit.groupings).some(Boolean) && (
                  <Field k="Grouping">{Object.values(row.unit.groupings).filter(Boolean).map((v) => label.grouping(v!)).join(' · ')}</Field>
                )}
              </dl>
              <PlatformReleases releases={row.unit.platform_releases ?? []} cite={cite} />
              <Viewership unit={row.unit} unitKey={row.key} cite={cite} />
              {row.unit.credit_scenes && (
                <Section title={row.unit.credit_scenes.scenes.length ? `Credit scenes (${row.unit.credit_scenes.scenes.length})` : 'Credit scenes'}>
                  <CreditScenesSection row={row} cite={cite} go={go} />
                </Section>
              )}
              {setUp.length > 0 && (
                <Section title="Set up by credit scenes">
                  <ul className="space-y-1 text-sm">
                    {setUp.map(({ row: r, scene }, i) => (
                      <li key={i}>
                        <span className="text-muted-foreground">{SCENE_KIND_LABEL[scene.kind]} scene of </span>
                        <button type="button" className="font-medium underline" onClick={() => go(r.key)}>{r.titleName}</button>
                        <span className="block text-xs text-muted-foreground"><SpoilerText unitKey={r.key} always what="credit scene">{scene.summary}</SpoilerText></span>
                      </li>
                    ))}
                  </ul>
                </Section>
              )}
              {conns.length > 0 && (
                <Section title={`Connections (${conns.length})`}>
                  <ul className="space-y-1.5 text-sm">
                    {conns.map((c, i) => (
                      <li key={i} className="flex flex-wrap items-baseline gap-x-2">
                        <Link2 className="size-3.5 self-center text-muted-foreground" aria-hidden />
                        <span className="text-muted-foreground">{describeConnection(c)}</span>
                        {(() => {
                          // A connection into another universe switches to it and says where it lives.
                          const target = rows.find((r) => r.title.id === c.titleId);
                          const other = target && target.universe.id !== row.universe.id ? target.universe : null;
                          return (
                            <>
                              <button type="button" className="font-medium underline"
                                onClick={() => (other && target ? update({ u: other.id, c: target.continuity.id, unit: target.key }, true) : go(target?.key))}>{c.title}</button>
                              {other && <Badge variant="outline" className="text-[10px]">{other.short_name}</Badge>}
                            </>
                          );
                        })()}
                        {c.note && <span className="text-xs text-muted-foreground"><SpoilerText unitKey={row.key}>({c.note})</SpoilerText></span>}
                      </li>
                    ))}
                  </ul>
                  <Button variant="link" className="h-auto p-0" onClick={() => update({ view: 'connections', unit: null }, true)}>Open the Connections view →</Button>
                </Section>
              )}

              {(row.title.characters.length > 0 || row.title.franchises.length > 0) && (
                <Section title="Characters & teams">
                  <div className="flex flex-wrap gap-1">
                    {[...row.title.characters, ...row.title.franchises].map((t) => (
                      <Tooltip key={t}>
                        <TooltipTrigger asChild>
                          <button type="button" onClick={() => update({ view: 'tags', tags: [t], unit: null }, true)}>
                            <Badge variant="secondary" className="cursor-pointer hover:bg-accent">{label.tag(t)}</Badge>
                          </button>
                        </TooltipTrigger>
                        <TooltipContent>Show everything with {label.tag(t)}</TooltipContent>
                      </Tooltip>
                    ))}
                  </div>
                </Section>
              )}

              {row.title.credits.length > 0 && (
                <Section title={isPrint ? 'Credits' : 'Cast & crew'}>
                  <Credits credits={row.title.credits} />
                </Section>
              )}

              <Section title="My rating & notes">
                <MyNote row={row} />
              </Section>

              </div>
              <div className={cn('min-w-0', full && 'lg:[&>section:first-child>[data-slot=separator]]:hidden')}>
              <Segments row={row} cite={cite} />
              {row.unit.chapters?.length ? (
                <Section title={`Chapters (${row.unit.chapters.length})`}>
                  <ol className="space-y-0.5 text-sm">
                    {row.unit.chapters.map((c) => (
                      <li key={c.n} className="flex gap-2"><span className="w-12 shrink-0 text-right tabular-nums text-muted-foreground">{c.n}</span><span>{c.title}</span></li>
                    ))}
                  </ol>
                </Section>
              ) : null}

              {row.title.constituents.length > 0 && (
                <Section title={`Episodes in this crossover (${row.title.constituents.length})`}>
                  <ol className="list-decimal space-y-1 pl-5 text-sm">
                    {row.title.constituents.map((ref) => {
                      const [uid, ep] = ref.split('#e');
                      const part = rows.find((r) => r.key === uid);
                      return (
                        <li key={ref}>
                          {part ? <button type="button" className="underline" onClick={() => go(part.key)}>{part.name}</button> : uid}
                          {ep && <span className="text-muted-foreground">, episode {ep}</span>}
                        </li>
                      );
                    })}
                  </ol>
                </Section>
              )}

              {siblings.length > 0 && (
                <Section title={`Other parts of ${row.titleName}`}>
                  <ul className="space-y-1 text-sm">
                    {siblings.map((u) => (
                      <li key={u.id}><button type="button" className="underline" onClick={() => go(u.id)}>{u.label}</button> <span className="text-muted-foreground">· {u.in_universe.label} · {formatRelease(u.release.date)}</span>{watched.set.has(u.id) && <span className="text-muted-foreground"> · {verb}</span>}</li>
                    ))}
                  </ul>
                </Section>
              )}

              <MoreLikeThisSection row={row} go={go} />

              {(row.title.notes || row.unit.notes) && (
                <Section title="Notes">
                  {row.title.notes && <p className="text-sm text-muted-foreground"><SpoilerText unitKey={row.key}>{row.title.notes}</SpoilerText></p>}
                  {row.unit.notes && <p className="text-sm text-muted-foreground"><SpoilerText unitKey={row.key}>{row.unit.notes}</SpoilerText></p>}
                </Section>
              )}

              <Section title="Sources">
                <ol className="ml-5 list-decimal space-y-1 text-sm">
                  {sources.map((u, i) => (
                    <li key={u} id={`src-${row.key}-${i + 1}`} className="[overflow-wrap:anywhere]">
                      <a href={u} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1 underline">
                        {decodeURIComponent(u.replace(/^https?:\/\/(en\.)?/, '').replace(/_/g, ' '))}<ExternalLink aria-hidden className="size-3" />
                        <span className="sr-only">(opens in new tab)</span>
                      </a>
                    </li>
                  ))}
                  {row.title.external_ids.wikidata && (
                    <li><a className="underline" href={`https://www.wikidata.org/wiki/${row.title.external_ids.wikidata}`} target="_blank" rel="noreferrer noopener">Wikidata {row.title.external_ids.wikidata}</a></li>
                  )}
                </ol>
                <Button variant="link" className="h-auto p-0 text-xs" onClick={() => openFeedback({ kind: 'data', entryKey: row.key })} data-testid="report-entry">Report a problem with this entry</Button>
              </Section>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

// Gazetteer explorer for the Atlas: the universe's places as a tree (sea > island > town …) or along the main route,
// with a card per place: where it sits, debut (opens the volume / season), story arcs set there, dated story events
// there, maps of the place, and the places inside it. All data (places.json, events, maps); nothing franchise-specific.
import { useMemo, useState } from 'react';
import { ChevronRight, ExternalLink, Map as MapIcon, MapPin } from 'lucide-react';
import { useApp } from '@/app/context';
import { unitForChapter, unitForEpisode } from '@/domain/views';
import { formatYear } from '@/domain/dates';
import type { Place, WorldMap } from '@/domain/schema';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SpoilerText } from '@/components/SpoilerText';
import { cn } from '@/lib/utils';

const KIND: Record<Place['kind'], string> = { world: 'World', sea: 'Sea', region: 'Region', island: 'Island', town: 'Town', landmark: 'Landmark' };

export function PlacesExplorer({ universe, places, maps, placeId, onSelect, onOpenMap, pinned }: {
  universe: string; places: Place[]; maps: WorldMap[]; placeId: string | null;
  onSelect: (id: string) => void; onOpenMap: (mapId: string, placeId?: string) => void; pinned: Set<string>;
}) {
  const [q, setQ] = useState('');
  const [mode, setMode] = useState<'tree' | 'route'>('tree');
  const byId = useMemo(() => new Map(places.map((p) => [p.id, p])), [places]);
  const children = useMemo(() => {
    const m = new Map<string | null, Place[]>();
    for (const p of places) m.set(p.parent, [...(m.get(p.parent) ?? []), p]);
    for (const list of m.values()) list.sort((a, b) => (a.route_order ?? 1e9) - (b.route_order ?? 1e9) || a.name.localeCompare(b.name));
    return m;
  }, [places]);
  const route = useMemo(() => places.filter((p) => p.route_order !== null).sort((a, b) => a.route_order! - b.route_order!), [places]);
  const hits = q.trim() ? places.filter((p) => p.name.toLowerCase().includes(q.trim().toLowerCase())) : null;
  const selected = placeId ? byId.get(placeId) : undefined;

  const item = (p: Place, depth = 0, prefix?: string) => (
    <button type="button" key={p.id} aria-pressed={p.id === placeId} data-gazetteer-place={p.id} onClick={() => onSelect(p.id)}
      className={cn('flex w-full items-center gap-2 px-2 py-1 text-left text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring', p.id === placeId && 'bg-muted font-medium')}
      style={{ paddingLeft: `${0.5 + depth}rem` }}>
      {prefix ? <span className="w-6 shrink-0 text-right tabular-nums text-muted-foreground">{prefix}</span> : <MapPin aria-hidden className={cn('size-3.5 shrink-0', pinned.has(p.id) ? 'text-[var(--u-primary)]' : 'text-muted-foreground')} />}
      <span className="min-w-0 flex-1 break-words">{p.name}</span>
      <span className="shrink-0 text-xs text-muted-foreground">{KIND[p.kind]}</span>
    </button>
  );
  const tree = (parent: string | null, depth: number): React.ReactNode[] =>
    (children.get(parent) ?? []).flatMap((p) => [<li key={p.id}>{item(p, depth)}</li>, ...tree(p.id, depth + 1)]);

  return (
    <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]" data-testid="places-explorer">
      <section aria-labelledby="gazetteer-heading" className="border border-border bg-card p-4">
        <h3 id="gazetteer-heading" className="mb-2 font-semibold">Places ({places.length})</h3>
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <Input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a place…" aria-label="Find a place" className="h-8 max-w-56" />
          {route.length > 0 && (
            <div role="group" aria-label="List places" className="flex gap-1">
              <Button size="sm" variant={mode === 'tree' ? 'default' : 'outline'} aria-pressed={mode === 'tree'} onClick={() => setMode('tree')}>By region</Button>
              <Button size="sm" variant={mode === 'route' ? 'default' : 'outline'} aria-pressed={mode === 'route'} onClick={() => setMode('route')}>Main route</Button>
            </div>
          )}
        </div>
        <ul className="flex max-h-96 flex-col overflow-y-auto pr-1" data-testid="gazetteer-list">
          {hits ? (hits.length ? hits.map((p) => <li key={p.id}>{item(p)}</li>) : <li className="px-2 text-sm text-muted-foreground">No place matches.</li>)
            : mode === 'route' ? route.map((p) => <li key={p.id}>{item(p, 0, String(p.route_order))}</li>)
            : tree(null, 0)}
        </ul>
      </section>
      {selected
        ? <PlaceDetail universe={universe} place={selected} byId={byId} kids={children.get(selected.id) ?? []} maps={maps} onSelect={onSelect} onOpenMap={onOpenMap} pinned={pinned} />
        : <p className="border border-dashed border-border p-4 text-sm text-muted-foreground">Pick a place to see where it is, when it first appears, which story arcs are set there, what happened there and which maps show it.</p>}
    </div>
  );
}

function PlaceDetail({ universe, place, byId, kids, maps, onSelect, onOpenMap, pinned }: {
  universe: string; place: Place; byId: Map<string, Place>; kids: Place[]; maps: WorldMap[];
  onSelect: (id: string) => void; onOpenMap: (mapId: string, placeId?: string) => void; pinned: Set<string>;
}) {
  const { ds, rows, update, label } = useApp();
  const u = ds.universes.find((x) => x.id === universe)!;
  const uRows = rows.filter((r) => r.universe.id === universe);
  const chapterUnit = place.first_chapter !== null ? unitForChapter(uRows, place.first_chapter) : undefined;
  const episodeUnit = place.first_episode !== null ? unitForEpisode(uRows.filter((r) => r.continuity.id === u.default_continuity), place.first_episode) : undefined;
  const chain: Place[] = [];
  for (let p = place.parent ? byId.get(place.parent) : undefined; p && !chain.includes(p); p = p.parent ? byId.get(p.parent) : undefined) chain.unshift(p);
  const ownMaps = maps.filter((m) => m.place === place.id);
  const onMaps = maps.filter((m) => m.places.some((p) => p.id === place.id));
  const events = (ds.events ?? []).filter((e) => e.place && (e.place === place.name || e.place === place.id)).sort((a, b) => a.start.y - b.start.y);
  const eventCont = (cid: string) => ds.continuities.find((c) => c.id === cid);
  return (
    <section aria-labelledby="place-detail-heading" className="space-y-3 border border-border bg-card p-4 text-sm" data-testid="place-detail">
      {chain.length > 0 && (
        <nav aria-label="Where this place is" className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
          {chain.map((p) => (
            <span key={p.id} className="inline-flex items-center gap-1">
              <button type="button" className="underline" onClick={() => onSelect(p.id)}>{p.name}</button>
              <ChevronRight aria-hidden className="size-3" />
            </span>
          ))}
        </nav>
      )}
      <div>
        <h3 id="place-detail-heading" className="font-heading text-lg font-bold" style={{ color: 'var(--u-primary)' }}>{place.name}</h3>
        <p className="text-xs text-muted-foreground">{KIND[place.kind]}{place.route_order !== null ? ` · stop ${place.route_order} on the main route` : ''}</p>
      </div>
      {place.description && <p>{place.description}</p>}
      {(chapterUnit || episodeUnit || place.first_chapter !== null || place.first_episode !== null) && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">First appears</span>
          {place.first_chapter !== null && (chapterUnit
            ? <Button size="sm" variant="outline" onClick={() => update({ unit: chapterUnit.key }, true)}>Chapter {place.first_chapter} · {chapterUnit.unit.label.replace(/:.*/, '')}</Button>
            : <span>Chapter {place.first_chapter}</span>)}
          {place.first_episode !== null && (episodeUnit
            ? <Button size="sm" variant="outline" onClick={() => update({ unit: episodeUnit.key }, true)}>Episode {place.first_episode} · {episodeUnit.unit.label.replace(/:.*/, '')}</Button>
            : <span>Episode {place.first_episode}</span>)}
        </div>
      )}
      {place.groupings.length > 0 && (
        <div>
          <div className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">Story arcs set here</div>
          <div className="flex flex-wrap gap-1">
            {place.groupings.map((g) => (
              <Button key={g} size="sm" variant="outline" className="h-auto py-1" onClick={() => update({ view: 'groupings', groupings: [g], c: u.default_continuity })}>{label.grouping(g)}</Button>
            ))}
          </div>
        </div>
      )}
      {(ownMaps.length > 0 || onMaps.length > 0) && (
        <div>
          <div className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">Maps</div>
          <div className="flex flex-wrap gap-1">
            {ownMaps.map((m) => <Button key={m.id} size="sm" onClick={() => onOpenMap(m.id)}><MapIcon aria-hidden className="size-3.5" />Map of {place.name}</Button>)}
            {onMaps.map((m) => <Button key={m.id} size="sm" variant="outline" onClick={() => onOpenMap(m.id, place.id)}><MapPin aria-hidden className="size-3.5" />Show on {m.title}</Button>)}
          </div>
        </div>
      )}
      {events.length > 0 && (
        <div>
          <div className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">What happened here ({events.length})</div>
          <ul className="max-h-56 space-y-1 overflow-y-auto pr-1">
            {events.map((e) => {
              const cont = eventCont(e.continuities[0]!);
              const reveal = e.chapters.length ? unitForChapter(uRows, Math.min(...e.chapters)) : undefined;
              return (
                <li key={e.id} className="flex gap-2">
                  <span className="w-20 shrink-0 text-xs tabular-nums text-muted-foreground">{cont ? formatYear(e.start.y, cont.calendar) : e.start.y}</span>
                  <span>{reveal ? <SpoilerText unitKey={reveal.key}>{e.label}</SpoilerText> : e.label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
      {kids.length > 0 && (
        <div>
          <div className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">Places here ({kids.length})</div>
          <div className="flex flex-wrap gap-1">
            {kids.map((k) => (
              <Button key={k.id} size="sm" variant="outline" className="h-auto py-1" onClick={() => onSelect(k.id)}>
                {pinned.has(k.id) && <MapPin aria-hidden className="size-3" />}{k.name}
              </Button>
            ))}
          </div>
        </div>
      )}
      <a href={place.source_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs underline">
        Source <ExternalLink aria-hidden className="size-3" />
      </a>
    </section>
  );
}

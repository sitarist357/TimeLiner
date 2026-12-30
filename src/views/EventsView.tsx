// Events & scenes (R-112, stage C): what happens in the story, in order — story events at their in-universe year and
// every mid-/post-credits scene with the entry it follows. One continuity at a time (continuities are never merged).
// All data (events.json, units' credit_scenes); nothing franchise-specific.
import { useMemo, useState } from 'react';
import { included } from '@/domain/filters';
import { Popcorn } from 'lucide-react';
import { useApp } from '@/app/context';
import { HeaderSelect } from '@/app/HeaderSelect';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SpoilerText } from '@/components/SpoilerText';
import { SCENE_KIND_LABEL } from '@/domain/creditScenes';
import type { Row } from '@/domain/model';
import type { Continuity } from '@/domain/schema';
import { filterStory, storyCharacters, storyCounts, storyTimeline, type StoryItem, type StoryKind } from '@/domain/storyTimeline';
import { EventItem } from './SpineView';

const KINDS: { id: StoryKind; label: string }[] = [
  { id: 'event', label: 'Story events' },
  { id: 'mid-credits', label: 'Mid-credits scenes' },
  { id: 'post-credits', label: 'Post-credits scenes' },
];
const ANY = '__any';

export function EventsView({ rows }: { rows: Row[] }) {
  const { ds, state, update } = useApp();
  const conts = useMemo(() => ds.continuities.filter((c) => rows.some((r) => r.continuity.id === c.id)).sort((a, b) => a.order - b.order), [ds.continuities, rows]);
  // One continuity at a time: the picked one, else the first that has anything to show.
  const withStory = conts.filter((c) => storyTimeline(rows, ds.events ?? [], c).length > 0);
  const cont = conts.find((c) => c.id === state.c) ?? withStory[0] ?? null;
  if (!cont || !withStory.length) {
    return (
      <p className="border border-border bg-muted/40 p-4 text-sm text-muted-foreground">
        No story events or credit scenes are recorded for {state.c !== 'all' && cont ? cont.name : 'this universe'} yet.
      </p>
    );
  }
  return (
    <div className="space-y-4">
      {state.c === 'all' && withStory.length > 1 && (
        <p className="text-sm text-muted-foreground">
          Showing {cont.name}. Each continuity has its own story; pick another:{' '}
          {withStory.filter((c) => c.id !== cont.id).map((c, i) => (
            <span key={c.id}>{i > 0 && ', '}<button type="button" className="underline" onClick={() => update({ c: c.id }, true)}>{c.short_name}</button></span>
          ))}
        </p>
      )}
      <StoryTimeline rows={rows} cont={cont} />
    </div>
  );
}

function StoryTimeline({ rows, cont }: { rows: Row[]; cont: Continuity }) {
  const { ds, label, state } = useApp();
  const all = useMemo(() => storyTimeline(rows, ds.events ?? [], cont, included(state.branches)), [rows, ds.events, cont, state.branches]);
  const counts = storyCounts(all);
  const chars = storyCharacters(all);
  const [kinds, setKinds] = useState<Set<StoryKind>>(new Set(['event', 'mid-credits', 'post-credits']));
  const [character, setCharacter] = useState<string | null>(null);
  const [q, setQ] = useState('');
  const shown = filterStory(all, { kinds, character, q });
  const toggle = (k: StoryKind) => setKinds((s) => { const n = new Set(s); if (n.has(k)) n.delete(k); else n.add(k); return n; });
  const total = shown.reduce((n, s) => n + s.items.length, 0);
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        What happens in {cont.name}, in story order: story events at their in-universe year, and each mid- or post-credits scene with the entry it follows. Scene details stay hidden until you mark that entry done.
      </p>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Show">
        {KINDS.filter((k) => counts[k.id] > 0).map((k) => (
          <Button key={k.id} size="sm" variant={kinds.has(k.id) ? 'default' : 'outline'} aria-pressed={kinds.has(k.id)} onClick={() => toggle(k.id)}>
            {k.label} ({counts[k.id]})
          </Button>
        ))}
        {chars.length > 0 && (
          <HeaderSelect label="Character" hint="Only scenes with this character" value={character ?? ANY} minRem={10}
            options={[{ value: ANY, label: 'Any character' }, ...chars.map((c) => ({ value: c.id, label: `${label.tag(c.id)} (${c.n})` }))]}
            onChange={(v) => setCharacter(v === ANY ? null : v)} />
        )}
        <Input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search events and scenes…" aria-label="Search events and scenes" className="h-8 max-w-64" />
      </div>
      <p className="sr-only" aria-live="polite">{total} shown</p>
      {shown.length === 0
        ? <p className="text-sm text-muted-foreground">Nothing matches these filters.</p>
        : (
          <ol className="relative ml-2 border-l-2 pl-6" style={{ borderColor: 'var(--u-secondary)' }} aria-label={`${cont.name}: events and scenes in story order`}>
            {shown.map((s) => (
              <li key={s.id} className="relative mb-4">
                <span aria-hidden className="absolute -left-[33px] top-1 size-4 rounded-full border-2 bg-background" style={{ borderColor: 'var(--u-secondary)' }} />
                {s.label && <h3 className="font-heading text-lg font-bold" style={{ color: 'var(--u-primary)' }}>{s.label}</h3>}
                <ul className="mt-1 space-y-1.5">
                  {s.items.map((it, i) => it.kind === 'event'
                    ? <EventItem key={`e-${it.event.id}`} e={it.event} rows={rows} />
                    : <SceneCard key={`s-${it.row.key}-${i}`} it={it} />)}
                </ul>
              </li>
            ))}
          </ol>
        )}
    </div>
  );
}

/** One credit scene: which entry, which kind, then the (hidden until done) summary, characters and payoff. */
function SceneCard({ it }: { it: Exclude<StoryItem, { kind: 'event' }> }) {
  const { update, rows, label } = useApp();
  const { row, scene } = it;
  const payoffs = scene.pays_off.map((t) => rows.find((r) => r.title.id === t)).filter((r): r is Row => Boolean(r));
  return (
    <li className="border-l-2 border-primary/50 bg-card/50 px-2 py-1 text-sm" data-scene={`${row.key}-${scene.kind}-${it.n}`}>
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="outline" className="h-5 gap-1 px-1.5 text-[0.7rem] font-normal"><Popcorn aria-hidden className="size-3" />{SCENE_KIND_LABEL[scene.kind]}{it.of > 1 ? ` ${it.n} of ${it.of}` : ''}</Badge>
        <button type="button" className="font-medium hover:underline" onClick={() => update({ unit: row.key })}>{row.name}</button>
      </div>
      <SpoilerText unitKey={row.key} always what="credit scene" className="mt-0.5 block">
        <span className="block">{scene.summary}</span>
        {scene.characters.length > 0 && <span className="block text-xs text-muted-foreground">With {scene.characters.map((c) => label.tag(c)).join(', ')}</span>}
        {payoffs.length > 0 && (
          <span className="block text-xs text-muted-foreground">Followed up in{' '}
            {payoffs.map((p, j) => <span key={p.key}>{j > 0 && ', '}<button type="button" className="font-medium text-foreground underline" onClick={() => update({ unit: p.key })}>{p.titleName}</button></span>)}
          </span>
        )}
      </SpoilerText>
    </li>
  );
}

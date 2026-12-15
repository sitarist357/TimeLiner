import { useEffect, useState } from 'react';
import { useApp } from './context';
import { SearchablePicker } from './SearchablePicker';
import { ACTOR_ROLES, ACTOR_SHARDS, CREATOR_ROLES, CREATOR_SHARDS, creatorIndex, creatorSections, creatorShard, creatorSummary, type Creator } from '@/domain/creators';
import type { Dataset } from '@/domain/model';
import type { CreatorIndexEntry, CreatorWork } from '@/domain/schema';
import { loadCreatorIndex, loadCreatorWorks, loadMajorFilms, type MajorFilms, type PeopleMode } from '@/state/data';
import { Button } from '@/components/ui/button';
import { Tip } from '@/components/Tip';
import { Clapperboard, Drama } from 'lucide-react';

/** Which people view is open: Directors & producers or Actors. */
export function usePeopleMode(): PeopleMode {
  return useApp().state.view === 'actors' ? 'actors' : 'creators';
}

const cache: Record<PeopleMode, WeakMap<Dataset, Creator[]>> = { creators: new WeakMap(), actors: new WeakMap() };
/** Everyone with a credit for the mode (director/producer, or cast) in TimeLiner's own data (once per dataset). */
export function creatorsOf(ds: Dataset, mode: PeopleMode = 'creators'): Creator[] {
  let c = cache[mode].get(ds);
  if (!c) { c = creatorIndex(ds.titles, mode === 'actors' ? ACTOR_ROLES : CREATOR_ROLES); cache[mode].set(ds, c); }
  return c;
}

/** Everyone in the view (data/registry/<mode>/index.json): TimeLiner's people plus the people of major films, with
 *  full counts. Falls back to TimeLiner's own credits until it has loaded. */
export function usePeople(): CreatorIndexEntry[] {
  const { ds } = useApp();
  const mode = usePeopleMode();
  const [index, setIndex] = useState<{ mode: PeopleMode; list: CreatorIndexEntry[] } | null>(null);
  useEffect(() => { let live = true; void loadCreatorIndex(mode).then((list) => { if (live) setIndex({ mode, list }); }); return () => { live = false; }; }, [mode]);
  return index?.mode === mode && index.list.length ? index.list
    : creatorsOf(ds, mode).map((p) => ({ qid: p.qid, name: p.name, count: p.titles.size, roles: p.roleCounts }));
}

/** A person's other works (outside TimeLiner's data); null while loading. */
function useWorks(qid: string | null, mode: PeopleMode): CreatorWork[] | null {
  const [got, setGot] = useState<{ key: string; works: CreatorWork[] } | null>(null);
  const key = `${mode}:${qid}`;
  useEffect(() => {
    if (!qid) return;
    let live = true;
    void loadCreatorWorks(qid, creatorShard(qid, mode === 'actors' ? ACTOR_SHARDS : CREATOR_SHARDS), mode).then((works) => { if (live) setGot({ key, works }); });
    return () => { live = false; };
  }, [qid, mode, key]);
  return qid && got?.key === key ? got.works : null;
}

/** Box office and records of major films (loaded once, in the people views). */
export function useMajorFilms(): MajorFilms | null {
  const [films, setFilms] = useState<MajorFilms | null>(null);
  useEffect(() => { let live = true; void loadMajorFilms().then((x) => { if (live) setFilms(x); }); return () => { live = false; }; }, []);
  return films;
}

/** The picked person: index entry, TimeLiner credits, other works, and their series. */
export function useCreatorScope() {
  const { ds, state } = useApp();
  const mode = usePeopleMode();
  const people = usePeople();
  const entry = state.who ? people.find((p) => p.qid === state.who) ?? null : null;
  const person = state.who ? creatorsOf(ds, mode).find((p) => p.qid === state.who) ?? null : null;
  const works = useWorks(state.who, mode);
  const split = state.who ? creatorSections(person, works ?? [], ds.titles, ds.continuities, ds.universes) : null;
  return { mode, entry, person, works, loading: !!state.who && works === null, groups: split?.groups ?? [], rest: split?.rest ?? null };
}

/** In the people views the two header pickers choose a person and, when they made or starred in a series (two or
 *  more titles in one series), one of their series. */
export function CreatorPickers() {
  const { state, update } = useApp();
  const people = usePeople();
  const { mode, entry, groups, rest } = useCreatorScope();
  const restCount = rest ? rest.titleIds.length + rest.works.length : 0;
  const size = (n: number) => `${n} ${n === 1 ? 'title' : 'titles'}`;
  const actors = mode === 'actors';
  return (
    <>
      <SearchablePicker key={mode} label={actors ? 'Actor' : 'Director or producer'} noun="people" testId="creator-picker"
        hint={actors ? 'An actor billed in the top ten of a major film. Type to search; the people with the most titles come first.'
          : 'A director or producer. Type to search; the people with the most titles come first.'}
        value={state.who ?? ''} placeholder={actors ? 'Actor' : 'Director or producer'}
        options={people.map((p) => ({ value: p.qid, label: p.name, detail: creatorSummary(p.roles, p.count) }))}
        onChange={(who) => update({ who, set: null, unit: null }, true)} />
      {entry && groups.length > 0 && (
        <SearchablePicker label="Series" noun="series" testId="creator-series-picker"
          hint={`Their franchises and sequels (two or more titles in one series), or everything else they ${actors ? 'appeared in' : 'made'}.`}
          value={state.set ?? 'all'} pinned={['all', 'rest']}
          options={[
            { value: 'all', label: 'All titles', detail: size(entry.count) },
            ...(restCount ? [{ value: 'rest', label: 'Other titles', detail: `${size(restCount)}, not in a series of theirs` }] : []),
            ...groups.map((g) => ({ value: g.id, label: g.label, group: g.heading, detail: size(g.titleIds.length + g.works.length) })),
          ]}
          onChange={(v) => update({ set: v === 'all' ? null : v, unit: null }, true)} />
      )}
    </>
  );
}

function PeopleButton({ mode }: { mode: PeopleMode }) {
  const { state, update } = useApp();
  const active = state.view === mode;
  const actors = mode === 'actors';
  const name = actors ? 'Actors' : 'Directors & producers';
  const Icon = actors ? Drama : Clapperboard;
  return (
    <Tip content={active ? `You are in ${name}.` : actors ? 'Actors: every film and series an actor appeared in, by series.' : 'Directors & producers: everything a person directed or produced, by series.'}>
      <Button type="button" size="icon" variant={active ? 'default' : 'outline'} aria-pressed={active} aria-label={actors ? 'Actors' : 'Directors and producers'}
        data-testid={`${mode}-button`} onClick={() => update({ view: mode, sort: 'release', alt: null, ...(active ? {} : { who: null, set: null }) }, true)}>
        <Icon aria-hidden className="size-4" />
      </Button>
    </Tip>
  );
}

/** Header button, left of the Atlas: opens the Directors & producers view. */
export const CreatorsButton = () => <PeopleButton mode="creators" />;
/** Header button next to it: opens the Actors view. */
export const ActorsButton = () => <PeopleButton mode="actors" />;

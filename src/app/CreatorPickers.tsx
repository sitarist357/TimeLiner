import { useApp } from './context';
import { SearchablePicker } from './SearchablePicker';
import { creatorGroups, creatorIndex, creatorSummary, type Creator } from '@/domain/creators';
import type { Dataset } from '@/domain/model';
import { Button } from '@/components/ui/button';
import { Tip } from '@/components/Tip';
import { Clapperboard } from 'lucide-react';

const cache = new WeakMap<Dataset, Creator[]>();
/** Everyone with a director or producer credit in the loaded data (computed once per dataset). */
export function creatorsOf(ds: Dataset): Creator[] {
  let c = cache.get(ds);
  if (!c) { c = creatorIndex(ds.titles); cache.set(ds, c); }
  return c;
}

/** The person's series and other titles, or null when no person is picked. */
export function useCreatorScope() {
  const { ds, state } = useApp();
  const person = state.who ? creatorsOf(ds).find((p) => p.qid === state.who) ?? null : null;
  const split = person ? creatorGroups(person, ds.titles, ds.continuities, ds.universes) : null;
  return { person, groups: split?.groups ?? [], rest: split?.rest ?? [] };
}

/** In the Directors & producers view the two header pickers choose a person and, when they made a series
 *  (two or more titles in one continuity), one of their series. */
export function CreatorPickers() {
  const { ds, state, update } = useApp();
  const people = creatorsOf(ds);
  const { person, groups, rest } = useCreatorScope();
  return (
    <>
      <SearchablePicker label="Director or producer" noun="people" testId="creator-picker"
        hint="A director or producer. Type to search; the people with the most titles come first."
        value={state.who ?? ''} placeholder="Director or producer"
        options={people.map((p) => ({ value: p.qid, label: p.name, detail: creatorSummary(p) }))}
        onChange={(who) => update({ who, set: null, unit: null }, true)} />
      {person && groups.length > 0 && (
        <SearchablePicker label="Series" noun="series" testId="creator-series-picker"
          hint="Their franchises and sequels (two or more titles in one series), or everything else they made."
          value={state.set ?? 'all'} pinned={['all', 'rest']}
          options={[
            { value: 'all', label: 'All titles', detail: `${person.titles.size} titles` },
            ...(rest.length ? [{ value: 'rest', label: 'Other titles', detail: `${rest.length} not in a series of theirs` }] : []),
            ...groups.map((g) => ({ value: g.id, label: g.label, group: g.universeName, detail: `${g.titleIds.length} titles` })),
          ]}
          onChange={(v) => update({ set: v === 'all' ? null : v, unit: null }, true)} />
      )}
    </>
  );
}

/** Header button, left of the Atlas: opens the Directors & producers view. */
export function CreatorsButton() {
  const { state, update } = useApp();
  const active = state.view === 'creators';
  return (
    <Tip content={active ? 'You are in Directors & producers.' : 'Directors & producers: everything a person directed or produced, by series.'}>
      <Button type="button" size="icon" variant={active ? 'default' : 'outline'} aria-pressed={active} aria-label="Directors and producers"
        data-testid="creators-button" onClick={() => update({ view: 'creators', sort: 'release', alt: null }, true)}>
        <Clapperboard aria-hidden className="size-4" />
      </Button>
    </Tip>
  );
}

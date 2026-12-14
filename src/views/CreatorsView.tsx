import { useApp } from '@/app/context';
import { creatorsOf, useCreatorScope } from '@/app/CreatorPickers';
import { ROLE_LABEL, creatorSummary } from '@/domain/creators';
import { sortRows } from '@/domain/views';
import type { Row } from '@/domain/model';
import { UnitItem } from '@/components/UnitItem';
import { Button } from '@/components/ui/button';

/** Directors & producers: everything one person directed or produced across all universes, one card per series
 *  (continuity with two or more of their titles) plus their other titles. The header pickers choose the person
 *  and, optionally, one series. Only titles in TimeLiner's data are listed (franchise titles). */
export function CreatorsView() {
  const { ds, rows, state, update } = useApp();
  const { person, groups, rest } = useCreatorScope();
  if (!person) {
    const top = creatorsOf(ds).slice(0, 30);
    return (
      <div className="space-y-4" data-testid="creators-view">
        <p className="text-muted-foreground">Pick a director or producer in the header to see everything they made in TimeLiner, grouped by series. These have the most titles:</p>
        <div className="flex flex-wrap gap-2">
          {top.map((p) => <Button key={p.qid} variant="outline" size="sm" onClick={() => update({ who: p.qid, set: null }, true)}>{p.name} <span className="text-muted-foreground">({p.titles.size})</span></Button>)}
        </div>
      </div>
    );
  }
  const rowsOf = (ids: string[]) => sortRows(rows.filter((r) => ids.includes(r.title.id)), 'release');
  const roles = (r: Row) => (person.titles.get(r.title.id) ?? []).map((x) => ROLE_LABEL[x]).join(', ');
  const sections = [
    ...groups.map((g) => ({ id: g.id, label: g.label, sub: g.universeName, ids: g.titleIds })),
    ...(rest.length ? [{ id: 'rest', label: groups.length ? 'Other titles' : 'Titles', sub: groups.length ? 'Not part of a series they worked on more than once' : '', ids: rest }] : []),
  ].filter((s) => !state.set || s.id === state.set);
  return (
    <div className="space-y-4" data-testid="creators-view">
      <div>
        <h2 className="font-heading text-xl font-bold" style={{ color: 'var(--u-primary)' }}>{person.name}</h2>
        <p className="text-sm text-muted-foreground">{creatorSummary(person)}. Only titles in TimeLiner's franchises are listed.</p>
      </div>
      {sections.length === 0 && <p className="text-muted-foreground">Nothing in that series for {person.name}. Pick another in the header.</p>}
      <div className="grid items-start gap-4 xl:grid-cols-2">
        {sections.map((s) => {
          const rs = rowsOf(s.ids);
          const cont = ds.continuities.find((c) => c.id === s.id);
          return (
            <section key={s.id} className="min-w-0 border border-border bg-card p-3" aria-label={s.label} data-testid="creator-section">
              <header className="mb-1 flex flex-wrap items-baseline justify-between gap-x-3">
                <h3 className="font-heading text-base font-bold" style={{ color: 'var(--u-primary)' }}>{s.label} <span className="text-sm font-normal text-muted-foreground">({s.ids.length} {s.ids.length === 1 ? 'title' : 'titles'})</span></h3>
                {cont && <button type="button" className="text-sm underline" onClick={() => update({ u: cont.universe, c: cont.id, view: 'spine', sort: 'in-universe', who: null, set: null, unit: null }, true)}>Open its timeline →</button>}
              </header>
              {s.sub && <p className="mb-1 text-xs text-muted-foreground">{s.sub}</p>}
              <ul className="space-y-0.5">{rs.map((r) => <UnitItem key={r.key} row={r} part={s.id === 'rest' ? `${roles(r)} · ${r.universe.short_name}` : roles(r)} />)}</ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}

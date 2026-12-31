import { useId, useMemo, useState } from 'react';
import { useApp } from '@/app/context';
import { fromQuery, toQuery } from '@/domain/filters';
import { presets } from '@/domain/presets';
import type { Row } from '@/domain/model';
import { savedQuery, useSavedFilters } from '@/state/savedFilters';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tip } from './Tip';
import { Bookmark, X } from 'lucide-react';

/** One-click presets for the current scope, and the viewer's own saved filter sets. */
export function QuickSets({ scoped }: { scoped: Row[] }) {
  const { state, update } = useApp();
  const list = useMemo(() => presets(scoped, state), [scoped, state]);
  const saved = useSavedFilters();
  const uid = useId();
  const [naming, setNaming] = useState(false);
  const [name, setName] = useState('');
  const current = savedQuery(toQuery(state));
  const apply = (qs: string) => {
    const p = new URLSearchParams(qs);
    update({ ...fromQuery(qs, p.get('u') ?? state.u, p.get('c')), unit: null });
  };
  const submit = () => { if (name.trim()) { saved.save(name, toQuery(state)); setName(''); setNaming(false); } };
  return (
    <div className="space-y-3">
      {list.length > 0 && (
        <div role="group" aria-labelledby={`${uid}-presets`} className="space-y-1.5">
          <span id={`${uid}-presets`} className="text-sm font-semibold">One-click presets</span>
          <div className="flex flex-wrap gap-1">
            {list.map((p) => (
              <Tip key={p.id} content={p.help}>
                <button type="button" aria-pressed={p.active} onClick={() => update(p.toggle)}
                  className={`border px-2 py-0.5 text-xs ${p.active ? 'border-[var(--u-primary)] bg-accent font-medium' : 'border-border text-muted-foreground hover:text-foreground'}`}>
                  {p.label}
                </button>
              </Tip>
            ))}
          </div>
        </div>
      )}
      <div role="group" aria-labelledby={`${uid}-saved`} className="space-y-1.5">
        <div className="flex items-baseline justify-between gap-2">
          <span id={`${uid}-saved`} className="text-sm font-semibold">My saved filters</span>
          {!naming && <button type="button" onClick={() => setNaming(true)} className="text-xs text-muted-foreground underline-offset-2 hover:text-foreground hover:underline">Save current…</button>}
        </div>
        {naming && (
          <form className="flex gap-1" onSubmit={(e) => { e.preventDefault(); submit(); }}>
            <Input autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="Name, e.g. Live-action movies" aria-label="Name for these filters" className="h-8 text-sm"
              onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); setNaming(false); } }} />
            <Button type="submit" size="sm" disabled={!name.trim()}>Save</Button>
          </form>
        )}
        {saved.list.length === 0 && !naming && <p className="text-xs text-muted-foreground">Save the current filters, sort and view under a name to get them back in one click.</p>}
        {saved.list.length > 0 && (
          <ul className="flex flex-wrap gap-1">
            {saved.list.map((f) => (
              <li key={f.name} className={`inline-flex items-center border text-xs ${f.qs === current ? 'border-[var(--u-primary)] bg-accent' : 'border-border'}`}>
                <button type="button" onClick={() => apply(f.qs)} aria-pressed={f.qs === current} className="inline-flex items-center gap-1 px-2 py-0.5">
                  <Bookmark className="size-3" aria-hidden />{f.name}
                </button>
                <button type="button" onClick={() => saved.remove(f.name)} aria-label={`Delete saved filters ${f.name}`} className="px-1 py-0.5 text-muted-foreground hover:text-foreground"><X className="size-3" aria-hidden /></button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

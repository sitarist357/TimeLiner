import { useMemo, useState } from 'react';
import { useApp } from '@/app/context';
import type { Row } from '@/domain/model';
import type { CreditRole } from '@/domain/schema';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Button } from '@/components/ui/button';
import { Check, ChevronsUpDown, Minus } from 'lucide-react';
import { optionState, setOption, type OptionState } from '@/domain/filters';
import { PickedBadges, PickMode } from './IncludeExclude';

const ROLE_WORD: Record<CreditRole, string> = { author: 'author', creator: 'creator', director: 'director', writer: 'writer', producer: 'producer', 'executive-producer': 'exec. producer', composer: 'composer', cast: 'cast' };

/** People in the current scope (cast & crew from Wikidata), most titles first. */
export function peopleIndex(rows: Row[]) {
  const m = new Map<string, { qid: string; name: string; titles: Set<string>; roles: Set<CreditRole> }>();
  for (const r of rows) for (const c of r.title.credits) {
    if (!c.qid) continue;
    const e = m.get(c.qid) ?? { qid: c.qid, name: c.name, titles: new Set(), roles: new Set() };
    e.titles.add(r.title.id); e.roles.add(c.role); m.set(c.qid, e);
  }
  return [...m.values()].map((e) => ({ qid: e.qid, name: e.name, count: e.titles.size, roles: [...e.roles] }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

/** Searchable multi-select for cast & crew. Like the character filter, it applies to every view. */
export function PeoplePicker({ scoped }: { scoped: Row[] }) {
  const { state, update, label } = useApp();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<'in' | 'out'>('in');
  const index = useMemo(() => peopleIndex(scoped), [scoped]);
  const selected = state.people;
  const toggle = (qid: string) => update({ people: setOption(selected, qid, (optionState(selected, qid) === mode ? 'off' : mode) as OptionState) });
  if (!index.length && !selected.length) return null;
  return (
    <fieldset className="space-y-2">
      <legend className="mb-1 text-sm font-semibold">Cast &amp; crew</legend>
      <p className="text-xs text-muted-foreground">Shows titles with any of the included people and none of the excluded (from Wikidata).</p>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" role="combobox" aria-expanded={open} aria-label={`Cast and crew: ${selected.length ? `${selected.length} selected` : 'none selected'}`} className="w-full justify-between">
            {selected.length ? `${selected.length} selected` : 'Choose people…'}
            <ChevronsUpDown aria-hidden className="size-4 opacity-60" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80 p-0" align="start">
          <PickMode value={mode} onChange={setMode} />
          <Command>
            <CommandInput placeholder="Search actors, directors, authors…" />
            <CommandList>
              <CommandEmpty>No match.</CommandEmpty>
              <CommandGroup heading={`${index.length} people`}>
                {index.map((p) => (
                  <CommandItem key={p.qid} value={`${p.name} ${p.qid}`} onSelect={() => toggle(p.qid)}>
                    {optionState(selected, p.qid) === 'out' ? <Minus aria-hidden className="size-4 text-destructive" /> : <Check aria-hidden className={`size-4 ${optionState(selected, p.qid) === 'in' ? 'opacity-100' : 'opacity-0'}`} />}
                    <span className="min-w-0 flex-1">
                      <span className="block [overflow-wrap:anywhere]">{p.name}</span>
                      <span className="block text-xs text-muted-foreground">{p.roles.map((r) => ROLE_WORD[r]).join(', ')}</span>
                    </span>
                    <span className="text-muted-foreground">{p.count}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
      <PickedBadges list={selected} label={label.person} onChange={(v) => update({ people: v })} />
    </fieldset>
  );
}

import { Minus, Plus, X } from 'lucide-react';
import type { OptionState } from '@/domain/filters';
import { Tip } from './Tip';

/** On devices with a mouse the "only" / "−" buttons appear on hover or keyboard focus; on touch screens they always show. */
export const HOVER_REVEAL = '[@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:opacity-100 focus-visible:opacity-100';

/** One-click exclude for a filter option: pressed = "everything except this". */
export function ExcludeButton({ label, state, onToggle, className = '', reveal = true }: { label: string; state: OptionState; onToggle: () => void; className?: string; reveal?: boolean }) {
  const on = state === 'out';
  return (
    <Tip content={on ? `Hidden. Press to show ${label} again` : `Hide ${label}`}>
    <button type="button" aria-pressed={on} aria-label={`Exclude ${label}`}
      onClick={(e) => { e.stopPropagation(); onToggle(); }} onPointerDown={(e) => e.stopPropagation()}
      className={`inline-flex size-5 shrink-0 items-center justify-center border text-xs ${on ? 'border-destructive bg-destructive text-background' : `border-border text-muted-foreground hover:border-destructive hover:text-destructive ${reveal ? HOVER_REVEAL : ''}`} ${className}`}>
      <Minus className="size-3" strokeWidth={3} aria-hidden />
    </button>
    </Tip>
  );
}

/** Picks this option alone in its group. */
export function OnlyButton({ label, onPick }: { label: string; onPick: () => void }) {
  return (
    <button type="button" aria-label={`Only ${label}`} onClick={onPick}
      className={`shrink-0 px-1 text-xs text-muted-foreground underline-offset-2 hover:text-foreground hover:underline ${HOVER_REVEAL}`}>
      only
    </button>
  );
}

/** Label styling for an excluded option. */
export const excludedText = (state: OptionState) => (state === 'out' ? 'text-destructive line-through decoration-destructive/70' : '');

/** For search pickers (characters, people): whether a pick includes or excludes. Sits outside the option list, so the
 *  options stay plain list items. */
export function PickMode({ value, onChange }: { value: 'in' | 'out'; onChange: (v: 'in' | 'out') => void }) {
  return (
    <div role="group" aria-label="Add picks as" className="flex items-center gap-1 border-b border-border p-1.5 text-xs">
      <span className="px-1 text-muted-foreground">Add as:</span>
      {(['in', 'out'] as const).map((m) => (
        <button key={m} type="button" aria-pressed={value === m} onClick={() => onChange(m)}
          className={`border px-2 py-0.5 ${value === m ? (m === 'out' ? 'border-destructive bg-destructive text-background' : 'border-foreground bg-foreground text-background') : 'border-border text-muted-foreground hover:text-foreground'}`}>
          {m === 'in' ? 'Include' : 'Exclude'}
        </button>
      ))}
    </div>
  );
}

/** Chips for what a picker has chosen: included plain, excluded struck through; each can be flipped or removed. */
export function PickedBadges({ list, label, onChange }: { list: string[]; label: (id: string) => string; onChange: (v: string[]) => void }) {
  if (!list.length) return null;
  return (
    <div className="flex flex-wrap gap-1">
      {list.map((raw) => {
        const out = raw.startsWith('!');
        const id = out ? raw.slice(1) : raw;
        const name = label(id);
        return (
          <span key={raw} className={`inline-flex items-center gap-1 border px-1.5 py-0.5 text-xs ${out ? 'border-destructive text-destructive' : 'border-transparent bg-secondary text-secondary-foreground'}`}>
            <span className={out ? 'line-through decoration-destructive/70' : ''}>{out && <span className="sr-only">Not </span>}{name}</span>
            <button type="button" onClick={() => onChange(list.map((x) => (x === raw ? (out ? id : '!' + id) : x)))}
              aria-label={out ? `Include ${name} instead` : `Exclude ${name} instead`}
              className="opacity-70 hover:opacity-100">{out ? <Plus className="size-3" aria-hidden /> : <Minus className="size-3" aria-hidden />}</button>
            <button type="button" onClick={() => onChange(list.filter((x) => x !== raw))} aria-label={`Remove ${name}`} className="opacity-70 hover:opacity-100"><X className="size-3" aria-hidden /></button>
          </span>
        );
      })}
    </div>
  );
}

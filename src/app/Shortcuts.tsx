// Keyboard shortcuts: one list drives both the handlers' documentation (the dialog) and the header button.
// Panel-only keys (j/k, f, d, Shift+D) are handled in DetailDrawer; everything else here.
import { useEffect, useState } from 'react';
import { Keyboard } from 'lucide-react';
import { useApp } from './context';
import { continuityForQuick, optionState, setOption, type Quick, type ViewId } from '@/domain/filters';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

const OPEN_EVENT = 'timeliner:shortcuts';

/** True when the key press belongs to a text field (shortcuts never fire while typing). */
export function isTyping(e: KeyboardEvent): boolean {
  const t = e.target as HTMLElement | null;
  if (!t) return false;
  return t.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName);
}

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);
const MOD = isMac ? '⌘' : 'Ctrl';
const ALT = isMac ? '⌥' : 'Alt';

type Combo = string[]; // keys pressed together, e.g. ['Shift', 'D']
interface Item { keys: Combo[]; text: string } // several combos = alternatives
const GENERAL: Item[] = [
  { keys: [['?']], text: 'Show or hide this list of shortcuts' },
  { keys: [[MOD, 'K']], text: 'Search for any title or character' },
  { keys: [['/']], text: 'Filter the list by text' },
  { keys: [['U']], text: 'Choose a universe' },
  { keys: [['C']], text: 'Choose a continuity' },
  { keys: [['N']], text: 'Open what’s next in this order' },
  { keys: [['S']], text: 'Turn spoiler-safe mode on or off' },
  { keys: [['Esc']], text: 'Close a dialog, menu or the details panel' },
];
const PANEL: Item[] = [
  { keys: [[ALT, '←'], ['K']], text: 'Previous entry' },
  { keys: [[ALT, '→'], ['J']], text: 'Next entry' },
  { keys: [['F']], text: 'Expand to the full window, or back to the side panel' },
  { keys: [['D']], text: 'Mark as done, or not done' },
  { keys: [['Shift', 'D']], text: 'Mark as done and go to the next entry' },
  { keys: [['Esc']], text: 'Close the details' },
];
/** Type buttons: the letter includes or un-includes that kind, Shift + letter excludes it. */
const TYPE_KEYS: Record<string, { q: Quick; label: string }> = { m: { q: 'movies', label: 'Movies' }, v: { q: 'series', label: 'Series (TV)' }, a: { q: 'animated', label: 'Animated' }, b: { q: 'books', label: 'Books' }, g: { q: 'games', label: 'Games' } };
const TYPES: Item[] = [
  ...Object.entries(TYPE_KEYS).map(([k, t]) => ({ keys: [[k.toUpperCase()]], text: `${t.label}: show (press again to stop)` })),
  { keys: [['Shift', 'M'], ['Shift', 'V'], ['Shift', 'A'], ['Shift', 'B'], ['Shift', 'G']], text: 'Hide that type instead (press again to stop)' },
];
/** Number keys 1–9, then 0, pick views in tab order. */
const viewKey = (i: number) => (i < 9 ? String(i + 1) : i === 9 ? '0' : null);

function Keys({ keys }: { keys: Combo[] }) {
  return (
    <span className="flex shrink-0 flex-wrap items-center justify-end gap-1">
      {keys.map((combo, i) => (
        <span key={i} className="flex items-center gap-1">
          {i > 0 && <span className="text-muted-foreground">or</span>}
          {combo.map((k, j) => (
            <span key={j} className="flex items-center gap-1">
              {j > 0 && <span aria-hidden className="text-muted-foreground">+</span>}
              <kbd className="min-w-7 rounded border border-border bg-muted px-1.5 py-0.5 text-center font-mono text-xs">{k}</kbd>
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

function Group({ title, items }: { title: string; items: Item[] }) {
  return (
    <section className="pb-6">
      <h3 className="mb-2 font-heading text-base font-semibold">{title}</h3>
      <ul className="divide-y divide-border">
        {items.map((it) => (
          <li key={it.text} className="flex items-center justify-between gap-4 py-2 text-sm">
            <span>{it.text}</span><Keys keys={it.keys} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Global key handler plus the shortcuts dialog (10% margin on every side of the window). */
export function Shortcuts({ views, labels, changeView }: { views: ViewId[]; labels: Record<ViewId, string>; changeView: (v: string) => void }) {
  const { state, update, next, spoilerSafe, setSpoilerSafe, rows } = useApp();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, show);
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || isTyping(e)) return;
      if (e.key === '?') { e.preventDefault(); setOpen((o) => !o); return; }
      // Another dialog (search, import, this list) owns the keyboard while it is open.
      if (document.querySelector('[data-slot="dialog-content"]')) return;
      const panelOpen = Boolean(state.unit);
      const k = e.key;
      if (k === 's') { e.preventDefault(); setSpoilerSafe(!spoilerSafe); return; }
      if (k === 'n') { if (next) { e.preventDefault(); update({ unit: next.key }); } return; }
      // The rest act on the page behind the details panel, so they wait until it is closed.
      if (panelOpen) return;
      if (k === '/') {
        const box = document.getElementById('filter-box') as HTMLInputElement | null;
        if (box) { e.preventDefault(); box.focus(); box.select(); }
      } else if (k === 'u' || k === 'c') {
        const picker = document.querySelector<HTMLButtonElement>(`button[role="combobox"][aria-label="${k === 'u' ? 'Universe' : 'Continuity'}"]`);
        if (picker && !picker.disabled) { e.preventDefault(); picker.click(); }
      } else if (TYPE_KEYS[k.toLowerCase()] && (e.shiftKey ? k !== k.toLowerCase() : k === k.toLowerCase())) {
        e.preventDefault();
        const q = TYPE_KEYS[k.toLowerCase()]!.q;
        const want = e.shiftKey ? 'out' : 'in';
        const quick = setOption(state.quick, q, optionState(state.quick, q) === want ? 'off' : want);
        const c = continuityForQuick(rows, state.u, state.c, quick);
        update(c ? { quick, c, unit: null } : { quick });
      } else if (/^[0-9]$/.test(k)) {
        const i = k === '0' ? 9 : Number(k) - 1;
        const v = views[i];
        if (v) { e.preventDefault(); changeView(v); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [state.unit, state.quick, state.u, state.c, rows, next, spoilerSafe, setSpoilerSafe, update, views, changeView]);

  const viewItems: Item[] = views.flatMap((v, i) => { const key = viewKey(i); return key ? [{ keys: [[key]], text: labels[v] }] : []; });
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="top-[10vh] left-[10vw] flex h-[80vh] w-[80vw] max-w-none translate-x-0 translate-y-0 flex-col gap-0 p-0 sm:max-w-none" data-testid="shortcuts-dialog">
        <DialogHeader className="border-b border-border px-6 py-4">
          <DialogTitle className="font-heading text-xl">Keyboard shortcuts</DialogTitle>
          <DialogDescription className="text-sm">Shortcuts don’t fire while you are typing in a text box. Press ? any time to open this list.</DialogDescription>
        </DialogHeader>
        <div className="grid min-h-0 flex-1 content-start gap-x-12 overflow-y-auto px-6 pt-4 lg:grid-cols-2 xl:grid-cols-3">
          <Group title="Anywhere" items={GENERAL} />
          <Group title="Details panel" items={PANEL} />
          <Group title="Switch view" items={viewItems} />
          <Group title="Type buttons" items={TYPES} />
        </div>
      </DialogContent>
    </Dialog>
  );
}

/** Header button for the shortcuts list. Hidden on phones, which have no keyboard shortcuts. */
export function ShortcutsButton() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline" size="icon" className="max-sm:hidden" aria-label="Keyboard shortcuts" aria-keyshortcuts="?"
          onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))} data-testid="shortcuts-button">
          <Keyboard aria-hidden className="size-4" />
        </Button>
      </TooltipTrigger>
      <TooltipContent>Keyboard shortcuts (?)</TooltipContent>
    </Tooltip>
  );
}

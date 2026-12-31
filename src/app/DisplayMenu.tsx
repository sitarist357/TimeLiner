import { Settings2, Download } from 'lucide-react';
import { useDisplay, type Display } from '@/state/display';
import { useInstall } from '@/state/install';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Tip } from '@/components/Tip';

const SIZES: { v: Display['text']; label: string }[] = [{ v: 100, label: 'Normal' }, { v: 112, label: 'Large' }, { v: 125, label: 'Larger' }];

/** Display settings (contrast, text size) and "Install app". Kept per browser. */
export function DisplayMenu() {
  const [d, set] = useDisplay();
  const inst = useInstall();
  return (
    <Popover>
      <Tip content="Display and app settings"><span className="inline-flex">
        <PopoverTrigger asChild>
          <Button variant="outline" size="icon" aria-label="Display and app settings"><Settings2 className="size-4" aria-hidden /></Button>
        </PopoverTrigger>
      </span></Tip>
      <PopoverContent align="end" className="w-72 space-y-4 text-sm">
        <div className="flex items-center justify-between gap-3">
          <Label htmlFor="hc-switch" className="font-normal">High contrast</Label>
          <Switch id="hc-switch" checked={d.contrast === 'high'} onCheckedChange={(v) => set({ contrast: v ? 'high' : 'normal' })} />
        </div>
        <div role="radiogroup" aria-labelledby="text-size-label" className="space-y-1.5">
          <span id="text-size-label" className="block">Text size</span>
          <div className="flex gap-1">
            {SIZES.map((s) => (
              <button key={s.v} type="button" role="radio" aria-checked={d.text === s.v} onClick={() => set({ text: s.v })}
                className={`flex-1 border px-2 py-1 ${d.text === s.v ? 'border-foreground bg-accent font-medium' : 'border-border text-muted-foreground hover:text-foreground'}`}>
                {s.label}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-1.5 border-t border-border pt-3">
          {inst.installed ? <p className="text-muted-foreground">Installed as an app.</p>
            : inst.available ? <Button size="sm" onClick={inst.install}><Download className="size-4" aria-hidden />Install app</Button>
            : <p className="text-xs text-muted-foreground">To install, use your browser&apos;s “Install” or “Add to Home Screen” option.</p>}
          <p className="text-xs text-muted-foreground">Universes you have opened keep working offline.</p>
        </div>
      </PopoverContent>
    </Popover>
  );
}

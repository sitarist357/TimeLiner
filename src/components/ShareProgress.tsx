// A shareable progress picture (drawn in the browser, nothing uploaded) and a copy-link button.
import { toast } from 'sonner';
import { useApp } from '@/app/context';
import { Button } from '@/components/ui/button';
import { Tip } from './Tip';
import { ImageDown, Link2, Printer } from 'lucide-react';
import { checklistHtml } from '@/domain/checklist';

export interface CardText { heading: string; sub: string; pct: number; line: string; accent: string; site: string }

/** Draws the card on a 1200×630 canvas (the usual link-preview size). */
export function drawCard(ctx: CanvasRenderingContext2D, t: CardText) {
  const W = 1200, H = 630;
  ctx.fillStyle = '#111114'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = t.accent; ctx.fillRect(0, 0, W, 14);
  const font = (px: number, weight = 400) => `${weight} ${px}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
  ctx.fillStyle = '#a1a1aa'; ctx.font = font(30, 600); ctx.fillText('TIMELINER', 72, 100);
  ctx.fillStyle = '#fafafa'; ctx.font = font(64, 700); ctx.fillText(t.heading, 72, 200, W - 144);
  ctx.fillStyle = '#a1a1aa'; ctx.font = font(34); ctx.fillText(t.sub, 72, 252, W - 144);
  ctx.fillStyle = t.accent; ctx.font = font(160, 800); ctx.fillText(`${t.pct}%`, 64, 430);
  ctx.fillStyle = '#fafafa'; ctx.font = font(40, 500); ctx.fillText(t.line, 72, 490, W - 144);
  ctx.fillStyle = '#27272a'; ctx.fillRect(72, 525, W - 144, 22);
  ctx.fillStyle = t.accent; ctx.fillRect(72, 525, Math.round(((W - 144) * t.pct) / 100), 22);
  ctx.fillStyle = '#71717a'; ctx.font = font(26); ctx.fillText(t.site, 72, 595, W - 144);
}

export function ShareProgress({ prog }: { prog: { done: number; total: number; pct: number } }) {
  const { state, ds } = useApp();
  const u = ds.universes.find((x) => x.id === state.u);
  const c = ds.continuities.find((x) => x.id === state.c);
  if (!prog.total) return null;
  const share = async () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200; canvas.height = 630;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    drawCard(ctx, {
      heading: u ? u.name : 'All universes', sub: c ? c.name : state.u === 'all' ? 'Every universe' : 'All continuities',
      pct: prog.pct, line: `${prog.done} of ${prog.total} done`, accent: u?.accent.primary ?? '#e5b45a', site: `${location.host}${location.pathname}`,
    });
    const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, 'image/png'));
    if (!blob) return;
    const file = new File([blob], `timeliner-progress-${state.u}.png`, { type: 'image/png' });
    if (navigator.canShare?.({ files: [file] })) {
      try { await navigator.share({ files: [file], title: 'My TimeLiner progress' }); return; } catch { /* cancelled: fall back to download */ }
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(file); a.download = file.name; a.click(); URL.revokeObjectURL(a.href);
  };
  return (
    <Tip content="Make a picture of your progress to share (made in your browser)">
      <button type="button" onClick={share} className="inline-flex items-center gap-1 text-xs text-muted-foreground underline-offset-2 hover:text-foreground hover:underline">
        <ImageDown className="size-3.5" aria-hidden />Share progress
      </button>
    </Tip>
  );
}

export function CopyLink() {
  const copy = async () => {
    try { await navigator.clipboard.writeText(location.href); toast.success('Link copied. It opens this view with the same filters.'); }
    catch { toast.error('Could not copy. Copy the address from the browser bar instead.'); }
  };
  return (
    <Tip content="Copy a link to this view, filters included">
      <Button variant="outline" size="sm" onClick={copy}><Link2 className="size-4" aria-hidden />Copy link</Button>
    </Tip>
  );
}

/** Opens the current order as a two-column checklist in a new tab and starts printing. */
export function PrintChecklist() {
  const { ordered, ds, state, watched } = useApp();
  if (!ordered.length) return null;
  const print = () => {
    const u = ds.universes.find((x) => x.id === state.u);
    const c = ds.continuities.find((x) => x.id === state.c);
    const html = checklistHtml(ordered, u ? `${u.name}${c ? `: ${c.name}` : ''}` : 'TimeLiner', state.sort === 'release' ? 'Release order' : state.sort === 'alt' ? 'Alternate order' : 'Story order', watched.set);
    const w = window.open('', '_blank');
    if (!w) { toast.error('Allow pop-ups for this site to print the checklist.'); return; }
    w.document.write(html); w.document.close();
  };
  return (
    <Tip content="Print the current list as a checklist (or save it as PDF)">
      <Button variant="outline" size="sm" onClick={print}><Printer className="size-4" aria-hidden />Print checklist</Button>
    </Tip>
  );
}

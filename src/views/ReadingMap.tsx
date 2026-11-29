// Chapter axis for a print continuity (e.g. a manga): saga and arc bands, volumes and story events, left to right by
// chapter number. Built from data (units' chapters and segments, events); nothing franchise-specific.
import { useApp } from '@/app/context';
import { readingMap } from '@/domain/views';
import type { Row } from '@/domain/model';
import type { Continuity } from '@/domain/schema';
import { Button } from '@/components/ui/button';
import { ChartTip, usePinnedTip } from '@/components/ChartTip';
import { SpoilerText } from '@/components/SpoilerText';

const PX = 3; // per chapter
const BAND = 20, GAP = 4, LEFT = 8;

export function ReadingMapCard({ rows, cont }: { rows: Row[]; cont: Continuity }) {
  const { ds, update, spoilerSafe, watched } = useApp();
  const tip = usePinnedTip();
  const u = ds.universes.find((x) => x.id === cont.universe);
  const m = readingMap(rows.filter((r) => r.continuity.id === cont.id), u?.grouping_schemes ?? [], ds.events ?? [], cont.id);
  if (!m) return null;
  const w = LEFT * 2 + m.max * PX;
  const x = (ch: number) => LEFT + (ch - 1) * PX;
  const rowsY = m.levels.map((_, i) => 18 + i * (BAND + GAP));
  const volY = 18 + m.levels.length * (BAND + GAP);
  const evY = volY + 16 + GAP + 10;
  const h = evY + 14;
  const ticks: number[] = [];
  for (let c = 100; c <= m.max; c += 100) ticks.push(c);
  const hidden = (key: string | null) => spoilerSafe && key !== null && !watched.set.has(key);
  return (
    <section className="border border-border bg-card p-3" aria-labelledby={`rm-${cont.id}`}>
      <h3 id={`rm-${cont.id}`} className="font-heading text-base font-bold" style={{ color: 'var(--u-primary)' }}>Reading map: by chapter</h3>
      <p className="mb-2 text-xs text-muted-foreground">
        Chapters 1–{m.max} left to right: {m.levels.map((l) => l.label.toLowerCase() + 's').join(', ')}, then volumes{m.events.length ? ', then story events at the chapter that shows them' : ''}. Hover or tab for details; click to keep it open.
      </p>
      <div className="relative overflow-x-auto">
        <div className="relative" style={{ width: w }}>
          <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} role="group" aria-label={`Reading map of ${cont.name} by chapter. The volume list follows below.`}>
            {ticks.map((c) => (
              <g key={c}>
                <line x1={x(c)} x2={x(c)} y1={12} y2={h} stroke="var(--border)" strokeWidth={1} />
                <text x={x(c) + 2} y={10} fontSize={9} fill="var(--muted-foreground)">ch. {c}</text>
              </g>
            ))}
            {m.levels.map((lvl, li) => lvl.bands.map((b, bi) => {
              const key = `b${li}-${b.id}`;
              const bx = x(b.from), bw = Math.max(PX, (b.to - b.from + 1) * PX);
              return (
                <g key={key} tabIndex={0} role="button" aria-label={`${lvl.label}: ${b.label}, chapters ${b.from} to ${b.to}`} className="cursor-pointer focus:outline-none"
                  {...tip.mark({ key, x: bx + bw / 2, y: rowsY[li]!, content: (
                    <div className="space-y-0.5 text-sm"><div className="font-semibold">{b.label}</div><div className="text-muted-foreground">{lvl.label} · ch. {b.from}–{b.to}{b.filler ? ' · filler' : ''}</div></div>) })}>
                  <rect x={bx} y={rowsY[li]} width={bw} height={BAND} fill={li === m.levels.length - 1 ? 'var(--u-secondary)' : 'var(--u-primary)'}
                    fillOpacity={tip.active(key) ? 0.95 : bi % 2 ? 0.55 : 0.75} stroke="var(--background)" strokeWidth={1} />
                  {bw > 60 && <text x={bx + 4} y={rowsY[li]! + 14} fontSize={11} fill="var(--background)" style={{ pointerEvents: 'none' }}>{b.label.length * 6 > bw - 8 ? b.label.slice(0, Math.max(3, Math.floor((bw - 8) / 6) - 1)) + '…' : b.label}</text>}
                </g>
              );
            }))}
            {m.volumes.map((v, i) => {
              const key = `v${v.key}`;
              const bx = x(v.from), bw = Math.max(PX, (v.to - v.from + 1) * PX);
              return (
                <g key={key} tabIndex={0} role="button" aria-label={`${v.label}, chapters ${v.from} to ${v.to}`} className="cursor-pointer focus:outline-none"
                  onKeyDown={(e) => { if (e.key === 'Enter') update({ unit: v.key }); if (e.key === 'Escape') tip.close(); }}
                  {...tip.mark({ key, x: bx + bw / 2, y: volY, content: (
                    <div className="space-y-1 text-sm"><div className="font-semibold">{v.label}</div><div className="text-muted-foreground">ch. {v.from}–{v.to}</div>
                      <Button size="sm" variant="outline" onClick={() => update({ unit: v.key })}>Open details</Button></div>) })}>
                  <rect x={bx} y={volY} width={bw} height={16} fill={watched.set.has(v.key) ? 'var(--marker-main)' : 'var(--muted-foreground)'} fillOpacity={tip.active(key) ? 0.9 : i % 2 ? 0.35 : 0.55} stroke="var(--background)" strokeWidth={1} />
                </g>
              );
            })}
            {m.events.map((e) => {
              const key = `e${e.id}`;
              const cx = x(e.chapter) + PX / 2;
              return (
                <g key={key} tabIndex={0} role="button" aria-label={hidden(e.revealKey) ? `Story event at chapter ${e.chapter} (hidden in spoiler-safe mode)` : `${e.label}, chapter ${e.chapter}`} className="cursor-pointer focus:outline-none"
                  {...tip.mark({ key, x: cx, y: evY, content: (
                    <div className="space-y-0.5 text-sm"><div className="font-semibold">{e.revealKey ? <SpoilerText unitKey={e.revealKey}>{e.label}</SpoilerText> : e.label}</div><div className="text-muted-foreground">Shown in chapter {e.chapter}</div></div>) })}>
                  <path d={`M ${cx} ${evY - 6} l 5 6 l -5 6 l -5 -6 z`} fill="var(--u-primary)" fillOpacity={tip.active(key) ? 1 : 0.8} />
                </g>
              );
            })}
          </svg>
          {tip.tip && <ChartTip x={tip.tip.x} y={tip.tip.y} w={w} h={h} pinned={tip.pinned} cardRef={tip.card}>{tip.tip.content}</ChartTip>}
        </div>
      </div>
    </section>
  );
}

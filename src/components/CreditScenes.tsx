// Mid- and post-credits scenes (R-112): a spoiler-free marker for list entries and the detail drawer's section.
import { Popcorn } from 'lucide-react';
import { useApp } from '@/app/context';
import { Badge } from '@/components/ui/badge';
import { SCENE_KIND_LABEL, STAY_SHORT, stayFor, stayForText } from '@/domain/creditScenes';
import type { Row } from '@/domain/model';
import type { Unit } from '@/domain/schema';
import { SpoilerText } from './SpoilerText';
import { Tip } from './Tip';

/** "Stay for the credits" marker: only which kinds of scene exist, never what happens. Nothing when none or unchecked. */
export function StayMarker({ unit }: { unit: Unit }) {
  const s = stayFor(unit);
  if (!s || s === 'none') return null;
  return (
    <Tip content={`Stay for the credits: ${stayForText(unit)} Open the details to read them.`}>
      <Badge variant="outline" className="h-5 shrink-0 cursor-help gap-1 px-1.5 text-[0.7rem] font-normal text-muted-foreground" data-credit-scenes={s}>
        <Popcorn aria-hidden className="size-3" />
        {/* Icon only on phones: the row's other badges already fill the width there. */}
        <span className="sr-only sm:not-sr-only">{STAY_SHORT[s]}</span>
      </Badge>
    </Tip>
  );
}

/** Drawer section: each scene with its kind, characters and where it pays off; hidden until the unit is done. */
export function CreditScenesSection({ row, cite, go }: { row: Row; cite: (url: string | null) => React.ReactNode; go: (key?: string) => void }) {
  const { rows, label } = useApp();
  const cs = row.unit.credit_scenes;
  if (!cs) return null;
  const n = (k: string) => cs.scenes.filter((x) => x.kind === k).length;
  const seen: Record<string, number> = {};
  return (
    <div className="space-y-2 text-sm" data-credit-scene-list>
      <p className="text-muted-foreground">{stayForText(row.unit)}{cite(cs.source_url)}</p>
      {cs.note && <p className="text-xs text-muted-foreground">{cs.note}</p>}
      {cs.scenes.length > 0 && (
        <ol className="space-y-2">
          {cs.scenes.map((sc, i) => {
            seen[sc.kind] = (seen[sc.kind] ?? 0) + 1;
            const head = SCENE_KIND_LABEL[sc.kind] + (n(sc.kind) > 1 ? ` ${seen[sc.kind]}` : '');
            const payoffs = sc.pays_off.map((t) => rows.find((r) => r.title.id === t)).filter((r): r is Row => Boolean(r));
            return (
              <li key={i} className="border-l-2 border-primary/50 pl-2">
                <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{head}</div>
                <SpoilerText unitKey={row.key} always what="credit scene">
                  <span className="block">{sc.summary}{sc.source_url && cite(sc.source_url)}</span>
                  {sc.characters.length > 0 && <span className="mt-1 block text-xs text-muted-foreground">With {sc.characters.map((c) => label.tag(c)).join(', ')}</span>}
                  {payoffs.length > 0 && (
                    <span className="mt-1 block text-xs text-muted-foreground">Followed up in{' '}
                      {payoffs.map((p, j) => (
                        <span key={p.key}>{j > 0 && ', '}<button type="button" className="font-medium text-foreground underline" onClick={() => go(p.key)}>{p.titleName}</button></span>
                      ))}
                    </span>
                  )}
                  {sc.note && <span className="mt-1 block text-xs text-muted-foreground">{sc.note}</span>}
                </SpoilerText>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

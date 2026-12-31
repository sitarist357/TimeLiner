import { useMemo, useState } from 'react';
import { useApp } from '@/app/context';
import type { Row } from '@/domain/model';
import type { Continuity } from '@/domain/schema';
import { compareOrders, sortRows } from '@/domain/views';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { ArrowDown, ArrowUp, Columns2 } from 'lucide-react';

/** Story order, release order and the continuity's alternate orders, compared two at a time (one continuity only:
 *  orders are never computed across continuities). */
export function CompareOrders({ rows, cont }: { rows: Row[]; cont: Continuity }) {
  const { update } = useApp();
  const options = useMemo(() => [
    { id: 'in-universe', label: 'Story (in-universe)', order: sortRows(rows, 'in-universe') },
    { id: 'release', label: 'Release', order: sortRows(rows, 'release') },
    ...cont.alt_orders.map((o) => ({ id: `alt:${o.id}`, label: o.label, order: sortRows(rows, 'alt', { altOrder: o.unit_ids }).filter((r) => o.unit_ids.includes(r.key)) })),
  ], [rows, cont]);
  const [a, setA] = useState('release');
  const [b, setB] = useState('in-universe');
  const [movedOnly, setMovedOnly] = useState(false);
  const [open, setOpen] = useState(false);
  const A = options.find((o) => o.id === a) ?? options[0]!;
  const B = options.find((o) => o.id === b) ?? options[1]!;
  const diff = useMemo(() => compareOrders(A.order, B.order), [A, B]);
  const shown = movedOnly ? diff.filter((d) => d.moved !== 0 || d.a === null || d.b === null) : diff;
  const pick = (value: string, set: (v: string) => void, label: string) => (
    <Select value={value} onValueChange={set}>
      <SelectTrigger aria-label={label} className="w-56"><SelectValue /></SelectTrigger>
      <SelectContent>{options.map((o) => <SelectItem key={o.id} value={o.id}>{o.label}</SelectItem>)}</SelectContent>
    </Select>
  );
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild><Button size="sm" variant="outline"><Columns2 className="size-4" aria-hidden />Compare orders</Button></DialogTrigger>
      <DialogContent className="flex max-h-[85vh] flex-col sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>Compare watch orders</DialogTitle>
          <DialogDescription>Where each entry of {cont.name} sits in two orders, and how far it moves.</DialogDescription>
        </DialogHeader>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          {pick(a, setA, 'First order')}<span className="text-muted-foreground">against</span>{pick(b, setB, 'Second order')}
          <span className="ml-auto flex items-center gap-2"><Switch id="moved-only" checked={movedOnly} onCheckedChange={setMovedOnly} /><Label htmlFor="moved-only" className="font-normal">Only entries that move</Label></span>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto">
          <table className="w-full text-sm">
            <caption className="sr-only">Positions in {A.label} and {B.label}</caption>
            <thead className="sticky top-0 bg-background text-left text-xs text-muted-foreground">
              <tr><th className="w-14 py-1 text-right font-normal">{A.label}</th><th className="w-14 py-1 text-right font-normal">{B.label}</th><th className="w-20 py-1 text-right font-normal">Moves</th><th className="py-1 pl-3 font-normal">Entry</th></tr>
            </thead>
            <tbody>
              {shown.map((d) => (
                <tr key={d.row.key} className="border-t border-border">
                  <td className="py-1 text-right tabular-nums">{d.a ?? '—'}</td>
                  <td className="py-1 text-right tabular-nums">{d.b ?? '—'}</td>
                  <td className="py-1 text-right tabular-nums text-muted-foreground">
                    {d.a === null ? `only in ${B.label}` : d.b === null ? `not in ${B.label}` : d.moved === 0 ? 'same' : (
                      <span className="inline-flex items-center gap-0.5">{d.moved < 0 ? <ArrowUp className="size-3" aria-hidden /> : <ArrowDown className="size-3" aria-hidden />}{Math.abs(d.moved)}<span className="sr-only">{d.moved < 0 ? ' earlier' : ' later'}</span></span>
                    )}
                  </td>
                  <td className="py-1 pl-3"><button type="button" className="text-left hover:underline" onClick={() => { setOpen(false); update({ unit: d.row.key }); }}>{d.row.name}</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          {!shown.length && <p className="py-6 text-center text-muted-foreground">The two orders are the same.</p>}
        </div>
      </DialogContent>
    </Dialog>
  );
}

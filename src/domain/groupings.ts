// Grouping values a unit belongs to: its own values, its segments' values (e.g. story arcs), and every ancestor value
// (arc -> saga -> ...) through the schemes' parent links. Pure; shared by filters, counts and the groupings view.
import type { Segment, Unit, Universe } from './schema.ts';

type Schemes = Universe['grouping_schemes'];
const parentsCache = new WeakMap<Schemes, Map<string, string | null>>();

/** value id -> parent value id, for one universe's schemes. */
function parentsOf(schemes: Schemes): Map<string, string | null> {
  let m = parentsCache.get(schemes);
  if (!m) {
    m = new Map();
    for (const g of schemes) for (const v of g.values) m.set(v.id, v.parent ?? null);
    parentsCache.set(schemes, m);
  }
  return m;
}

/** The value and all of its ancestors, nearest first. */
export function withAncestors(value: string, schemes: Schemes): string[] {
  const parents = parentsOf(schemes);
  const out: string[] = [];
  for (let v: string | null | undefined = value; v && !out.includes(v); v = parents.get(v)) out.push(v);
  return out;
}

const valuesCache = new WeakMap<Unit, Set<string>>();
export function unitGroupValues(unit: Unit, schemes: Schemes): Set<string> {
  let s = valuesCache.get(unit);
  if (!s) {
    s = new Set();
    const direct = [...Object.values(unit.groupings), ...(unit.segments ?? []).flatMap((x) => Object.values(x.groupings))];
    for (const v of direct) if (v) for (const a of withAncestors(v, schemes)) s.add(a);
    valuesCache.set(unit, s);
  }
  return s;
}

/** Segments of a unit that fall under a grouping value (directly or through an ancestor). */
export function segmentsIn(unit: Unit, value: string, schemes: Schemes): Segment[] {
  return (unit.segments ?? []).filter((x) => Object.values(x.groupings).some((v) => withAncestors(v, schemes).includes(value)));
}

/** "ep. 1–3", "ch. 1–7", "ch. 1100–", "vol. 4–9" */
export function rangeText(r: Segment['range']): string {
  const unit = r.kind === 'episode' ? 'ep.' : r.kind === 'chapter' ? 'ch.' : r.kind === 'volume' ? 'vol.' : '#';
  if (r.to === r.from) return `${unit} ${r.from}`;
  return `${unit} ${r.from}–${r.to ?? ''}`;
}

/** Scheme chain from a root down to the deepest descendant (first child at each level). */
export function schemeChain(rootId: string, schemes: Schemes): Schemes {
  const out: Schemes = [];
  for (let g = schemes.find((x) => x.id === rootId); g && !out.includes(g); g = schemes.find((x) => x.parent_scheme === g!.id)) out.push(g);
  return out;
}

/** True when scheme g sits (at any depth) under the scheme rootId. */
export function isDescendant(g: Schemes[number], rootId: string, schemes: Schemes): boolean {
  const seen = new Set<string>();
  for (let p = g.parent_scheme; p && !seen.has(p); p = schemes.find((x) => x.id === p)?.parent_scheme ?? null) {
    if (p === rootId) return true;
    seen.add(p);
  }
  return false;
}

// Directors & producers view: who made what, grouped by the series (continuities) they worked on more than once.
// Pure; unit-tested in tests/creators.test.ts.
import type { Continuity, CreditRole, Title, Universe } from './schema.ts';

/** Credit roles the view covers (user request: producers and directors). */
export const CREATOR_ROLES: CreditRole[] = ['director', 'producer', 'executive-producer'];
export const ROLE_LABEL: Partial<Record<CreditRole, string>> = { director: 'director', producer: 'producer', 'executive-producer': 'executive producer' };

export interface Creator {
  qid: string;
  name: string;
  /** title id → that person's roles on it (in CREATOR_ROLES order) */
  titles: Map<string, CreditRole[]>;
  /** how many titles per role */
  roleCounts: Partial<Record<CreditRole, number>>;
}

/** Everyone with a director or producer credit, most titles first (ties: by name). Keyed by Wikidata id. */
export function creatorIndex(titles: Title[]): Creator[] {
  const by = new Map<string, Creator>();
  for (const t of titles) {
    for (const c of t.credits) {
      if (!c.qid || !CREATOR_ROLES.includes(c.role)) continue;
      let p = by.get(c.qid);
      if (!p) { p = { qid: c.qid, name: c.name, titles: new Map(), roleCounts: {} }; by.set(c.qid, p); }
      const roles = p.titles.get(t.id) ?? [];
      if (!roles.includes(c.role)) {
        roles.push(c.role);
        roles.sort((a, b) => CREATOR_ROLES.indexOf(a) - CREATOR_ROLES.indexOf(b));
        p.titles.set(t.id, roles);
        p.roleCounts[c.role] = (p.roleCounts[c.role] ?? 0) + 1;
      }
    }
  }
  return [...by.values()].sort((a, b) => b.titles.size - a.titles.size || a.name.localeCompare(b.name));
}

/** "Director · producer · 12 titles" */
export function creatorSummary(p: Creator): string {
  const roles = CREATOR_ROLES.filter((r) => p.roleCounts[r]).map((r) => `${ROLE_LABEL[r]} (${p.roleCounts[r]})`);
  const s = `${roles.join(' · ')} · ${p.titles.size} ${p.titles.size === 1 ? 'title' : 'titles'}`;
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export interface CreatorGroup { id: string; label: string; universe: string; universeName: string; titleIds: string[] }

/** A person's series: every continuity in which they worked on two or more titles (franchises and sequels), in
 *  universe then continuity order. `rest` holds their other titles (one-offs within a series they did once). */
export function creatorGroups(p: Creator, titles: Title[], continuities: Continuity[], universes: Universe[]): { groups: CreatorGroup[]; rest: string[] } {
  const byCont = new Map<string, string[]>();
  const titleById = new Map(titles.map((t) => [t.id, t]));
  for (const id of p.titles.keys()) {
    const t = titleById.get(id);
    if (!t) continue;
    byCont.set(t.continuity, [...(byCont.get(t.continuity) ?? []), id]);
  }
  const uOrder = new Map(universes.map((u, i) => [u.id, i]));
  const groups: CreatorGroup[] = [];
  const rest: string[] = [];
  for (const [cid, ids] of byCont) {
    const c = continuities.find((x) => x.id === cid);
    if (ids.length < 2 || !c) { rest.push(...ids); continue; }
    groups.push({ id: cid, label: c.name, universe: c.universe, universeName: universes.find((u) => u.id === c.universe)?.name ?? '', titleIds: ids });
  }
  const contOrder = (id: string) => continuities.find((c) => c.id === id)?.order ?? 0;
  groups.sort((a, b) => (uOrder.get(a.universe) ?? 0) - (uOrder.get(b.universe) ?? 0) || contOrder(a.id) - contOrder(b.id));
  return { groups, rest };
}

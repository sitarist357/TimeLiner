// Directors & producers and Actors views: who made or starred in what, grouped by the series they worked on more
// than once. Pure; unit-tested in tests/creators.test.ts.
import type { Continuity, CreatorWork, CreditRole, MajorFilm, Title, Universe } from './schema.ts';

/** data/registry/creators/works-NN.json: each person's other works, sharded by Wikidata id. */
export const CREATOR_SHARDS = 32;
/** data/registry/actors/works-NN.json: actors have about four times as many people. */
export const ACTOR_SHARDS = 64;
export const creatorShard = (qid: string, shards = CREATOR_SHARDS) => String(Number(qid.slice(1)) % shards).padStart(2, '0');

/** Credit roles the view covers (user request: producers and directors). */
export const CREATOR_ROLES: CreditRole[] = ['director', 'producer', 'executive-producer'];
/** Actors view: cast credits. */
export const ACTOR_ROLES: CreditRole[] = ['cast'];
export const ROLE_LABEL: Partial<Record<string, string>> = { director: 'director', producer: 'producer', 'executive-producer': 'executive producer', cast: 'actor', actor: 'actor' };
const SUMMARY_ROLES = ['director', 'producer', 'executive-producer', 'actor'];

export interface Creator {
  qid: string;
  name: string;
  /** title id → that person's roles on it (in CREATOR_ROLES order) */
  titles: Map<string, CreditRole[]>;
  /** how many titles per role */
  roleCounts: Partial<Record<CreditRole, number>>;
}

/** Everyone with a credit in one of `roles` (default: director or producer), most titles first (ties: by name).
 *  Keyed by Wikidata id. */
export function creatorIndex(titles: Title[], roles: CreditRole[] = CREATOR_ROLES): Creator[] {
  const by = new Map<string, Creator>();
  for (const t of titles) {
    for (const c of t.credits) {
      if (!c.qid || !roles.includes(c.role)) continue;
      let p = by.get(c.qid);
      if (!p) { p = { qid: c.qid, name: c.name, titles: new Map(), roleCounts: {} }; by.set(c.qid, p); }
      const got = p.titles.get(t.id) ?? [];
      if (!got.includes(c.role)) {
        got.push(c.role);
        got.sort((a, b) => roles.indexOf(a) - roles.indexOf(b));
        p.titles.set(t.id, got);
        p.roleCounts[c.role] = (p.roleCounts[c.role] ?? 0) + 1;
      }
    }
  }
  return [...by.values()].sort((a, b) => b.titles.size - a.titles.size || a.name.localeCompare(b.name));
}

/** "Director (8) · producer (3) · 12 titles"; "Actor (40) · 42 titles". */
export function creatorSummary(roleCounts: Partial<Record<string, number>>, count: number): string {
  const n = (r: string) => roleCounts[r] ?? (r === 'actor' ? roleCounts.cast : undefined);
  const roles = SUMMARY_ROLES.filter((r) => n(r)).map((r) => `${ROLE_LABEL[r]} (${n(r)})`);
  const s = `${roles.join(' · ')}${roles.length ? ' · ' : ''}${count} ${count === 1 ? 'title' : 'titles'}`;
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

/** One card in the view: a series of theirs (TimeLiner titles and/or other works) or "Other titles". */
export interface CreatorSection { id: string; label: string; heading: string; titleIds: string[]; works: CreatorWork[] }

/** Section id of a series that is not in TimeLiner (Wikidata "part of the series"): kept apart from continuity ids. */
export const outsideSeriesId = (qid: string) => `wd-${qid.toLowerCase()}`;

/** Everything a person made, split into series and the rest. Series: continuities with two or more of their
 *  TimeLiner titles, then outside series (two or more of their other works in one Wikidata series). The rest holds
 *  their other TimeLiner titles and other works. `person` is null for people with no credit in TimeLiner's data. */
export function creatorSections(person: Creator | null, works: CreatorWork[], titles: Title[], continuities: Continuity[], universes: Universe[]): { groups: CreatorSection[]; rest: CreatorSection } {
  const inData = person ? creatorGroups(person, titles, continuities, universes) : { groups: [], rest: [] };
  const groups: CreatorSection[] = inData.groups.map((g) => ({ id: g.id, label: g.label, heading: g.universeName, titleIds: g.titleIds, works: [] }));
  const bySeries = new Map<string, CreatorWork[]>();
  for (const w of works) if (w.series) bySeries.set(w.series.qid, [...(bySeries.get(w.series.qid) ?? []), w]);
  const outside: CreatorSection[] = [];
  const grouped = new Set<CreatorWork>();
  for (const [qid, ws] of bySeries) {
    if (ws.length < 2) continue;
    ws.forEach((w) => grouped.add(w));
    outside.push({ id: outsideSeriesId(qid), label: ws[0]!.series!.label, heading: 'Not in TimeLiner', titleIds: [], works: ws });
  }
  outside.sort((a, b) => (a.works[0]!.year ?? 9999) - (b.works[0]!.year ?? 9999) || a.label.localeCompare(b.label));
  return {
    groups: [...groups, ...outside],
    rest: { id: 'rest', label: 'Other titles', heading: '', titleIds: inData.rest, works: works.filter((w) => !grouped.has(w)) },
  };
}

const money = (n: number, unit: 'usd' | 'crore') => {
  if (unit === 'crore') return `₹${Math.round(n).toLocaleString('en-IN')} crore`;
  return n >= 1e9 ? `$${(n / 1e9).toFixed(2)} billion` : `$${(n / 1e6).toFixed(n >= 1e8 ? 0 : 1)} million`;
};

/** Box office lines for a major film: "$402 million (about $9.31 billion in 2025 money)". The adjusted figure is
 *  left out when unknown or within 2% of the gross (recent films). */
export function boxOfficeText(f: MajorFilm, baseYear: { usd: number; inr: number }): string[] {
  const line = (gross: number, adj: number | null, unit: 'usd' | 'crore', base: number) =>
    `${money(gross, unit)}${adj !== null && Math.abs(adj - gross) / gross > 0.02 ? ` (about ${money(adj, unit)} in ${base} money)` : ''}`;
  const out: string[] = [];
  if (f.usd) out.push(line(f.usd.gross, f.usd.adjusted, 'usd', baseYear.usd));
  if (f.inr) out.push(line(f.inr.crore, f.inr.adjusted, 'crore', baseYear.inr));
  return out;
}

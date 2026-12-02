// Order and duplicate lint over the whole dataset (report only; exit 1 with --strict when anything is found).
// 1. year-only inversions: in story order, a unit with a year-only release date ("2011") placed before a unit of the
//    same year with a month ("2011-05") although its own placement is only "publication order" (the raw-string sort bug).
// 2. heading ping-pong: in ordered-only continuities with calendar.headings, an era that comes back after another.
// 3. likely duplicates: two titles in one universe with the same type, overlapping release ranges and the same
//    normalised name core (or the same Wikipedia article).
// Usage: tsx scripts/lint-order.ts [--strict]
import { loadDataset } from './verify-data.ts';
import { releaseSortKey } from '../src/domain/model.ts';

const v = await loadDataset([]);
const ds = v!;
const problems: string[] = [];
const PUB = /^(Publication order|Sliding timescale)$/;

for (const c of ds.continuities) {
  const us = ds.titles.filter((t) => t.continuity === c.id).flatMap((t) => t.units.map((u) => ({ t, u })))
    .sort((a, b) => a.u.in_universe.order_index - b.u.in_universe.order_index);
  // 1. year-only placed before a same-year dated unit, both on publication order
  for (let i = 0; i < us.length; i++) {
    const a = us[i]!; const da = a.u.release.date;
    if (!da || da.length !== 4 || !PUB.test(a.u.in_universe.label)) continue;
    const later = us.slice(i + 1).find((b) => b.u.release.date && b.u.release.date.length > 4 && b.u.release.date.startsWith(da) && PUB.test(b.u.in_universe.label));
    if (later) problems.push(`order  ${c.id}: "${a.t.title}" (${da}) is before "${later.t.title}" (${later.u.release.date})`);
  }
  // 2. heading ping-pong
  if (c.calendar.kind === 'ordered-only' && c.calendar.headings) {
    const scheme = c.calendar.headings; const seen: string[] = [];
    for (const { u } of us) { const g = u.groupings[scheme] ?? ''; if (seen.at(-1) !== g) { if (seen.includes(g)) problems.push(`era    ${c.id}: "${g}" comes back after "${seen.at(-1)}" (at ${u.id})`); seen.push(g); } }
  }
}

// 3. duplicates
const core = (s: string) => s.toLowerCase().replace(/\[.*?\]|\(.*?\)/g, ' ').replace(/\b(the|a|an|vol|volume|comics?|series|season|\d+)\b/g, ' ').replace(/[^a-z]+/g, ' ').trim();
const span = (t: (typeof ds.titles)[number]) => {
  const ks = t.units.flatMap((u) => [u.release.date, u.release.end_date ?? u.release.date]).filter((x): x is string => !!x).map(releaseSortKey).sort();
  return ks.length ? [ks[0]!, ks.at(-1)!] as const : null;
};
const byUni = new Map<string, typeof ds.titles>();
for (const t of ds.titles) byUni.set(t.universe, [...(byUni.get(t.universe) ?? []), t]);
for (const [u, ts] of byUni) {
  for (let i = 0; i < ts.length; i++) for (let j = i + 1; j < ts.length; j++) {
    const a = ts[i]!, b = ts[j]!;
    // Same name in different continuities is intended (e.g. a series split across realities).
    if (a.type !== b.type || a.continuity !== b.continuity) continue;
    const sameWiki = a.external_ids.enwiki && a.external_ids.enwiki === b.external_ids.enwiki;
    const sa = span(a), sb = span(b);
    const overlap = sa && sb && sa[0] <= sb[1] && sb[0] <= sa[1];
    const ca = core(a.title), cb = core(b.title);
    const nameHit = ca && cb && (ca === cb || (ca.length > 3 && cb.length > 3 && (ca.includes(cb) || cb.includes(ca))));
    if ((sameWiki && ca === cb) || (nameHit && overlap && sa![0] === sb![0])) problems.push(`dup    ${u}: "${a.title}" (${a.id}) and "${b.title}" (${b.id})${sameWiki ? ' share a Wikipedia article' : ' start together and share a name'}`);
  }
}

const kinds = ['order', 'era', 'dup'];
for (const k of kinds) { const n = problems.filter((p) => p.startsWith(k)).length; console.log(`${k}: ${n}`); }
console.log(problems.join('\n'));
if (process.argv.includes('--strict') && problems.length) process.exit(1);

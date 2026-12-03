// Deterministic order and duplicate lint over the whole dataset (report only; exit 1 with --strict on any finding).
// Checks, per continuity:
//  order    a year-only release date ("2011") placed before a same-year dated entry ("2011-05") when both sit at their
//           publication position (the raw-string sort bug).
//  era      in no-calendar continuities with era headings, an era that comes back after another (A → B → A).
//  dup      two titles of one continuity and type sharing a name core and either a Wikipedia article or a start date.
//  prequel  an entry whose own text says it is a "prequel to X" / "set before X" / "takes place before X" while X, in the
//           same continuity, comes BEFORE it in story order.
//  stranded (advisory) an entry whose title marks it as an origin or early story ("Year One", "Year Zero", "Origins",
//           "Begins", "Prequel") sitting at its publication / release position in a no-calendar continuity, with no
//           sourced relation. Many are fine (published first); each needs a look, so they are counted separately.
// Output: findings, then a per-franchise table of counts. --json <file> also writes {generated, counts, findings}.
// Findings reviewed as correct go in data/lint-accepted.json ({kind, ids, reason}). CI runs --strict on every push.
// Usage: tsx scripts/lint-order.ts [--strict] [--json report.json]
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { loadDataset } from './verify-data.ts';
import { releaseSortKey } from '../src/domain/model.ts';

const ds = (await loadDataset([]))!;
type Kind = 'order' | 'era' | 'dup' | 'prequel' | 'stranded';
const KINDS: Kind[] = ['order', 'era', 'dup', 'prequel', 'stranded'];
const findings: { kind: Kind; universe: string; continuity: string; ids: string[]; message: string }[] = [];
const add = (kind: Kind, universe: string, continuity: string, ids: string[], message: string) => findings.push({ kind, universe, continuity, ids, message });
const AT_RELEASE = /^(Publication order|Sliding timescale|Release order|No year given)$/;

for (const c of ds.continuities) {
  const us = ds.titles.filter((t) => t.continuity === c.id).flatMap((t) => t.units.map((u) => ({ t, u })))
    .sort((a, b) => a.u.in_universe.order_index - b.u.in_universe.order_index);
  for (let i = 0; i < us.length; i++) {
    const a = us[i]!; const da = a.u.release.date;
    if (!da || da.length !== 4 || !AT_RELEASE.test(a.u.in_universe.label)) continue;
    const later = us.slice(i + 1).find((b) => b.u.release.date && b.u.release.date.length > 4 && b.u.release.date.startsWith(da) && AT_RELEASE.test(b.u.in_universe.label));
    if (later) add('order', c.universe, c.id, [a.u.id, later.u.id], `"${a.t.title}" (${da}) is before "${later.t.title}" (${later.u.release.date})`);
  }
  if (c.calendar.kind === 'ordered-only' && c.calendar.headings) {
    const scheme = c.calendar.headings; const seen: string[] = [];
    for (const { u } of us) { const g = u.groupings[scheme] ?? ''; if (seen.at(-1) !== g) { if (seen.includes(g)) add('era', c.universe, c.id, [u.id], `"${g}" comes back after "${seen.at(-1)}" (at ${u.id})`); seen.push(g); } }
  }
  // prequel / set-before statements contradicted by the order
  const pos = new Map(us.map((x, i) => [x.u.id, i]));
  for (const { t, u } of us) {
    const text = [t.notes, u.notes, u.in_universe.note, u.in_universe.label].join(' ');
    for (const m of text.matchAll(/(?:prequel to|set before|takes place before|before the events of)\s+(?:the\s+)?["“']?([A-Z][^."”',;()]{2,60})/g)) {
      // The phrase must name the anchor exactly (a longer name such as "Street Fighter III" is another title).
      const norm = (s: string) => s.toLowerCase().replace(/\s*\(.*?\)\s*/g, ' ').replace(/^the\s+/, '').replace(/[^a-z0-9]+/g, ' ').trim();
      const name = norm(m[1]!);
      // Several titles can share a name core ("Dead Space" the game and "Dead Space (Image Comics miniseries)"):
      // prefer the one whose full title is exactly the name quoted; skip if it is still ambiguous.
      const cands = us.filter((x) => x.t.id !== t.id && norm(x.t.title) === name);
      const exact = cands.filter((x) => x.t.title.replace(/\s*\[.*?\]\s*$/, '').trim().toLowerCase() === m[1]!.trim().toLowerCase());
      const pick = exact.length ? exact : cands;
      const anchor = new Set(pick.map((x) => x.t.id)).size === 1 ? pick[0] : undefined;
      if (anchor && pos.get(anchor.u.id)! < pos.get(u.id)!) add('prequel', c.universe, c.id, [u.id, anchor.u.id], `"${t.title}" says "${m[0].slice(0, 80)}" but comes after "${anchor.t.title}"`);
    }
  }
  if (c.calendar.kind === 'ordered-only') for (const { t, u } of us)
    if (/\b(year one|year zero|origins?|begins|prequel)\b/i.test(t.title) && AT_RELEASE.test(u.in_universe.label) && us.length > 1)
      add('stranded', c.universe, c.id, [u.id], `"${t.title}" looks like an early/origin story but sits at its release position`);
}

// duplicates (same continuity and type)
const core = (s: string) => s.toLowerCase().replace(/\[.*?\]|\(.*?\)/g, ' ').replace(/\b(the|a|an|vol|volume|comics?|series|season|\d+)\b/g, ' ').replace(/[^a-z]+/g, ' ').trim();
const span = (t: (typeof ds.titles)[number]) => {
  const ks = t.units.flatMap((u) => [u.release.date, u.release.end_date ?? u.release.date]).filter((x): x is string => !!x).map(releaseSortKey).sort();
  return ks.length ? [ks[0]!, ks.at(-1)!] as const : null;
};
const byCont = new Map<string, typeof ds.titles>();
for (const t of ds.titles) byCont.set(t.continuity, [...(byCont.get(t.continuity) ?? []), t]);
for (const [cid, ts] of byCont) for (let i = 0; i < ts.length; i++) for (let j = i + 1; j < ts.length; j++) {
  const a = ts[i]!, b = ts[j]!;
  if (a.type !== b.type) continue;
  const sameWiki = a.external_ids.enwiki && a.external_ids.enwiki === b.external_ids.enwiki;
  const sa = span(a), sb = span(b);
  const ca = core(a.title), cb = core(b.title);
  const nameHit = ca && cb && (ca === cb || (ca.length > 3 && cb.length > 3 && (ca.includes(cb) || cb.includes(ca))));
  if ((sameWiki && ca === cb) || (nameHit && sa && sb && sa[0] === sb[0])) add('dup', a.universe, cid, [a.id, b.id], `"${a.title}" and "${b.title}" ${sameWiki ? 'share a Wikipedia article' : 'start together and share a name'}`);
}

// Accepted findings (data/lint-accepted.json): reviewed and correct as they are, each with a reason. They are listed but
// never fail --strict. An entry that no longer matches anything is reported as stale so the list does not rot.
const acceptedFile = 'data/lint-accepted.json';
const accepted: { kind: Kind; ids: string[]; reason: string }[] = existsSync(acceptedFile) ? JSON.parse(readFileSync(acceptedFile, 'utf8')) : [];
const key = (kind: string, ids: string[]) => `${kind}:${[...ids].sort().join('|')}`;
const acceptedKeys = new Map(accepted.map((a) => [key(a.kind, a.ids), a]));
const used = new Set<string>();
const isAccepted = (f: (typeof findings)[number]) => { const k = key(f.kind, f.ids); if (acceptedKeys.has(k)) { used.add(k); return true; } return false; };
const open = findings.filter((f) => !isAccepted(f));
const stale = accepted.filter((a) => !used.has(key(a.kind, a.ids)));

// report (counts are of open findings; accepted ones are listed separately)
const per = new Map<string, Record<Kind, number>>();
for (const f of open) { const r = per.get(f.universe) ?? Object.fromEntries(KINDS.map((k) => [k, 0])) as Record<Kind, number>; r[f.kind]++; per.set(f.universe, r); }
const counts = Object.fromEntries(KINDS.map((k) => [k, open.filter((f) => f.kind === k).length]));
for (const k of KINDS) console.log(`${k}: ${counts[k]}`);
console.log(`accepted (${acceptedFile}): ${findings.length - open.length}${stale.length ? `; stale entries: ${stale.length}` : ''}`);
for (const f of open) console.log(`${f.kind.padEnd(8)} ${f.continuity}: ${f.message}`);
for (const a of stale) console.log(`stale    ${a.kind} ${a.ids.join(', ')}: no longer found; remove it from ${acceptedFile}`);
console.log(`\nper franchise (${per.size} with findings of ${new Set(ds.titles.map((t) => t.universe)).size}):`);
console.log(['franchise', ...KINDS].join('\t'));
for (const [u, r] of [...per].sort((a, b) => KINDS.reduce((s, k) => s + b[1][k], 0) - KINDS.reduce((s, k) => s + a[1][k], 0))) console.log([u, ...KINDS.map((k) => r[k])].join('\t'));
const ji = process.argv.indexOf('--json');
if (ji > 0) writeFileSync(process.argv[ji + 1]!, JSON.stringify({ generated: new Date().toISOString(), counts, per_franchise: Object.fromEntries(per), findings: open, accepted: findings.length - open.length, stale }, null, 1) + '\n');
// Only open hard findings and stale accepted entries fail --strict; "stranded" is advisory.
if (process.argv.includes('--strict') && (open.some((f) => f.kind !== 'stranded') || stale.length)) process.exit(1);

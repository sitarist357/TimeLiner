// Compare the dataset with outside reference lists (data/references.json): titles a list has that we lack, release
// years that differ, titles we file in another continuity, story-order disagreements and, for complete lists, titles
// it does not list. Report only: nothing is edited, every fix needs a cited source (CLAUDE.md).
// Pages are cached in data/sources/references/ (revision ids in its manifest.json) so local runs are repeatable;
// --refetch reads them again from Wikipedia (the monthly Data audit workflow does this).
// Known, reviewed differences go in data/reference-ignore.json ({reference, match, reason}; match is a substring).
// Usage: tsx scripts/check-references.ts [--refetch] [--only <reference id>...] [--json out.json]
//        tsx scripts/check-references.ts --suggest [n]   list Wikipedia "List of …" pages for universes without references
//        tsx scripts/check-references.ts --inspect "<page>"  show a page's tables (section, headers, sample rows) and
//                                                            list sections, to write a new data/references.json entry
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { z } from 'zod';
import { loadDataset } from './verify-data.ts';
import { getJson, politePause } from './fetch/http.ts';
import { CHECKS, compare, parseList, parseTables, rowsFor, type Check, type Finding, type RefSpec } from './references/lib.ts';

const args = process.argv.slice(2);
const flag = (f: string) => args.includes(f);
const opt = (f: string) => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : undefined; };
const DIR = 'data/sources/references';
const MANIFEST = `${DIR}/manifest.json`;
const API = 'https://en.wikipedia.org/w/api.php';

const Spec = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  universe: z.string(),
  continuities: z.array(z.string()).optional(),
  types: z.array(z.string()).optional(),
  page: z.string(),
  extract: z.discriminatedUnion('kind', [
    z.object({ kind: z.literal('table'), title: z.string(), date: z.string().optional(), order: z.string().optional(), section: z.string().optional(), tables: z.array(z.number().int()).optional() }),
    z.object({ kind: z.literal('list'), section: z.string(), date_required: z.boolean().optional() }),
  ]),
  checks: z.array(z.enum(CHECKS as [Check, ...Check[]])).min(1),
  skip: z.string().optional(),
  note: z.string().min(1),
});
const specs: RefSpec[] = z.array(Spec).parse(JSON.parse(readFileSync('data/references.json', 'utf8')));
const ignore: { reference: string; match: string; reason: string }[] = existsSync('data/reference-ignore.json') ? JSON.parse(readFileSync('data/reference-ignore.json', 'utf8')) : [];

const ds = (await loadDataset([]))!;
const fail = (m: string) => { console.error(m); process.exit(2); };
{ // config integrity: universes and continuities must exist, ids unique
  const ids = new Set<string>();
  for (const s of specs) {
    if (ids.has(s.id)) fail(`references.json: duplicate id ${s.id}`); ids.add(s.id);
    if (!ds.universes.some((u) => u.id === s.universe)) fail(`references.json: ${s.id}: unknown universe ${s.universe}`);
    for (const c of s.continuities ?? []) if (!ds.continuities.some((x) => x.id === c && x.universe === s.universe)) fail(`references.json: ${s.id}: continuity ${c} is not in ${s.universe}`);
  }
}

// ---------------------------------------------------------------- suggestions for universes without references
if (flag('--suggest')) {
  const covered = new Set(specs.map((s) => s.universe));
  const todo = ds.universes.filter((u) => !covered.has(u.id)).slice(0, Number(opt('--suggest') ?? 20) || 20);
  for (const u of todo) {
    const q = new URLSearchParams({ action: 'query', list: 'search', format: 'json', srlimit: '4', srsearch: `intitle:"List of" ${u.name}` });
    const r = await getJson<{ query: { search: { title: string }[] } }>(`${API}?${q}`);
    console.log(`${u.id}: ${r.query.search.map((x) => x.title).join(' | ') || '(nothing found)'}`);
    await politePause(500);
  }
  process.exit(0);
}

// ---------------------------------------------------------------- page cache
type Cached = { page: string; resolved: string; revid: number; fetched_at: string; url: string; file: string };
const manifest: Record<string, Cached> = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : {};
const slug = (s: string) => s.normalize('NFKD').replace(/[^\w\s()-]/g, '').trim().replace(/\s+/g, '_').slice(0, 120);
async function page(title: string): Promise<{ html: string; meta: Cached }> {
  const have = manifest[title];
  if (have && !flag('--refetch') && existsSync(`${DIR}/${have.file}`)) return { html: readFileSync(`${DIR}/${have.file}`, 'utf8'), meta: have };
  const q = new URLSearchParams({ action: 'parse', page: title, prop: 'text|revid', redirects: '1', format: 'json', formatversion: '2', disableeditsection: '1', disablelimitreport: '1' });
  const r = await getJson<{ parse?: { title: string; revid: number; text: string }; error?: { info: string } }>(`${API}?${q}`);
  if (!r.parse) throw new Error(`Wikipedia: "${title}": ${r.error?.info ?? 'no page'}`);
  mkdirSync(DIR, { recursive: true });
  const meta: Cached = { page: title, resolved: r.parse.title, revid: r.parse.revid, fetched_at: new Date().toISOString(), url: `https://en.wikipedia.org/wiki/${encodeURIComponent(r.parse.title.replace(/ /g, '_'))}`, file: `${slug(r.parse.title)}.html` };
  writeFileSync(`${DIR}/${meta.file}`, r.parse.text);
  manifest[title] = meta;
  writeFileSync(MANIFEST, JSON.stringify(Object.fromEntries(Object.entries(manifest).sort()), null, 1) + '\n');
  await politePause();
  return { html: r.parse.text, meta };
}

if (opt('--inspect')) {
  const { html } = await page(opt('--inspect')!);
  parseTables(html).forEach((t, i) => console.log(`[${i}] section "${t.section}" | headers: ${t.headers.join(' / ')} | ${t.rows.length} rows | e.g. ${t.rows.slice(0, 2).map((r) => r.map((x) => x.text.slice(0, 30)).join(' ¦ ')).join(' || ')}`));
  const lists = new Map<string, number>(); for (const x of parseList(html, /./)) lists.set(x.section, (lists.get(x.section) ?? 0) + 1);
  console.log(`list items by section: ${[...lists].map(([s, n]) => `${s} (${n})`).join(' | ')}`);
  process.exit(0);
}

// ---------------------------------------------------------------- run
const only = args.flatMap((a, i) => (args[i - 1] === '--only' ? [a] : []));
const contName = (id: string) => ds.continuities.find((c) => c.id === id)?.name ?? id;
const results: { id: string; universe: string; page: string; url: string | null; revid: number | null; rows: number; matched: number; findings: Finding[]; ignored: number; error?: string }[] = [];
const usedIgnore = new Set<number>();
for (const s of specs) {
  if (only.length && !only.includes(s.id)) continue;
  try {
    const { html, meta } = await page(s.page);
    const rows = rowsFor(s, html);
    if (!rows.length) throw new Error('no rows read: the page layout or the extract settings changed');
    const { findings: all, matched } = compare(s, rows, ds.titles.filter((t) => t.universe === s.universe), contName);
    const findings = all.filter((f) => { const k = ignore.findIndex((i) => i.reference === s.id && f.message.includes(i.match)); if (k >= 0) usedIgnore.add(k); return k < 0; });
    results.push({ id: s.id, universe: s.universe, page: s.page, url: meta.url, revid: meta.revid, rows: rows.length, matched, findings, ignored: all.length - findings.length });
    console.log(`${s.id}: ${rows.length} rows, ${matched} matched, ${findings.length} findings${all.length - findings.length ? ` (${all.length - findings.length} ignored)` : ''}`);
  } catch (e) {
    results.push({ id: s.id, universe: s.universe, page: s.page, url: null, revid: null, rows: 0, matched: 0, findings: [], ignored: 0, error: (e as Error).message });
    console.log(`${s.id}: ERROR ${(e as Error).message}`);
  }
}
const counts = Object.fromEntries(CHECKS.map((k) => [k, results.reduce((n, r) => n + r.findings.filter((f) => f.kind === k).length, 0)]));
const coverage = { universes_with_references: new Set(specs.map((s) => s.universe)).size, universes: ds.universes.length, references: specs.length };
const staleIgnore = only.length ? [] : ignore.filter((_, i) => !usedIgnore.has(i));
console.log(`\n${Object.entries(counts).map(([k, n]) => `${k} ${n}`).join(', ')}; ${results.filter((r) => r.error).length} errors`);
console.log(`coverage: ${coverage.universes_with_references} of ${coverage.universes} universes have a reference list`);
for (const r of results) for (const f of r.findings) console.log(`  ${f.kind.padEnd(9)} ${r.id}: ${f.message}`);
for (const i of staleIgnore) console.log(`  stale ignore entry (${i.reference}): "${i.match}" no longer matches; remove it`);
const out = opt('--json');
if (out) writeFileSync(out, JSON.stringify({ generated: new Date().toISOString(), counts, coverage, references: results, stale_ignore: staleIgnore }, null, 1) + '\n');

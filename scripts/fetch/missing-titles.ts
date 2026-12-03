// Audit: screen titles and games that Wikidata files under a universe's franchises / series but the dataset lacks.
// For each universe: its titles' Wikidata ids → the franchises (P8345) and series (P179) they belong to (kept when
// at least 2 titles share one) → every film / TV series / special / game with that franchise or series → minus every
// Wikidata id already in the dataset (any universe). Output: data/sources/research/missing-titles-<date>.json and a
// readable summary on stdout. Candidates only: each still needs a cited release date and a continuity before it is added.
// Usage: tsx scripts/fetch/missing-titles.ts [universe ...]
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const UA = 'TimeLiner-audit/0.1 (static timeline project)';
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
// film, animated film, TV film, TV series, animated series, miniseries, TV special, web series, video game, short film
const TYPES = ['Q11424', 'Q202866', 'Q506240', 'Q5398426', 'Q581714', 'Q1259759', 'Q1261214', 'Q526877', 'Q7889', 'Q24862'];

async function sparql(q: string): Promise<any[]> {
  for (let k = 0; k < 5; k++) {
    await sleep(k ? 30000 : 1500);
    const r = await fetch('https://query.wikidata.org/sparql', { method: 'POST', headers: { 'User-Agent': UA, Accept: 'application/sparql-results+json', 'Content-Type': 'application/x-www-form-urlencoded' }, body: `query=${encodeURIComponent(q)}` });
    if (r.ok) return (await r.json()).results.bindings;
  }
  throw new Error('Wikidata query failed');
}

const universes = read('data/universes.json');
const only = process.argv.slice(2);
const all = new Map<string, any[]>();
const known = new Set<string>();
for (const u of universes) {
  const f = `data/${u.data_dir}/titles.json`; if (!existsSync(f)) continue;
  const t = read(f); const ts = Array.isArray(t) ? t : t.titles; all.set(u.id, ts);
  for (const x of ts) if (x.external_ids?.wikidata) known.add(x.external_ids.wikidata);
}

// Results are saved after every universe; a rerun the same day skips universes already done (pass names to redo them).
const file = `data/sources/research/missing-titles-${new Date().toISOString().slice(0, 10)}.json`;
const resume: Record<string, any> = existsSync(file) ? read(file) : {};
for (const id of only) delete resume[id];
type Cand = { qid: string; label: string; type: string; date: string | null; enwiki: string | null };
const out: Record<string, { groups: { qid: string; label: string; shared_by: number }[]; missing: Cand[]; likely?: Cand[] }> = {};
for (const u of universes) {
  if (only.length && !only.includes(u.id)) continue;
  const qids = [...new Set((all.get(u.id) ?? []).map((x: any) => x.external_ids?.wikidata).filter(Boolean))] as string[];
  if (qids.length < 2) continue;
  if (resume[u.id]) { out[u.id] = resume[u.id]; continue; }
  try {
  const g = await sparql(`SELECT ?s ?sLabel (COUNT(DISTINCT ?i) AS ?n) WHERE { VALUES ?i { ${qids.map((q) => `wd:${q}`).join(' ')} } ?i wdt:P8345|wdt:P179 ?s . SERVICE wikibase:label { bd:serviceParam wikibase:language "en". } } GROUP BY ?s ?sLabel HAVING (COUNT(DISTINCT ?i) >= 2)`);
  const groups = g.map((b) => ({ qid: b.s.value.split('/').pop()!, label: b.sLabel?.value ?? '', shared_by: Number(b.n.value) }));
  if (!groups.length) { out[u.id] = { groups, missing: [] }; continue; }
  const m = await sparql(`SELECT ?i ?iLabel (SAMPLE(?tLabel) AS ?type) (MIN(?d) AS ?date) (SAMPLE(?a) AS ?article) WHERE {
    VALUES ?s { ${groups.map((x) => `wd:${x.qid}`).join(' ')} } VALUES ?t { ${TYPES.map((x) => `wd:${x}`).join(' ')} }
    ?i wdt:P8345|wdt:P179 ?s . ?i wdt:P31 ?t . OPTIONAL { ?i wdt:P577 ?d } OPTIONAL { ?a schema:about ?i ; schema:isPartOf <https://en.wikipedia.org/> }
    ?t rdfs:label ?tLabel . FILTER(LANG(?tLabel) = "en")
    SERVICE wikibase:label { bd:serviceParam wikibase:language "en". } } GROUP BY ?i ?iLabel`);
  const missing = m.map((b) => ({ qid: b.i.value.split('/').pop()!, label: b.iLabel?.value ?? '', type: b.type?.value ?? '', date: b.date?.value?.slice(0, 10) ?? null, enwiki: b.article?.value ?? null }))
    .filter((x) => !known.has(x.qid) && !/^Q\d+$/.test(x.label))
    .sort((a, b) => (a.date ?? '9999').localeCompare(b.date ?? '9999'));
  // "likely": the candidate's name shares a word with the universe or one of its franchise/series names, and no title
  // of that name is in the universe already (many dataset titles have no Wikidata id). Drops list memberships such as
  // "greatest films" lists that put unrelated films in a shared series.
  const norm = (s: string) => s.toLowerCase().replace(/\(.*?\)|\[.*?\]/g, '').replace(/^(the|a|an) /, '').replace(/[^a-z0-9]+/g, '');
  const names = new Set((all.get(u.id) ?? []).flatMap((x: any) => [norm(x.title), ...x.units.map((q: any) => norm(q.label ?? ''))]));
  const words = new Set(`${u.name} ${groups.map((x) => x.label).join(' ')}`.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 3));
  const likely = missing.filter((x) => !/short|video game/.test(x.type) && x.date && !names.has(norm(x.label)) && x.label.toLowerCase().split(/[^a-z0-9]+/).some((w: string) => words.has(w)));
  out[u.id] = { groups, missing, likely };
  console.log(`${u.id}: ${missing.length} candidates (${groups.map((x) => x.label).join(', ')})`);
  } catch (e) { console.log(`${u.id}: query failed (${(e as Error).message}); rerun to retry`); }
  writeFileSync(file, JSON.stringify({ ...resume, ...out }, null, 1) + '\n');
}
console.log(`wrote ${file}`);

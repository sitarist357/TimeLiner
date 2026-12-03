// Optional LLM review of story order and placement, for what the deterministic checks cannot settle ("should these
// be parallel?", "is this a prequel?"). Leads only: nothing is edited, and every lead needs a cited source.
// Works with any provider that serves the OpenAI chat-completions format (including a local Ollama server, which is
// what the workflow uses when no secrets are set), chosen by environment variables:
//   LLM_API_URL  base URL ending before /chat/completions, e.g. https://example.com/v1
//   LLM_API_KEY  API key
//   LLM_MODEL    model id
// Without them it prints a notice and exits 0 (the workflow then reports "not configured").
// Each request holds one continuity (or a chunk of LLM_CHUNK entries, default 60), so it stays inside small
// free-tier limits.
// Usage: node scripts/ci/llm-review.mjs <universe>[,<universe>...] [--out llm-review.json]
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const { LLM_API_URL, LLM_API_KEY, LLM_MODEL } = process.env;
const args = process.argv.slice(2);
const outFile = args.includes('--out') ? args[args.indexOf('--out') + 1] : 'llm-review.json';
const wanted = (args.find((a) => !a.startsWith('--') && a !== outFile) ?? '').split(',').map((s) => s.trim()).filter(Boolean);
if (!LLM_API_URL || !LLM_API_KEY || !LLM_MODEL) {
  console.log('LLM review not configured: set the LLM_API_URL, LLM_API_KEY and LLM_MODEL repository secrets (see DECISIONS.md).');
  writeFileSync(outFile, JSON.stringify({ configured: false, results: [] }, null, 1) + '\n');
  process.exit(0);
}
if (!wanted.length) { console.error('Name one or more universes, e.g. "marvel,dc".'); process.exit(2); }

const read = (f) => JSON.parse(readFileSync(f, 'utf8'));
const universes = read('data/universes.json');
const CHUNK = Number(process.env.LLM_CHUNK) || 60; // the workflow uses 25 for a model running on the runner's CPU
const SYSTEM = [
  'You review a fan-made timeline dataset for errors in story order and continuity placement.',
  'You get one continuity: its entries in the dataset\'s in-universe (story) order, each with type, release date and setting label.',
  'Report only likely problems: an entry placed before or after where its story is set, a prequel placed after what it precedes,',
  'an entry that belongs to a different continuity or a parallel branch, or two entries that look like duplicates.',
  'Do not report style, missing data you cannot name, or anything you are unsure about. Never invent dates.',
  'Answer with JSON only: {"findings":[{"entry":"<title exactly as given>","kind":"order|placement|prequel|duplicate|other",',
  '"problem":"<one sentence>","check_in":"<the kind of source that would settle it, e.g. the work\'s Wikipedia article>"}]}.',
  'Return {"findings":[]} when nothing looks wrong.',
].join(' ');

async function ask(user) {
  for (let attempt = 0; attempt < 4; attempt++) {
    const r = await fetch(`${LLM_API_URL.replace(/\/$/, '')}/chat/completions`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${LLM_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: LLM_MODEL, temperature: attempt ? 0.3 : 0, messages: [{ role: 'system', content: SYSTEM }, { role: 'user', content: user }], response_format: { type: 'json_object' } }),
    });
    if (r.status === 429 || r.status >= 500) { await new Promise((res) => setTimeout(res, 20000 * (attempt + 1))); continue; }
    if (!r.ok) throw new Error(`${r.status} ${(await r.text()).slice(0, 200)}`);
    const text = (await r.json()).choices?.[0]?.message?.content ?? '';
    const json = /\{[\s\S]*\}/.exec(text)?.[0];
    try { return json ? JSON.parse(json).findings ?? [] : []; } catch { continue; } // small models sometimes break JSON: ask again
  }
  throw new Error('no usable answer after 4 tries (rate limit, server error or invalid JSON); rerun later');
}

const results = [];
for (const u of universes.filter((x) => wanted.includes(x.id))) {
  const dir = `data/${u.data_dir}`;
  if (!existsSync(`${dir}/titles.json`)) continue;
  const titles = read(`${dir}/titles.json`); const conts = read(`${dir}/continuities.json`);
  for (const c of conts) {
    const entries = titles.filter((t) => t.continuity === c.id).flatMap((t) => t.units.map((x) => ({ t, x })))
      .sort((a, b) => a.x.in_universe.order_index - b.x.in_universe.order_index)
      .map(({ t, x }) => `${t.title}${x.label && t.units.length > 1 ? ` — ${x.label}` : ''} | ${t.type} | released ${x.release.date ?? 'unknown'} | set: ${x.in_universe.label}`);
    if (entries.length < 2) continue;
    for (let i = 0; i < entries.length; i += CHUNK) {
      const part = entries.slice(i, i + CHUNK);
      const user = `Franchise: ${u.name}\nContinuity: ${c.name}${c.description ? ` (${c.description.slice(0, 300)})` : ''}\nEntries ${i + 1}–${i + part.length} of ${entries.length}, in story order:\n${part.map((e, k) => `${i + k + 1}. ${e}`).join('\n')}`;
      try {
        const findings = await ask(user);
        results.push({ universe: u.id, continuity: c.id, from: i + 1, findings });
        console.log(`${u.id}/${c.id} ${i + 1}-${i + part.length}: ${findings.length} leads`);
      } catch (e) {
        results.push({ universe: u.id, continuity: c.id, from: i + 1, findings: [], error: e.message });
        console.log(`${u.id}/${c.id}: ${e.message}`);
      }
    }
  }
}
writeFileSync(outFile, JSON.stringify({ configured: true, model: LLM_MODEL, generated: new Date().toISOString(), results }, null, 1) + '\n');
const md = ['## LLM review (leads only; each needs a cited source before any change)', `Model: \`${LLM_MODEL}\`. Universes: ${wanted.join(', ')}.`];
for (const r of results.filter((x) => x.findings.length || x.error)) {
  md.push(`\n**${r.universe} / ${r.continuity}**${r.error ? ` (error: ${r.error})` : ''}`);
  for (const f of r.findings) md.push(`- \`${f.kind}\` ${f.entry}: ${f.problem}${f.check_in ? ` _(check: ${f.check_in})_` : ''}`);
}
writeFileSync(outFile.replace(/\.json$/, '.md'), md.join('\n') + '\n');

// Render verify-data --json output as a GitHub issue body. Prints NO_DRIFT when nothing to report.
import { readFileSync } from 'node:fs';
const [jsonFile, logFile] = process.argv.slice(2);
let r;
try { r = JSON.parse(readFileSync(jsonFile, 'utf8')); } catch {
  console.log(`## Data drift report\n\nverify-data failed to produce a report.\n\n\`\`\`\n${readFileSync(logFile, 'utf8').slice(-6000)}\n\`\`\``);
  process.exit(0);
}
const errors = r.issues.filter((i) => i.level === 'error');
// upcoming entries whose release date has passed: the app already stops calling them upcoming, but the status (and,
// for screen titles, the in-universe placement) only changes when the data is edited from a source
// (Marvel's list pages already report these as status-changed drift; the rest of the universes have no such check)
const reported = new Set(r.drift.filter((d) => d.kind === 'status-changed').map((d) => d.where));
const stale = r.issues.filter((i) => i.code === 'status-stale' && !reported.has(i.where));
if (!r.drift.length && !errors.length && !stale.length) { console.log('NO_DRIFT'); process.exit(0); }
const byKind = {};
for (const d of r.drift) (byKind[d.kind] ??= []).push(d);
const order = ['new-title', 'date-changed', 'timeline-moved', 'status-changed', 'missing-in-source', 'source-revision'];
const lines = [`## Data drift report`, '', `Run date: ${r.today} · ${r.counts}`, '',
  'Each item needs a human decision. Mechanical fixes (release dates, statuses) can be applied directly; in-universe placements, new titles and tier changes need a DATA_NOTES.md entry. Accepted exceptions go in `data/drift-ignore.json`.', ''];
if (errors.length) lines.push(`### Integrity errors (${errors.length})`, ...errors.map((e) => `- \`${e.code}\` **${e.where}**: ${e.message}`), '');
if (stale.length) lines.push(`### Release date passed, still marked upcoming (${stale.length})`, 'Confirm the release from a source, mark it released, and place it in-universe if the sources now do.', ...stale.map((e) => `- [ ] **${e.where}**: ${e.message}`), '');
for (const k of order) if (byKind[k]) lines.push(`### ${k} (${byKind[k].length})`, ...byKind[k].map((d) => `- [ ] **${d.where}**: ${d.message}`), '');
console.log(lines.join('\n'));

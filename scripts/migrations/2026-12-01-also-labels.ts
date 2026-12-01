// Titles can carry more than one label (`also_labels`, D-88). Adds:
// - DC Elseworlds to the DC Universe Animated Original Movies (the DCU article lists the whole line under the label:
//   https://en.wikipedia.org/wiki/DC_Universe_(franchise) "DC Universe Animated Original Movies (2007–present)").
// - DC Elseworlds to Merry Little Batman and Bat-Fam (same list; Wikipedia marks the citation "better source needed").
// - Marvel's Special Presentations to The Punisher: One Last Kill ("released as a Marvel Television Special Presentation").
// Run after 2026-12-01-labels-studios-audit.ts and the schema-defaults migration. Idempotent.
// Usage: tsx scripts/migrations/2026-12-01-also-labels.ts
import { readFileSync, writeFileSync } from 'node:fs';

const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const write = (f: string, v: unknown) => writeFileSync(f, JSON.stringify(v, null, 2) + '\n');
const DCU = 'https://en.wikipedia.org/wiki/DC_Universe_(franchise)';
const MSP = 'https://en.wikipedia.org/wiki/Marvel%27s_Special_Presentations';

let n = 0;
function add(u: string, ids: string[], label: string, src: string) {
  const f = `data/${u}/titles.json`;
  const t = read(f);
  const titles = Array.isArray(t) ? t : t.titles;
  for (const id of ids) {
    const x = titles.find((y: { id: string }) => y.id === id);
    if (!x) throw new Error(`missing ${u}:${id}`);
    x.also_labels ??= [];
    if (!x.label) { x.label = label; n++; }
    else if (x.label !== label && !x.also_labels.includes(label)) { x.also_labels.push(label); n++; }
    if (!x.source_urls.includes(src)) x.source_urls.push(src);
  }
  write(f, t);
}

const dcuaom: string[] = read('scripts/migrations/2026-12-01-dcuaom-ids.json');
add('dc', [...dcuaom, 'merry-little-batman', 'bat-fam'], 'dc-elseworlds', DCU);
add('marvel', ['the-punisher-one-last-kill'], 'marvel-special-presentations', MSP);
console.log(`labels added: ${n}`);

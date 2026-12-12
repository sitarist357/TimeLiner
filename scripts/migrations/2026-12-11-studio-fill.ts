// Studios for titles still marked "not stated", from data/sources/research/studio-fill-2026-12-11.json (second pass;
// the first was 2026-12-01-studio-fill.ts). Each entry quotes its source: the Wikipedia infobox (first company listed,
// distributors not used), article prose saying who produced it, or Wikipedia's "List of Macross video games". The
// Riordan companion books and graphic novels rest on the series infobox plus each item's Open Library record.
// Titles the research could not settle are listed under "unresolved" there and stay "not stated". Idempotent.
// Usage: tsx scripts/migrations/2026-12-11-studio-fill.ts
import { readFileSync, writeFileSync } from 'node:fs';

const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const write = (f: string, v: unknown) => writeFileSync(f, JSON.stringify(v, null, 2) + '\n');

// Second file (2026-12-12): the first pass's unresolved titles, from Open Library edition records, stage production
// credits (Playbill, production press releases) and Wikipedia.
const FILES = ['data/sources/research/studio-fill-2026-12-11.json', 'data/sources/research/studio-fill-2026-12-12.json', 'data/sources/research/studio-fill-2026-12-12b.json'];
const specs: { new_studios: any[]; titles: { universe: string; title: string; studio: string; source_url: string; quote: string }[] }[] = FILES.map(read);
const spec = { new_studios: specs.flatMap((x) => x.new_studios), titles: specs.flatMap((x) => x.titles) };
const studios: any[] = read('data/registry/studios.json');
for (const s of spec.new_studios) if (!studios.some((x) => x.id === s.id)) studios.push(s);
const has = (id: string) => studios.some((x) => x.id === id);
/** Wikitext → plain text (quotes sometimes carry infobox markup: links keep their label, templates and bold go). */
const plain = (t: string) => t.replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1').replace(/\{\{[^{}]*\}\}/g, '').replace(/\{\{|\}\}|\[\[|\]\]/g, '')
  .replace(/'{2,}/g, '').replace(/\s+/g, ' ').trim();
const dirOf = new Map<string, string>((read('data/universes.json') as any[]).map((u) => [u.id, u.data_dir]));

let n = 0;
const byFile = new Map<string, typeof spec.titles>();
for (const e of spec.titles) {
  const f = `data/${dirOf.get(e.universe) ?? e.universe}/titles.json`;
  byFile.set(f, [...(byFile.get(f) ?? []), e]);
}
for (const [file, list] of byFile) {
  const titles: any[] = read(file);
  for (const e of list) {
    const x = titles.find((t) => t.id === e.title);
    if (!x) throw new Error(`missing ${e.universe}:${e.title}`);
    if (!has(e.studio)) throw new Error(`studio ${e.studio} not in registry`);
    if (x.studio_brand !== e.studio) {
      if (!/not-stated/.test(x.studio_brand)) throw new Error(`${e.title} already has studio ${x.studio_brand}`);
      x.studio_brand = e.studio; n++;
    }
    if (!x.source_urls.includes(e.source_url)) x.source_urls.push(e.source_url);
    const note = `Studio: ${plain(e.quote).slice(0, 220)}.`.replace(/\.\.$/, '.');
    x.notes = [x.notes.replace(/ ?Studio: .*$/, ''), note].filter(Boolean).join(' ');
  }
  write(file, titles);
}
write('data/registry/studios.json', studios);
console.log(`studio fills applied: ${n}`);

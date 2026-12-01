// Studios for titles that said "studio not stated", from data/sources/research/studio-fill-2026-12-01.json.
// Each entry quotes the Wikipedia infobox line (studio / production_companies / company / publisher / developer:
// the first company listed) and was re-checked against the live article (`ok`). Only checked entries are applied;
// titles whose infobox names only a distributor stay "not stated". Run after 2026-12-01-comics.ts (Icon imprint).
// Idempotent. Usage: tsx scripts/migrations/2026-12-01-studio-fill.ts
import { readFileSync, writeFileSync } from 'node:fs';

const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const write = (f: string, v: unknown) => writeFileSync(f, JSON.stringify(v, null, 2) + '\n');
const W = (p: string) => `https://en.wikipedia.org/wiki/${p.replace(/ /g, '_')}`;

interface Fill {
  universe: string; title_id: string; enwiki: string; field: string; raw: string; studio_name: string;
  registry_id: string | null; new_id: string | null; ok: boolean;
  label: null | { name: string; new_id: string | null; registry_id: string | null };
}
/** Wikitext → plain text for quotes in notes (links keep their label; templates, refs, bold/italic and HTML dropped). */
const plain = (s: string) => s
  .replace(/<ref[^>]*\/>/g, '').replace(/<ref[^>]*>[\s\S]*?<\/ref>/g, '').replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ')
  .replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1').replace(/\{\{[^{}]*\}\}/g, '').replace(/\{\{|\}\}|\[\[|\]\]/g, '')
  .replace(/'{2,}/g, '').replace(/\s+/g, ' ').trim();

const fills: Fill[] = read('data/sources/research/studio-fill-2026-12-01.json');
// Not a company: a template name the research picked up from a multi-line list.
const BAD = new Set(['indented plainlist']);
// Labels found by the research that already exist under another id.
const LABEL_ID: Record<string, string> = { 'icon-comics': 'icon' };

const reg = read('data/registry/studios.json');
const studios = Array.isArray(reg) ? reg : reg.studios;
const has = (id: string) => studios.some((x: { id: string }) => x.id === id);

const byUniverse = new Map<string, Fill[]>();
let skipped = 0;
for (const f of fills) {
  if (!f.ok || BAD.has(f.studio_name.toLowerCase())) { skipped++; continue; }
  byUniverse.set(f.universe, [...(byUniverse.get(f.universe) ?? []), f]);
}

let n = 0;
for (const [u, list] of byUniverse) {
  const file = `data/${u}/titles.json`;
  const t = read(file);
  const titles = Array.isArray(t) ? t : t.titles;
  for (const f of list) {
    const x = titles.find((y: { id: string }) => y.id === f.title_id);
    if (!x) throw new Error(`missing ${u}:${f.title_id}`);
    const id = f.registry_id ?? f.new_id!;
    if (!has(id)) studios.push({ id, label: f.studio_name, short_label: f.studio_name, kind: f.field === 'publisher' ? 'publisher' : 'studio', parent: null, group: null, active: null, note: '' });
    if (x.studio_brand !== id) {
      if (!/not-stated/.test(x.studio_brand)) throw new Error(`${u}:${f.title_id} already has studio ${x.studio_brand}`);
      x.studio_brand = id; n++;
    }
    if (f.label) {
      const lid = LABEL_ID[f.label.new_id ?? ''] ?? f.label.registry_id ?? f.label.new_id!;
      if (!has(lid)) throw new Error(`label ${lid} not in registry`);
      if (!x.label) { x.label = lid; n++; }
    }
    const src = W(f.enwiki);
    if (!x.source_urls.includes(src)) x.source_urls.push(src);
    const note = `Studio: Wikipedia infobox: ${plain(f.raw).slice(0, 160)}.`;
    x.notes = [x.notes.replace(/ ?Studio: Wikipedia infobox.*$/, ''), note].filter(Boolean).join(' ');
  }
  write(file, t);
}
write('data/registry/studios.json', reg);
console.log(`studio fills applied: ${n}, entries skipped: ${skipped}`);

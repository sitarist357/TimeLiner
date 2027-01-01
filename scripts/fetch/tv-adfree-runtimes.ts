// Usage: tsx scripts/fetch/tv-adfree-runtimes.ts [--refetch]
// The `runtime` field of the TV infoboxes on English Wikipedia (CC BY-SA 4.0) for series that TVmaze lists on a TV
// network, whose TVmaze lengths are time slots with adverts. Only the field and the revision are cached, in
// data/sources/tv-adfree-runtimes.json; scripts/migrations/2027-01-01-tv-adfree-runtimes.ts applies it.
// Needs the TVmaze cache (scripts/fetch/tvmaze-runtimes.ts) first.
import { existsSync, readFileSync } from 'node:fs';
import { writeFile } from 'node:fs/promises';
import { getJson, politePause } from './http.ts';
import { WIKIPEDIA } from './mediawiki.ts';
import { infoboxRuntimes } from './tv-adfree-runtimes-parse.ts';

/* eslint-disable @typescript-eslint/no-explicit-any */
const OUT = 'data/sources/tv-adfree-runtimes.json';
const refetch = process.argv.includes('--refetch');
const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const tvmaze = read('data/sources/tvmaze/manifest.json');
const universes = read('data/universes.json');

const want: { key: string; page: string }[] = [];
for (const u of universes.universes ?? universes) {
  for (const t of read(`data/${u.data_dir}/titles.json`)) {
    if (t.type !== 'series' && t.type !== 'animated-series') continue;
    const key = `${u.data_dir}/${t.id}`;
    const show = tvmaze.titles[key]?.show_id;
    const file = `data/sources/tvmaze/${show}.json`;
    if (t.external_ids.enwiki && show && existsSync(file) && read(file).network) want.push({ key, page: t.external_ids.enwiki });
  }
}

const entries: Record<string, any> = existsSync(OUT) ? read(OUT).titles : {};
const todo = want.filter((w) => refetch || entries[w.key]?.requested !== w.page);
for (let i = 0; i < todo.length; i += 50) {
  const batch = todo.slice(i, i + 50);
  const alias = new Map<string, string>();
  const pages = new Map<string, any>();
  // long pages do not all fit in one response: follow `continue` until every revision has arrived
  let cont: Record<string, string> | undefined = {};
  while (cont) {
    const q = new URLSearchParams({ action: 'query', prop: 'revisions', rvprop: 'ids|content', rvslots: 'main', redirects: '1', format: 'json', formatversion: '2', titles: batch.map((b) => b.page).join('|'), ...cont });
    const j: any = await getJson(`${WIKIPEDIA.api}?${q}`, 5);
    for (const a of [...(j.query.normalized ?? []), ...(j.query.redirects ?? [])]) alias.set(a.from, a.to);
    for (const p of j.query.pages) if (p.revisions) pages.set(p.title, p);
    cont = j.continue;
    await politePause(1000);
  }
  for (const b of batch) {
    let title = b.page;
    for (let hop = 0; hop < 3 && alias.has(title); hop++) title = alias.get(title)!;
    const p = pages.get(title);
    entries[b.key] = p
      ? { requested: b.page, page: p.title, revid: p.revisions[0].revid, boxes: infoboxRuntimes(p.revisions[0].slots.main.content) }
      : { requested: b.page, page: null, revid: null, boxes: [] };
  }
}
const sorted = Object.fromEntries(want.map((w) => w.key).sort().map((k) => [k, entries[k]]));
await writeFile(OUT, JSON.stringify({ license: WIKIPEDIA.license, source: 'https://en.wikipedia.org', titles: sorted }, null, 2) + '\n', 'utf8');
console.log(`${want.length} network series, ${todo.length} articles fetched now, ${Object.values(sorted).filter((e: any) => e.boxes.length).length} with a runtime.`);

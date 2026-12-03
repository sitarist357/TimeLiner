// Usage: tsx scripts/migrations/2026-12-03-strip-title-disambiguators.ts [--dry]
// Removes Wikipedia-style disambiguators from title names: "Berserk (1997)", "Dune (2021 film)", "Blue Lock (anime)".
// The app already shows same-name titles with their first release year in square brackets (displayTitles in
// src/domain/model.ts), so the suffix only duplicates that. Kept: parentheses that carry real information
// (publisher, volume, imprint, "untitled", "tie-in" …), and any title whose same-name siblings in the universe would
// then share the same first year, since the bracketed year could no longer tell them apart. Idempotent.
import { readdir, readFile, writeFile } from 'node:fs/promises';

const dry = process.argv.includes('--dry');
const KINDS = [
  'film', 'live-action film', 'tv film', 'tv series', 'television series', 'series', 'miniseries', 'animated series', 'web series',
  'netflix series', 'disney\\+ series', 'anime', 'ova', 'manga', 'webtoon', 'webcomic', 'novel', 'novels', 'web novel', 'visual novel',
  'video game', 'mobile game', 'radio series', 'audio drama', 'podcast', 'musical',
].join('|');
const SUFFIX = new RegExp(`\\s*\\((?:(\\d{4})|(?:\\d{4} )?(?:${KINDS}))\\)\\s*$`, 'i');

interface T { id: string; title: string; continuity: string; type: string; sort_title?: string | null; units: { release: { year: number | null } }[] }
const base = (s: string) => s.replace(/\s*\([^)]*\)/g, '').replace(/\s*\[\d{4}\]/g, '').trim().toLowerCase();
const firstYear = (t: T) => t.units.map((u) => u.release.year).filter((y): y is number => y !== null).sort((a, b) => a - b)[0];

let changed = 0, kept = 0;
const dirs = (await readdir('data', { withFileTypes: true })).filter((d) => d.isDirectory() && !['sources', 'candidates', 'registry'].includes(d.name)).map((d) => d.name);
for (const u of dirs) {
  const file = `data/${u}/titles.json`;
  let titles: T[];
  try { titles = JSON.parse(await readFile(file, 'utf8')); } catch { continue; }
  let n = 0;
  for (const t of titles) {
    if (!SUFFIX.test(t.title)) continue;
    const name = t.title.replace(SUFFIX, '').trim();
    const sibs = titles.filter((o) => o !== t && base(o.title) === base(name));
    const y = firstYear(t);
    // Same name and type in one continuity is an integrity error (dup-title-name), so those keep their suffix too.
    const clash = titles.some((o) => o !== t && o.continuity === t.continuity && o.type === t.type && o.title.toLowerCase() === name.toLowerCase());
    if (clash) { kept++; console.log(`  kept ${u}/${t.id}: "${t.title}" (same name and type in its continuity)`); continue; }
    if (sibs.length && (y === undefined || sibs.some((o) => firstYear(o) === y || firstYear(o) === undefined))) {
      kept++; console.log(`  kept ${u}/${t.id}: "${t.title}" (a same-name title shares its first year)`); continue;
    }
    console.log(`  ${u}/${t.id}: "${t.title}" → "${name}"`);
    t.title = name;
    if (t.sort_title && SUFFIX.test(t.sort_title)) t.sort_title = t.sort_title.replace(SUFFIX, '').trim();
    n++;
  }
  if (n && !dry) await writeFile(file, JSON.stringify(titles, null, 2) + '\n', 'utf8');
  changed += n;
}
console.log(`${dry ? '[dry] ' : ''}${changed} titles renamed, ${kept} kept`);

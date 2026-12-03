// Star Wars canon comics gap (check:refs "star-wars-canon-comics"). Research: data/sources/research/star-wars-comics-2026-12-03.json.
// Adds the major canon comics the list has and the dataset lacked (crossover events, the 2023 Return of the Jedi anthology
// miniseries, the C-3PO special that has its own article); places each at the in-universe year the list's Timeline column
// gives (`inferred`: the column partly rests on a fan source). Minor one-shots and checker false positives go to
// data/reference-ignore.json. Re-runnable: titles from this script are rebuilt each run (marked in notes).
// Usage: tsx scripts/migrations/2026-12-03-star-wars-canon-comics.ts
import { readFileSync, writeFileSync } from 'node:fs';
const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const write = (f: string, v: unknown) => writeFileSync(f, JSON.stringify(v, null, 2) + '\n');
const MARK = 'Added from the Star Wars canon comics gap check (D-96).';
const LIST = 'https://en.wikipedia.org/w/index.php?title=List_of_Star_Wars_comic_books&oldid=1387161459';
const COL = 'The column partly rests on a fan source, so this is not an official date.';

interface S { id: string; title: string; art: string | null; date: string; end: string | null; issues: string; count: number | null; y0: number; y1: number; quote: string; order: number; kind: string; rel: string; credit: string[] }
const S: S[] = [
  { id: 'vader-down-comic', title: 'Star Wars: Vader Down', art: 'Star_Wars:_Vader_Down', date: '2015-11', end: null, issues: 'Issues #1-6 (a one-shot plus issues of Darth Vader and Star Wars)', count: 6, y0: 0, y1: 0, quote: '0 ABY', order: 702, kind: 'Crossover event of Star Wars and Darth Vader.', rel: 'November 2015', credit: ['Jason Aaron', 'Kieron Gillen'] },
  { id: 'screaming-citadel-comic', title: 'Star Wars: The Screaming Citadel', art: null, date: '2017-05', end: null, issues: 'Issues #1-5 (a one-shot plus issues of Star Wars and Doctor Aphra)', count: 5, y0: 0, y1: 1, quote: '0–1 ABY', order: 705, kind: 'Crossover event of Star Wars and Doctor Aphra.', rel: 'May 2017', credit: ['Jason Aaron', 'Kieron Gillen'] },
  { id: 'return-of-the-jedi-2023-comic', title: 'Return of the Jedi (2023 comic)', art: null, date: '2023-03', end: '2023-08', issues: "Six one-shot issues (Jabba's Palace, Ewoks, Lando, The Empire, The Rebellion, Max Rebo)", count: 6, y0: 4, y1: 4, quote: '4 ABY', order: 855, kind: 'Marvel anthology miniseries tied to the film.', rel: 'March 2023–August 2023', credit: ['Marc Guggenheim', 'Jody Houser', 'Daniel José Older', 'Stephanie Phillips', 'Alex Segura'] },
  { id: 'c-3po-phantom-limb-comic', title: 'Star Wars Special: C-3PO: The Phantom Limb', art: 'Star_Wars:_C-3PO', date: '2016-04', end: null, issues: 'One-shot', count: 1, y0: 31, y1: 32, quote: 'c. 31–32 ABY', order: 1025, kind: 'One-shot with its own Wikipedia article.', rel: 'April 2016', credit: ['James Robinson'] },
];

const tf = 'data/star-wars/titles.json'; const T = read(tf); const all: any[] = Array.isArray(T) ? T : T.titles;
const rest = all.filter((t) => !(t.notes ?? '').includes(MARK));
const taken = new Set<string>();
for (const u of read('data/universes.json')) {
  let t: any; try { t = read(`data/${u.data_dir}/titles.json`); } catch { continue; }
  for (const x of (Array.isArray(t) ? t : t.titles)) if (!(x.notes ?? '').includes(MARK)) { taken.add(x.id); x.units.forEach((y: any) => taken.add(y.id)); }
}
const fresh = S.map((s) => {
  if (taken.has(s.id)) throw new Error('id clash ' + s.id);
  const same = s.y0 === s.y1; const label = same ? `${s.y0} ABY` : `${s.y0} ABY–${s.y1} ABY`;
  const urls = [s.art ? `https://en.wikipedia.org/wiki/${s.art}` : null, LIST].filter(Boolean) as string[];
  const unit = {
    id: s.id, label: 'Comic', season: null, episode_range: null, episode_count: s.count, runtime_min: null, pages: null, word_count: null, word_count_source: null, timeline_branch: 'main', canon_tier: null,
    in_universe: { start: { y: s.y0 }, end: { y: s.y1 }, label, precision: same ? 'year' : 'range', confidence: 'inferred', note: `List of Star Wars comic books, Timeline column: "${s.quote}". ${COL}`, order_index: s.order, relative_to: null },
    release: { date: s.date, end_date: s.end, year: Number(s.date.slice(0, 4)), note: `${s.issues}. Wikipedia list, Publishing Date: ${s.rel}` },
    status: 'released', groupings: {}, platform_or_network: null, source_keys: {}, source_urls: urls, notes: '',
  };
  return {
    id: s.id, title: s.title, sort_title: null, type: 'comic', universe: 'star-wars', continuity: 'sw-canon', studio_brand: 'marvel-comics', label: null, also_labels: [], platform_or_network: 'print-comic', canon_tier: 'core', characters: [], franchises: [], status: 'released',
    external_ids: { enwiki: s.art ? `https://en.wikipedia.org/wiki/${s.art}` : null, wikidata: null, tmdb: null, imdb: null }, source_urls: urls,
    notes: `${MARK} ${s.kind} Publisher: Marvel Comics. Listed with dates on Wikipedia's List of Star Wars comic books (revision 1387161459)${s.art ? ` and has an article of its own (${s.art.replace(/_/g, ' ')})` : ''}. Release start is the list's date${s.end ? '' : '; no end date is given, so none is recorded'}.`,
    units: [unit], links: [], constituents: [], credits: s.credit.map((name) => ({ role: 'writer', name, qid: null, character: null, character_qid: null, cameo: false, cameo_source: null })),
  };
});
write(tf, Array.isArray(T) ? [...rest, ...fresh] : { ...T, titles: [...rest, ...fresh] });

// ---- ignore list
const f = 'data/reference-ignore.json'; const ig: { reference: string; match: string; reason: string }[] = read(f);
const REF = 'star-wars-canon-comics';
const minor = 'Minor: single issue without an article of its own (D-96: major only)';
const heading = "Not a comic: a live-action or animated work shown in the list's comics timeline table; it is already in the dataset as a film or series";
const rules: [string, string][] = [
  ['"Beckett" (2018) is listed', minor], ['"Rogue One – Cassian & K-2SO Special" (2017) is listed', minor], ['"The Last Jedi – Storms of Crait" (2017) is listed', minor],
  ['"Empire Ascendant" (2019) is listed', minor], ['"Life Day" (2021) is listed', minor], ['"The Last Jedi – DJ: Most Wanted" (2018) is listed', minor],
  ['"Yoda" (2022) is listed', 'Already in the dataset as "Star Wars: Yoda" (yoda-comic); the matcher cannot pair the list\'s bare title with the prefixed one'],
  ['"War of the Bounty Hunters Bounty Hunters, Darth Vader', 'Already in the dataset as "Star Wars: War of the Bounty Hunters"; the list row\'s title was extracted with its description appended'],
  ['"Vader Down Star Wars and Darth Vader', 'Added as "Star Wars: Vader Down" (vader-down-comic); the title of the list row was extracted with its description appended'],
  ['"The Screaming Citadel Star Wars and Doctor Aphra', 'Added as "Star Wars: The Screaming Citadel" (screaming-citadel-comic); the title of the list row was extracted with its description appended'],
  ['"The Clone Wars (Dark Horse, 2008)" is filed under', 'The list row is the animated series (The Clone Wars), not the 2008 Dark Horse comic, which is correctly Legends'],
  ...['Episode I: The Phantom Menace', 'Episode II: Attack of the Clones', 'Episode III: Revenge of the Sith', 'Episode V: The Empire Strikes Back', 'Episode VII: The Force Awakens', 'Episode VIII: The Last Jedi', 'Episode IX: The Rise of Skywalker',
    'Solo: A Star Wars Story', 'Rogue One: A Star Wars Story', 'Obi-Wan Kenobi', 'Andor', 'Star Wars Rebels', 'Star Wars Resistance', 'The Mandalorian', 'The Book of Boba Fett', 'Ahsoka'].map((n): [string, string] => [`"${n}" is listed on`, heading]),
];
let added = 0;
for (const [match, reason] of rules) { const i = ig.findIndex((x) => x.reference === REF && x.match === match); if (i >= 0) { ig[i]!.reason = reason; continue; } ig.push({ reference: REF, match, reason }); added++; }
write(f, ig);
console.log(`star-wars: ${fresh.length} titles; reference-ignore: ${added} added`);

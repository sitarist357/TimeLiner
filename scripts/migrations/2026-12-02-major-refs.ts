// D-96 (major only) and D-89 (Ultimate Universe date). Research: data/sources/research/major-refs-2026-12-02.json.
// - Adds the "major" events and Bond books that the reference lists have and the dataset lacked. Major = the list row links
//   to an English Wikipedia article about that work (see the research file's _meta). Release dates are the list's own
//   (year or year-month, as printed); placement follows existing practice: comics by publication order (sliding timescale,
//   `inferred`), Bond continuation books in their continuity by publication order, no in-universe years.
// - Writes the non-major findings of those three references into data/reference-ignore.json.
// - D-89: a note on the Ultimate Universe (Earth-6160) continuity; no year is stated by a source, so nothing is dated.
// Re-runnable: titles from this script are rebuilt each run (marked in notes), ignore entries are merged by (reference, match).
// Usage: tsx scripts/migrations/2026-12-02-major-refs.ts
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const write = (f: string, v: unknown) => writeFileSync(f, JSON.stringify(v, null, 2) + '\n');
const slug = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const sk = (d: string | null | undefined) => (!d ? '9999' : d.length === 4 ? `${d}-13` : d.length === 7 ? `${d}-99` : d);
const MARK = 'Added from the major-refs research (D-96).';
const wiki = (t: string) => `https://en.wikipedia.org/wiki/${encodeURIComponent(t.replace(/ /g, '_')).replace(/%3A/g, ':').replace(/%2C/g, ',').replace(/%28/g, '(').replace(/%29/g, ')')}`;

interface E { reference: string; title: string; listed_date: string; section: string; link: string | null; redirect_to: string | null; major: boolean; reason: string; list_row?: string[] }
const R: { entries: E[] } = read('data/sources/research/major-refs-2026-12-02.json');
const PAGE: Record<string, { name: string; url: string }> = {
  'marvel-events': { name: 'Publication history of Marvel Comics crossover events', url: wiki('Publication history of Marvel Comics crossover events') },
  'dc-events': { name: 'Publication history of DC Comics crossover events', url: wiki('Publication history of DC Comics crossover events') },
  'bond-continuation-books': { name: 'List of James Bond novels and short stories', url: wiki('List of James Bond novels and short stories') },
};
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const bondDate = (s: string) => { // "July 1983" / "10 October 2005" / "1973" -> ISO partial
  const m = /^(?:(\d{1,2}) )?(?:(\w+) )?(\d{4})$/.exec(s.trim()); if (!m) return null;
  const mo = m[2] ? MONTHS.indexOf(m[2]) + 1 : 0; if (m[2] && !mo) return null;
  return m[1] ? `${m[3]}-${String(mo).padStart(2, '0')}-${m[1].padStart(2, '0')}` : mo ? `${m[3]}-${String(mo).padStart(2, '0')}` : m[3];
};

// ---------------------------------------------------------------- registries
const reg = read('data/registry/studios.json'); const studios: any[] = Array.isArray(reg) ? reg : reg.studios;
const addPub = (id: string, label: string) => { if (!studios.some((x) => x.id === id)) studios.push({ id, label, short_label: null, kind: 'publisher', parent: null, group: null, active: null, note: '' }); return id; };
const PUB: Record<string, string> = { 'Jonathan Cape': addPub('jonathan-cape', 'Jonathan Cape'), 'Hodder & Stoughton': addPub('hodder-and-stoughton', 'Hodder & Stoughton'), 'Puffin Books': addPub('puffin-books', 'Puffin Books'),
  'Random House': addPub('random-house', 'Random House'), 'John Murray': addPub('john-murray', 'John Murray'), 'Sidgwick & Jackson': addPub('sidgwick-and-jackson', 'Sidgwick & Jackson'),
  'Ian Fleming Publications': addPub('ian-fleming-publications', 'Ian Fleming Publications'), 'Vintage Books': addPub('vintage-books', 'Vintage Books') };
write('data/registry/studios.json', reg);

// ---------------------------------------------------------------- ids taken elsewhere (titles from this script are rebuilt)
const universes = read('data/universes.json');
const taken = new Set<string>();
for (const u of universes) { const f = `data/${u.data_dir}/titles.json`; if (!existsSync(f)) continue; const t = read(f); for (const x of (Array.isArray(t) ? t : t.titles)) if (!(x.notes ?? '').includes(MARK)) { taken.add(x.id); for (const un of x.units) taken.add(un.id); } }
const uniqueId = (base: string, year: string) => { let id = base; if (taken.has(id)) id = `${base}-${year}`; if (taken.has(id)) throw new Error(`id clash ${base}`); taken.add(id); return id; };

const log: string[] = [];
const loadU = (uni: string) => { const tf = `data/${uni}/titles.json`; const T = read(tf); const all: any[] = Array.isArray(T) ? T : T.titles; return { tf, T, rest: all.filter((t) => !(t.notes ?? '').includes(MARK)) }; };
const saveU = (u: { tf: string; T: any }, ts: any[]) => write(u.tf, Array.isArray(u.T) ? ts : { ...u.T, titles: ts });

/** Insert new units into a continuity's story order by release date (after the last unit released on or before it), then renumber by 10. */
function place(ts: any[], cid: string, fresh: any[]) {
  const seq: any[] = ts.filter((t) => t.continuity === cid).flatMap((t) => t.units).sort((a, b) => a.in_universe.order_index - b.in_universe.order_index);
  for (const u of fresh.filter((t) => t.continuity === cid).flatMap((t) => t.units).sort((a: any, b: any) => sk(a.release.date).localeCompare(sk(b.release.date)))) {
    let at = 0; seq.forEach((x, i) => { if (sk(x.release.date) <= sk(u.release.date)) at = i + 1; });
    seq.splice(at, 0, u);
  }
  seq.forEach((u, i) => { u.in_universe.order_index = (i + 1) * 10; });
}

// ================================================================ comics events
const SLIDING = 'No in-universe year: comics run on a sliding timescale, so story order follows publication.';
function comicsTitle(e: E, uni: 'marvel' | 'dc', cont: string, group: Record<string, string>, id: string) {
  const page = PAGE[e.reference]!; const art = e.link ? wiki(e.link) : null; const urls = [art, page.url].filter(Boolean) as string[];
  const unit = {
    id, label: 'Event', season: null, episode_range: null, episode_count: null, runtime_min: null, pages: null, word_count: null, word_count_source: null, timeline_branch: 'main', canon_tier: null,
    in_universe: { start: null, end: null, label: 'Sliding timescale', precision: 'relative', confidence: 'inferred', note: SLIDING, order_index: 0, relative_to: null },
    release: { date: e.listed_date, end_date: null, year: Number(e.listed_date.slice(0, 4)), note: `Wikipedia, "${page.name}": listed as "${e.title}", ${e.listed_date} (${e.section}).` },
    status: sk(e.listed_date) <= '2026-12-02' ? 'released' : 'upcoming', groupings: group, platform_or_network: null, source_keys: {}, source_urls: urls, notes: '',
  };
  return {
    id, title: e.title, sort_title: /^(The|A|An)\s/.test(e.title) ? e.title.replace(/^(The|A|An)\s+/, '') : null, type: 'comic', universe: uni, continuity: cont,
    studio_brand: uni === 'marvel' ? 'marvel-comics' : 'dc-comics', label: cont === 'ultimate-marvel-1610' ? 'ultimate-marvel' : null, also_labels: [], platform_or_network: 'print-comic', canon_tier: 'core', characters: [], franchises: [], status: unit.status,
    external_ids: { enwiki: e.link, wikidata: null, tmdb: null, imdb: null }, source_urls: urls,
    notes: `${MARK} Crossover event. Not in the dataset before; listed on Wikipedia's crossover-events page and has an article of its own (${e.link}). End date not taken from the list.`,
    units: [unit], links: [] as any[], constituents: [], credits: [],
  };
}
const ageOf = (y: number) => (y < 1956 ? 'golden-age' : y < 1970 ? 'silver-age' : y < 1985 ? 'bronze-age' : 'modern-age');
const DC_NOTE: Record<string, string> = {
  'Superman: Whatever Happened to the Man of Tomorrow?': ' The list files it under Pre-Crisis; it is placed on the main line by default (whether it counts as main-line continuity is not stated by the list).',
  'Flash of Two Worlds': ' Spans Earth-One and Earth-Two, so it sits on the main line, as the other series that span the Earths do.',
};
for (const [uni, ref] of [['marvel', 'marvel-events'], ['dc', 'dc-events']] as const) {
  const U = loadU(uni); const ts = [...U.rest]; const fresh: any[] = [];
  for (const e of R.entries.filter((x) => x.reference === ref && x.major)) {
    const cont = uni === 'dc' ? 'dc-comics-main' : /^Ultimate (War|Six)$/.test(e.title) ? 'ultimate-marvel-1610' : 'marvel-616-comics';
    const id = uniqueId(`${slug(e.title)}-event`, e.listed_date.slice(0, 4));
    let group: Record<string, string>;
    if (uni === 'marvel') group = { 'comics-age': ageOf(Number(e.listed_date.slice(0, 4))) };
    else { // era of the last main-line unit released on or before it
      const prior = ts.filter((t) => t.continuity === cont).flatMap((t) => t.units).filter((u) => u.groupings?.['comics-era'] && sk(u.release.date) <= sk(e.listed_date)).sort((a, b) => sk(a.release.date).localeCompare(sk(b.release.date)));
      group = { 'comics-era': prior.length ? prior[prior.length - 1].groupings['comics-era'] : 'golden-age' };
    }
    const t = comicsTitle(e, uni, cont, group, id); t.notes += DC_NOTE[e.title] ?? ''; fresh.push(t);
  }
  const all = [...ts, ...fresh];
  for (const cid of new Set(fresh.map((t) => t.continuity))) place(ts, cid, fresh);
  saveU(U, all); log.push(`${uni}: ${fresh.length} events`);
}

// ================================================================ Bond books
{
  const U = loadU('james-bond'); const ts = [...U.rest]; const fresh: any[] = [];
  const cf = 'data/james-bond/continuities.json'; const C = read(cf); const cs: any[] = Array.isArray(C) ? C : C.continuities;
  const NEWC: { id: string; name: string; description: string }[] = [
    { id: 'bond-young-bond', name: 'Young Bond novels (Higson, Cole)', description: 'The "Young Bond series" section of Wikipedia\'s list of James Bond novels and short stories: Charlie Higson\'s books and Steve Cole\'s continuation.' },
    { id: 'bond-moneypenny-diaries', name: 'The Moneypenny Diaries (Weinberg)', description: 'The "The Moneypenny Diaries" section of Wikipedia\'s list: Samantha Weinberg\'s three diary novels.' },
    { id: 'bond-companions', name: 'Film novelisations and companion books (Wood, Pearson)', description: 'The "1968–1979" section of Wikipedia\'s list: Christopher Wood\'s two film novelisations and John Pearson\'s fictional biography. Kept out of the Fleming and Eon continuities.' },
    { id: 'bond-felix-leiter', name: 'Felix Leiter novels (Benson)', description: 'The "Felix Leiter series" section of Wikipedia\'s list; the sources checked give no setting, so it has its own continuity.' },
  ];
  let order = Math.max(0, ...cs.map((c) => c.order));
  for (const nc of NEWC) {
    const i = cs.findIndex((c) => c.id === nc.id); const prev = i >= 0 ? cs[i] : null;
    const row = { id: nc.id, universe: 'james-bond', name: nc.name, short_name: nc.name.replace(/\s*\(.*\)$/, ''), order: prev?.order ?? ++order, kind: 'shared', calendar: { kind: 'ordered-only', note: 'The sources checked give no in-universe years; entries follow publication order.' },
      branches: [{ id: 'main', label: 'Main', marker: 'dot', description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }],
      grouping_schemes: [], alt_orders: [], description: nc.description, source_urls: [PAGE['bond-continuation-books']!.url], notes: '' };
    if (i >= 0) cs[i] = row; else cs.push(row);
  }
  write(cf, C);
  const CONT_BY_AUTHOR = (e: E, author: string) => {
    if (e.title === 'With a Mind to Kill') return 'bond-fleming';
    if (e.title === 'The Hook and the Eye') return 'bond-felix-leiter';
    if (/Gardner|Benson/.test(author)) return 'bond-gardner-benson';
    if (/Higson|Cole/.test(author)) return 'bond-young-bond';
    if (/Weinberg/.test(author)) return 'bond-moneypenny-diaries';
    return 'bond-companions';
  };
  for (const e of R.entries.filter((x) => x.reference === 'bond-continuation-books' && x.major)) {
    const [, author, publisher, , length, plot] = e.list_row ?? [];
    const cont = CONT_BY_AUTHOR(e, author ?? ''); const date = bondDate(e.list_row?.[3] ?? '') ?? e.listed_date;
    const baseTitle = e.title.replace(/ \(novelisation\)$/, '');
    const id = uniqueId(slug(baseTitle) + '-novel', date.slice(0, 4));
    const page = PAGE['bond-continuation-books']!; const art = e.link ? wiki(e.redirect_to && /^Shoot to Kill/.test(e.redirect_to) ? e.redirect_to : e.link) : null; const urls = [art, page.url].filter(Boolean) as string[];
    const gb = cont === 'bond-gardner-benson'; const wm = e.title === 'With a Mind to Kill';
    const label = wm ? 'After The Man with the Golden Gun (no year stated)' : gb ? 'Updated time frame (no year stated)' : 'Publication order';
    const inU = { start: null, end: null, label, precision: 'relative', confidence: 'inferred', order_index: 0,
      note: wm ? `Wikipedia, List of James Bond novels and short stories: "${(plot ?? '').slice(0, 160)}". Placed after The Man with the Golden Gun by that relation; no year is stated.`
        : gb ? 'The sources checked give no year. Placed in publication order within the Gardner/Benson continuity, which Wikipedia says updates the time frame (see Licence Renewed).'
          : 'The sources checked give no in-universe year; placed in publication order.',
      relative_to: wm ? { after: 'the-man-with-the-golden-gun-novel', before: null } : null };
    const unit = { id, label: 'Book', season: null, episode_range: null, episode_count: null, runtime_min: null, pages: /(\d+) pp/.exec(length ?? '') ? Number(/(\d+) pp/.exec(length!)![1]) : null, word_count: null, word_count_source: null, timeline_branch: 'main', canon_tier: null, in_universe: inU,
      release: { date, end_date: null, year: Number(date.slice(0, 4)), note: `Wikipedia, "${page.name}": "${e.title}", ${e.list_row?.[3] ?? e.listed_date}, ${publisher}.` },
      status: 'released', groupings: {}, platform_or_network: null, source_keys: {}, source_urls: urls, notes: '' };
    fresh.push({ id, title: baseTitle, sort_title: /^(The|A|An)\s/.test(baseTitle) ? baseTitle.replace(/^(The|A|An)\s+/, '') : null, type: e.title.includes('Biography') ? 'reference' : 'novel', universe: 'james-bond', continuity: cont,
      studio_brand: PUB[publisher ?? ''] ?? 'publisher-not-stated', label: null, also_labels: [], platform_or_network: 'print-hardcover', canon_tier: wm ? 'adjacent' : 'core', characters: ['james-bond'], franchises: [], status: 'released',
      external_ids: { enwiki: e.link && !e.redirect_to ? e.link : (e.redirect_to ?? null), wikidata: null, tmdb: null, imdb: null }, source_urls: urls,
      notes: `${MARK} ${e.reason}. Format is the registry default (hardcover), not checked per book.${/novelisation/.test(e.title) ? ' Official novelisation of a film; kept apart from the Eon continuity.' : ''}`,
      units: [unit], links: [] as any[], constituents: [], credits: [{ role: 'author', name: (author ?? '').replace(/, as .*/, ''), qid: null, character: null, character_qid: null, cameo: false, cameo_source: null }], });
  }
  const all = [...ts, ...fresh];
  // continuation continuities: sequence by release date. With a Mind to Kill goes right after The Man with the Golden Gun.
  for (const cid of new Set(fresh.map((t) => t.continuity))) {
    if (cid === 'bond-fleming') {
      const base: any[] = ts.filter((t) => t.continuity === cid).flatMap((t) => t.units).sort((a, b) => a.in_universe.order_index - b.in_universe.order_index);
      const mine = fresh.filter((f) => f.continuity === cid).flatMap((f) => f.units);
      const at = base.findIndex((u) => u.id === 'the-man-with-the-golden-gun-novel');
      base.splice(at + 1, 0, ...mine); base.forEach((u, i) => { u.in_universe.order_index = (i + 1) * 10; });
    } else place(ts, cid, fresh);
  }
  saveU(U, all); log.push(`james-bond: ${fresh.length} books`);
}

// ================================================================ ignore list (non-major findings)
{
  const f = 'data/reference-ignore.json'; const ig: { reference: string; match: string; reason: string }[] = existsSync(f) ? read(f) : [];
  const reason = 'Minor: no article of its own (D-96: major only)';
  let added = 0;
  for (const e of R.entries.filter((x) => !x.major)) {
    const match = `"${e.title}" (${e.listed_date.slice(0, 4)}) is listed`;
    const i = ig.findIndex((x) => x.reference === e.reference && x.match === match);
    if (i >= 0) { ig[i]!.reason = reason; continue; } ig.push({ reference: e.reference, match, reason }); added++;
  }
  write(f, ig); log.push(`reference-ignore: ${added} added, ${ig.length} total`);
}

// ================================================================ D-89
{
  const f = 'data/marvel/continuities.json'; const C = read(f); const cs: any[] = Array.isArray(C) ? C : C.continuities;
  const c = cs.find((x) => x.id === 'ultimate-universe-6160');
  c.notes = 'No source checked states the year the line is set, so nothing is dated (D-89). Wikipedia (Ultimate Universe, Premise): "Upon arrival in 1963, he uses his knowledge of future events and technology to seize control of the world" (the Maker\'s rule starts in 1963) and "By 2023, the Maker has fully transformed the world into a series of political spheres" (the world as of Ultimate Invasion, 2023). The line itself only has countdowns ("The City scheduled to open up in 24 months") and publication labels (One Year In, Two Years In), not an in-story year. The Marvel Database claim of a 1963–2024 barrier could not be read (the site refused the automated fetch) and is unconfirmed.';
  write(f, C); log.push('ultimate-universe-6160: note added');
}
console.log(log.join('\n'));

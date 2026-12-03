// Usage: tsx scripts/migrations/2026-12-03-cross-universe-links.ts
// Cross-universe links proposed in the 2026-12-03 research files (data/sources/research/research-*.json), each
// checked against the Wikipedia revision quoted in its note. Also adds Street Fighter X Tekken (needed for the
// Street Fighter–Tekken link) as its own continuity in the Street Fighter universe, like Mortal Kombat vs. DC Universe.
// Links never share ordering (CLAUDE.md rule 3). Idempotent.
import { readFile, writeFile } from 'node:fs/promises';

/* eslint-disable @typescript-eslint/no-explicit-any */
const load = async (p: string) => JSON.parse(await readFile(p, 'utf8'));
const save = (p: string, v: unknown) => writeFile(p, JSON.stringify(v, null, 2) + '\n', 'utf8');

const SFXT_WIKI = 'https://en.wikipedia.org/w/index.php?title=Street_Fighter_X_Tekken&oldid=1386321160';
const LINKS: { universe: string; from: string; to: string; kind: string; note: string }[] = [
  { universe: 'detective-conan', from: 'conan-film-lupin-iii-vs-detective-conan', to: 'lupin-manga-lupin-iii', kind: 'crossover',
    note: 'Crossover film with Monkey Punch\'s Lupin III characters (title: "Lupin the 3rd vs. Detective Conan: The Movie"). Source: https://en.wikipedia.org/w/index.php?title=Lupin_the_3rd_vs._Detective_Conan:_The_Movie&oldid=1389181260' },
  { universe: 'spawn', from: 'spawn-batman', to: 'the-dark-knight-returns-event', kind: 'crossover',
    note: 'Wikipedia: "The comic is an intercompany crossover between Batman and Spawn." "Frank Miller revealed that the crossover took place in his Batman shared universe alongside The Dark Knight Returns and its various sequels and prequels." Source: https://en.wikipedia.org/w/index.php?title=Spawn/Batman&oldid=1375894895' },
  { universe: 'mortal-kombat', from: 'mortal-kombat-11', to: 'spawn-comic-series', kind: 'crossover',
    note: 'Spawn is a playable guest character: Wikipedia lists "Mortal Kombat 11 (2019 …) with Keith David reprising his role" among Spawn\'s video game appearances. Source: https://en.wikipedia.org/w/index.php?title=Spawn_(character)&oldid=1388823375' },
  { universe: 'doctor-who', from: 'doctor-who-2005', to: 'bridgerton-series', kind: 'references',
    note: 'Episode "Rogue" (2024 season): Wikipedia: "The creators behind \'Rogue\', the sixth episode of the 2024 season of Doctor Who, took great inspiration from Bridgerton … with the show being directly referenced". Source: https://en.wikipedia.org/w/index.php?title=Bridgerton&oldid=1389031053' },
  { universe: 'street-fighter', from: 'street-fighter-x-tekken', to: 'tekken-1', kind: 'crossover',
    note: `Capcom crossover fighting game with characters from the Tekken series (box art: Street Fighter's Chun-Li and Ryu versus Tekken's Kazuya and Nina). Source: ${SFXT_WIKI}` },
];

// 1. Street Fighter X Tekken: its own continuity and title.
const cfile = 'data/street-fighter/continuities.json', tfile = 'data/street-fighter/titles.json';
const conts: any[] = await load(cfile);
if (!conts.some((c) => c.id === 'sf-x-tekken')) {
  conts.push({
    id: 'sf-x-tekken', universe: 'street-fighter', name: 'Street Fighter X Tekken (crossover)', short_name: 'Street Fighter X Tekken',
    order: Math.max(...conts.map((c) => c.order)) + 1, kind: 'shared', calendar: { kind: 'ordered-only' },
    branches: [{ id: 'main', label: 'Main', marker: 'dot', description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }],
    grouping_schemes: [], alt_orders: [],
    description: 'The 2012 Capcom crossover game with the Tekken series. Kept as its own continuity: the sources checked do not place it in either series\' story.',
    source_urls: [SFXT_WIKI], notes: '',
  });
  await save(cfile, conts);
}
const sf: any[] = await load(tfile);
if (!sf.some((t) => t.id === 'street-fighter-x-tekken')) {
  sf.push({
    id: 'street-fighter-x-tekken', title: 'Street Fighter X Tekken', sort_title: null, type: 'video-game', universe: 'street-fighter',
    continuity: 'sf-x-tekken', studio_brand: 'capcom', label: null, platform_or_network: 'playstation-3', canon_tier: 'core',
    characters: [], franchises: [], status: 'released',
    external_ids: { enwiki: 'Street Fighter X Tekken', wikidata: 'Q338486', tmdb: null, imdb: null },
    source_urls: [SFXT_WIKI], notes: 'Release date from the infobox released field (first release: PlayStation 3 and Xbox 360, North America). No in-universe year is given by the sources checked.',
    units: [{
      id: 'street-fighter-x-tekken', label: 'Game', season: null, episode_range: null, episode_count: null, runtime_min: null, pages: null,
      word_count: null, word_count_source: null, timeline_branch: 'main', canon_tier: null,
      in_universe: { start: null, end: null, label: 'Crossover, not placed in either series', precision: 'relative', confidence: 'inferred',
        note: 'The sources checked give no in-universe placement; as a crossover it is kept apart from both series\' stories.', order_index: 1, relative_to: null },
      release: { date: '2012-03-06', end_date: null, year: 2012, note: 'Wikipedia: released = PlayStation 3, Xbox 360: NA March 6, 2012; JP March 8, 2012; EU March 9, 2012' },
      status: 'released', groupings: {}, platform_or_network: null, source_keys: {}, source_urls: [SFXT_WIKI], notes: '',
    }],
    links: [], credits: [], constituents: [], also_labels: [],
  });
  await save(tfile, sf);
}

// 2. Links.
for (const l of LINKS) {
  const file = `data/${l.universe}/titles.json`;
  const titles: any[] = await load(file);
  const t = titles.find((x) => x.id === l.from);
  if (!t) throw new Error(`${l.universe}/${l.from} not found`);
  if (t.links.some((x: any) => x.to === l.to)) continue;
  t.links.push({ to: l.to, kind: l.kind, note: l.note });
  await save(file, titles);
  console.log(`linked ${l.from} → ${l.to} (${l.kind})`);
}

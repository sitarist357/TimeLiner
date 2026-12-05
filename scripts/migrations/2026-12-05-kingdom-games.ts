// Usage: tsx scripts/migrations/2026-12-05-kingdom-games.ts
// D-102 / D-103 (answered 2026-12-05):
//  1. Netflix's universe `kingdom` is shown as "Kingdom (Netflix)", so it is not confused with the manga universe
//     `kingdom-manga` ("Kingdom (Yasuhisa Hara)").
//  2. The three Kingdom (manga) video games, in their own continuity: the sources give no story placement, so each is
//     undated (relative) and ordered by release only. Facts from the Wikipedia "Video games" section (oldid 1388745216)
//     and the pages it cites (publisher names are in those pages).
// Idempotent.
import { readFile, writeFile } from 'node:fs/promises';

/* eslint-disable @typescript-eslint/no-explicit-any */
const load = async (p: string) => JSON.parse(await readFile(p, 'utf8'));
const save = (p: string, v: unknown) => writeFile(p, JSON.stringify(v, null, 2) + '\n', 'utf8');

// 1. Netflix rename
const ufile = 'data/universes.json';
const universes: any[] = await load(ufile);
const netflix = universes.find((u) => u.id === 'kingdom');
if (netflix && netflix.name !== 'Kingdom (Netflix)') { netflix.name = 'Kingdom (Netflix)'; await save(ufile, universes); }

// 2. Studios
const sfile = 'data/registry/studios.json';
const studios: any[] = await load(sfile);
const NEW_STUDIOS = [
  { id: 'bandai-namco-entertainment', label: 'Bandai Namco Entertainment', short_label: 'Bandai Namco', kind: 'studio', parent: null, group: null, active: null, note: 'Game publisher; named Namco Bandai Games until 2014 (see namco-bandai-games).' },
  { id: 'mobcast', label: 'Mobcast', short_label: null, kind: 'studio', parent: null, group: null, active: null, note: 'Japanese mobile game publisher (Mobcast Holdings).' },
];
let addedStudio = false;
for (const s of NEW_STUDIOS) if (!studios.some((x) => x.id === s.id)) { studios.push(s); addedStudio = true; }
if (addedStudio) await save(sfile, studios);

// 3. Continuity
const WIKI = 'https://en.wikipedia.org/w/index.php?title=Kingdom_(manga)&oldid=1388745216';
const cfile = 'data/kingdom-manga/continuities.json', tfile = 'data/kingdom-manga/titles.json';
const conts: any[] = await load(cfile);
if (!conts.some((c) => c.id === 'kingdom-manga-games')) {
  conts.push({
    id: 'kingdom-manga-games', universe: 'kingdom-manga', name: 'Kingdom (video games)', short_name: 'Games',
    order: Math.max(...conts.map((c) => c.order)) + 1, kind: 'shared', calendar: { kind: 'ordered-only' },
    branches: [{ id: 'main', label: 'Main', marker: 'dot', description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }],
    grouping_schemes: [], alt_orders: [],
    description: 'Games based on the manga: one for PlayStation Portable (2010) and two free-to-play mobile games (2016, 2018). The sources checked do not place them in the story, so they are listed in release order.',
    source_urls: [WIKI], notes: '',
  });
  await save(cfile, conts);
}

// 4. Titles
interface Game { id: string; title: string; ja: string; studio: string; platform: string; date: string; order: number; urls: string[]; notes: string; release: string }
const GAMES: Game[] = [
  { id: 'kingdom-ikki-tousen-no-tsurugi', title: 'Kingdom Ikki Tousen no Tsurugi', ja: 'キングダム 一騎闘千の剣', studio: 'konami-digital-entertainment', platform: 'playstation-portable', date: '2010-11-25', order: 10,
    urls: [WIKI, 'https://web.archive.org/web/20240525151313/https://www.4gamer.net/games/121/G012123/20130516049/'],
    notes: 'Wikipedia: "A PlayStation Portable beat \'em up styled video game". Publisher: 4Gamer.net\'s title box lists "コナミデジタルエンタテインメント" (Konami Digital Entertainment), 発売日 2010/11/25. A download version came to PlayStation Store on 2013-05-16 (same 4Gamer article).',
    release: 'Wikipedia: "released in Japan on November 25, 2010"; 4Gamer.net: 発売日：2010/11/25.' },
  { id: 'kingdom-seven-flags', title: 'Kingdom: Seven Flags', ja: '', studio: 'bandai-namco-entertainment', platform: 'mobile', date: '2016-10-24', order: 20,
    urls: [WIKI, 'https://web.archive.org/web/20171201043021/https://gematsu.com/2016/08/bandai-namco-announces-kingdom-seven-flags-smartphones'],
    notes: 'Wikipedia: "A free-to-play mobile game called Kingdom: Seven Flags". Publisher from the cited Gematsu article: "Bandai Namco announces Kingdom: Seven Flags for smartphones" (2016-08-24).',
    release: 'Wikipedia: "released on October 24, 2016, in Japan".' },
  { id: 'kingdom-ran', title: 'Kingdom Ran: Tenkatōitsu e no Michi', ja: 'キングダム 乱 -天下統一への道-', studio: 'mobcast', platform: 'mobile', date: '2018-02-22', order: 30,
    urls: [WIKI, 'https://web.archive.org/web/20220201040713/https://app.famitsu.com/20180201_1229583/'],
    notes: 'Wikipedia: "A free-to-play mobile game called Kingdom Ran: Tenkatōitsu e no Michi (lit. Kingdom War: Road to Unification)". Publisher from the cited Famitsu App article: "モブキャストの新作アプリ『キングダム 乱 -天下統一への道-』" (Mobcast\'s new app).',
    release: 'Wikipedia: "was released on February 22, 2018".' },
];
const titles: any[] = await load(tfile);
let added = 0;
for (const g of GAMES) {
  if (titles.some((t) => t.id === g.id)) continue;
  titles.push({
    id: g.id, title: g.title, sort_title: null, type: 'video-game', universe: 'kingdom-manga', continuity: 'kingdom-manga-games',
    studio_brand: g.studio, label: null, also_labels: [], platform_or_network: g.platform, canon_tier: 'core',
    characters: [], franchises: [], status: 'released',
    external_ids: { enwiki: null, wikidata: null, tmdb: null, imdb: null },
    source_urls: g.urls, notes: g.ja ? `Japanese title: ${g.ja}. ${g.notes}` : g.notes,
    units: [{
      id: g.id, label: 'Game', season: null, episode_range: null, episode_count: null, runtime_min: null, pages: null, word_count: null, word_count_source: null,
      timeline_branch: 'main', canon_tier: null,
      in_universe: { start: null, end: null, label: 'Warring States period (no year stated)', precision: 'relative', confidence: 'inferred',
        note: 'The sources checked give no story placement; the game is based on the manga, set in the Warring States period. Ordered by release.', order_index: g.order, relative_to: null },
      release: { date: g.date, end_date: null, year: Number(g.date.slice(0, 4)), note: g.release },
      status: 'released', groupings: {}, platform_or_network: null,
      platform_releases: [{ platform: g.platform, date: g.date, region: 'JP', source_url: g.urls[1] ?? WIKI }],
      source_keys: {}, source_urls: g.urls, notes: '',
    }],
    links: [{ to: 'kingdom-hara-manga', kind: 'adapts', note: '' }],
    credits: [], constituents: [],
  });
  added++;
}
for (const t of titles) if (t.continuity === 'kingdom-manga-games' && !t.constituents) { t.constituents = []; added++; } // first run lacked it
if (added) await save(tfile, titles);
console.log(`Netflix universe: ${netflix?.name}; studios added: ${addedStudio}; games added: ${added}`);

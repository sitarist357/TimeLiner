// Usage: tsx scripts/migrations/2026-12-11-season-splits.ts
// Splits the one-unit Guardians of the Galaxy (2015) and Spider-Man (2017) animated series into season units, like
// the earlier Ultimate Spider-Man / Avengers Assemble splits: ids <title>-s1…, the old unit id aliased to the new ones.
// Dates and episode counts are from the Wikipedia episode lists (series overview tables):
//  - List of Guardians of the Galaxy episodes, oldid 1382091603
//  - List of Spider-Man (2017 TV series) episodes, oldid 1387710308
// Idempotent: does nothing once the old unit is gone.
import { readFileSync, writeFileSync } from 'node:fs';

const T = 'data/marvel/titles.json';
const A = 'data/marvel/aliases.json';
const titles = JSON.parse(readFileSync(T, 'utf8'));
const aliases = JSON.parse(readFileSync(A, 'utf8'));

interface Season { label: string; date: string; end: string; eps: number; note?: string }
const SPLITS: { title: string; old: string; base: number; list: string; main: string; seasons: Season[] }[] = [
  {
    title: 'guardians-of-the-galaxy-animated', old: 'guardians-of-the-galaxy-animated-series', base: 10,
    list: 'https://en.wikipedia.org/wiki/List_of_Guardians_of_the_Galaxy_episodes',
    main: 'https://en.wikipedia.org/wiki/Guardians_of_the_Galaxy_(TV_series)',
    seasons: [
      { label: 'Season 1', date: '2015-09-05', end: '2016-12-17', eps: 26 },
      { label: 'Season 2', date: '2017-02-27', end: '2017-12-03', eps: 26, note: 'The episode list dates the first episode ("Pick up the Pieces") 2017-02-27; the series overview starts the season on 2017-03-11 and counts that run of episodes as shorts. The episode table date is used.' },
      { label: 'Season 3: Mission Breakout', date: '2018-03-18', end: '2019-06-09', eps: 26 },
    ],
  },
  {
    title: 'spider-man-2017-animated', old: 'spider-man-2017-animated-series', base: 20,
    list: 'https://en.wikipedia.org/wiki/List_of_Spider-Man_(2017_TV_series)_episodes',
    main: 'https://en.wikipedia.org/wiki/Spider-Man_(2017_TV_series)',
    seasons: [
      { label: 'Season 1', date: '2017-08-19', end: '2018-02-18', eps: 26, note: 'The six "Origins" shorts (from 2017-07-24) came before; the season starts with "Horizon High" per the series overview.' },
      { label: 'Season 2', date: '2018-06-18', end: '2019-12-01', eps: 26 },
      { label: 'Season 3: Maximum Venom', date: '2020-04-19', end: '2020-10-25', eps: 6 },
    ],
  },
];

let changed = 0;
for (const s of SPLITS) {
  const t = titles.find((x: { id: string }) => x.id === s.title);
  const i = t?.units.findIndex((u: { id: string }) => u.id === s.old) ?? -1;
  if (!t || i < 0) continue;
  const old = t.units[i];
  const ids = s.seasons.map((_, n) => `${s.title}-s${n + 1}`);
  const units = s.seasons.map((se, n) => ({
    ...old,
    id: ids[n], label: se.label, season: n + 1, episode_count: se.eps,
    in_universe: { ...old.in_universe, label: 'Story order (no calendar)', note: 'No in-universe dates in the sources; listed by release.', order_index: s.base + n },
    release: { date: se.date, end_date: se.end, year: Number(se.date.slice(0, 4)), note: se.note ?? '' },
    source_keys: { 'release-season': String(n + 1) },
    source_urls: [s.list, s.main],
  }));
  t.units.splice(i, 1, ...units);
  aliases[s.old] = ids;
  changed++;
}
if (changed) {
  writeFileSync(T, JSON.stringify(titles, null, 2) + '\n');
  writeFileSync(A, JSON.stringify(aliases, null, 2) + '\n');
}
console.log(`split ${changed} series`);

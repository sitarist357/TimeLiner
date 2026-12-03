// Lupin III: Monkey Punch's manga, the TV anime series (Part I to Part 6), the annual TV specials, the animated films and OVAs, the Fujiko Mine / Lupin the IIIrd line and the live-action films.
// Hand-written 2026-12-03 from Wikipedia (see data/sources/research/research-lupin-iii.json).
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const branch = [{ id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }];
const cont = (id: string, order: number, name: string, short_name: string, description: string, source_urls: string[], notes = ''): Continuity => ({
  id, universe: 'lupin-iii', name, short_name, order, kind: 'shared', calendar: { kind: 'ordered-only' }, branches: branch,
  grouping_schemes: [], alt_orders: [], description, source_urls, notes,
});
const L = W('Lupin_III', 1387970487);

export const UNIVERSE: Universe = {
  id: 'lupin-iii', name: 'Lupin III', short_name: 'Lupin III', order: 335, enabled: true,
  accent: { primary: '#D9232D', secondary: '#F2C94C' }, default_continuity: 'lupin-part1', data_dir: 'lupin-iii', last_verified: null,
  description: "Monkey Punch's Lupin III, the grandson of the gentleman thief Arsène Lupin: the Futabasha manga (1967), the seven TV anime series from Part I (1971) to Part 6 (2021), the annual TV specials, the animated films and OVAs, the Fujiko Mine and Lupin the IIIrd line and the live-action films. Wikipedia does not say how the series and films relate to one another, so each TV series, the Koike line, the standalone films and the live-action films are separate continuities (a judgement call, see the notes). The crossover with Detective Conan lives in the Detective Conan universe.",
  grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
  cont('lupin-manga', 1, 'Lupin III (manga, 1967–1981)', 'Manga',
    "Monkey Punch's original manga: Lupin III (Weekly Manga Action, 1967–1969, 94 chapters) and the second manga Shin Lupin III (from 1977). The source of every adaptation.",
    [L, W('Lupin_III_(manga)', 1381221465)], 'No in-universe dates; the manga is ordered by serialization.'),
  cont('lupin-part1', 2, 'Lupin the 3rd Part I (1971–72)', 'Part I',
    "The first TV anime series (green jacket), 23 episodes on YTV and NTV. Wikipedia: the first anime adaptation of the manga.",
    [W('Lupin_the_3rd_Part_I', 1388845401), L]),
  cont('lupin-part2', 3, 'Lupin the 3rd Part II (1977–80)', 'Part II',
    "The second TV series (red jacket), 155 episodes on NTV; created after Part I became popular in reruns.",
    [W('Lupin_the_3rd_Part_II', 1379469371), L]),
  cont('lupin-part3', 4, 'Lupin the 3rd Part III (1984–85)', 'Part III',
    "The third TV series, 50 episodes on YTV/NTV.", [W('Lupin_the_3rd_Part_III', 1379126727), L]),
  cont('lupin-fujiko-mine', 5, 'The Woman Called Fujiko Mine and the Lupin the IIIrd films (2012–2025)', 'Fujiko Mine / IIIrd',
    "The 2012 series The Woman Called Fujiko Mine and Takeshi Koike's follow-ups: Jigen's Gravestone (a \"continuation spin-off\" to the TV series), Goemon's Blood Spray, Fujiko's Lie, Zenigata and the Two Lupins (\"a follow-up to Fujiko's Lie and a prequel to The Immortal Bloodline\") and The Immortal Bloodline.",
    [W('Lupin_the_Third:_The_Woman_Called_Fujiko_Mine', 1380979924), L], 'Order = release order, which matches the follow-up/prequel statements.'),
  cont('lupin-part4', 6, 'Lupin the 3rd Part IV: The Italian Adventure (2015–16)', 'Part IV',
    "The fifth anime series (blue jacket), produced by Telecom Animation Film; aired in Italy before Japan. Includes the tie-in special Italian Game.",
    [W('Lupin_the_3rd_Part_IV:_The_Italian_Adventure', 1379126750), W('List_of_Lupin_III_television_specials', 1374289080)]),
  cont('lupin-part5', 7, 'Lupin the 3rd Part 5 (2018)', 'Part 5',
    "The sixth anime series, set in France, 24 episodes and an OVA on Nippon TV.", [W('Lupin_the_3rd_Part_5', 1379126634)]),
  cont('lupin-part6', 8, 'Lupin the 3rd Part 6 (2021–22)', 'Part 6',
    "The seventh anime series, 24 episodes plus Episode 0, for the 50th anniversary of the first anime.", [W('Lupin_the_3rd_Part_6', 1379126665)]),
  cont('lupin-tv-specials', 9, 'Lupin III TV specials (1989–2019)', 'TV specials',
    "The annual 90-minute TV specials on NTV (1989 to 2013) and the 2019 specials Goodbye Partner and Prison of the Past. Wikipedia: \"Each television special features its own unique story\", so each is standalone; order is by air date.",
    [W('List_of_Lupin_III_television_specials', 1374289080)], 'Order = air date. The 2016 special Italian Game is a Part IV tie-in and sits in the Part IV continuity.'),
  cont('lupin-films-standalone', 10, 'Lupin III animated films, OVAs and ONAs (standalone)', 'Films, OVAs, ONAs',
    "The animated feature films, OVAs and ONAs outside the TV series and the Koike line, from The Mystery of Mamo (1978) to the 2023 Cat's Eye crossover. Each is a standalone story; order is by release.",
    [L], 'Order = release order. The franchise article does not say how these films relate to the TV series.'),
  cont('lupin-live-action', 11, 'Lupin III live-action films', 'Live action',
    "The three live-action feature films: Strange Psychokinetic Strategy (1974), Lupin III (2014) and Daisuke Jigen (2023). Each is standalone.", [L]),
];
const studio = (id: string, label: string, kind: Studio['kind'] = 'studio'): Studio => ({ id, label, kind, short_label: null, parent: null, group: null, active: null, note: '' });
export const STUDIOS: Studio[] = [
  studio('futabasha', 'Futabasha', 'publisher'),
];
export const PLATFORMS: Platform[] = [
  { id: 'italia-1', label: 'Italia 1', kind: 'broadcast', note: '' },
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR: string[] = [];

// Five Nights at Freddy's: Scott Cawthon's games, the Blumhouse films and the Silver Eyes novel trilogy.
// Hand-written 2026-12-03 from Wikipedia (see data/sources/research/research-five-nights-at-freddys.json).
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const branch = [{ id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }];
const cont = (id: string, order: number, name: string, short_name: string, description: string, source_urls: string[], notes = ''): Continuity => ({
  id, universe: 'five-nights-at-freddys', name, short_name, order, kind: 'shared', calendar: { kind: 'ordered-only' }, branches: branch,
  grouping_schemes: [], alt_orders: [], description, source_urls, notes,
});

export const UNIVERSE: Universe = {
  id: 'five-nights-at-freddys', name: "Five Nights at Freddy's", short_name: 'FNaF', order: 318, enabled: true,
  accent: { primary: '#B3121D', secondary: '#3A2A6B' }, default_continuity: 'fnaf-games', data_dir: 'five-nights-at-freddys', last_verified: null,
  description: "Scott Cawthon's horror franchise: the eleven main games (2014-2025), the Blumhouse and Universal films (2023, 2025) and the Silver Eyes novel trilogy. Games, films and novels are separate continuities.",
  grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
  cont('fnaf-games', 1, "Five Nights at Freddy's (games)", 'Games',
    "The eleven main-series games listed on Wikipedia's franchise page and in its timeline of release years, from Five Nights at Freddy's (2014) to Secret of the Mimic (2025). No story order or in-universe years are given by the cited articles, so order is by release.",
    [W("Five_Nights_at_Freddy's", 1388837000), W("List_of_Five_Nights_at_Freddy's_media", 1386751427)], 'Order is release order (no sourced story order). Spin-offs (FNaF World, Special Delivery, Into the Pit and others) are not included.'),
  cont('fnaf-films', 2, "Five Nights at Freddy's (films)", 'Films',
    "Blumhouse/Universal live-action films. The second film is a sequel set a year and a half after the first (Wikipedia). Separate from the games' own story.",
    [W("Five_Nights_at_Freddy's_(film)", 1388753547), W("Five_Nights_at_Freddy's_2_(film)", 1383741233)]),
  cont('fnaf-novels', 3, "Five Nights at Freddy's (Silver Eyes novels)", 'Silver Eyes novels',
    "The Scholastic novel trilogy by Scott Cawthon and Kira Breed-Wisley (2015-2018). A separate continuity from the games and films; the novels are linked to the games by shared setting only, not by shared ordering.",
    [W("List_of_Five_Nights_at_Freddy's_media", 1386751427), W("Five_Nights_at_Freddy's", 1388837000)]),
];
const studio = (id: string, label: string, kind: Studio['kind'] = 'studio'): Studio => ({ id, label, kind, short_label: null, parent: null, group: null, active: null, note: '' });
export const STUDIOS: Studio[] = [
  studio('scott-cawthon', 'Scott Cawthon (ScottGames)'),
  studio('steel-wool-studios', 'Steel Wool Studios'),
];
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR: string[] = [];

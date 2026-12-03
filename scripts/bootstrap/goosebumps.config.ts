// Goosebumps: R. L. Stine's book series (one title per series), the 1995 TV series, the two films and the 2023 Disney+/Hulu series.
// Hand-written 2026-12-03 from Wikipedia (see data/sources/research/research-goosebumps.json).
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const branch = [{ id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }];
const cont = (id: string, order: number, name: string, short_name: string, description: string, source_urls: string[], notes = ''): Continuity => ({
  id, universe: 'goosebumps', name, short_name, order, kind: 'shared', calendar: { kind: 'ordered-only' }, branches: branch,
  grouping_schemes: [], alt_orders: [], description, source_urls, notes,
});

export const UNIVERSE: Universe = {
  id: 'goosebumps', name: 'Goosebumps', short_name: 'Goosebumps', order: 339, enabled: true,
  accent: { primary: '#7AC231', secondary: '#2A1B4D' }, default_continuity: 'goosebumps-books', data_dir: 'goosebumps', last_verified: null,
  description: "R. L. Stine's children's horror brand: the Goosebumps book series and its spin-off lines, the 1995 TV anthology, the Jack Black films (2015, 2018) and the 2023 Disney+/Hulu series. The books and each screen line are separate continuities linked by adaptation.",
  grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
  cont('goosebumps-books', 1, "R. L. Stine's Goosebumps books", 'Books',
    'The Goosebumps original series (62 books, 1992-97) and the spin-off lines that have a Wikipedia article or are named in the Goosebumps article: Give Yourself Goosebumps (gamebooks), Series 2000, HorrorLand, Most Wanted, SlappyWorld and House of Shivers, plus the Goosebumps Graphix comic adaptations. One title per book series; the books are standalone stories, so there is no story order.',
    [W('Goosebumps', 1388538304), W('List_of_Goosebumps_books', 1384330895)],
    'No in-universe order: each book has its own characters and setting (Wikipedia: "Each book features different child characters and settings"). Order is by the date of each series\' first book. Individual books are not listed.'),
  cont('goosebumps-1995-tv', 2, 'Goosebumps (1995 TV series)', 'TV series (1995-98)',
    'The Fox Kids live-action anthology adapting individual Goosebumps books, 4 seasons and 74 episodes (season 3 aired as Ultimate Goosebumps). Each episode is a standalone story.',
    [W('Goosebumps_(1995_TV_series)', 1387913270), W('List_of_Goosebumps_episodes', 1384669937)],
    'Anthology: order is by season (release).'),
  cont('goosebumps-films', 3, 'Goosebumps films (2015, 2018)', 'Films',
    'Sony/Columbia films in which Jack Black plays a fictionalised R. L. Stine whose book monsters come to life; Goosebumps 2: Haunted Halloween is the sequel.',
    [W('Goosebumps_(film)', 1386999626), W('Goosebumps_2:_Haunted_Halloween', 1386315477)]),
  cont('goosebumps-2023-tv', 4, 'Goosebumps (2023 TV series)', 'TV series (2023-25)',
    'Disney+/Hulu live-action horror-comedy series (season 1 in 2023, season 2 titled The Vanishing in 2025); cancelled after two seasons.',
    [W('Goosebumps_(2023_TV_series)', 1387215964)]),
];
const studio = (id: string, label: string, kind: Studio['kind'] = 'studio'): Studio => ({ id, label, kind, short_label: null, parent: null, group: null, active: null, note: '' });
export const STUDIOS: Studio[] = [
  studio('protocol-entertainment', 'Protocol Entertainment'),
];
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR: string[] = [];

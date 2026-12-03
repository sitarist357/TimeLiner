// Paddington: Michael Bond's books, four TV series, the StudioCanal films and the West End musical.
// Hand-written 2026-12-03 from Wikipedia (see data/sources/research/research-paddington.json).
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const branch = [{ id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }];
const cont = (id: string, order: number, name: string, short_name: string, description: string, source_urls: string[], notes = ''): Continuity => ({
  id, universe: 'paddington', name, short_name, order, kind: 'shared', calendar: { kind: 'ordered-only' }, branches: branch,
  grouping_schemes: [], alt_orders: [], description, source_urls, notes,
});

export const UNIVERSE: Universe = {
  id: 'paddington', name: 'Paddington', short_name: 'Paddington', order: 326, enabled: true,
  accent: { primary: '#B22222', secondary: '#1F3A5F' }, default_continuity: 'paddington-books', data_dir: 'paddington', last_verified: null,
  description: "Michael Bond's Paddington Bear: the main story collections, the 1976, 1989, 1997 and 2019 TV series, the StudioCanal film series and the West End musical. Each TV series, the film series and the musical are separate continuities.",
  grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
  cont('paddington-books', 1, "Michael Bond's Paddington books (main collections)", 'Books',
    "The fourteen main-series story collections listed by Wikipedia (A Bear Called Paddington, 1958, to Paddington's Finest Hour, 2017). Wikipedia: the stories 'all work as stand-alone stories', so the order is publication order, not a story order.",
    [W('Paddington_Bear', 1387028700), W('Michael_Bond', 1384526035)],
    'Order is publication order; no in-universe years exist.'),
  cont('paddington-films', 2, 'Paddington (StudioCanal films)', 'Films',
    "Paddington (2014), Paddington 2 (2017), Paddington in Peru (2024) and the fourth film in development. The live-action/CGI films are separate from the books and the TV series.",
    [W('Paddington_(film)', 1386966966), W('Paddington_2', 1385750177), W('Paddington_in_Peru', 1389154756), W('Paddington_(film_series)', 1379962998)]),
  cont('paddington-bbc-1976', 3, 'Paddington (1976 BBC stop-motion series)', 'BBC 1976 series',
    "FilmFair's stop-motion Paddington for BBC1: series 1 (1976) and series 2 (retitled The Adventures of Paddington, 1979-80). Its three later specials are not included because the article gives only years for them and contradicts itself on their dates.",
    [W('Paddington_(TV_series)', 1389102509)]),
  cont('paddington-hanna-barbera-1989', 4, 'Paddington Bear (1989 Hanna-Barbera series)', 'Hanna-Barbera 1989 series',
    "The 1989 Hanna-Barbera and Central Independent Television animated series, the first Paddington series by a North American company.",
    [W('Paddington_Bear_(TV_series)', 1389103093), W('Paddington_Bear', 1387028700)]),
  cont('paddington-cinar-1997', 5, 'The Adventures of Paddington Bear (1997 CINAR series)', 'CINAR 1997 series',
    "The 1997 to 2000 CINAR, Protecrea and FilmFair animated series, 39 episodes in three seasons.",
    [W('The_Adventures_of_Paddington_Bear', 1389102962)]),
  cont('paddington-nick-2019', 6, 'The Adventures of Paddington (2019 animated series)', 'Nick Jr. 2019 series',
    "The 2019 to 2025 Heyday Films and StudioCanal animated series for Nickelodeon's preschool audience, centred on a younger Paddington writing letters to Aunt Lucy.",
    [W('The_Adventures_of_Paddington_(2019_TV_series)', 1389102718), W('List_of_The_Adventures_of_Paddington_episodes', 1357040638)]),
  cont('paddington-musical', 7, 'Paddington: The Musical (West End)', 'Musical',
    "The 2025 West End musical by Tom Fletcher and Jessica Swale, based on the 1958 book and the 2014 film.",
    [W('Paddington:_The_Musical', 1389202279)]),
];
const studio = (id: string, label: string, kind: Studio['kind'] = 'studio'): Studio => ({ id, label, kind, short_label: null, parent: null, group: null, active: null, note: '' });
export const STUDIOS: Studio[] = [
  studio('collins-publishers', 'Collins (publisher of the first editions)', 'publisher'),
  studio('filmfair', 'FilmFair'),
  studio('cinar', 'CINAR Corporation'),
  studio('heyday-films', 'Heyday Films'),
  studio('studiocanal', 'StudioCanal'),
  studio('sonia-friedman-productions', 'Sonia Friedman Productions'),
];
const plat = (id: string, label: string, kind: Platform['kind']): Platform => ({ id, label, kind, note: '' });
export const PLATFORMS: Platform[] = [
  plat('teletoon', 'Teletoon (Canada)', 'broadcast'),
  plat('gulli', 'Gulli (France)', 'broadcast'),
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR: string[] = [];

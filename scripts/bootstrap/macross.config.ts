// Macross: Studio Nue / Big West sci-fi mecha franchise. Hand-written 2026-12-02 from the Wikipedia "Macross" article's
// "Series chronology" and "fictional chronology" tables plus each work's article (see data/sources/research/research-macross.json).
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const MX = W('Macross', 1384062283);
const branch = [{ id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }];
const cont = (id: string, order: number, name: string, short_name: string, description: string, source_urls: string[], notes = ''): Continuity => ({
  id, universe: 'macross', name, short_name, order, kind: 'shared', calendar: { kind: 'gregorian' }, branches: branch,
  grouping_schemes: [], alt_orders: [], description, source_urls, notes,
});

export const UNIVERSE: Universe = {
  id: 'macross', name: 'Macross', short_name: 'Macross', order: 312, enabled: true,
  accent: { primary: '#D6336C', secondary: '#1B3A6B' }, default_continuity: 'macross-main', data_dir: 'macross', last_verified: null,
  description: "Studio Nue and Big West's Macross: The Super Dimension Fortress Macross (1982) and its sequels and prequel (Zero, Plus, 7, Frontier, Delta), kept in the studio's own chronology (years from 1999 to 2067). Retellings (the 1984 film, the Frontier and Delta films, the Plus movie edition) and the non-Nue Macross II are separate continuities.",
  grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
  cont('macross-main', 1, 'Macross: Studio Nue chronology', 'Main chronology',
    'The works that "use a chronology created by the Studio Nue creators" (Wikipedia, Macross, Series chronology), ordered by the in-universe years in its "fictional chronology" table. In-universe years are stated by that table.',
    [MX, W('Super_Dimension_Fortress_Macross', 1380744475)],
    'Calendar: the table gives plain years (1999 ... 2067) and the Macross Plus and Delta articles use the same year numbering, so the calendar is gregorian-style years; no calendar of our own was invented.'),
  cont('macross-ii', 2, 'Macross II: Lovers Again (parallel world)', 'Macross II',
    'Wikipedia: made "without Studio Nue" and considered an alternate universe by the studio ("parallel" world alternate continuity), set in 2092.',
    [MX, W('Super_Dimensional_Fortress_Macross_II:_Lovers_Again', 1385373119)]),
  cont('macross-dyrl', 3, 'Macross: Do You Remember Love? (retelling)', 'Do You Remember Love?',
    'The 1984 film retells episodes 2 to 27 of the TV series ("Alternate telling of the events"; "Canon in-universe as a fictional movie"), with the 1987 OVA epilogue Flash Back 2012. Kept apart from the TV chronology because it is a different telling.',
    [MX, W('Macross:_Do_You_Remember_Love%3F', 1381941442), W('The_Super_Dimension_Fortress_Macross:_Flash_Back_2012', 1364309054)]),
  cont('macross-plus-movie', 4, 'Macross Plus: Movie Edition (alternate version)', 'Plus Movie Edition',
    'Wikipedia: "Alternative movie version of the OVA, with different editing and additional scenes."',
    [MX, W('Macross_Plus', 1388411070)]),
  cont('macross-frontier-films', 5, 'Macross Frontier: theatrical films (retelling)', 'Frontier films',
    'Wikipedia: "Theatrical movie adaptation of the 2008 TV series" and its sequel film; a retelling with changes, so kept apart from the TV series.',
    [MX, W('Macross_Frontier', 1388257140)]),
  cont('macross-delta-films', 6, 'Macross Delta: theatrical films (retelling and sequel)', 'Delta films',
    'Wikipedia: "Compilation movie of Macross Delta, with some changes" and its sequel Zettai Live!!!!!!.',
    [MX, W('Macross_Delta', 1381585643)]),
];
const studio = (id: string, label: string, kind: Studio['kind'] = 'studio'): Studio => ({ id, label, kind, short_label: null, parent: null, group: null, active: null, note: '' });
export const STUDIOS: Studio[] = [
  studio('tatsunoko-production', 'Tatsunoko Production'),
  studio('satelight', 'Satelight'),
  studio('triangle-staff', 'Triangle Staff'),
  studio('ashi-productions', 'Ashi Productions'),
  studio('hal-film-maker', 'Hal Film Maker'),
  studio('anime-international-company', 'Anime International Company'),
  studio('studio-not-stated', 'Studio not stated'),
];
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ['macross-main'];

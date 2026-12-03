// Bridgerton: Julia Quinn's Regency novels and Netflix's Bridgerton series with its Queen Charlotte prequel.
// Hand-written 2026-12-03 from Wikipedia (see data/sources/research/research-bridgerton.json).
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const branch = [{ id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }];
const cont = (id: string, order: number, name: string, short_name: string, description: string, source_urls: string[], notes = ''): Continuity => ({
  id, universe: 'bridgerton', name, short_name, order, kind: 'shared', calendar: { kind: 'gregorian' }, branches: branch,
  grouping_schemes: [], alt_orders: [], description, source_urls, notes,
});

export const UNIVERSE: Universe = {
  id: 'bridgerton', name: 'Bridgerton', short_name: 'Bridgerton', order: 327, enabled: true,
  accent: { primary: '#C8A24A', secondary: '#5B7F8C' }, default_continuity: 'bridgerton-netflix', data_dir: 'bridgerton', last_verified: null,
  description: "Julia Quinn's eight Bridgerton Regency romance novels and Shondaland's Netflix series with its Queen Charlotte prequel. The books and the Netflix series are separate continuities joined by adapts links.",
  grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
  cont('bridgerton-books', 1, "Julia Quinn's Bridgerton novels", 'Novels',
    "The eight Bridgerton novels (2000 to 2006), one per Bridgerton sibling, and the companion collection The Bridgertons: Happily Ever After. Wikipedia: 'Set between 1813 and 1827'. Order is publication order, which Wikipedia lists as the series order; story years are stated for only four of the novels.",
    [W('Bridgerton_(novel_series)', 1377616068), W('Julia_Quinn', 1380129996)],
    'Calendar: Gregorian (Regency England). Order is publication order (judgement call); the series article gives the overall span 1813-1827 and four novel articles give the opening year.'),
  cont('bridgerton-netflix', 2, 'Bridgerton (Netflix series, Queen Charlotte and tie-in)', 'Netflix series',
    "Shondaland's Netflix series Bridgerton, its prequel limited series Queen Charlotte: A Bridgerton Story, the Quinn and Rhimes tie-in novel Queen Charlotte, and the announced Violet Bridgerton prequel. Story order is used where Wikipedia states a relation (Queen Charlotte is set between seasons 2 and 3), otherwise release order.",
    [W('Bridgerton', 1389031053), W('Queen_Charlotte:_A_Bridgerton_Story', 1387245490)],
    'Calendar: Gregorian. Season 1 is stated as the 1813 season; seasons 2 and 3 are 1814 and 1815 only by inference from a footnote in the Queen Charlotte article.'),
];
const studio = (id: string, label: string, kind: Studio['kind'] = 'studio'): Studio => ({ id, label, kind, short_label: null, parent: null, group: null, active: null, note: '' });
export const STUDIOS: Studio[] = [
  studio('avon', 'Avon', 'publisher'),
  studio('cvd-productions', 'CVD Productions'),
];
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR: string[] = ['bridgerton-netflix'];

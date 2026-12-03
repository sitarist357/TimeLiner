// The Family Man: Raj & DK's Prime Video spy-thriller series and Farzi, which Wikipedia says shares continuity with it.
// Hand-written 2026-12-03 from Wikipedia (see data/sources/research/research-the-family-man.json).
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const branch = [{ id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }];
const cont = (id: string, order: number, name: string, short_name: string, description: string, source_urls: string[], notes = ''): Continuity => ({
  id, universe: 'the-family-man', name, short_name, order, kind: 'shared', calendar: { kind: 'ordered-only' }, branches: branch,
  grouping_schemes: [], alt_orders: [], description, source_urls, notes,
});

export const UNIVERSE: Universe = {
  id: 'the-family-man', name: 'The Family Man', short_name: 'The Family Man', order: 337, enabled: true,
  accent: { primary: '#1F6F5C', secondary: '#E3A21A' }, default_continuity: 'family-man-main', data_dir: 'the-family-man', last_verified: null,
  description: "Raj & DK's Hindi Prime Video series The Family Man (a middle-class family man who is secretly a National Investigation Agency spy; three seasons) and Farzi, the counterfeit-money series that Wikipedia says shares continuity with it.",
  grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
  cont('family-man-main', 1, 'The Family Man and Farzi (shared continuity)', 'Family Man & Farzi',
    'The Family Man seasons 1-3 and Farzi. Wikipedia (Farzi): "The series shares continuity with Raj & DK\'s spy series The Family Man"; Farzi has cameos from The Family Man characters (S1) and The Family Man season 3 has a Farzi crossover cameo (Vijay Sethupathi as Michael Vedanayagam). No in-universe years are given, so order is by release.',
    [W('The_Family_Man_(Indian_TV_series)', 1388079548), W('Farzi', 1388887574)],
    'Calendar: none given by the sources, so ordered-only; order is release order, with the unreleased Farzi season 2 last.'),
];
const studio = (id: string, label: string, kind: Studio['kind'] = 'studio'): Studio => ({ id, label, kind, short_label: null, parent: null, group: null, active: null, note: '' });
export const STUDIOS: Studio[] = [
  studio('d2r-films', 'D2R Films'),
];
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR: string[] = [];

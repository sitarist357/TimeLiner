// Tron: the 1982 film, its sequels, Uprising, and the tie-in games and comic; Tron 2.0 kept apart as a retconned alternate continuity.
// Hand-written 2026-12-03 from Wikipedia (see data/sources/research/research-tron.json).
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const branch = [{ id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }];
const cont = (id: string, order: number, name: string, short_name: string, description: string, source_urls: string[], notes = ''): Continuity => ({
  id, universe: 'tron', name, short_name, order, kind: 'shared', calendar: { kind: 'ordered-only' }, branches: branch,
  grouping_schemes: [], alt_orders: [], description, source_urls, notes,
});

export const UNIVERSE: Universe = {
  id: 'tron', name: 'Tron', short_name: 'Tron', order: 328, enabled: true,
  accent: { primary: '#00D8FF', secondary: '#FF6A13' }, default_continuity: 'tron-main', data_dir: 'tron', last_verified: null,
  description: "Disney's Tron franchise: the 1982 film, Tron: Legacy, Tron: Ares, the animated series Tron: Uprising and the games and comic that Wikipedia places in the story chronology. Tron 2.0 is kept as its own continuity because Tron: Legacy retconned it.",
  grouping_schemes: [],
};
const GREGORIAN = new Set(["tron-main"]); // sourced in-universe years exist here
export const CONTINUITIES: Continuity[] = ([
  cont('tron-main', 1, 'Tron (films, series and canon tie-ins)', 'Tron (main)',
    'The three films, Tron: Uprising, and the tie-ins in the "Tron story chronology" of the franchise article (Betrayal, Evolution, Identity, Catalyst). Order is that chronology. Discs of Tron is not in the chronology; it is placed right after the 1982 film as an adjacent arcade tie-in.',
    [W('Tron_(franchise)', 1383967209), W('Tron:_Ares', 1389293489), W('Tron:_Legacy', 1388645236)],
    'No in-universe years are stated except Betrayal (set in 1983). Tron: Ares is listed in the same chronology and described as set fifteen years after Legacy, so it stays in this continuity even though it moves to a new Grid (the Dillinger Grid). Calendar: none given, so ordered-only.'),
  cont('tron-2-0', 2, 'Tron 2.0 (retconned alternate continuity)', 'Tron 2.0',
    'Tron 2.0 is a sequel to the 1982 film but Wikipedia says it "is set in an alternate continuity from later entries in the franchise; its events were retconned by the plot of Tron: Legacy".',
    [W('Tron_2.0', 1379573662)]),
] as Continuity[]).map((c) => (GREGORIAN.has(c.id) ? { ...c, calendar: { kind: 'gregorian' as const } } : c));
const studio = (id: string, label: string, kind: Studio['kind'] = 'studio'): Studio => ({ id, label, kind, short_label: null, parent: null, group: null, active: null, note: '' });
export const STUDIOS: Studio[] = [
  studio('disney-interactive-studios', 'Disney Interactive Studios'),
  studio('buena-vista-interactive', 'Buena Vista Interactive'),
  studio('propaganda-games', 'Propaganda Games'),
  studio('bithell-games', 'Bithell Games'),
];
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR: string[] = [];

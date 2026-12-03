// Warhammer 40,000: major screen works, main video games and the big Black Library series (not the tabletop editions).
// Hand-written 2026-12-03 from Wikipedia (see data/sources/research/research-warhammer-40k.json).
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const branch = [{ id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }];
const cont = (id: string, order: number, name: string, short_name: string, description: string, source_urls: string[], notes = ''): Continuity => ({
  id, universe: 'warhammer-40k', name, short_name, order, kind: 'shared', calendar: { kind: 'ordered-only' }, branches: branch,
  grouping_schemes: [], alt_orders: [], description, source_urls, notes,
});

export const UNIVERSE: Universe = {
  id: 'warhammer-40k', name: 'Warhammer 40,000', short_name: 'Warhammer 40K', order: 321, enabled: true,
  accent: { primary: '#8E1B1B', secondary: '#C8A24A' }, default_continuity: 'wh40k-games', data_dir: 'warhammer-40k', last_verified: null,
  description: "Games Workshop's grimdark science-fantasy setting: the main video games (Dawn of War, Space Marine, Darktide, Rogue Trader and more), the screen works (Ultramarines, Hammer and Bolter, the Secret Level episode, the announced Amazon series) and the large Black Library series (The Horus Heresy, Gaunt's Ghosts, Eisenhorn). The tabletop editions are not titles.",
  grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
  cont('wh40k-games', 1, 'Warhammer 40,000 video games (and the Secret Level episode)', 'Video games',
    'The main licensed Warhammer 40,000 video games, plus the Secret Level episode and the announced animated series that follow Space Marine 2. The games are separate stories set in one shared setting, so there is no sourced story order: units run in release order. Wikipedia says the Secret Level episode "takes place after the events of Space Marine 2".',
    [W('Warhammer_40,000', 1389370054), W('Secret_Level', 1387497147)],
    'Calendar: none given by the sources for these works, so ordered-only. The setting has no single canon (each game and book tells its own story); grouping them by medium is a judgement call.'),
  cont('wh40k-black-library', 2, 'Black Library novel series', 'Black Library',
    "Series-level entries for the Black Library novel series with their own Wikipedia articles. The Horus Heresy is placed first because Wikipedia states it is set in the 31st millennium, 10,000 years before the main setting; Gaunt's Ghosts and Eisenhorn are set in the main setting (no year given) and follow in release order.",
    [W('The_Horus_Heresy', 1365721398), W("Gaunt's_Ghosts", 1384954254), W('Eisenhorn', 1380151346)],
    'Calendar: ordered-only. The setting uses millennia (M31, M41); only the Horus Heresy is given a millennium by the cited article, and the Imperial calendar is not given as years.'),
  cont('wh40k-screen', 3, 'Warhammer 40,000 films and animated series', 'Films and animation',
    "Ultramarines: A Warhammer 40,000 Movie (2010) and Games Workshop's Warhammer+ animated series (Hammer and Bolter, Angels of Death). They are separate stories; no story order is sourced, so units run in release order.",
    [W('Ultramarines:_A_Warhammer_40,000_Movie', 1385194457), W('Hammer_and_Bolter', 1389144621), W('Warhammer_40,000', 1389370054)]),
  cont('wh40k-amazon', 4, 'Amazon MGM live-action series (announced)', 'Amazon live-action',
    "The announced Amazon MGM Studios live-action series with Henry Cavill. Wikipedia describes it as the start of a planned franchise; nothing is released, so it is kept apart from every existing continuity.",
    [W('Warhammer_40,000', 1389370054)]),
];
const studio = (id: string, label: string, kind: Studio['kind'] = 'studio'): Studio => ({ id, label, kind, short_label: null, parent: null, group: null, active: null, note: '' });
export const STUDIOS: Studio[] = [
  studio('games-workshop', 'Games Workshop'),
  studio('black-library', 'Black Library', 'imprint'),
  studio('codex-pictures', 'Codex Pictures'),
  studio('relic-entertainment', 'Relic Entertainment'),
  studio('kuju-entertainment', 'Kuju Entertainment'),
  studio('neocore-games', 'NeocoreGames'),
  studio('proxy-studios', 'Proxy Studios'),
  studio('bulwark-studios', 'Bulwark Studios'),
  studio('black-lab-games', 'Black Lab Games'),
  studio('complex-games', 'Complex Games'),
  studio('fatshark', 'Fatshark'),
  studio('auroch-digital', 'Auroch Digital'),
  studio('owlcat-games', 'Owlcat Games'),
  studio('saber-interactive', 'Saber Interactive'),
  studio('blur-studio', 'Blur Studio'),
  studio('amazon-mgm-studios', 'Amazon MGM Studios'),
];
export const PLATFORMS: Platform[] = [
  { id: 'warhammer-plus', label: 'Warhammer+', kind: 'streaming', note: "Games Workshop's own streaming service (Wikipedia: Hammer and Bolter was released on the Warhammer+ streaming service)." },
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR: string[] = [];

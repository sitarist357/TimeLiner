// Dungeons & Dragons: screen works, major video games and the big novel series, split by campaign setting.
// Hand-written 2026-12-03 from Wikipedia (see data/sources/research/research-dungeons-and-dragons.json).
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const branch = [{ id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }];
const cont = (id: string, order: number, name: string, short_name: string, description: string, source_urls: string[], notes = '', calendar: Continuity['calendar'] = { kind: 'ordered-only' }): Continuity => ({
  id, universe: 'dungeons-and-dragons', name, short_name, order, kind: 'shared', calendar, branches: branch,
  grouping_schemes: [], alt_orders: [], description, source_urls, notes,
});

export const UNIVERSE: Universe = {
  id: 'dungeons-and-dragons', name: 'Dungeons & Dragons', short_name: 'D&D', order: 322, enabled: true,
  accent: { primary: '#B3202A', secondary: '#2D4A7A' }, default_continuity: 'dnd-forgotten-realms', data_dir: 'dungeons-and-dragons', last_verified: null,
  description: "The tabletop role-playing game's screen works (the 1983 cartoon, the 2000 film and its sequels, Honor Among Thieves), major video games (Baldur's Gate, Neverwinter Nights, Icewind Dale, Planescape: Torment and more) and the big novel series (The Legend of Drizzt, Dragonlance). Each campaign setting is its own continuity.",
  grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
  cont('dnd-forgotten-realms', 1, 'Forgotten Realms', 'Forgotten Realms',
    "Works Wikipedia places in the Forgotten Realms campaign setting: the Baldur's Gate, Icewind Dale, Neverwinter Nights and Dark Alliance games, Pool of Radiance, the Legend of Drizzt novels and the 2023 film Honor Among Thieves. These are separate stories in one setting, so there is no sourced story order beyond the two Baldur's Gate games' stated years; units run in release order.",
    [W('Forgotten_Realms', 1386058714), W("Baldur's_Gate_(video_game)", 1388610857), W("Baldur's_Gate_II:_Shadows_of_Amn", 1389191192), W('Dungeons_&_Dragons:_Honor_Among_Thieves', 1387149998)],
    'Calendar: Dale Reckoning (DR). Only Baldur\'s Gate (1368 DR) and Baldur\'s Gate II (1369 DR) have years in the cited articles; everything else is relative. The film is set in the same campaign setting but "has no connections to the previous Dungeons & Dragons films" (Wikipedia), so it is not in the 2000 film continuity.',
    { kind: 'era', before_label: 'before DR', after_label: 'DR', has_year_zero: false, label_position: 'after', pad: 0, note: 'Dale Reckoning (DR), the Forgotten Realms calendar. Years are taken from the Wikipedia articles for Baldur\'s Gate (1368 DR) and Baldur\'s Gate II (1369 DR).' }),
  cont('dnd-dragonlance', 2, 'Dragonlance (novels)', 'Dragonlance novels',
    'The Dragonlance Chronicles and Legends novel trilogies by Margaret Weis and Tracy Hickman, set on the world of Krynn. Order follows the series: Legends is "the sequel to the Dragonlance Chronicles".',
    [W('Dragonlance_Chronicles', 1380131457), W('Dragonlance_Legends', 1346903694), W('Dragonlance', 1379356809)]),
  cont('dnd-dragonlance-film', 3, 'Dragonlance: Dragons of Autumn Twilight (2008 film)', 'Dragonlance film',
    'The 2008 animated film adapting the novel Dragons of Autumn Twilight. Screen adaptations stay separate from the novels and are connected by an adapts link.',
    [W('Dragonlance:_Dragons_of_Autumn_Twilight', 1372705581)]),
  cont('dnd-greyhawk', 4, 'Greyhawk', 'Greyhawk', "Works set in the Greyhawk campaign setting; currently The Temple of Elemental Evil (2003), listed in Wikipedia's Greyhawk series.", [W('The_Temple_of_Elemental_Evil_(video_game)', 1386325097)]),
  cont('dnd-planescape', 5, 'Planescape', 'Planescape', 'Works set in the Planescape campaign setting; currently Planescape: Torment (1999).', [W('Planescape:_Torment', 1384342232)]),
  cont('dnd-cartoon-1983', 6, 'Dungeons & Dragons (1983 animated series)', '1983 cartoon', 'The CBS animated series (1983–85). Its main characters make live-action cameos in Honor Among Thieves, which is recorded as a link.', [W('Dungeons_&_Dragons_(TV_series)', 1387206324)]),
  cont('dnd-films-2000-2012', 7, 'Dungeons & Dragons film series (2000–2012)', '2000-2012 films',
    "The 2000 film and its two sequels: Wrath of the Dragon God (2005, \"a stand-alone sequel\") and The Book of Vile Darkness (2012, \"the third installment\"). Wikipedia says the 2023 Honor Among Thieves has no connections to these.",
    [W('Dungeons_&_Dragons_(2000_film)', 1384295901), W('Dungeons_&_Dragons:_Wrath_of_the_Dragon_God', 1384539297), W('Dungeons_&_Dragons_3:_The_Book_of_Vile_Darkness', 1370994046)]),
];
const studio = (id: string, label: string, kind: Studio['kind'] = 'studio'): Studio => ({ id, label, kind, short_label: null, parent: null, group: null, active: null, note: '' });
export const STUDIOS: Studio[] = [
  studio('marvel-productions', 'Marvel Productions'),
  studio('new-line-cinema', 'New Line Cinema'),
  studio('studio-not-stated', 'Studio not stated'),
  studio('paramount-pictures', 'Paramount Pictures'),
  studio('hasbro', 'Hasbro'),
  studio('toonz-animation', 'Toonz Animation'),
  studio('bioware', 'BioWare'),
  studio('black-isle-studios', 'Black Isle Studios'),
  studio('obsidian-entertainment', 'Obsidian Entertainment'),
  studio('snowblind-studios', 'Snowblind Studios'),
  studio('larian-studios', 'Larian Studios'),
  studio('tuque-games', 'Tuque Games'),
  studio('troika-games', 'Troika Games'),
  studio('strategic-simulations', 'Strategic Simulations'),
  studio('tsr', 'TSR, Inc.', 'publisher'),
  studio('r-a-salvatore', 'R. A. Salvatore', 'other'),
];
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR: string[] = [];

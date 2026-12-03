// Castlevania: Konami's games (original chronology and the Lords of Shadow reboot) and the Netflix animated series.
// Hand-written 2026-12-03 from Wikipedia (see data/sources/research/research-castlevania.json).
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const branch = [{ id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }];
const cont = (id: string, order: number, name: string, short_name: string, description: string, source_urls: string[], calendar: Continuity['calendar'], notes = ''): Continuity => ({
  id, universe: 'castlevania', name, short_name, order, kind: 'shared', calendar, branches: branch,
  grouping_schemes: [], alt_orders: [], description, source_urls, notes,
});

export const UNIVERSE: Universe = {
  id: 'castlevania', name: 'Castlevania', short_name: 'Castlevania', order: 317, enabled: true,
  accent: { primary: '#7A1020', secondary: '#C9A227' }, default_continuity: 'castlevania-original', data_dir: 'castlevania', last_verified: null,
  description: "Konami's Castlevania: the original game chronology (Konami's own timeline of the Belmont clan against Dracula, 1094 to 2036), the separate Lords of Shadow reboot trilogy, and Netflix's animated Castlevania (2017-21) and Nocturne (2023-). Each is its own continuity.",
  grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
  cont('castlevania-original', 1, 'Castlevania (original game chronology)', 'Original games',
    "The original Konami chronology. Story order follows the years on Wikipedia's Castlevania chronology template, which cites Konami's 2007 Japanese timeline page and the 2006 poster 'Castlevania The Timeline'. Four games (Legends, Circle of the Moon, the 1999 Nintendo 64 game and Legacy of Darkness) are marked there as retconned out of the official chronology; they stay here as adjacent entries with disputed years.",
    [W('Template:Castlevania_chronology', 1383841092), W('Castlevania', 1388657878)], { kind: 'gregorian' },
    'Games with no year in the chronology (Vampire Killer, Haunted Castle, Castlevania Chronicles, Dracula X, The Dracula X Chronicles, The Adventure ReBirth) are placed straight after the game they remake or re-imagine; that placement is a judgement call, not a sourced year.'),
  cont('castlevania-lords-of-shadow', 2, 'Castlevania: Lords of Shadow (reboot)', 'Lords of Shadow',
    "MercurySteam's reboot trilogy. Wikipedia: Lords of Shadow \"is a reboot of the franchise\"; its own chronology on the Castlevania chronology template is separate from the original series.",
    [W('Castlevania:_Lords_of_Shadow', 1386309889), W('Template:Castlevania_chronology', 1383841092)], { kind: 'gregorian' }),
  cont('castlevania-netflix', 3, 'Castlevania (Netflix animated series)', 'Netflix series',
    "Netflix's adult animated Castlevania (2017-21), adapting Castlevania III: Dracula's Curse, and its sequel Castlevania: Nocturne (2023-), set 300 years later. Wikipedia describes them as an animated series 'based on' the games, so they are not part of the game chronology.",
    [W('Castlevania_(TV_series)', 1387197651), W('Castlevania:_Nocturne', 1387197658)], { kind: 'gregorian' },
    'Order: the original series, then Nocturne (a sequel set about 300 years later).'),
];
const studio = (id: string, label: string, kind: Studio['kind'] = 'studio'): Studio => ({ id, label, kind, short_label: null, parent: null, group: null, active: null, note: '' });
export const STUDIOS: Studio[] = [
  studio('konami-computer-entertainment-tokyo', 'Konami Computer Entertainment Tokyo'),
  studio('konami-computer-entertainment-kobe', 'Konami Computer Entertainment Kobe'),
  studio('konami-computer-entertainment-nagoya', 'Konami Computer Entertainment Nagoya'),
  studio('evil-empire', 'Evil Empire'),
];
const platform = (id: string, label: string): Platform => ({ id, label, kind: 'game-platform', note: '' });
export const PLATFORMS: Platform[] = [
  platform('x68000', 'Sharp X68000'),
  platform('pc-engine-super-cd-rom2', 'PC Engine Super CD-ROM2'),
  platform('wiiware', 'WiiWare'),
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR: string[] = [];

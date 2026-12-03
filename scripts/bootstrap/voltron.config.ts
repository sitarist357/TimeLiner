// Voltron: English-dubbed Toei anime re-edits by World Events Productions (1984) and the later American reboots/sequels.
// Hand-written 2026-12-02 from Wikipedia (see data/sources/research/research-voltron.json).
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const branch = [{ id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }];
const cont = (id: string, order: number, name: string, short_name: string, description: string, source_urls: string[], notes = ''): Continuity => ({
  id, universe: 'voltron', name, short_name, order, kind: 'shared', calendar: { kind: 'ordered-only' }, branches: branch,
  grouping_schemes: [], alt_orders: [], description, source_urls, notes,
});

export const UNIVERSE: Universe = {
  id: 'voltron', name: 'Voltron', short_name: 'Voltron', order: 310, enabled: true,
  accent: { primary: '#C8102E', secondary: '#1F4E9C' }, default_continuity: 'voltron-classic', data_dir: 'voltron', last_verified: null,
  description: "World Events Productions' Voltron franchise: the 1984 English re-edits of Beast King GoLion and Armored Fleet Dairugger XV, their sequels (The Third Dimension, Voltron Force), the 2016 Netflix reboot Legendary Defender, the announced live-action film and the comics. Each reboot and publisher run is its own continuity.",
  grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
  cont('voltron-classic', 1, 'Voltron (1984 series and its sequels)', 'Classic Voltron',
    'Voltron (Lion Force and Vehicle Team, 1984–85), the 1986 special, and the sequels that Wikipedia calls sequels to it: The Third Dimension (set five years after the Lion Force series) and Voltron Force (a sequel to the 1984 series and to The Third Dimension). No in-universe years exist; order is by release, except that the sequels are placed after what they follow.',
    [W('Voltron', 1389202516), W('Voltron_(TV_series)', 1389087088), W('Voltron:_The_Third_Dimension', 1387259655), W('Voltron_Force', 1387259642)],
    'Calendar: none given by the sources, so ordered-only. The Vehicle Team ("Voltron I") and Lion Force ("Voltron III") are different regions of one universe in the Wikipedia/voltron.com description, so they are kept together (judgement call).'),
  cont('voltron-legendary-defender', 2, 'Voltron: Legendary Defender (2016)', 'Legendary Defender',
    'Netflix/DreamWorks reboot. Wikipedia: "is a reboot of the Voltron story." Its Lion Forge comics are tie-ins.',
    [W('Voltron:_Legendary_Defender', 1387259648)]),
  cont('voltron-live-action', 3, 'Voltron (live-action film)', 'Live-action film',
    'Amazon MGM live-action film; Wikipedia: "reimagining the franchise in live-action" with a new generation of pilots.',
    [W('Voltron_(film)', 1389229977)]),
  cont('voltron-comics-modern', 4, 'Voltron comics: Modern Comics (1985)', 'Modern Comics (1985)',
    'Three-issue Charlton/Modern Comics limited series based on the Lion Voltron show.', [W('Voltron_(comics)', 1370794251)]),
  cont('voltron-comics-devils-due', 5, "Voltron comics: Devil's Due (2002-2008)", "Devil's Due comics",
    "Devil's Due Publishing's Voltron comics (Image/Devil's Due), their own run.", [W('Voltron_(comics)', 1370794251), W('Voltron', 1389202516)]),
  cont('voltron-comics-dynamite', 6, 'Voltron comics: Dynamite (2011-2016)', 'Dynamite comics',
    "Dynamite Entertainment's Voltron comics.", [W('Voltron_(comics)', 1370794251), W('Voltron', 1389202516)]),
];
const studio = (id: string, label: string, kind: Studio['kind'] = 'studio'): Studio => ({ id, label, kind, short_label: null, parent: null, group: null, active: null, note: '' });
export const STUDIOS: Studio[] = [
  studio('world-events-productions', 'World Events Productions'),
  studio('toei-animation', 'Toei Animation'),
  studio('netter-digital', 'Netter Digital Entertainment'),
  studio('dreamworks-animation-television', 'DreamWorks Animation Television'),
  studio('amazon-mgm-studios', 'Amazon MGM Studios'),
  studio('modern-comics', 'Modern Comics (Charlton Comics)', 'publisher'),
  studio('devils-due-publishing', "Devil's Due Publishing", 'publisher'),
  studio('dynamite-entertainment', 'Dynamite Entertainment', 'publisher'),
  studio('lion-forge-comics', 'Lion Forge Comics', 'publisher'),
  studio('behaviour-interactive', 'Behaviour Interactive'),
];
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR: string[] = [];

// Robotech: Harmony Gold's 1985 re-edit of Macross, Southern Cross and Mospeada, and the works built on it.
// Hand-written 2026-12-02 from Wikipedia (see data/sources/research/research-robotech.json).
// NOTE: titles here link (kind 'adapts') to Macross titles, so run the macross bootstrap before this one.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const RT = W('Robotech', 1387497928);
const branch = [{ id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }];
const cont = (id: string, order: number, name: string, short_name: string, description: string, source_urls: string[], calendar: Continuity['calendar'], notes = ''): Continuity => ({
  id, universe: 'robotech', name, short_name, order, kind: 'shared', calendar, branches: branch,
  grouping_schemes: [], alt_orders: [], description, source_urls, notes,
});

export const UNIVERSE: Universe = {
  id: 'robotech', name: 'Robotech', short_name: 'Robotech', order: 311, enabled: true,
  accent: { primary: '#E8B923', secondary: '#1D3B63' }, default_continuity: 'robotech-main', data_dir: 'robotech', last_verified: null,
  description: "Harmony Gold's Robotech: the 85-episode 1985 series built from Macross, Southern Cross and Mospeada, its films, games and comics. The Del Rey novels and the 2017 Titan reboot are separate continuities. Robotech adapts Macross material; those relations are links, never shared ordering.",
  grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
  cont('robotech-main', 1, 'Robotech (Harmony Gold chronology)', 'Main chronology',
    'The chronology "according to Harmony Gold" (Wikipedia, Robotech, Fictional chronology): The Macross Saga 1999-2014, The Sentinels 2022, The Movie 2027, The Masters 2029-2030, The New Generation 2031-2044, The Shadow Chronicles 2044-. The Sentinels and The Movie are marked there as secondary continuity ("their events exist in the continuity of Robotech, but don\'t count when conflicts arise").',
    [RT, W('Robotech_(TV_series)', 1387869461)], { kind: 'gregorian' },
    'Years are the plain years of Harmony Gold\'s table; no calendar of our own.'),
  cont('robotech-novels', 2, 'Robotech novels (Del Rey, Jack McKinney)', 'Del Rey novels',
    'The Jack McKinney novels use a chronology that "slightly contradicts the cartoon itself" (Second Robotech War 17 years after the first, not 15) and are listed by Wikipedia among material relegated to secondary continuity, so they are kept apart from the TV chronology.',
    [RT, W('Robotech_(novels)', 1387497986)], { kind: 'ordered-only' }),
  cont('robotech-titan', 3, 'Robotech (Titan Comics reboot, 2017-2020)', 'Titan reboot',
    'Wikipedia: Titan\'s Robotech (2017) "marks the very first time the Robotech story has been rebooted, offering significant changes to events and characters"; Robotech: Remix continues that line.',
    [W('Robotech_(comics)', 1379967935)], { kind: 'ordered-only' }),
];
const studio = (id: string, label: string, kind: Studio['kind'] = 'studio'): Studio => ({ id, label, kind, short_label: null, parent: null, group: null, active: null, note: '' });
export const STUDIOS: Studio[] = [
  studio('harmony-gold-usa', 'Harmony Gold USA'),
  studio('tatsunoko-production', 'Tatsunoko Production'),
  studio('vicious-cycle-software', 'Vicious Cycle Software'),
  studio('wildstorm', 'WildStorm', 'imprint'),
  studio('titan-comics', 'Titan Comics', 'publisher'),
  studio('del-rey-books', 'Del Rey Books', 'imprint'),
  studio('studio-not-stated', 'Studio not stated'),
];
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = ['robotech-main'];

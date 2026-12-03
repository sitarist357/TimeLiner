// Tekken: Namco's fighting-game series and its screen adaptations.
// Hand-written 2026-12-03 from Wikipedia (see data/sources/research/research-tekken.json).
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const branch = [{ id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }];
const cont = (id: string, order: number, name: string, short_name: string, description: string, source_urls: string[], notes = ''): Continuity => ({
  id, universe: 'tekken', name, short_name, order, kind: 'shared', calendar: { kind: 'ordered-only' }, branches: branch,
  grouping_schemes: [], alt_orders: [], description, source_urls, notes,
});

export const UNIVERSE: Universe = {
  id: 'tekken', name: 'Tekken', short_name: 'Tekken', order: 320, enabled: true,
  accent: { primary: '#C8102E', secondary: '#F2B705' }, default_continuity: 'tekken-games', data_dir: 'tekken', last_verified: null,
  description: "Namco's King of Iron Fist fighting-game series (1994-) and its screen adaptations: the 1998 anime OVA, the 2009 live-action film and its 2014 prequel, the 2011 CGI film Blood Vengeance and Netflix's Tekken: Bloodline (2022). Games and each adaptation are separate continuities.",
  grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
  cont('tekken-games', 1, 'Tekken (games)', 'Games',
    "The numbered Tekken games and the Tag Tournament spin-offs. Wikipedia says the character ending of each canon game determines the next protagonist, so the story runs in release order; Tag Tournament (1999) is stated to be non-canon to the main storyline.",
    [W('Tekken', 1388637703), W('Tekken_Tag_Tournament', 1385487261)], 'Order is release order, which is also story order for the numbered games (Tekken 3 takes place 19 years after Tekken 2, per its article). No in-universe calendar years are given.'),
  cont('tekken-ova-1998', 2, 'Tekken: The Motion Picture (1998 anime)', '1998 anime',
    "Studio Deen's two-part OVA. Wikipedia: 'The film's story is not canon', loosely based on the first game and Tekken 2.",
    [W('Tekken:_The_Motion_Picture', 1389292606)]),
  cont('tekken-film-2009', 3, 'Tekken (2009 live-action films)', 'Live-action films',
    "Crystal Sky Pictures' live-action Tekken (2009/2010) and its prequel Tekken 2: Kazuya's Revenge (2014); the prequel is placed first in story order.",
    [W('Tekken_(2009_film)', 1381668631), W("Tekken_2:_Kazuya's_Revenge", 1351877525)], 'Story order puts the 2014 prequel before the 2009 film; release order is the reverse.'),
  cont('tekken-blood-vengeance', 4, 'Tekken: Blood Vengeance (CGI film)', 'Blood Vengeance',
    "Digital Frontier's CGI film, 'an alternative story that happens between the events of Tekken 5 and Tekken 6' (Wikipedia), and explicitly unrelated to the 2009 live-action film. Kept separate from the games.",
    [W('Tekken:_Blood_Vengeance', 1379864995)]),
  cont('tekken-bloodline', 5, 'Tekken: Bloodline (Netflix)', 'Bloodline',
    "Netflix's six-episode anime miniseries following Jin Kazama; Wikipedia says it adapts Tekken 3 faithfully. Kept separate from the games.",
    [W('Tekken:_Bloodline', 1379511821)]),
];
const studio = (id: string, label: string, kind: Studio['kind'] = 'studio'): Studio => ({ id, label, kind, short_label: null, parent: null, group: null, active: null, note: '' });
export const STUDIOS: Studio[] = [
  studio('namco', 'Namco'),
  studio('namco-bandai-games', 'Namco Bandai Games'),
  studio('bandai-namco-studios', 'Bandai Namco Studios'),
  studio('crystal-sky-pictures', 'Crystal Sky Pictures'),
  studio('studio-hibari', 'Studio Hibari'),
  studio('larx-entertainment', 'Larx Entertainment'),
];
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR: string[] = [];

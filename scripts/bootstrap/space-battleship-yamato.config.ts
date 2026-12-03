// Space Battleship Yamato: the 1974 anime series, its sequels, the Yamato 2520 spin-off, the 2010 live-action film and the Yamato 2199 remake series.
// Hand-written 2026-12-03 from Wikipedia (see data/sources/research/research-space-battleship-yamato.json).
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const branch = [{ id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }];
const cont = (id: string, order: number, name: string, short_name: string, description: string, source_urls: string[], notes = ''): Continuity => ({
  id, universe: 'space-battleship-yamato', name, short_name, order, kind: 'shared',
  calendar: { kind: 'gregorian' }, branches: branch, grouping_schemes: [], alt_orders: [], description, source_urls, notes,
});
const Y = W('Space_Battleship_Yamato', 1389353123);

export const UNIVERSE: Universe = {
  id: 'space-battleship-yamato', name: 'Space Battleship Yamato', short_name: 'Yamato', order: 334, enabled: true,
  accent: { primary: '#0B2A4A', secondary: '#D32F2F' }, default_continuity: 'yamato-original', data_dir: 'space-battleship-yamato', last_verified: null,
  description: "Space Battleship Yamato (Star Blazers in the US): Yoshinobu Nishizaki and Leiji Matsumoto's 1974 anime series and its sequels, the unfinished Yamato 2520, the 2010 live-action film, and the 2012 Yamato 2199 remake series with its sequels 2202, 2205 and 3199. Wikipedia's timeline section lists the original line and the remake line separately, so each is its own continuity; story years are in the Gregorian count the series itself uses (2199 and so on).",
  grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
  cont('yamato-original', 1, 'Yamato: original series and sequels (1974–2009)', 'Original',
    'The 1974 TV series, its 1977 film edition, Yamato II, The New Voyage, Be Forever Yamato, Yamato III, Final Yamato and Resurrection. Wikipedia\'s "Original continuity" list gives 2199–2200, 2201, 2202, 2203 and 2220. Farewell to Space Battleship Yamato (1978) is kept in its own continuity because Wikipedia calls it a "non-canonical, alternate timeline" that Yamato II retconned.',
    [Y], 'Calendar: Gregorian years as stated in the series. Yamato III has no stated year in the broadcast (see its unit note).'),
  cont('yamato-arrivederci', 2, 'Farewell to Space Battleship Yamato (alternate timeline)', 'Farewell (alt. timeline)',
    'The 1978 film Farewell to Space Battleship Yamato, whose ending kills the Yamato. Wikipedia: it "has been considered as a non-canonical, alternate timeline"; Yamato II retold the story with a different ending and "retconned the film".',
    [Y, W('Farewell_to_Space_Battleship_Yamato', 1372183294)]),
  cont('yamato-2520', 3, 'Yamato 2520 (1994–1996, unfinished)', 'Yamato 2520',
    'The unfinished OVA sequel set hundreds of years after the original; Wikipedia: "Much of the continuity established in the original series ... is ignored in this sequel." Only three of ten planned episodes were released.',
    [Y, W('Yamato_2520', 1349257176)]),
  cont('yamato-live-action', 4, 'Space Battleship Yamato (2010 live-action film)', 'Live-action (2010)',
    'The 2010 live-action film directed by Takashi Yamazaki, whose plot is based on the 1974 series. It is listed with the remakes in the franchise timeline.',
    [Y, W('Space_Battleship_Yamato_(2010_film)', 1379275262)]),
  cont('yamato-2199-remake', 5, 'Yamato 2199 remake series (2012–2026)', 'Yamato 2199 remake',
    'The remake line: Yamato 2199 (remake of the 1974 series) and its sequels 2202 (remake of the second series), 2205 (remake of The New Voyage) and Be Forever Yamato: Rebel 3199 (remake of Be Forever and Yamato III). Wikipedia\'s "Remakes" timeline lists them as 2199, 2202–2203, 2205 and 2207.',
    [Y]),
];
const studio = (id: string, label: string, kind: Studio['kind'] = 'studio'): Studio => ({ id, label, kind, short_label: null, parent: null, group: null, active: null, note: '' });
export const STUDIOS: Studio[] = [
  studio('academy-productions', 'Academy Productions'),
  studio('tokyo-doga', 'Tokyo Dōga'),
  studio('west-cape-corporation', 'West Cape Corporation'),
  studio('enagio', 'Enagio'),
  studio('robot-communications', 'Robot Communications'),
  studio('xebec', 'Xebec'),
  studio('studio-mother', 'Studio Mother'),
  studio('staple-entertainment', 'Staple Entertainment'),
];
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR: string[] = [];

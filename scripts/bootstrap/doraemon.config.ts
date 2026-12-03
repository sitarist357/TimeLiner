// Doraemon: Fujiko F. Fujio's manga (Shogakukan), its three TV anime series (1973, 1979, 2005) and the annual Toho feature films.
// Hand-written 2026-12-03 from Wikipedia (see data/sources/research/research-doraemon.json).
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const branch = [{ id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }];
const cont = (id: string, order: number, name: string, short_name: string, description: string, source_urls: string[], notes = ''): Continuity => ({
  id, universe: 'doraemon', name, short_name, order, kind: 'shared', calendar: { kind: 'ordered-only' }, branches: branch,
  grouping_schemes: [], alt_orders: [], description, source_urls, notes,
});

export const UNIVERSE: Universe = {
  id: 'doraemon', name: 'Doraemon', short_name: 'Doraemon', order: 332, enabled: true,
  accent: { primary: '#0096E0', secondary: '#E60012' }, default_continuity: 'doraemon-films', data_dir: 'doraemon', last_verified: null,
  description: "Fujiko F. Fujio's Doraemon: the Shogakukan manga (1969–1996), the three TV anime series (Nippon TV 1973, TV Asahi 1979–2005 and 2005–present) and the feature films released by Toho every year since 1980. Each anime series and the film series is its own continuity; no story order exists between them.",
  grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
  cont('doraemon-manga', 1, 'Doraemon (manga, 1969–1996)', 'Manga',
    'The original Fujiko F. Fujio manga, serialized in Shogakukan children\'s magazines and collected in 45 tankōbon volumes. The source of all later adaptations.',
    [W('Doraemon', 1387826464)],
    'Calendar: none. The manga is set in "20th century Tokyo" (Wikipedia); no year is given, so the story has no placed units.'),
  cont('doraemon-anime-1973', 2, 'Doraemon (1973 anime, Nippon Television)', '1973 anime',
    'The first anime adaptation, 26 episodes from Nippon TeleMovie Productions on Nippon Television, April–September 1973. Not connected to the 1979 series, which Wikipedia calls its "successor".',
    [W('Doraemon_(1973_TV_series)', 1381893288), W('Doraemon_(1979_TV_series)', 1381893447)]),
  cont('doraemon-anime-1979', 3, 'Doraemon (1979–2005 anime, TV Asahi)', '1979 anime',
    'The long-running TV Asahi series (1,787 episodes and 30 specials), sometimes called the Ōyama edition after its Doraemon voice actress. Wikipedia describes it as the successor to the 1973 series, not a continuation.',
    [W('Doraemon_(1979_TV_series)', 1381893447)],
    'The sources give no per-period release data except two runtime formats (10-minute segments for episodes 1–617, 23–24 minutes after), so the series is kept as one unit.'),
  cont('doraemon-anime-2005', 4, 'Doraemon (2005 anime, TV Asahi)', '2005 anime',
    'The ongoing TV Asahi series that replaced the 1979 series in April 2005 with a new voice cast; its own continuity.',
    [W('Doraemon_(2005_TV_series)', 1387814665)]),
  cont('doraemon-films', 5, 'Doraemon feature films (Toho, 1980–)', 'Feature films',
    'The annual Doraemon feature films (one every year since 1980, the 46th scheduled for March 2027). Each film is a standalone story; the order is by Japanese release date, not a story order. The list article does not state how the films relate to each other or to the TV series.',
    [W('List_of_Doraemon_films', 1388934070)],
    'Order = Japanese release order. The 2020 film was released in August instead of March; there was no film in 2005 (the list has no 2005 entry) and none in 2021 (the 2021 title came out in March 2022).'),
  cont('doraemon-stand-by-me', 6, 'Stand by Me Doraemon (3DCG films)', 'Stand by Me (CG)',
    'The two computer-animated "special feature films" Stand by Me Doraemon (2014) and its sequel (2020), kept apart from the annual 2D film series because the list article classes them as a separate group of special feature films.',
    [W('List_of_Doraemon_films', 1388934070), W('Stand_by_Me_Doraemon', 1386648481), W('Stand_by_Me_Doraemon_2', 1385535949)]),
];
const studio = (id: string, label: string, kind: Studio['kind'] = 'studio'): Studio => ({ id, label, kind, short_label: null, parent: null, group: null, active: null, note: '' });
export const STUDIOS: Studio[] = [
  studio('shin-ei-animation', 'Shin-Ei Animation'),
  studio('nippon-telemovie-productions', 'Nippon TeleMovie Productions'),
  studio('shirogumi', 'Shirogumi'),
  studio('robot-communications', 'Robot Communications'),
];
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR: string[] = [];

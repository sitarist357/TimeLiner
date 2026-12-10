// Blade Runner, hand-written 2026-12-10 from Wikipedia revisions (revids pinned in the source URLs; every quote was
// checked against raw wikitext from the Wikipedia API on that date). Four continuities:
//  br-film    the 1982 film, the three prequel shorts, Black Lotus, 2049, Blade Runner 2099 and Titan's comics (R-113) (Wikipedia: the shorts are
//             prequels to 2049, Black Lotus is set between Black Out 2022 and Nexus Dawn, 2099 is a sequel to the films)
//  br-novel   Philip K. Dick's novel (the film is a "loose adaptation", so it stays separate; link kind "adapts")
//  br-jeter   K. W. Jeter's three sequel novels (continue the 1982 film AND the novel; nothing says they match 2049)
//  br-games   the three licensed video games
//  (Titan's comics are in br-film: Wikipedia says Blade Runner 2019 is "set in the film universe"; user decision R-113.)
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, id: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${id}`;
const main = { id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true };
const cont = (o: { id: string; name: string; short: string; order: number; description: string; sources: string[] }): Continuity => ({
  id: o.id, universe: 'blade-runner', name: o.name, short_name: o.short, order: o.order, kind: 'shared',
  calendar: { kind: 'gregorian' }, branches: [main], grouping_schemes: [], alt_orders: [],
  description: o.description, source_urls: o.sources, notes: '',
});

export const UNIVERSE: Universe = {
  id: 'blade-runner', name: 'Blade Runner', short_name: 'Blade Runner', order: 341, enabled: true,
  accent: { primary: '#F5A623', secondary: '#0F5F6B' }, default_continuity: 'br-film', data_dir: 'blade-runner', last_verified: null,
  category: 'Science fiction',
  description: 'Philip K. Dick\'s novel Do Androids Dream of Electric Sheep?, the Blade Runner films (1982, 2049), the prequel shorts, the Black Lotus anime and Blade Runner 2099, plus the Jeter sequel novels, games and Titan comics.',
  grouping_schemes: [],
};

export const CONTINUITIES: Continuity[] = [
  cont({
    id: 'br-film', name: 'Blade Runner (films, series and comics)', short: 'Films, series & comics', order: 1,
    description: 'The 1982 film and everything Wikipedia places in its timeline: the prequel shorts Black Out 2022 and 2036: Nexus Dawn / 2048: Nowhere to Run ("prequels to the live-action film Blade Runner 2049"), Black Lotus (set in 2032, "ten years into the aftermath of Black Out 2022, but before 2036: Nexus Dawn"), Blade Runner 2049 and Blade Runner 2099 (a sequel to the films). Titan’s comics are included because Wikipedia says Blade Runner 2019 was announced as "set in the film universe" (decision R-113): Origins (2009) and Tokyo Nexus (2015) have stated years; 2019, 2029 and 2039 take the year in their titles (inferred); the Black Lotus comic is set after the anime.',
    sources: [W('Blade_Runner_(franchise)', 1390091163), W('Blade_Runner', 1390557483), W('Blade_Runner_2049', 1389253332), W('Blade_Runner:_Black_Lotus', 1386409204), W('Blade_Runner_2099', 1390345520)],
  }),
  cont({
    id: 'br-novel', name: 'Do Androids Dream of Electric Sheep? (novel)', short: 'Novel', order: 2,
    description: 'Philip K. Dick\'s 1968 novel, set in San Francisco in 1992 (2021 in later editions). The 1982 film is a loose adaptation of it, so it is its own continuity.',
    sources: [W('Do_Androids_Dream_of_Electric_Sheep%3F', 1389305299)],
  }),
  cont({
    id: 'br-jeter', name: 'K. W. Jeter sequel novels', short: 'Jeter novels', order: 3,
    description: 'Blade Runner 2: The Edge of Human, 3: Replicant Night and 4: Eye and Talon. Wikipedia calls The Edge of Human "a continuation of both the film Blade Runner and the novel"; no source says they agree with Blade Runner 2049, so they are their own continuity.',
    sources: [W('Blade_Runner_2:_The_Edge_of_Human', 1386409105), W('Blade_Runner_3:_Replicant_Night', 1389702639), W('Blade_Runner_4:_Eye_and_Talon', 1386409094)],
  }),
  cont({
    id: 'br-games', name: 'Blade Runner (video games)', short: 'Video games', order: 4,
    description: 'The three licensed games: CRL (1985), Westwood (1997, set in 2019 Los Angeles with new characters) and the VR game Revelations (2018). Wikipedia describes the 1997 game as not a direct adaptation of the film.',
    sources: [W('Blade_Runner_(1997_video_game)', 1386409288), W('Blade_Runner_(1985_video_game)', 1387353672), W('Blade_Runner_(franchise)', 1390091163)],
  }),
];

const st = (id: string, label: string, kind: Studio['kind'] = 'studio', short_label: string | null = null): Studio => ({ id, label, kind, short_label, parent: null, group: null, active: null, note: '' });
export const STUDIOS: Studio[] = [
  st('the-ladd-company', 'The Ladd Company'),
  st('alcon-entertainment', 'Alcon Entertainment'),
  st('cygamespictures', 'CygamesPictures'),
  st('crl-group', 'CRL Group', 'publisher'),
  st('westwood-studios', 'Westwood Studios'),
  st('seismic-games', 'Seismic Games'),
];
export const PLATFORMS: Platform[] = [
  { id: 'commodore-64', label: 'Commodore 64 (also ZX Spectrum, Amstrad CPC)', kind: 'game-platform', note: '' },
  { id: 'google-daydream', label: 'Google Daydream (VR)', kind: 'game-platform', note: '' },
];

const tag = (id: string, label: string, aliases: string[] = []): Tag => ({ id, label, kind: 'character', aliases });
export const TAGS: Tag[] = [
  tag('rick-deckard', 'Rick Deckard', ['Deckard']),
  tag('rachael', 'Rachael'),
  tag('roy-batty', 'Roy Batty', ['Batty']),
  tag('gaff', 'Gaff'),
  tag('officer-k', 'K', ['Officer K', 'KD6-3.7']),
  tag('niander-wallace', 'Niander Wallace', ['Wallace']),
  tag('joi', 'Joi'),
];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR: string[] = [];

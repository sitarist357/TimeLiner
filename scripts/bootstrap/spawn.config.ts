// Spawn: Todd McFarlane's Image Comics series and spin-offs, the 1997 film, the HBO animated series and the announced King Spawn reboot film, each its own continuity.
// Hand-written 2026-12-03 from Wikipedia (see data/sources/research/research-spawn.json).
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const branch = [{ id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }];
const cont = (id: string, order: number, name: string, short_name: string, description: string, source_urls: string[], notes = ''): Continuity => ({
  id, universe: 'spawn', name, short_name, order, kind: 'shared', calendar: { kind: 'ordered-only' }, branches: branch,
  grouping_schemes: [], alt_orders: [], description, source_urls, notes,
});

export const UNIVERSE: Universe = {
  id: 'spawn', name: 'Spawn', short_name: 'Spawn', order: 331, enabled: true,
  accent: { primary: '#8B0000', secondary: '#2E8B57' }, default_continuity: 'spawn-comics', data_dir: 'spawn', last_verified: null,
  description: "Todd McFarlane's Spawn: the Image Comics series (1992-) and its main spin-offs, the 1997 film, the HBO animated series, and the announced King Spawn reboot film. Comics, film and animated series are separate continuities.",
  grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
  cont('spawn-comics', 1, 'Spawn comics (Image Comics, 1992-)', 'Comics',
    "The monthly Spawn series and its Image Comics spin-offs that have an article or a sourced entry in the character article's spin-off list (Curse of the Spawn, Sam & Twitch, Hellspawn, and the 2021-22 Spawn's Universe titles King Spawn, Gunslinger Spawn and The Scorched). Order is release order: the cited articles give no story order across series (several series are set in other eras, e.g. Curse of the Spawn's first issues are about 400 years in the future).",
    [W('Spawn_(character)', 1388823375), W('Curse_of_the_Spawn', 1379945349), W('Hellspawn', 1357982452)],
    'No in-universe years are stated, so all units are relative. Only the series with an article or a dated entry in the list are included; the many one-shots and miniseries are not (see not_included in the research file).'),
  cont('spawn-film-1997', 2, 'Spawn (1997 film)', 'Spawn (1997 film)',
    'The 1997 New Line Cinema film with Michael Jai White; a separate adaptation, not part of the comics story.',
    [W('Spawn_(1997_film)', 1388750260)]),
  cont('spawn-hbo-animated', 3, "Todd McFarlane's Spawn (HBO animated series)", 'HBO series',
    "The HBO adult animated series (1997-99), a separate adaptation with its own story.",
    [W("Todd_McFarlane's_Spawn", 1388372012)]),
  cont('spawn-film-reboot', 4, 'King Spawn (announced live-action reboot)', 'King Spawn film',
    'The announced Blumhouse reboot film; Wikipedia calls it "an upcoming reboot film", so it is its own continuity. Development status is uncertain.',
    [W('Spawn_(character)', 1388823375)]),
];
export const STUDIOS: Studio[] = [];
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR: string[] = [];

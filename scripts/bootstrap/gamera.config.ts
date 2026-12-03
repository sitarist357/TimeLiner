// Gamera: the giant turtle kaiju of Daiei (Shōwa films 1965–1980), the Heisei trilogy (1995–1999), Gamera the Brave (2006) and Netflix's Gamera Rebirth (2023).
// Hand-written 2026-12-03 from Wikipedia (see data/sources/research/research-gamera.json).
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const branch = [{ id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }];
const cont = (id: string, order: number, name: string, short_name: string, description: string, source_urls: string[], notes = ''): Continuity => ({
  id, universe: 'gamera', name, short_name, order, kind: 'shared', calendar: { kind: 'ordered-only' }, branches: branch,
  grouping_schemes: [], alt_orders: [], description, source_urls, notes,
});
const G = W('Gamera', 1387700006);

export const UNIVERSE: Universe = {
  id: 'gamera', name: 'Gamera', short_name: 'Gamera', order: 333, enabled: true,
  accent: { primary: '#2E7D32', secondary: '#F57C00' }, default_continuity: 'gamera-showa', data_dir: 'gamera', last_verified: null,
  description: "Gamera, the giant flying turtle: Daiei's Shōwa-era film series (1965–1980), the 1990s Heisei trilogy, Gamera the Brave (2006) and the 2023 Netflix series Gamera Rebirth. Wikipedia describes each of the later eras as a reboot, so each is its own continuity. Godzilla is a different franchise and is not merged here.",
  grouping_schemes: [],
};
const GREGORIAN = new Set(["gamera-brave","gamera-rebirth"]); // sourced in-universe years exist here
export const CONTINUITIES: Continuity[] = ([
  cont('gamera-showa', 1, 'Gamera: Shōwa era (1965–1980)', 'Shōwa',
    'The eight Daiei-era films from Gamera, the Giant Monster (1965) to Gamera: Super Monster (1980). Wikipedia: Super Monster depicts a "potentially a different individual" and "the film itself is a new story", but it is part of the Shōwa-era filmography. No story order or in-universe years are sourced, so the order is by release.',
    [G], 'Calendar: none. Order = release order (no story order sourced).'),
  cont('gamera-heisei', 2, 'Gamera: Heisei trilogy (1995–1999)', 'Heisei',
    'The 1995 reboot film Gamera: Guardian of the Universe and its two sequels, directed by Shusuke Kaneko. Wikipedia: the Heisei period "began with the 1995 reboot film", and gives Gamera a new Atlantean origin.',
    [G], 'Calendar: none. Order = release order.'),
  cont('gamera-brave', 3, 'Gamera the Brave (2006)', 'The Brave',
    'The 2006 Kadokawa film Gamera the Brave, which the Gamera article calls the second reboot of the franchise; its opening is set in 1973 with the story proper 33 years later.',
    [G, W('Gamera_the_Brave', 1389039918)], 'Calendar: none. The film states only a 1973 prologue and "33 years later".'),
  cont('gamera-rebirth', 4, 'Gamera Rebirth (2023)', 'Rebirth',
    'The 2023 Netflix ONA series; Wikipedia: "a reboot of the Gamera franchise". Set in summer 1989 per the article text.',
    [W('Gamera_Rebirth', 1385893177)]),
] as Continuity[]).map((c) => (GREGORIAN.has(c.id) ? { ...c, calendar: { kind: 'gregorian' as const } } : c));
const studio = (id: string, label: string, kind: Studio['kind'] = 'studio'): Studio => ({ id, label, kind, short_label: null, parent: null, group: null, active: null, note: '' });
export const STUDIOS: Studio[] = [
  studio('daiei-film', 'Daiei Film'),
  studio('kadokawa-daiei-studio', 'Kadokawa Daiei Studio'),
  studio('engi', 'ENGI'),
];
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR: string[] = [];

// Riddick (The Chronicles of Riddick franchise): the films, the animated short and the two games, in one continuity.
// Hand-written 2026-12-03 from Wikipedia (see data/sources/research/research-riddick.json).
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const branch = [{ id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }];
const cont = (id: string, order: number, name: string, short_name: string, description: string, source_urls: string[], notes = ''): Continuity => ({
  id, universe: 'riddick', name, short_name, order, kind: 'shared', calendar: { kind: 'ordered-only' }, branches: branch,
  grouping_schemes: [], alt_orders: [], description, source_urls, notes,
});

export const UNIVERSE: Universe = {
  id: 'riddick', name: 'Riddick', short_name: 'Riddick', order: 329, enabled: true,
  accent: { primary: '#C9A227', secondary: '#1B2A3A' }, default_continuity: 'riddick-main', data_dir: 'riddick', last_verified: null,
  description: "The Chronicles of Riddick franchise: Pitch Black, the animated short Dark Fury, The Chronicles of Riddick, Riddick, the games Escape from Butcher Bay and Assault on Dark Athena, and the in-development Riddick: Furya.",
  grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
  cont('riddick-main', 1, 'The Chronicles of Riddick (films, short and games)', 'Riddick',
    'One continuity: the franchise article treats the films, Dark Fury and both games as one storyline (Dark Fury "acts as a bridge" between the first two films; Escape from Butcher Bay "acts as a prequel to Pitch Black"; Assault on Dark Athena "covers events between the previous game and Pitch Black"). Order is that story order; Riddick: Furya has no sourced placement and is last by release.',
    [W('The_Chronicles_of_Riddick_(franchise)', 1370738187)],
    'Not included: the non-canon Syfy special Into Pitch Black, the motion comics, the novelizations and the mobile game Riddick: The Merc Files (no articles of their own). No in-universe years are stated in the cited articles (the franchise is set in the 28th century); all units are relative. Calendar: none, so ordered-only.'),
];
const studio = (id: string, label: string, kind: Studio['kind'] = 'studio'): Studio => ({ id, label, kind, short_label: null, parent: null, group: null, active: null, note: '' });
export const STUDIOS: Studio[] = [
  studio('starbreeze-studios', 'Starbreeze Studios'),
  studio('universal-cartoon-studios', 'Universal Cartoon Studios'),
];
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR: string[] = [];

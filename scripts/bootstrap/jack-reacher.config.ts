// Jack Reacher: Lee Child's (and Andrew Child's) novels, the two Tom Cruise films, and the Prime Video series with its spin-off.
// Hand-written 2026-12-03 from Wikipedia (see data/sources/research/research-jack-reacher.json).
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const branch = [{ id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }];
const cont = (id: string, order: number, name: string, short_name: string, description: string, source_urls: string[], notes = '', calendar: Continuity['calendar'] = { kind: 'ordered-only' }): Continuity => ({
  id, universe: 'jack-reacher', name, short_name, order, kind: 'shared', calendar, branches: branch,
  grouping_schemes: [], alt_orders: [], description, source_urls, notes,
});

export const UNIVERSE: Universe = {
  id: 'jack-reacher', name: 'Jack Reacher', short_name: 'Reacher', order: 324, enabled: true,
  accent: { primary: '#2F3E46', secondary: '#B5651D' }, default_continuity: 'reacher-books', data_dir: 'jack-reacher', last_verified: null,
  description: "Lee Child's (later Lee and Andrew Child's) Jack Reacher thrillers in story order, the two Tom Cruise films, and Amazon's Reacher series with its Neagley spin-off. Books and screen adaptations are separate continuities joined by adapts links.",
  grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
  cont('reacher-books', 1, 'Jack Reacher (novels and short story)', 'Novels',
    "Lee Child's Jack Reacher novels (from 2020 co-written with his brother Andrew Child) plus the one short story with its own Wikipedia article. Order follows the in-story chronology list in the Wikipedia article on the novel series, which differs from publication order (Killing Floor, the first novel, is fifth in story order).",
    [W('Jack_Reacher_(novel_series)', 1388880127), W('Jack_Reacher', 1387756944)],
    'Calendar: Gregorian. Only the first few entries have a story year in the Wikipedia list; the rest are ordered without years.', { kind: 'gregorian' }),
  cont('reacher-films', 2, 'Jack Reacher (Tom Cruise films)', 'Cruise films',
    "Jack Reacher (2012) and Jack Reacher: Never Go Back (2016) with Tom Cruise. Wikipedia describes the later Prime Video series as a reboot after these films, so it is a separate continuity.",
    [W('Jack_Reacher_(film)', 1387843810), W('Jack_Reacher:_Never_Go_Back', 1384223320)]),
  cont('reacher-prime-video', 3, 'Reacher (Prime Video)', 'Prime Video',
    "Amazon's Reacher series starring Alan Ritchson, and the spin-off Neagley. Season units run in release order; each season adapts one novel, but the show does not follow the novels' story order.",
    [W('Reacher_(TV_series)', 1389231933), W('Neagley', 1389271666)],
    'No in-universe years are stated by the sources, so order is release order.'),
];
const studio = (id: string, label: string, kind: Studio['kind'] = 'studio'): Studio => ({ id, label, kind, short_label: null, parent: null, group: null, active: null, note: '' });
export const STUDIOS: Studio[] = [
  studio('bantam-press', 'Bantam Press', 'publisher'),
  studio('blackjack-films', 'Blackjack Films'),
  studio('nicholas-wootton-productions', 'Nicholas Wootton Productions'),
  studio('tc-productions', 'TC Productions'),
];
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR: string[] = [];

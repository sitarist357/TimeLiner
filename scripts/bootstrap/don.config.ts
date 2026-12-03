// Don: the 1978 Amitabh Bachchan film and the Farhan Akhtar remake line (2006, 2011, announced Don 3).
// Hand-written 2026-12-03 from Wikipedia (see data/sources/research/research-don.json).
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const branch = [{ id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }];
const cont = (id: string, order: number, name: string, short_name: string, description: string, source_urls: string[], notes = ''): Continuity => ({
  id, universe: 'don', name, short_name, order, kind: 'shared', calendar: { kind: 'ordered-only' }, branches: branch,
  grouping_schemes: [], alt_orders: [], description, source_urls, notes,
});

export const UNIVERSE: Universe = {
  id: 'don', name: 'Don', short_name: 'Don', order: 336, enabled: true,
  accent: { primary: '#B3202A', secondary: '#1B1B1F' }, default_continuity: 'don-remake-line', data_dir: 'don', last_verified: null,
  description: "The Indian underworld-boss franchise: Chandra Barot's 1978 film Don (Amitabh Bachchan) and the remake line created by Farhan Akhtar (Don 2006, Don 2 2011 and the announced Don 3). The 1978 film and the remake line are separate continuities linked as a remake.",
  grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
  cont('don-1978', 1, 'Don (1978 film)', 'Don (1978)',
    'The original 1978 Hindi film by Chandra Barot, written by Salim-Javed, starring Amitabh Bachchan in a dual role. Wikipedia: "The film spawned the Don franchise"; the Telugu, Tamil and Malayalam remakes (Yugandhar, Billa, Shobhraj) are outside this dataset.',
    [W('Don_(1978_film)', 1389125909), W('Don_(franchise)', 1382295530)],
    'No in-universe date is given by the sources, so ordered-only (single film).'),
  cont('don-remake-line', 2, 'Don (Farhan Akhtar remake line)', 'Remake line (2006-)',
    "Farhan Akhtar's 2006 remake Don: The Chase Begins Again, its sequel Don 2: The King Is Back (2011, \"set five years after the events of the first film\") and the announced Don 3. Wikipedia: \"In 2006, the franchise was rebooted\"; the remake series has its own story and does not share ordering with the 1978 film.",
    [W('Don_(franchise)', 1382295530), W('Don_(2006_Hindi_film)', 1388000350), W('Don_2', 1387284944)],
    'Order is by release, which also matches the stated story order (Don 2 is set five years after Don). Wikipedia describes Don 3 as both "a second sequel" (lead) and "a reboot" (Don 3 section); it is kept in this line as the third entry, see the research file questions.'),
];
const studio = (id: string, label: string, kind: Studio['kind'] = 'studio'): Studio => ({ id, label, kind, short_label: null, parent: null, group: null, active: null, note: '' });
export const STUDIOS: Studio[] = [
  studio('nariman-films', 'Nariman Films'),
];
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR: string[] = [];

// ThunderCats, hand-written 2026-12-02 from Wikipedia revisions (see data/sources/research/research-thundercats.json).
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, id: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${id}`;
const main = { id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true };
const cont = (o: { id: string; name: string; short: string; order: number; description: string; sources: string[]; notes?: string }): Continuity => ({
  id: o.id, universe: 'thundercats', name: o.name, short_name: o.short, order: o.order, kind: 'shared',
  calendar: { kind: 'ordered-only' }, branches: [main], grouping_schemes: [], alt_orders: [],
  description: o.description, source_urls: o.sources, notes: o.notes ?? '',
});

export const UNIVERSE: Universe = {
  id: 'thundercats', name: 'ThunderCats', short_name: 'ThunderCats', order: 316, enabled: true,
  accent: { primary: '#C8362B', secondary: '#F0B323' }, default_continuity: 'tc-1985', data_dir: 'thundercats', last_verified: null,
  description: 'The cat-like heroes of Third Earth: the 1985 Rankin/Bass series, the 2011 and 2020 reboots, and the main comics (Star Comics and Marvel UK, WildStorm, Dynamite). Each reboot and each publisher run is its own continuity.', grouping_schemes: [],
};

export const CONTINUITIES: Continuity[] = [
  cont({ id: 'tc-1985', name: 'ThunderCats (1985 series)', short: '1985 series', order: 1, description: 'Rankin/Bass series, 1985–89, including the five-part "ThunderCats Ho!" special listed in its episode overview.', sources: [W('ThunderCats_(1985_TV_series)', 1387256656), W('List_of_ThunderCats_(1985_TV_series)_episodes', 1364482578)] }),
  cont({ id: 'tc-2011', name: 'ThunderCats (2011 series)', short: '2011 series', order: 2, description: 'Warner Bros. Animation series for Cartoon Network (Wikipedia category: American animated television series reboots).', sources: [W('ThunderCats_(2011_TV_series)', 1387256661)] }),
  cont({ id: 'tc-roar', name: 'ThunderCats Roar (2020)', short: 'ThunderCats Roar', order: 3, description: 'Warner Bros. Animation comedy series for Cartoon Network (Wikipedia category: American animated television series reboots).', sources: [W('ThunderCats_Roar', 1387256667)] }),
  cont({ id: 'tc-star-marvel-uk-comics', name: 'Star Comics and Marvel UK comics (1985–1991)', short: 'Star / Marvel UK', order: 4, description: 'Comic books based on the animated series: Star Comics (Marvel) from 1985 for 24 issues, and Marvel UK from 1987 for 129 issues. Wikipedia: "based on the original television series".', sources: [W('ThunderCats_(comics)', 1359984245), W('ThunderCats', 1388427795)] }),
  cont({ id: 'tc-wildstorm-comics', name: 'WildStorm comics (2002–2005, non-canon)', short: 'WildStorm', order: 5, description: 'Five miniseries published by DC Comics through WildStorm. Wikipedia (ThunderCats): "five non-canon miniseries and several one shots".', sources: [W('ThunderCats_(comics)', 1359984245), W('ThunderCats', 1388427795)] }),
  cont({ id: 'tc-dynamite-comics', name: 'Dynamite comics (2024)', short: 'Dynamite', order: 6, description: 'New ThunderCats line from Dynamite Entertainment announced in October 2023 by Wikipedia (series by Declan Shalvey).', sources: [W('ThunderCats_(comics)', 1359984245), W('ThunderCats', 1388427795)] }),
];

export const STUDIOS: Studio[] = ([
  ['rankin-bass-animated-entertainment', 'Rankin/Bass Animated Entertainment'],
] as [string, string][]).map(([id, label]) => ({ id, label, kind: 'studio' as const, short_label: null, parent: null, group: null, active: null, note: '' }));
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR: string[] = [];

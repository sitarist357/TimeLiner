// Kingdom (Yasuhisa Hara), hand-written 2026-12-05 from Wikipedia revisions and the Kingdom Wiki (Fandom) story
// timeline and arc pages (see data/sources/research/research-kingdom-manga.json). Not Netflix's Korean series
// "Kingdom", which is its own universe (id "kingdom").
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, id: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${id}`;
const F = (t: string, id: number) => `https://kingdom.fandom.com/wiki/${t}?oldid=${id}`;
const main = { id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true };
const cont = (o: { id: string; name: string; short: string; order: number; description: string; sources: string[]; notes?: string }): Continuity => ({
  id: o.id, universe: 'kingdom-manga', name: o.name, short_name: o.short, order: o.order, kind: 'shared',
  // the story is set in real history (the Warring States period), so years are Gregorian, BC as negative years
  calendar: { kind: 'gregorian' }, branches: [main], grouping_schemes: [], alt_orders: [],
  description: o.description, source_urls: o.sources, notes: o.notes ?? '',
});
const MANGA = W('Kingdom_(manga)', 1388745216);
const TIMELINE = F('Story_Timeline', 146982);

export const UNIVERSE: Universe = {
  id: 'kingdom-manga', name: 'Kingdom (Yasuhisa Hara)', short_name: 'Kingdom', order: 340, enabled: true, category: 'Anime & tokusatsu',
  accent: { primary: '#8E1B1B', secondary: '#C9A227' }, default_continuity: 'kingdom-manga-main', data_dir: 'kingdom-manga', last_verified: null,
  description: "Yasuhisa Hara's manga about the war orphan Xin and King Ying Zheng of Qin in China's Warring States period, from 245 BC, with its six-season anime and five live-action films.",
  grouping_schemes: [],
};

export const CONTINUITIES: Continuity[] = [
  cont({ id: 'kingdom-manga-main', name: 'Kingdom (manga)', short: 'Manga', order: 1,
    description: 'Yasuhisa Hara\'s manga in Weekly Young Jump since 2006. Gregorian years, BC. Wikipedia: "a fictional adaptation of the Chinese history period known as the Warring States period, which ended in 221 BC". Kingdom Wiki, Story Timeline: chapter 1 falls in 245 B.C.; "The current year is 229 B.C."',
    sources: [MANGA, TIMELINE] }),
  cont({ id: 'kingdom-manga-anime', name: 'Kingdom (anime)', short: 'Anime', order: 2,
    description: 'The NHK anime (Pierrot, then Studio Signpost), six seasons from 2012. It adapts the manga in order, though the Kingdom Wiki (Story Arcs) notes that "the Season 1 and Season 2 have reordered the contents of the relevant arcs". Gregorian years, BC.',
    sources: [W('List_of_Kingdom_(Japanese_TV_series)_episodes', 1388810710), F('Story_Arcs', 147281), TIMELINE] }),
  cont({ id: 'kingdom-manga-films', name: 'Kingdom (live-action films)', short: 'Films', order: 3,
    description: 'Shinsuke Sato\'s five live-action films (2019–2026), each a sequel to the one before ("Kingdom 2: Far and Away is the sequel to Kingdom (2019)"). Gregorian years, BC.',
    sources: [W('Kingdom_(2019_film)', 1386176271), W('Kingdom_2:_Far_and_Away', 1386176099), W('Kingdom_3:_The_Flame_of_Destiny', 1386176140),
      W('Kingdom_4:_Return_of_the_Great_General', 1386176182), W('Kingdom_5:_The_Clash_of_Souls', 1386176213)] }),
];

export const STUDIOS: Studio[] = ([
  ['yasuhisa-hara', 'Yasuhisa Hara'],
  ['studio-signpost', 'Studio Signpost'],
] as [string, string][]).map(([id, label]) => ({ id, label, kind: 'studio' as const, short_label: null, parent: null, group: null, active: null, note: '' }));
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR: string[] = [];

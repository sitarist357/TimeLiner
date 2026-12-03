// His Dark Materials: Philip Pullman's trilogy, The Book of Dust and companion books, the 2007 film, the BBC/HBO series and the National Theatre play.
// Hand-written 2026-12-03 from Wikipedia (see data/sources/research/research-his-dark-materials.json).
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const branch = [{ id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }];
const cont = (id: string, order: number, name: string, short_name: string, description: string, source_urls: string[], notes = ''): Continuity => ({
  id, universe: 'his-dark-materials', name, short_name, order, kind: 'shared', calendar: { kind: 'ordered-only' }, branches: branch,
  grouping_schemes: [], alt_orders: [], description, source_urls, notes,
});

export const UNIVERSE: Universe = {
  id: 'his-dark-materials', name: 'His Dark Materials', short_name: 'His Dark Materials', order: 325, enabled: true,
  accent: { primary: '#1F2A44', secondary: '#C8A24A' }, default_continuity: 'hdm-books', data_dir: 'his-dark-materials', last_verified: null,
  description: "Philip Pullman's His Dark Materials trilogy, The Book of Dust and the companion novellas in story order, plus the 2007 film, the BBC/HBO series and the National Theatre play as separate adaptation continuities.",
  grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
  cont('hdm-books', 1, "Pullman's novels (His Dark Materials and The Book of Dust)", 'Books',
    "Philip Pullman's novels and novellas in the Northern Lights universe, in story order as the Wikipedia articles describe it: the prequel novella, La Belle Sauvage (twelve years before Northern Lights), the trilogy, then the post-trilogy works (Lyra's Oxford, Serpentine, The Secret Commonwealth, The Rose Field).",
    [W('His_Dark_Materials', 1388028480), W('The_Book_of_Dust', 1380153256)],
    'No in-universe years are given, so the calendar is ordered-only; positions are relations ("twelve years before", "ten years after") quoted in the notes.'),
  cont('hdm-golden-compass-film', 2, 'The Golden Compass (2007 film)', 'Golden Compass film',
    "New Line Cinema's 2007 film adapting Northern Lights. The planned sequels were cancelled, so it stands alone.",
    [W('The_Golden_Compass_(film)', 1387237818)]),
  cont('hdm-bbc-hbo', 3, 'His Dark Materials (BBC One / HBO series)', 'BBC/HBO series',
    "The 2019 to 2022 BBC One and HBO adaptation of the trilogy by Bad Wolf and New Line Cinema: series 1 from Northern Lights, series 2 from The Subtle Knife, series 3 from The Amber Spyglass.",
    [W('His_Dark_Materials_(TV_series)', 1388597041)]),
  cont('hdm-national-theatre-play', 4, 'His Dark Materials (National Theatre play)', 'Stage play',
    "Nicholas Wright's two-part stage adaptation of the trilogy at the Royal National Theatre, 2003 to 2004.",
    [W('His_Dark_Materials_(play)', 1360035231)]),
];
const studio = (id: string, label: string, kind: Studio['kind'] = 'studio'): Studio => ({ id, label, kind, short_label: null, parent: null, group: null, active: null, note: '' });
export const STUDIOS: Studio[] = [
  studio('david-fickling-books', 'David Fickling Books', 'publisher'),
  studio('penguin-random-house-childrens', "Penguin Random House Children's", 'publisher'),
  studio('royal-national-theatre', 'Royal National Theatre'),
];
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR: string[] = [];

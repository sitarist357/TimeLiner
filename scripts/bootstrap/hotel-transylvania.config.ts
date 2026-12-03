// Hotel Transylvania: Sony Pictures Animation's four films and shorts, plus the prequel TV series as its own continuity.
// Hand-written 2026-12-03 from Wikipedia (see data/sources/research/research-hotel-transylvania.json).
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const branch = [{ id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }];
const cont = (id: string, order: number, name: string, short_name: string, description: string, source_urls: string[], notes = ''): Continuity => ({
  id, universe: 'hotel-transylvania', name, short_name, order, kind: 'shared', calendar: { kind: 'ordered-only' }, branches: branch,
  grouping_schemes: [], alt_orders: [], description, source_urls, notes,
});

export const UNIVERSE: Universe = {
  id: 'hotel-transylvania', name: 'Hotel Transylvania', short_name: 'Hotel Transylvania', order: 330, enabled: true,
  accent: { primary: '#6B3FA0', secondary: '#F28C28' }, default_continuity: 'hotel-transylvania-films', data_dir: 'hotel-transylvania', last_verified: null,
  description: "Sony Pictures Animation's Hotel Transylvania: the four films (2012-2022), the shorts Puppy! and Monster Pets, the announced fifth film and Netflix series, and the Disney Channel prequel series Hotel Transylvania: The Series.",
  grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
  cont('hotel-transylvania-films', 1, 'Hotel Transylvania (films and shorts)', 'Films',
    'The feature films and the shorts that follow the film cast (Puppy!, Monster Pets), plus the announced fifth film and the announced Netflix series Motel Transylvania. Order is release order, which is also the story order of the films; the shorts are placed by what they tease (Puppy! previews the third film).',
    [W('Hotel_Transylvania', 1386625833)],
    'No in-universe years are stated, so all units are relative. Motel Transylvania is placed here because it follows Dracula and Mavis, but the source does not say how it connects to the films (judgement call).'),
  cont('hotel-transylvania-series', 2, 'Hotel Transylvania: The Series (prequel)', 'The Series',
    'The TV series is "based on and serves as a prequel to the film Hotel Transylvania (2012)", set before the first film while Dracula is away at the Vampire Council. Kept as its own continuity (its own cast and production), linked to the first film.',
    [W('Hotel_Transylvania:_The_Series', 1387221317)]),
];
const studio = (id: string, label: string, kind: Studio['kind'] = 'studio'): Studio => ({ id, label, kind, short_label: null, parent: null, group: null, active: null, note: '' });
export const STUDIOS: Studio[] = [];
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR: string[] = [];
void studio;

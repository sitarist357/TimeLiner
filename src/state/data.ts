// Browser data loading. The universe index and registries load eagerly; each universe's data
// folder is a separate lazy chunk (scales to many universes). Adding a universe = adding data.
//
// Validation (D-4): the data is validated against the Zod schema in CI (`npm run verify` and the
// unit tests), so production builds skip runtime validation and Zod stays out of the bundle.
// In `npm run dev` every file is still parsed, so a bad edit fails loudly while developing.
import type { CommunityLink, Continuity, CreatorIndexEntry, CreatorWork, MajorFilm, Place, Platform, Studio, StoryEvent, Tag, Title, Universe, WorldMap } from '@/domain/schema';
import type { Dataset } from '@/domain/model';
import universesRaw from '../../data/universes.json';
import studiosRaw from '../../data/registry/studios.json';
import platformsRaw from '../../data/registry/platforms.json';

const chunks = import.meta.glob<{ default: unknown }>('../../data/*/{continuities,titles,tags,aliases,events}.json');

export const universes = universesRaw as unknown as Universe[];
export const studios = studiosRaw as unknown as Studio[];
export const platforms = platformsRaw as unknown as Platform[];

type Parsed = { continuities: Continuity[]; titles: Title[]; tags: Tag[]; aliases: Record<string, string[]>; events: StoryEvent[] };

/** Dev only: parse with the schema. `import.meta.env.DEV` is false in builds, so this import is dropped. */
async function validate(p: Parsed): Promise<Parsed> {
  if (!import.meta.env.DEV) return p;
  const s = await import('@/domain/schema');
  s.UniversesFile.parse(universesRaw); s.StudiosFile.parse(studiosRaw); s.PlatformsFile.parse(platformsRaw);
  return { continuities: s.ContinuitiesFile.parse(p.continuities), titles: s.TitlesFile.parse(p.titles), tags: s.TagsFile.parse(p.tags), aliases: s.AliasesFile.parse(p.aliases), events: s.EventsFile.parse(p.events) };
}

async function loadPart(dir: string, name: string): Promise<unknown> {
  const key = `../../data/${dir}/${name}.json`;
  const loader = chunks[key];
  if (!loader) return name === 'aliases' ? {} : [];
  return (await loader()).default;
}

const cache = new Map<string, Promise<Parsed>>();
function loadUniverse(id: string): Promise<Parsed> {
  const u = universes.find((x) => x.id === id);
  if (!u) return Promise.resolve({ continuities: [], titles: [], tags: [], aliases: {}, events: [] });
  if (!cache.has(id)) {
    cache.set(id, (async () => {
      const [c, t, g, a, e] = await Promise.all(['continuities', 'titles', 'tags', 'aliases', 'events'].map((n) => loadPart(u.data_dir, n)));
      return validate({ continuities: c as Continuity[], titles: t as Title[], tags: g as Tag[], aliases: a as Record<string, string[]>, events: e as StoryEvent[] });
    })());
  }
  return cache.get(id)!;
}

/** Load the given universes (or all enabled ones) into one Dataset. */
export async function loadDataset(ids: string[] = universes.filter((u) => u.enabled).map((u) => u.id)): Promise<Dataset> {
  const parts = await Promise.all(ids.map(loadUniverse));
  return {
    universes: universes.filter((u) => ids.includes(u.id)),
    studios, platforms,
    continuities: parts.flatMap((p) => p.continuities),
    titles: parts.flatMap((p) => p.titles),
    tags: parts.flatMap((p) => p.tags),
    aliases: Object.assign({}, ...parts.map((p) => p.aliases)),
    events: parts.flatMap((p) => p.events),
  };
}

// Maps (optional data/<universe>/maps.json) load only when the Maps view opens.
const mapChunks = import.meta.glob<{ default: unknown }>('../../data/*/maps.json');
const mapKey = (id: string) => {
  const u = universes.find((x) => x.id === id);
  return u ? `../../data/${u.data_dir}/maps.json` : '';
};
/** True when the universe has a maps.json (known at build time, no fetch needed). */
export const hasMaps = (id: string): boolean => !!mapChunks[mapKey(id)];
export async function loadMaps(id: string): Promise<WorldMap[]> {
  const loader = mapChunks[mapKey(id)];
  if (!loader) return [];
  const raw = (await loader()).default;
  if (!import.meta.env.DEV) return raw as WorldMap[];
  return (await import('@/domain/schema')).MapsFile.parse(raw);
}

// Community links (optional data/<universe>/community.json) load when the Community dialog opens.
const communityChunks = import.meta.glob<{ default: unknown }>('../../data/*/community.json');
const communityKey = (id: string) => {
  const u = universes.find((x) => x.id === id);
  return u ? `../../data/${u.data_dir}/community.json` : '';
};
/** True when the universe has community links (known at build time, no fetch needed). */
export const hasCommunity = (id: string): boolean => !!communityChunks[communityKey(id)];
export async function loadCommunity(id: string): Promise<CommunityLink[]> {
  const loader = communityChunks[communityKey(id)];
  if (!loader) return [];
  const raw = (await loader()).default;
  if (!import.meta.env.DEV) return raw as CommunityLink[];
  return (await import('@/domain/schema')).CommunityFile.parse(raw);
}

// Gazetteer (optional data/<universe>/places.json) loads with the Maps view.
const placeChunks = import.meta.glob<{ default: unknown }>('../../data/*/places.json');
export async function loadPlaces(id: string): Promise<Place[]> {
  const u = universes.find((x) => x.id === id);
  const loader = u ? placeChunks[`../../data/${u.data_dir}/places.json`] : undefined;
  if (!loader) return [];
  const raw = (await loader()).default;
  if (!import.meta.env.DEV) return raw as Place[];
  return (await import('@/domain/schema')).PlacesFile.parse(raw);
}

// Directors & producers and Actors (data/registry/{creators,actors}/): the people index and each person's other works
// load only in those views, as does the major-films list (box office, inflation-adjusted figures and records).
export type PeopleMode = 'creators' | 'actors';
const peopleIndexChunks = import.meta.glob<{ default: unknown }>('../../data/registry/{creators,actors}/index.json');
const peopleWorkChunks = import.meta.glob<{ default: unknown }>('../../data/registry/{creators,actors}/works-*.json');
const majorFilmsChunk = import.meta.glob<{ default: unknown }>('../../data/registry/major-films.json');
const peopleIndex = new Map<PeopleMode, Promise<CreatorIndexEntry[]>>();
export function loadCreatorIndex(mode: PeopleMode = 'creators'): Promise<CreatorIndexEntry[]> {
  if (!peopleIndex.has(mode)) {
    const load = peopleIndexChunks[`../../data/registry/${mode}/index.json`];
    peopleIndex.set(mode, load ? load().then((m) => m.default as CreatorIndexEntry[]) : Promise.resolve([]));
  }
  return peopleIndex.get(mode)!;
}
export async function loadCreatorWorks(qid: string, shard: string, mode: PeopleMode = 'creators'): Promise<CreatorWork[]> {
  const load = peopleWorkChunks[`../../data/registry/${mode}/works-${shard}.json`];
  if (!load) return [];
  return ((await load()).default as Record<string, CreatorWork[]>)[qid] ?? [];
}
export interface MajorFilms { baseYear: { usd: number; inr: number }; byQid: Map<string, MajorFilm> }
let majorFilms: Promise<MajorFilms> | null = null;
export function loadMajorFilms(): Promise<MajorFilms> {
  const load = majorFilmsChunk['../../data/registry/major-films.json'];
  majorFilms ??= load
    ? load().then((m) => { const f = m.default as { base_year: { usd: number; inr: number }; films: MajorFilm[] }; return { baseYear: f.base_year, byQid: new Map(f.films.map((x) => [x.qid, x])) }; })
    : Promise.resolve({ baseYear: { usd: 0, inr: 0 }, byQid: new Map() });
  return majorFilms;
}

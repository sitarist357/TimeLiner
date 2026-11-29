// One Piece atlas: the cited gazetteer (data/sources/research/op-places.json, One Piece Wiki revisions) becomes
// data/one-piece/places.json; the world map gains pins for the seas measured on the map's own labels; freely licensed
// Wikimedia Commons maps of single places become maps tied to their place; the Library of Ohara's interactive map is
// linked and embedded in a frame with credit (D-87: user chose embed), nothing copied. Idempotent.
// Usage: tsx scripts/migrations/2026-11-29-one-piece-atlas.ts
import { readFileSync, writeFileSync } from 'node:fs';

const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const write = (f: string, v: unknown) => writeFileSync(f, JSON.stringify(v, null, 2) + '\n');
const R = read('data/sources/research/op-places.json');

write('data/one-piece/places.json', R.places.map((p: any) => ({
  id: p.id, name: p.name, kind: p.kind, parent: p.parent ?? null, description: p.description ?? '',
  first_chapter: p.first_chapter ?? null, first_episode: p.first_episode ?? null,
  groupings: p.arcs ?? [], route_order: p.route_order ?? null, source_url: p.source_url,
})));

const maps: any[] = read('data/one-piece/maps.json');
const world = maps.find((m) => m.id === 'world-of-one-piece');
for (const [id, pos] of Object.entries<any>(R.world_map_positions)) {
  const p = R.places.find((x: any) => x.id === id);
  if (!p || world.places.some((x: any) => x.id === id)) continue;
  world.places.push({ id, name: p.name, x: pos.x, y: pos.y, title_ids: ['one-piece-manga', 'one-piece-anime'],
    note: `${p.description} Position: the map's own label or drawn line for it.`, source_url: p.source_url, confidence: 'stated' });
}

const commons = (file: string, rev: number) => `https://commons.wikimedia.org/w/index.php?title=File:${encodeURIComponent(file)}&oldid=${rev}`;
const BYSA = { licence: 'CC BY-SA 3.0', licence_url: 'https://creativecommons.org/licenses/by-sa/3.0/' };
const BY = { licence: 'CC BY 3.0', licence_url: 'https://creativecommons.org/licenses/by/3.0/' };
const placeMaps = [
  { id: 'grand-line-route', place: 'grand-line', title: 'The Grand Line and the Straw Hats\' route', file: 'Grand_Line.png', rev: 1277087292, path: 'maps/one-piece/grand-line.png', w: 1526, h: 492, author: 'Binabik155', lic: BYSA, desc: 'A diagram of the Grand Line with the route in red; the file page calls it a personal rendering.' },
  { id: 'arabasta-map', place: 'arabasta-kingdom', title: 'Arabasta', file: 'Alabasta.svg', rev: 787594135, path: 'maps/one-piece/arabasta.svg', w: 754, h: 407, author: 'DaniDF1995', lic: BYSA, desc: 'Towns of the kingdom (the file is named Alabasta).' },
  { id: 'jaya-map', place: 'jaya', title: 'Jaya', file: 'Jaya.svg', rev: 475680180, path: 'maps/one-piece/jaya.svg', w: 311, h: 283, author: 'DaniDF1995', lic: BYSA, desc: 'Outline of the island.' },
  { id: 'skypiea-map', place: 'skypiea', title: 'Skypiea', file: 'Skypiea.svg', rev: 447177671, path: 'maps/one-piece/skypiea.svg', w: 920, h: 748, author: 'DaniDF1995', lic: BYSA, desc: 'Labels in Italian.' },
  { id: 'sabaody-map', place: 'sabaody-archipelago', title: 'Sabaody Archipelago', file: 'Isole_Sabaody.svg', rev: 483482074, path: 'maps/one-piece/sabaody-archipelago.svg', w: 796, h: 585, author: 'DaniDF1995', lic: BYSA, desc: 'The numbered groves; labels in Italian.' },
  { id: 'tarai-current-map', place: 'tarai-current', title: 'The Tarai Current', file: 'One_Piece_Current_(world_gouv).svg', rev: 1122065407, path: 'maps/one-piece/tarai-current.svg', w: 446, h: 327, author: 'DaniDF1995; derivative work (English labels): Binabik155', lic: BY, desc: 'The current linking Enies Lobby, Impel Down and Marineford.' },
];
for (const m of placeMaps) {
  const entry = {
    id: m.id, universe: 'one-piece', title: m.title, group: 'Places', description: m.desc, kind: 'image', continuity: null,
    image: { path: m.path, width: m.w, height: m.h },
    credit: { title: `File:${m.file.replace(/_/g, ' ')}`, author: m.author, ...m.lic, source_url: commons(m.file, m.rev), modified: false, fan_made: true, note: 'A fan-drawn diagram on Wikimedia Commons, not an official map.' },
    places: [], place: m.place,
  };
  const i = maps.findIndex((x) => x.id === m.id);
  if (i < 0) maps.push(entry); else maps[i] = entry;
}
if (!world.group) world.group = 'World';
write('data/one-piece/maps.json', maps);

const unis: any[] = read('data/universes.json');
const op = unis.find((u) => u.id === 'one-piece');
op.atlas_links = [{
  label: 'One Piece interactive world map', url: 'https://onepieceworldmap.com/index.html', by: 'Library of Ohara',
  note: 'A detailed fan-made map with island maps and lore, made by the Library of Ohara. Shown here from their site with credit; nothing from it is copied into TimeLiner.',
  embed: true,
  open_first: true,
}];
write('data/universes.json', unis);
console.log(`one-piece atlas: ${R.places.length} places, ${placeMaps.length} place maps, ${world.places.length} world pins`);

// The Crow: James O'Barr's comic, its later comic runs, the films, the 1998 TV series and the 2024 reboot.
// Hand-written 2026-12-03 from Wikipedia (see data/sources/research/research-the-crow.json).
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const branch = [{ id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }];
const cont = (id: string, order: number, name: string, short_name: string, description: string, source_urls: string[], notes = ''): Continuity => ({
  id, universe: 'the-crow', name, short_name, order, kind: 'shared', calendar: { kind: 'ordered-only' }, branches: branch,
  grouping_schemes: [], alt_orders: [], description, source_urls, notes,
});
const COMICS = W('The_Crow_(comics)', 1379649144), FRANCHISE = W('The_Crow_(franchise)', 1388608085);

export const UNIVERSE: Universe = {
  id: 'the-crow', name: 'The Crow', short_name: 'The Crow', order: 323, enabled: true,
  accent: { primary: '#1B1B26', secondary: '#8C1C2B' }, default_continuity: 'crow-comic-original', data_dir: 'the-crow', last_verified: null,
  description: "James O'Barr's The Crow: the original 1989 comic, the later comic runs (each publisher's run its own story), the 1994 film and its sequels, the 1998 TV series The Crow: Stairway to Heaven and the 2024 reboot.",
  grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
  cont('crow-comic-original', 1, "The Crow (O'Barr's original comic, 1989)", 'Original comic',
    "James O'Barr's original Caliber Press limited series about Eric Draven and Shelly, the source of every adaptation. Tundra and Kitchen Sink later reprinted it (Kitchen Sink collected it as a graphic novel in 1993); only the first appearance is a title.",
    [COMICS]),
  cont('crow-comics-kitchen-sink', 2, 'The Crow comics: Kitchen Sink miniseries (1996-1998)', 'Kitchen Sink comics',
    'The Kitchen Sink Press run: five miniseries and a one-shot based on The Crow concept, each with "a new avatar" (Wikipedia). They are listed by year only.',
    [COMICS, FRANCHISE], 'Each miniseries has its own avatar; they are kept together as one publisher run and ordered by the years in the franchise article.'),
  cont('crow-comics-london-night', 3, 'The Crow/Razor: Kill the Pain (London Night Studios, 1998)', 'Crow/Razor', 'London Night Studios\' crossover with Everette Hartsoe\'s Razor, "Eric Draven paired with Razor".', [COMICS]),
  cont('crow-comics-image', 4, 'The Crow comics: Image (1999)', 'Image comics', "Image Comics' 1999 ten-issue series, \"yet another take on the Eric Draven story\" (Wikipedia).", [COMICS]),
  cont('crow-comics-idw', 5, 'The Crow comics: IDW (2012-2020)', 'IDW comics', "IDW Publishing's Crow series, starting with Death and Rebirth in July 2012 and followed by six more series to 2020.", [COMICS]),
  cont('crow-films-original', 6, 'The Crow films (1994-2005) and the City of Angels game', 'Original films',
    "The first four films: The Crow (1994), City of Angels (\"a stand-alone sequel\"), Salvation (third installment, \"features no returning characters\") and Wicked Prayer (\"standalone sequel\" to Salvation, fourth installment), plus the 1997 game loosely based on City of Angels. Each film is a stand-alone sequel, so the continuity is a loose series ordered by release.",
    [W('The_Crow_(1994_film)', 1387237363), W('The_Crow:_City_of_Angels', 1382959621), W('The_Crow:_Salvation', 1385981266), W('The_Crow:_Wicked_Prayer', 1382363101)],
    'No in-universe years are stated in the cited articles, so order is release order.'),
  cont('crow-tv-stairway-to-heaven', 7, 'The Crow: Stairway to Heaven (1998 TV series)', 'Stairway to Heaven',
    'The 1998-99 syndicated series, "an alternative sequel to the film" that "ignores the film\'s sequels" (Wikipedia), so it is its own continuity rather than part of the film line.',
    [W('The_Crow:_Stairway_to_Heaven', 1379649204)]),
  cont('crow-2024-film', 8, 'The Crow (2024 film)', '2024 reboot',
    "The 2024 reboot directed by Rupert Sanders, a new adaptation of O'Barr's comic with no ties to the earlier films.", [W('The_Crow_(2024_film)', 1386310915)]),
];
const studio = (id: string, label: string, kind: Studio['kind'] = 'studio'): Studio => ({ id, label, kind, short_label: null, parent: null, group: null, active: null, note: '' });
export const STUDIOS: Studio[] = [
  studio('caliber-press', 'Caliber Press', 'publisher'),
  studio('kitchen-sink-press', 'Kitchen Sink Press', 'publisher'),
  studio('london-night-studios', 'London Night Studios', 'publisher'),
  studio('image-comics', 'Image Comics', 'publisher'),
  studio('idw-publishing', 'IDW Publishing', 'publisher'),
  studio('miramax', 'Miramax'),
  studio('dimension-films', 'Dimension Films'),
  studio('alliance-films', 'Alliance Communications'),
  studio('lionsgate-films', 'Lionsgate Films'),
  studio('gray-matter-studios', 'Gray Matter'),
];
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR: string[] = [];

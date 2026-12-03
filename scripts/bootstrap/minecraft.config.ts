// Minecraft: Mojang's game, its spin-off games, Telltale's Story Mode, the Warner Bros. films, the announced Netflix series and the official novels.
// Hand-written 2026-12-03 from Wikipedia (see data/sources/research/research-minecraft.json).
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const branch = [{ id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }];
const cont = (id: string, order: number, name: string, short_name: string, description: string, source_urls: string[], notes = ''): Continuity => ({
  id, universe: 'minecraft', name, short_name, order, kind: 'shared', calendar: { kind: 'ordered-only' }, branches: branch,
  grouping_schemes: [], alt_orders: [], description, source_urls, notes,
});

export const UNIVERSE: Universe = {
  id: 'minecraft', name: 'Minecraft', short_name: 'Minecraft', order: 319, enabled: true,
  accent: { primary: '#5B8731', secondary: '#7A5230' }, default_continuity: 'minecraft-games', data_dir: 'minecraft', last_verified: null,
  description: "Mojang's Minecraft and its spin-offs: the games set in the Overworld (Minecraft, Dungeons, Legends, Earth), Telltale's Story Mode, the live-action A Minecraft Movie and its sequel, the announced Netflix animated series and the official novels. Each story line is its own continuity.",
  grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
  cont('minecraft-games', 1, 'Minecraft (games)', 'Games',
    "Minecraft and the Mojang spin-off games that Wikipedia says are set in the same Overworld: Minecraft Dungeons (and its sequel), Minecraft Legends and Minecraft Earth. They share a setting, not a sourced story order, so order is by release.",
    [W('Minecraft_(franchise)', 1388933180), W('Minecraft', 1389051572), W('Minecraft_Dungeons', 1385918852), W('Minecraft_Legends', 1386851698)], 'Order is release order (no sourced story order). Dungeons and Legends articles say they are set in the Minecraft Overworld.'),
  cont('minecraft-story-mode', 2, 'Minecraft: Story Mode (Telltale)', 'Story Mode',
    "Telltale's episodic adventure with Jesse and the Order of the Stone, 'an interpretation of the world of Minecraft' where the characters are unaware they are in a game. Its own story with player choices; two seasons.",
    [W('Minecraft:_Story_Mode', 1388927698)]),
  cont('minecraft-film', 3, 'A Minecraft Movie (live-action films)', 'Films',
    "Warner Bros. and Legendary's live-action films directed by Jared Hess: A Minecraft Movie (2025) and the sequel A Minecraft Movie Squared (2027).",
    [W('A_Minecraft_Movie', 1389230373), W('A_Minecraft_Movie_Squared', 1387133246)]),
  cont('minecraft-animated', 4, 'Minecraft animated series (Netflix, announced)', 'Animated series',
    "Announced May 2024: an animated series by Mojang and WildBrain (Flying Bark Productions animating) for Netflix, with 'an original story with new characters'. Its own continuity.",
    [W('Minecraft_(franchise)', 1388933180)]),
  cont('minecraft-novels', 5, 'Minecraft: The Island novels', 'Island novels',
    "Max Brooks's official Minecraft novels The Island, The Mountain and The Village (Del Rey). The Island article says it was followed by two direct sequels. Books stay separate from the games.",
    [W('Minecraft:_The_Island', 1384490977), W('Minecraft_(franchise)', 1388933180)]),
];
const studio = (id: string, label: string, kind: Studio['kind'] = 'studio'): Studio => ({ id, label, kind, short_label: null, parent: null, group: null, active: null, note: '' });
export const STUDIOS: Studio[] = [
  studio('mojang-studios', 'Mojang Studios'),
  studio('xbox-game-studios', 'Xbox Game Studios'),
  studio('double-eleven', 'Double Eleven'),
  studio('blackbird-interactive', 'Blackbird Interactive'),
  studio('max-brooks', 'Max Brooks'),
];
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR: string[] = [];

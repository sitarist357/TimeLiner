// Minecraft seed, hand-written 2026-12-03 from Wikipedia revisions cited in each unit (see research-minecraft.json).
import type { SeedIU, SeedTitle } from './seed-kit.ts';
import { R, single } from './seed-kit.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const MC = W('Minecraft', 1389051572), FR = W('Minecraft_(franchise)', 1388933180), DUN = W('Minecraft_Dungeons', 1385918852), DUN2 = W('Minecraft_Dungeons_II', 1388829789);
const LEG = W('Minecraft_Legends', 1386851698), EARTH = W('Minecraft_Earth', 1383902440), SM = W('Minecraft:_Story_Mode', 1388927698);
const MOVIE = W('A_Minecraft_Movie', 1389230373), SQ = W('A_Minecraft_Movie_Squared', 1387133246), ISL = W('Minecraft:_The_Island', 1384490977);
const rel = (date: string | null, end: string | null, src: string | null, note: string) => ({ date, end, src, note });
const UNDATED = (src: string[], extra = ''): SeedIU => R('Undated', `No in-universe year is given in the cited sources, so year is null and precision is relative.${extra ? ' ' + extra : ''}`, src);

export const SEED: SeedTitle[] = [
  // Games
  single({
    id: 'minecraft-game', title: 'Minecraft', type: 'video-game', wiki: 'Minecraft', continuity: 'minecraft-games', studio: 'mojang-studios', platform: 'windows', chars: [],
    notes: "The 2011 sandbox game by Markus Persson and Mojang. Wikipedia: first publicly available on 17 May 2009 (public alpha) and fully released on 18 November 2011; the earlier public alpha date is used as the first release.",
    unitLabel: 'Game', iu: UNDATED([MC], 'The sandbox game has no fixed story or year.'),
    rel: rel('2009-05-17', null, MC, "Wikipedia Minecraft infobox: 'Video game release 17 May 2009 (public alpha)'; footnote: 'first publicly available on 17 May 2009 ... fully released on 18 November 2011'"),
  }),
  single({
    id: 'minecraft-dungeons', title: 'Minecraft Dungeons', type: 'video-game', wiki: 'Minecraft Dungeons', continuity: 'minecraft-games', studio: 'mojang-studios', platform: 'multiple-game-platforms', chars: [], tier: 'adjacent',
    notes: "Hack-and-slash dungeon crawler by Mojang Studios and Double Eleven, published by Xbox Game Studios. Wikipedia: 'set in the same fictional world as Minecraft, known as the Overworld'.",
    unitLabel: 'Game', iu: UNDATED([DUN], 'It shares the Overworld setting; no story position relative to Minecraft is sourced.'),
    rel: rel('2020-05-26', null, DUN, 'Wikipedia Minecraft Dungeons infobox: released = May 26, 2020 (arcade version May 2021)'),
    links: [{ to: 'minecraft-game', kind: 'spinoff', note: 'Spin-off set in the Minecraft Overworld' }],
  }),
  single({
    id: 'minecraft-dungeons-ii', title: 'Minecraft Dungeons II', type: 'video-game', wiki: 'Minecraft Dungeons II', continuity: 'minecraft-games', studio: 'mojang-studios', platform: 'multiple-game-platforms', chars: [], tier: 'adjacent',
    notes: "Sequel to Minecraft Dungeons by Mojang Studios and Double Eleven, published by Xbox Game Studios; announced March 21, 2026 (franchise article) and released on Windows, Xbox, PlayStation 5 and Switch platforms.",
    unitLabel: 'Game', iu: UNDATED([DUN2]), rel: rel('2026-09-29', null, DUN2, 'Wikipedia Minecraft Dungeons II infobox: released = September 29, 2026'),
    links: [{ to: 'minecraft-dungeons', kind: 'sequel', note: 'Sequel to Minecraft Dungeons (2020)' }],
  }),
  single({
    id: 'minecraft-earth', title: 'Minecraft Earth', type: 'video-game', wiki: 'Minecraft Earth', continuity: 'minecraft-games', studio: 'mojang-studios', platform: 'mobile', chars: [], tier: 'adjacent',
    notes: "Augmented-reality, location-based spin-off developed by Mojang Studios and Blackbird Interactive, published by Xbox Game Studios; no longer available (Wikipedia describes it in the past tense). Early access began 17 October 2019.",
    unitLabel: 'Game', iu: UNDATED([EARTH], 'An AR spin-off with no story position sourced.'),
    rel: rel('2019-10-17', null, EARTH, 'Wikipedia Minecraft Earth infobox: released = 17 October 2019 (early access)'),
    links: [{ to: 'minecraft-game', kind: 'spinoff', note: 'AR spin-off' }],
  }),
  single({
    id: 'minecraft-legends', title: 'Minecraft Legends', type: 'video-game', wiki: 'Minecraft Legends', continuity: 'minecraft-games', studio: 'mojang-studios', platform: 'multiple-game-platforms', chars: [], tier: 'adjacent',
    notes: "Action-strategy game by Mojang Studios and Blackbird Interactive, published by Xbox Game Studios. Wikipedia: set in the Minecraft Overworld, under attack from piglin hordes from the Nether. Stopped receiving updates on January 10, 2024.",
    unitLabel: 'Game', iu: UNDATED([LEG], 'Set in the Overworld; no story position relative to Minecraft is sourced.'),
    rel: rel('2023-04-18', null, LEG, 'Wikipedia Minecraft Legends infobox: released = April 18, 2023'),
    links: [{ to: 'minecraft-game', kind: 'spinoff', note: 'Spin-off set in the Minecraft Overworld' }],
  }),

  // Story Mode
  {
    id: 'minecraft-story-mode', title: 'Minecraft: Story Mode', type: 'video-game', wiki: 'Minecraft: Story Mode', continuity: 'minecraft-story-mode',
    studio: 'telltale-games', platform: 'multiple-game-platforms', chars: [], tier: 'core',
    notes: "Episodic adventure by Telltale Games with Mojang. Season 1 has five main episodes plus three DLC episodes (eight in total); season 2 has five episodes. Removed from sale after Telltale's closure (discontinued June 25, 2019).",
    links: [{ to: 'minecraft-game', kind: 'adapts', note: "Based on Mojang's sandbox game (cross-continuity: Story Mode is its own story)" }],
    units: [
      { key: 's1', label: 'Season 1', season: 1, episodes: 8, iu: UNDATED([SM], "Season 1 is the first story; no year is given."),
        rel: rel('2015-10-13', '2016-09-13', SM, 'Wikipedia Minecraft: Story Mode release table: episode 1 released 2015-10-13 on Windows, macOS, PS3, PS4, Xbox 360, Xbox One; season 1 incl. DLC start1A = 2015-10-13, end1A = 2016-09-13; episodes1 = 8') },
      { key: 's2', label: 'Season 2', season: 2, episodes: 5, iu: UNDATED([SM], 'Continues the story of season 1; no year is given.'),
        rel: rel('2017-07-11', '2017-12-19', SM, 'Wikipedia Minecraft: Story Mode: start2 = 2017-07-11, end2 = 2017-12-19, episodes2 = 5') },
    ],
  },

  // Films
  single({
    id: 'a-minecraft-movie', title: 'A Minecraft Movie', type: 'film', wiki: 'A Minecraft Movie', continuity: 'minecraft-film', studio: 'warner-bros-pictures', platform: 'theatrical', chars: [],
    notes: "Live-action adventure comedy directed by Jared Hess, based on the game; Warner Bros. Pictures, Legendary Pictures, Vertigo Entertainment, On the Roam and Mojang Studios. Premiered in London on March 30, 2025 (a premiere, not used) and released in the United States and Sweden on April 4, 2025.",
    unitLabel: 'Film', iu: UNDATED([MOVIE], 'A standalone film story; no year is given.'),
    rel: rel('2025-04-04', null, MOVIE, "Wikipedia A Minecraft Movie infobox: released = Film date 2025-03-30 Empire Leicester Square (premiere), 2025-04-04 United States and Sweden; body: 'premiered in London on March 30, 2025, and was released in the United States and Sweden on April 4'"),
    links: [{ to: 'minecraft-game', kind: 'adapts', note: 'Based on the game (cross-continuity: the film has its own story)' }],
  }),
  single({
    id: 'a-minecraft-movie-squared', title: 'A Minecraft Movie Squared', type: 'film', wiki: 'A Minecraft Movie Squared', continuity: 'minecraft-film', studio: 'legendary-pictures', platform: 'theatrical', chars: [],
    notes: "Upcoming sequel directed by Jared Hess, written by Hess and Chris Galletta; Jason Momoa, Jack Black, Danielle Brooks, Matt Berry and Jennifer Coolidge return and Kirsten Dunst joins as Alex. Officially announced October 2025; filming began in May 2026 in New Zealand; title announced at Minecraft Live on May 30, 2026. Scheduled for a US release on July 23, 2027 by Warner Bros. Pictures.",
    unitLabel: 'Film', iu: UNDATED([SQ]),
    rel: rel('2027-07-23', null, SQ, 'Wikipedia A Minecraft Movie Squared infobox: released = 2027-07-23 (scheduled US release; in production)'),
    links: [{ to: 'a-minecraft-movie', kind: 'sequel', note: 'Sequel to A Minecraft Movie (2025)' }],
  }),

  // Animated series
  single({
    id: 'minecraft-animated-series', title: 'Minecraft', type: 'animated-series', wiki: null, continuity: 'minecraft-animated', studio: 'wildbrain-studios', platform: 'netflix', chars: [], extra_sources: [FR],
    notes: "Announced in May 2024 (the game's fifteenth anniversary): an animated series produced by WildBrain and Mojang with Flying Bark Productions providing animation, for Netflix. Wikipedia: it is 'featuring an original story with new characters'. No title, release date or season count has been announced in the revision read; it has no own article.",
    unitLabel: 'Series (announced)', iu: UNDATED([FR], 'Announced only; no story details are sourced.'),
    rel: rel(null, null, null, 'Wikipedia Minecraft (franchise), Animated series: set to be released on Netflix on an unknown date; no date given'),
  }),

  // Novels
  single({
    id: 'minecraft-the-island', title: 'Minecraft: The Island', type: 'novel', wiki: 'Minecraft: The Island', continuity: 'minecraft-novels', studio: 'max-brooks', platform: 'platform-not-stated', chars: [], pages: 288, extra_sources: [FR],
    notes: "Young-adult novel by Max Brooks, an official Minecraft novel published by Del Rey Books; the protagonist wakes up in the world of Minecraft. The infobox gives July 2017 and the franchise article gives 18 July 2017.",
    unitLabel: 'Novel', iu: UNDATED([ISL]),
    rel: rel('2017-07-18', null, FR, "Wikipedia Minecraft (franchise), Official novels: 'Minecraft: The Island: An Official Minecraft Novel, date = 18 July 2017'; the novel's own infobox says July 2017"),
  }),
  single({
    id: 'minecraft-the-mountain', title: 'Minecraft: The Mountain', type: 'novel', wiki: null, continuity: 'minecraft-novels', studio: 'max-brooks', platform: 'platform-not-stated', chars: [], extra_sources: [ISL],
    notes: "Direct sequel to The Island by Max Brooks (Del Rey Books); no own Wikipedia article in the revisions read.",
    unitLabel: 'Novel', iu: UNDATED([ISL]),
    rel: rel('2021-03-02', null, FR, "Wikipedia Minecraft (franchise), Official novels: 'Minecraft: The Mountain ... date = 2 March 2021'; The Island article: 'direct sequels ... The Mountain (published in March 2021)'"),
    links: [{ to: 'minecraft-the-island', kind: 'sequel', note: 'Direct sequel' }],
  }),
  single({
    id: 'minecraft-the-village', title: 'Minecraft: The Village', type: 'novel', wiki: null, continuity: 'minecraft-novels', studio: 'max-brooks', platform: 'platform-not-stated', chars: [], extra_sources: [ISL],
    notes: "Direct sequel to The Mountain by Max Brooks (Del Rey Books); no own Wikipedia article in the revisions read.",
    unitLabel: 'Novel', iu: UNDATED([ISL]),
    rel: rel('2023-10-17', null, FR, "Wikipedia Minecraft (franchise), Official novels: 'Minecraft: The Village: An Official Minecraft Novel, date = October 17, 2023'"),
    links: [{ to: 'minecraft-the-mountain', kind: 'sequel', note: 'Direct sequel' }],
  }),
];

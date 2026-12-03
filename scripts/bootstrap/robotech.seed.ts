// Robotech seed, hand-written 2026-12-02 from Wikipedia revisions cited in each unit (see DATA_NOTES / research-robotech.json).
// In-universe years: the chronology table "according to Harmony Gold" in the Robotech article (Fictional chronology).
import type { SeedIU, SeedTitle } from './seed-kit.ts';
import { R, Y, single as single1 } from './seed-kit.ts';

/** single() plus an optional episode count on its one unit. */
const single = (o: Parameters<typeof single1>[0] & { episodes?: number }): SeedTitle => {
  const { episodes, ...rest } = o;
  const t = single1(rest);
  if (episodes !== undefined) t.units[0]!.episodes = episodes;
  return t;
};

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const RT = W('Robotech', 1387497928), TV = W('Robotech_(TV_series)', 1387869461), SENT = W('Robotech_II:_The_Sentinels', 1384542297);
const SHADOW = W('Robotech:_The_Shadow_Chronicles', 1379429084), MOVIE = W('Robotech:_The_Movie', 1379273569), LLA = W('Robotech:_Love_Live_Alive', 1345458688);
const BC = W('Robotech:_Battlecry', 1350369269), INV = W('Robotech:_Invasion', 1350792342), NOV = W('Robotech_(novels)', 1387497986), COM = W('Robotech_(comics)', 1379967935);
const rel = (date: string, end: string | null, src: string, note: string) => ({ date, end, src, note });
const HG = (y: number, y2: number | undefined, what: string, src: string[] = [RT]): SeedIU =>
  Y(y, y2 && y2 !== y ? `${y}–${y2}` : `${y}`, 'stated', `Harmony Gold chronology table in the Robotech article (Fictional chronology): ${what}`, src, y2);
const UNDATED = (src: string[], extra: string): SeedIU => R('Undated', `No in-universe year is given in the cited sources, so year is null and precision is relative. ${extra}`, src);

export const SEED: SeedTitle[] = [
  {
    id: 'robotech-tv-series', title: 'Robotech', type: 'animated-series', wiki: 'Robotech (TV series)', continuity: 'robotech-main',
    studio: 'harmony-gold-usa', platform: 'first-run-syndication', chars: [],
    notes: 'The 85-episode 1985 series, aired in first-run syndication 1985-03-04 to 1985-06-28 (infobox), made from Super Dimension Fortress Macross, Super Dimension Cavalry Southern Cross and Genesis Climber MOSPEADA. Wikipedia: the Robotech storyline "is distinct and separate from each of" the three source series. Only the Macross source is in the dataset, so only that saga links to it. All three units carry the whole run\'s air dates because per-saga dates are not given in the cited pages; episode counts are 36 (the Macross run) and 24 and 25 derived from the article statements that Toonami aired episodes 1 to 60 "finishing the run at the end of the Robotech Masters story-line" and that the total is 85.',
    units: [
      {
        key: 'macross-saga', label: 'The Macross Saga (First Robotech War)', episodes: 36, rank: 0,
        iu: HG(1999, 2014, 'The Macross Saga at "1999 (2009) – 2014". The bracketed 2009 is not explained in the article (it reads as the revised start of the war, matching the novels\' reboot of the timeline); the first number is used.'),
        rel: rel('1985-03-04', '1985-06-28', TV, 'Wikipedia Robotech (TV series) infobox: first_aired = 1985-03-04, last_aired = 1985-06-28 (whole 85-episode run; per-saga dates not given)'),
      },
      {
        key: 'masters', label: 'The Masters (Second Robotech War)', episodes: 24,
        iu: HG(2029, 2030, 'The Masters at 2029–2030'),
        rel: rel('1985-03-04', '1985-06-28', TV, 'Wikipedia Robotech (TV series) infobox: whole-run air dates (per-saga dates not given)'),
      },
      {
        key: 'new-generation', label: 'The New Generation (Third Robotech War)', episodes: 25,
        iu: HG(2031, 2044, 'The New Generation at "2031 (2042) – 2044". The bracketed 2042 is the later start year the novels\' revised timeline gives for Scott Bernard entering the war (Robotech (novels): "enter in 2042, and the war end in 2044"); the first number is used.'),
        rel: rel('1985-03-04', '1985-06-28', TV, 'Wikipedia Robotech (TV series) infobox: whole-run air dates (per-saga dates not given)'),
      },
    ],
    links: [{ to: 'super-dimension-fortress-macross', kind: 'adapts', note: 'The Macross Saga is a re-edit of the 1982 series; relation only, no shared ordering' }],
  },
  single({
    id: 'robotech-ii-the-sentinels', title: 'Robotech II: The Sentinels', type: 'animated-film', wiki: 'Robotech II: The Sentinels', continuity: 'robotech-main',
    studio: 'harmony-gold-usa', platform: 'home-media', chars: [], tier: 'adjacent', extra_sources: [RT],
    notes: 'Feature-length pilot made of the first three (and only) episodes produced of an aborted 65-episode series; released on VHS (72 minutes). Secondary continuity per the Robotech article. Release: the Sentinels article infobox gives 1988-09 (VHS); the Robotech chronology table lists it as 1987, so the sources differ (the infobox is used).',
    unitLabel: 'Pilot (1988)', iu: HG(2022, undefined, 'The Sentinels at 2022 (asterisked as secondary continuity)', [RT, SENT]),
    rel: rel('1988-09', null, SENT, 'Wikipedia Robotech II: The Sentinels infobox: released = 1988-09 (VHS); Robotech article table lists 1987'),
  }),
  single({
    id: 'robotech-the-movie', title: 'Robotech: The Movie', type: 'animated-film', wiki: 'Robotech: The Movie', continuity: 'robotech-main',
    studio: 'harmony-gold-usa', platform: 'theatrical', chars: [], tier: 'adjacent', extra_sources: [RT],
    notes: 'Also called Robotech: The Untold Story; uses Megazone 23 Part 1 footage plus Southern Cross scenes and new animation; distributed by Cannon (1986-07-25 limited test run). Secondary continuity per the Robotech article.',
    unitLabel: 'Film (1986)', iu: HG(2027, undefined, 'The Movie at 2027 (asterisked as secondary continuity)', [RT, MOVIE]),
    rel: rel('1986-07-25', null, MOVIE, 'Wikipedia Robotech: The Movie infobox: released = 1986-07-25 (limited test run)'),
  }),
  single({
    id: 'robotech-the-shadow-chronicles', title: 'Robotech: The Shadow Chronicles', type: 'animated-film', wiki: 'Robotech: The Shadow Chronicles', continuity: 'robotech-main',
    studio: 'harmony-gold-usa', platform: 'theatrical', chars: [], extra_sources: [RT],
    notes: 'Feature-length sequel that "continues from the unresolved ending of the original series" (Robotech article), 88 minutes. Released 2006-08-25 in New York City and 2007-01-05 more widely (infobox); the first date is used.',
    unitLabel: 'Film (2006)', iu: HG(2044, undefined, 'The Shadow Chronicles at "2044–" (open ended; only the start year is given)', [RT, SHADOW]),
    rel: rel('2006-08-25', null, SHADOW, 'Wikipedia Robotech: The Shadow Chronicles infobox: released = 2006-08-25 (New York City), 2007-01-05'),
    links: [{ to: 'robotech-tv-series', kind: 'sequel', note: 'Continues from the original series\' unresolved ending' }],
  }),
  single({
    id: 'robotech-love-live-alive', title: 'Robotech: Love Live Alive', type: 'special', wiki: 'Robotech: Love Live Alive', continuity: 'robotech-main',
    studio: 'harmony-gold-usa', platform: 'home-media', chars: [], tier: 'non-placeable', extra_sources: [RT],
    notes: 'A documentary on the making of Robotech, dedicated to Carl Macek, adapting the 1985 Mospeada OVA Love Live Alive with new animation; DVD release 2013-07-23 (Lionsgate). It is not a story in the Harmony Gold chronology, so it is not placed. The Mospeada OVA is not in the dataset.',
    unitLabel: 'Film (2013)', iu: UNDATED([LLA, RT], 'A making-of documentary, not part of the chronology.'),
    rel: rel('2013-07-23', null, LLA, 'Wikipedia Robotech: Love Live Alive infobox: released = 2013-07-23 (original U.S. release)'),
  }),
  single({
    id: 'robotech-the-macross-saga-gba', title: 'Robotech: The Macross Saga (2002 game)', type: 'video-game', wiki: null, continuity: 'robotech-main',
    studio: 'studio-not-stated', platform: 'game-boy-advance', chars: [], tier: 'adjacent', extra_sources: [RT],
    notes: 'Game Boy Advance side-scrolling shooter (2002). The Robotech article gives only the year; developer is not named there. A 2021 Switch HD remake is not included.',
    unitLabel: 'Game', iu: Y(1999, 'Macross Saga era (1999–2014)', 'inferred', 'The game is based on The Macross Saga (Robotech article), so it sits in that saga\'s years; the story position inside the era is not sourced.', [RT], 2014),
    rel: rel('2002', null, RT, 'Wikipedia Robotech, Video games: "Robotech: The Macross Saga (2002) for the Game Boy Advance"'),
    links: [{ to: 'robotech-tv-series', kind: 'adapts', note: 'Based on The Macross Saga' }],
  }),
  single({
    id: 'robotech-battlecry', title: 'Robotech: Battlecry', type: 'video-game', wiki: 'Robotech: Battlecry', continuity: 'robotech-main',
    studio: 'vicious-cycle-software', platform: 'multiple-game-platforms', chars: [], tier: 'adjacent', extra_sources: [RT],
    notes: 'PlayStation 2, Xbox and GameCube (TDK Mediactive); North America 2002-09-23 (infobox). Wikipedia: "storyline running exactly concurrent with that era\'s historical events" (the Macross era).',
    unitLabel: 'Game', iu: Y(1999, 'Macross Saga era (1999–2014)', 'inferred', 'The Robotech article says the story runs concurrent with the Macross era; the exact years of the game\'s story are not given.', [RT, BC], 2014),
    rel: rel('2002-09-23', null, BC, 'Wikipedia Robotech: Battlecry infobox: released = NA September 23, 2002'),
  }),
  single({
    id: 'robotech-invasion', title: 'Robotech: Invasion', type: 'video-game', wiki: 'Robotech: Invasion', continuity: 'robotech-main',
    studio: 'vicious-cycle-software', platform: 'multiple-game-platforms', chars: [], tier: 'adjacent', extra_sources: [RT],
    notes: 'PlayStation 2 and Xbox (Global Star Software); North America 2004-10-05 (infobox). "The gameplay covers the New Generation part of the story."',
    unitLabel: 'Game', iu: Y(2031, 'New Generation era (2031–2044)', 'inferred', 'The Robotech article says the game covers the New Generation part of the story; the exact years of its story are not given.', [RT, INV], 2044),
    rel: rel('2004-10-05', null, INV, 'Wikipedia Robotech: Invasion infobox: released = NA October 5, 2004'),
  }),
  single({
    id: 'robotech-the-new-generation-mobile', title: 'Robotech: The New Generation (2007 mobile game)', type: 'video-game', wiki: null, continuity: 'robotech-main',
    studio: 'studio-not-stated', platform: 'mobile', chars: [], tier: 'adjacent', extra_sources: [RT],
    notes: 'Top-down shooter for mobile phones (2007) covering the New Generation "leading up to the Shadow Chronicles"; developer not named in the cited article.',
    unitLabel: 'Game', iu: Y(2031, 'New Generation era (2031–2044)', 'inferred', 'The Robotech article says it covers the New Generation part of the story; exact years not given.', [RT], 2044),
    rel: rel('2007', null, RT, 'Wikipedia Robotech, Video games: "Robotech: The New Generation (2007) for mobile phones"'),
  }),
  single({
    id: 'robotech-wildstorm-comics', title: 'Robotech comics (WildStorm, 2002–2010)', type: 'comic', wiki: null, continuity: 'robotech-main',
    studio: 'wildstorm', platform: 'print-comic', chars: [], tier: 'adjacent', extra_sources: [RT, COM],
    notes: 'WildStorm (DC) limited series: From the Stars, Love & War, Invasion, Prelude to the Shadow Chronicles and a Sourcebook. With these in 2002 "Harmony Gold officially decided to retcon the Robotech universe"; they are in the TV-series continuity (From the Stars is "based on Robotech TV series continuity"). Year range 2002 (start of the line) to 2010 (the last publication, the Prelude trade paperback). Individual issue dates are not taken.',
    unitLabel: 'Series of limited series', iu: UNDATED([COM], 'The series fill the years before the SDF-1 launch and the Sentinels era; no exact years are given.'),
    rel: rel('2002', '2010', COM, 'Wikipedia Robotech (comics), WildStorm: "In 2002 ... The last Wildstorm publication was the trade paperback of Prelude to the Shadow Chronicles in 2010"'),
  }),
  single({
    id: 'robotech-rick-hunter', title: 'Robotech: Rick Hunter (Titan Comics, 2023–2024)', type: 'comic', wiki: null, continuity: 'robotech-main',
    studio: 'titan-comics', platform: 'print-comic', chars: [], tier: 'adjacent', extra_sources: [RT, COM],
    notes: 'Four issues. Wikipedia: "a return to Robotech\'s main timeline, abandoning the alternate timeline arc" of Titan\'s earlier titles, "taking place five years after The Macross Saga".',
    unitLabel: 'Miniseries (#1–4)', iu: R('About five years after The Macross Saga', 'Wikipedia (Robotech comics): "taking place five years after The Macross Saga". No year is given, so year is null and precision is relative.', [COM]),
    rel: rel('2023', '2024', COM, 'Wikipedia Robotech (comics), Titan: "Robotech: Rick Hunter (2023–2024) #1–4"'),
  }),
  // Novels
  single({
    id: 'robotech-novels-del-rey', title: 'Robotech novels (Jack McKinney / Del Rey)', type: 'novel', wiki: null, continuity: 'robotech-novels',
    studio: 'del-rey-books', platform: 'print-paperback', chars: [], tier: 'adjacent', extra_sources: [RT, NOV],
    notes: 'Novelizations by "Jack McKinney" (James Luceno and Brian Daley), "Since 1987"; about 20 books including The Sentinels novels. Their chronology diverges from the series (Second Robotech War 17 years after the first; the novels give SDF-3 launching in 2020 per the article). Entered as one title because the cited article lists book titles but no per-book dates.',
    unitLabel: 'Novel line (1987–)', iu: UNDATED([NOV], 'The novels use their own chronology; the article does not give a year table.'),
    rel: rel('1987', null, RT, 'Wikipedia Robotech, Novelizations: "Since 1987, Robotech was adapted into novel form" (year only)'),
  }),
  // Titan reboot
  single({
    id: 'robotech-titan-2017', title: 'Robotech (Titan Comics, 2017–2019)', type: 'comic', wiki: null, continuity: 'robotech-titan',
    studio: 'titan-comics', platform: 'print-comic', chars: [], extra_sources: [COM],
    notes: 'Issues #1–24 (plus a Free Comic Book Day #0): "the very first time the Robotech story has been rebooted". Only years are given.',
    unitLabel: 'Series (#1–24)', iu: UNDATED([COM], 'A reboot with its own events.'),
    rel: rel('2017', '2019', COM, 'Wikipedia Robotech (comics), Titan: "Robotech (2017–2019), #1–24"'),
  }),
  single({
    id: 'robotech-remix', title: 'Robotech: Remix (Titan Comics, 2019–2020)', type: 'comic', wiki: null, continuity: 'robotech-titan',
    studio: 'titan-comics', platform: 'print-comic', chars: [], extra_sources: [COM],
    notes: 'Issues #2.1–2.4; "continued with a new series" after the Event Horizon event; the fourth issue came out in January 2020 and more were delayed indefinitely.',
    unitLabel: 'Series (#2.1–2.4)', iu: UNDATED([COM], 'Continues the Titan reboot.'),
    rel: rel('2019', '2020', COM, 'Wikipedia Robotech (comics), Titan: "Robotech: Remix (2019–2020) #2.1–2.4"'),
    links: [{ to: 'robotech-titan-2017', kind: 'continues', note: 'Continues the Titan reboot after Event Horizon' }],
  }),
];

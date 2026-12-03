// Macross seed, hand-written 2026-12-02 from Wikipedia revisions cited in each unit (see DATA_NOTES / research-macross.json).
// In-universe years come from the Wikipedia "Macross" article's "fictional chronology" table (stated by that table).
import type { SeedIU, SeedTitle } from './seed-kit.ts';
import { Y, single as single1 } from './seed-kit.ts';

/** single() plus an optional episode count on its one unit. */
const single = (o: Parameters<typeof single1>[0] & { episodes?: number }): SeedTitle => {
  const { episodes, ...rest } = o;
  const t = single1(rest);
  if (episodes !== undefined) t.units[0]!.episodes = episodes;
  return t;
};

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const MX = W('Macross', 1384062283), SDF = W('Super_Dimension_Fortress_Macross', 1380744475), DYRL = W('Macross:_Do_You_Remember_Love%3F', 1381941442);
const FB12 = W('The_Super_Dimension_Fortress_Macross:_Flash_Back_2012', 1364309054), PLUS = W('Macross_Plus', 1388411070), M7 = W('Macross_7', 1388248617);
const ZERO = W('Macross_Zero', 1381576348), FR = W('Macross_Frontier', 1388257140), DELTA = W('Macross_Delta', 1381585643), M2 = W('Super_Dimensional_Fortress_Macross_II:_Lovers_Again', 1385373119);

const rel = (date: string, end: string | null, src: string, note: string) => ({ date, end, src, note });
/** Year stated by the "fictional chronology" table of the Macross article (plus the work's own article where cited). */
const TBL = (y: number, y2: number | undefined, what: string, src: string[] = [MX]): SeedIU =>
  Y(y, y2 && y2 !== y ? `${y}–${y2}` : `${y}`, 'stated', `Macross article, fictional chronology table: ${what}`, src, y2);
const T = (what: string) => `Wikipedia Macross article: ${what}`;

export const SEED: SeedTitle[] = [
  // ---- Main chronology ----
  {
    id: 'super-dimension-fortress-macross', title: 'The Super Dimension Fortress Macross', type: 'animated-series', wiki: 'Super Dimension Fortress Macross', continuity: 'macross-main',
    studio: 'tatsunoko-production', platform: 'jnn', chars: [],
    notes: 'The original 1982 TV series (36 episodes); adapted by Harmony Gold into Robotech: The Macross Saga (1985). The chronology table lists it at 1999 "(Prologue only)"; the war itself, Space War I, is 2009–2012 (Wikipedia, Themes: "Space War I (2009–2012)"), so the range 1999–2012 spans prologue and war.',
    units: [{
      key: '', label: 'TV series (1982–83)', episodes: 36,
      iu: TBL(1999, 2012, 'time period "1999 (Prologue only)"; Space War I is "2009–2012" in the Themes section; the end year 2012 follows from that war range and from Flash Back 2012.'),
      rel: rel('1982-10-03', '1983-06-26', SDF, 'Wikipedia Super Dimension Fortress Macross infobox: first_aired = 1982-10-03, last_aired = 1983-06-26, num_episodes = 36'),
    }],
  },
  single({
    id: 'macross-zero', title: 'Macross Zero', type: 'animated-series', wiki: 'Macross Zero', continuity: 'macross-main', studio: 'satelight', platform: 'home-media', chars: [],
    notes: 'OVA, "Original Macross origin story" (table). Wikipedia: "set in 2008 A.D., one year before the events of the original Macross series". Five episodes.',
    unitLabel: 'OVA series (2002–04)', iu: TBL(2008, undefined, 'Macross Zero at 2008 (the Macross Zero article agrees: "set in 2008 A.D.")', [MX, ZERO]),
    rel: rel('2002-12-21', '2004-10-22', ZERO, 'Wikipedia Macross Zero infobox: first = December 21, 2002, last = October 22, 2004; Macross article table: 5 episodes'),
    links: [{ to: 'super-dimension-fortress-macross', kind: 'spinoff', note: 'Prequel: set one year before the original series' }],
  }),
  single({
    id: 'macross-the-first', title: 'Macross: The First', type: 'comic', wiki: null, continuity: 'macross-main', studio: 'studio-not-stated', platform: 'print-comic', chars: [], extra_sources: [MX, SDF],
    notes: 'Manga retelling of the TV series events (Wikipedia: "Comic format alternate telling of the events in Super Dimension Fortress Macross"), 6 volumes. Release 2009-01-26 to 2014-04-29 (indefinite hiatus) from the Super Dimension Fortress Macross article.',
    unitLabel: 'Manga (6 volumes)', iu: TBL(2009, 2012, 'Macross: The First at 2009–2012'),
    rel: rel('2009-01-26', '2014-04-29', SDF, 'Wikipedia Super Dimension Fortress Macross, Macross: The First manga box: first = January 26, 2009, last = April 29, 2014 (indefinite hiatus); Macross article table: 2009/1 to 2014/4'),
    links: [{ to: 'super-dimension-fortress-macross', kind: 'adapts', note: 'Alternate telling of the TV series (Wikipedia)' }],
  }),
  single({
    id: 'macross-m3', title: 'Macross M3', type: 'video-game', wiki: null, continuity: 'macross-main', studio: 'studio-not-stated', platform: 'platform-not-stated', chars: [], extra_sources: [MX],
    notes: 'Video game, released 2001-02 (table gives year and month only; developer and platform are not in the cited article).',
    unitLabel: 'Game', iu: TBL(2014, 2030, 'Macross M3 at 2014–2030'), rel: rel('2001-02', null, MX, T('fictional chronology table, Macross M3 release "2001/2"')),
  }),
  single({
    id: 'macross-plus', title: 'Macross Plus', type: 'animated-series', wiki: 'Macross Plus', continuity: 'macross-main', studio: 'triangle-staff', platform: 'home-media', chars: [],
    notes: 'OVA series (4 episodes), "Sequel to the 1982 TV series, created by Studio Nue. A side-story." The article says it begins in January 2040. The 1995 Movie Edition is a separate title in its own continuity; the English "International Version" (1995-03 to 1995-07) is not a separate entry.',
    unitLabel: 'OVA series (1994–95)', episodes: 4, iu: TBL(2040, undefined, 'Macross Plus at 2040 (the Macross Plus article: "in January 2040")', [MX, PLUS]),
    rel: rel('1994-08-25', '1995-06-25', PLUS, 'Wikipedia Macross Plus infobox: first = August 25, 1994, last = June 25, 1995, episodes = 4'),
    links: [{ to: 'super-dimension-fortress-macross', kind: 'sequel', note: 'Sequel and side-story to the 1982 series (Wikipedia)' }],
  }),
  single({
    id: 'macross-true-love-song', title: 'Macross: True Love Song', type: 'video-game', wiki: null, continuity: 'macross-main', studio: 'studio-not-stated', platform: 'platform-not-stated', chars: [], extra_sources: [MX],
    notes: 'Video game, released 2000-03 (year and month from the table; developer and platform not in the cited article).',
    unitLabel: 'Game', iu: TBL(2043, undefined, 'Macross: True Love Song at 2043'), rel: rel('2000-03', null, MX, T('fictional chronology table, release "2000/3"')),
  }),
  {
    id: 'macross-7', title: 'Macross 7', type: 'animated-series', wiki: 'Macross 7', continuity: 'macross-main', studio: 'ashi-productions', platform: 'jnn', chars: [],
    notes: '49-episode TV series; "TV series sequel to The Super Dimension Fortress Macross" in the studio chronology (table). Table time period 2045–2046.',
    links: [{ to: 'super-dimension-fortress-macross', kind: 'sequel', note: 'Sequel to the original series (Wikipedia chronology table)' }],
    units: [{
      key: '', label: 'TV series (1994–95)', episodes: 49,
      iu: TBL(2045, 2046, 'Macross 7 at 2045–2046 (the Macross 7 article categorises it as "Works set in 2045")', [MX, M7]),
      rel: rel('1994-10-16', '1995-09-24', M7, 'Wikipedia Macross 7 infobox: first = October 16, 1994, last = September 24, 1995, episodes = 49'),
    }],
  },
  single({
    id: 'macross-7-trash', title: 'Macross 7: Trash', type: 'comic', wiki: null, continuity: 'macross-main', studio: 'studio-not-stated', platform: 'print-comic', chars: [], extra_sources: [MX, M7],
    notes: 'Manga side-story, 8 volumes, set "early during the year 2046" (Macross 7 article). Dates: the Macross 7 article gives 1994-10-18 to 2001-05-26; the Macross article lists 1994/10 to 2001/05 in one table and 1995/5 to 2001/7 in the other, so its own two tables disagree. The Macross 7 article dates are used.',
    unitLabel: 'Manga (8 volumes)', iu: TBL(2046, undefined, 'Macross 7: Trash at 2046', [MX, M7]),
    rel: rel('1994-10-18', '2001-05-26', M7, 'Wikipedia Macross 7, Trash box: first = October 18, 1994, last = May 26, 2001'),
    links: [{ to: 'macross-7', kind: 'spinoff', note: 'Side-story set in the Macross 7 fleet' }],
  }),
  single({
    id: 'macross-7-the-galaxy-is-calling-me', title: 'Macross 7: The Galaxy Is Calling Me!', type: 'animated-film', wiki: null, continuity: 'macross-main', studio: 'hal-film-maker', platform: 'theatrical', chars: [], extra_sources: [MX, M7],
    notes: 'Short film (33 minutes) released 1995-09-30 per the Macross 7 article; the Macross article table lists "1995/09".',
    unitLabel: 'Film', iu: TBL(2046, undefined, 'Macross 7: The Galaxy Is Calling Me! at 2046', [MX, M7]),
    rel: rel('1995-09-30', null, M7, 'Wikipedia Macross 7, film box: released = 1995-09-30'),
    links: [{ to: 'macross-7', kind: 'spinoff', note: 'Film set in the Macross 7 universe' }],
  }),
  single({
    id: 'macross-7-encore', title: 'Macross 7: Encore', type: 'animated-series', wiki: null, continuity: 'macross-main', studio: 'ashi-productions', platform: 'home-media', chars: [], extra_sources: [MX, M7],
    notes: 'Three-episode OVA of unrelated episodes in the TV timeline (Macross 7 article; "speculated" to fall around TV episodes 39–42). Release 1995-12 to 1996-02 per the Macross table.',
    unitLabel: 'OVA (3 episodes)', episodes: 3, iu: TBL(2046, undefined, 'Macross 7: Encore at 2046', [MX, M7]),
    rel: rel('1995-12', '1996-02', MX, T('series chronology table, Macross 7: Encore "1995/12" (the fictional chronology table gives "1995/12 to 1996/2")')),
    links: [{ to: 'macross-7', kind: 'sequel', note: 'Three sequel episodes to the 1994 TV series (Wikipedia)' }],
  }),
  single({
    id: 'macross-digital-mission-vf-x', title: 'Macross Digital Mission VF-X', type: 'video-game', wiki: null, continuity: 'macross-main', studio: 'studio-not-stated', platform: 'platform-not-stated', chars: [], extra_sources: [MX],
    notes: 'Video game, released 1997-02 (year and month from the table; developer and platform not in the cited article).',
    unitLabel: 'Game', iu: TBL(2047, undefined, 'Macross Digital Mission VF-X at 2047'), rel: rel('1997-02', null, MX, T('fictional chronology table, release "1997/2"')),
  }),
  single({
    id: 'macross-dynamite-7', title: 'Macross Dynamite 7', type: 'animated-series', wiki: null, continuity: 'macross-main', studio: 'ashi-productions', platform: 'home-media', chars: [], extra_sources: [MX, M7],
    notes: 'Four-episode OVA, "Macross 7 OVA sequel"; the Macross 7 article says it is set one year after the events of Macross 7.',
    unitLabel: 'OVA (4 episodes)', episodes: 4, iu: TBL(2047, undefined, 'Macross Dynamite 7 at 2047', [MX, M7]),
    rel: rel('1997-12-18', '1998-08-25', M7, 'Wikipedia Macross 7, Dynamite 7 box: first = December 18, 1997, last = August 25, 1998, episodes = 4'),
    links: [{ to: 'macross-7', kind: 'sequel', note: 'OVA set one year after the TV series (Macross 7 article)' }],
  }),
  single({
    id: 'macross-vf-x2', title: 'Macross VF-X2', type: 'video-game', wiki: null, continuity: 'macross-main', studio: 'studio-not-stated', platform: 'platform-not-stated', chars: [], extra_sources: [MX],
    notes: 'Video game, released 1999-09 (year and month from the table; developer and platform not in the cited article).',
    unitLabel: 'Game', iu: TBL(2050, undefined, 'Macross VF-X2 at 2050'), rel: rel('1999-09', null, MX, T('fictional chronology table, release "1999/9"')),
  }),
  single({
    id: 'macross-the-ride', title: 'Macross The Ride', type: 'novel', wiki: null, continuity: 'macross-main', studio: 'studio-not-stated', platform: 'print-paperback', chars: [], extra_sources: [MX],
    notes: 'Twelve novels, prequel to the 2008 TV series (table). Release 2010-12 to 2011-11.',
    unitLabel: 'Novels (12)', iu: TBL(2058, undefined, 'Macross The Ride at 2058'), rel: rel('2010-12', '2011-11', MX, T('fictional chronology table, release "2010/12 to 2011/11"')),
    links: [{ to: 'macross-frontier', kind: 'spinoff', note: 'Prequel to the 2008 TV series (Wikipedia)' }],
  }),
  {
    id: 'macross-frontier', title: 'Macross Frontier', type: 'animated-series', wiki: 'Macross Frontier', continuity: 'macross-main', studio: 'satelight', platform: 'mbs', chars: [],
    notes: '25-episode TV series (2008). The pilot special aired 2007-12-23 and is its own title. Wikipedia: "TV series sequel to ... Macross 7" in the table ("sequel to the 1994 TV series").',
    links: [{ to: 'macross-7', kind: 'sequel', note: 'Sequel to the 1994 TV series (Wikipedia chronology table)' }],
    units: [{
      key: '', label: 'TV series (2008)', episodes: 25,
      iu: TBL(2059, undefined, 'Macross Frontier at 2059 (the Macross Frontier article carries Category: Works set in 2059, which agrees)', [MX, FR]),
      rel: rel('2008-04-04', '2008-09-26', FR, 'Wikipedia Macross Frontier infobox: first = April 4, 2008, last = September 26, 2008, episodes = 25'),
    }],
  },
  single({
    id: 'macross-frontier-close-encounter', title: 'Macross Frontier: Close Encounter – Deculture Edition', type: 'special', wiki: null, continuity: 'macross-main', studio: 'satelight', platform: 'mbs', chars: [], extra_sources: [MX, FR],
    notes: 'Pilot episode (27 minutes) released as "Macross 25th Anniversary", 2007-12-23 (Macross Frontier article, TV film box).',
    unitLabel: 'Pilot special', iu: TBL(2059, undefined, 'Macross Frontier: Close Encounter at 2059', [MX, FR]),
    rel: rel('2007-12-23', null, FR, 'Wikipedia Macross Frontier, pilot box: released = 2007-12-23'),
    links: [{ to: 'macross-frontier', kind: 'spinoff', note: 'Pilot for the TV series' }],
  }),
  single({
    id: 'macross-sheryl-kiss-in-the-galaxy', title: 'Sheryl: Kiss in the Galaxy', type: 'comic', wiki: null, continuity: 'macross-main', studio: 'studio-not-stated', platform: 'print-comic', chars: [], extra_sources: [MX, FR],
    notes: 'Manga, 4 volumes, 2010-09-13 to 2012-10-10 (Macross Frontier article); table lists 2010/9 to 2012/10.',
    unitLabel: 'Manga (4 volumes)', iu: TBL(2059, undefined, 'Sheryl: Kiss in the Galaxy at 2059', [MX, FR]),
    rel: rel('2010-09-13', '2012-10-10', FR, 'Wikipedia Macross Frontier, Sheryl manga box: first = September 13, 2010, last = October 10, 2012'),
    links: [{ to: 'macross-frontier', kind: 'spinoff', note: 'Manga side-story to the TV series' }],
  }),
  single({
    id: 'macross-fb7', title: 'Macross Fb7: Listen to My Song!', type: 'special', wiki: null, continuity: 'macross-main', studio: 'studio-not-stated', platform: 'theatrical', chars: [], extra_sources: [MX, M7],
    notes: 'Crossover special: "Adaptation of Macross 7 from the perspective of Macross Frontier characters" (table), released 2012-10-20 (Macross 7 article). Studio is not given in the cited articles.',
    unitLabel: 'Film', iu: TBL(2059, undefined, 'Macross Fb7 Listen to My Song! at 2059', [MX, M7]),
    rel: rel('2012-10-20', null, M7, 'Wikipedia Macross 7, Fb7 box: released = 2012-10-20; Macross article table: 2012/10/20'),
    links: [{ to: 'macross-7', kind: 'crossover', note: 'Macross 7 retold with Macross Frontier characters' }, { to: 'macross-frontier', kind: 'crossover', note: 'Macross Frontier characters' }],
  }),
  single({
    id: 'macross-30', title: 'Macross 30: Voices across the Galaxy', type: 'video-game', wiki: null, continuity: 'macross-main', studio: 'studio-not-stated', platform: 'platform-not-stated', chars: [], extra_sources: [MX],
    notes: 'Video game, "sequel to Macross Frontier", released 2013-02-28 (Macross article table; developer and platform not in the cited article).',
    unitLabel: 'Game', iu: TBL(2060, undefined, 'Macross 30: Voices across the Galaxy at 2060'), rel: rel('2013-02-28', null, MX, T('series chronology table, release "2013/02/28"')),
    links: [{ to: 'macross-frontier', kind: 'sequel', note: 'Video game sequel to Macross Frontier (Wikipedia)' }],
  }),
  {
    id: 'macross-delta', title: 'Macross Delta', type: 'animated-series', wiki: 'Macross Delta', continuity: 'macross-main', studio: 'satelight', platform: 'tokyo-mx', chars: [],
    notes: '26-episode TV series (2016); "TV sequel to both Macross 30 and Macross Frontier". The Macross Delta article places it in 2067, eight years after Frontier.',
    links: [{ to: 'macross-30', kind: 'sequel', note: 'TV sequel to Macross 30 and Macross Frontier (Wikipedia)' }, { to: 'macross-frontier', kind: 'sequel', note: 'TV sequel to Macross Frontier (Wikipedia)' }],
    units: [{
      key: '', label: 'TV series (2016)', episodes: 26,
      iu: TBL(2067, undefined, 'Macross Delta at 2067 (the Macross Delta article: "set in the year 2067, eight years after the events of Macross Frontier")', [MX, DELTA]),
      rel: rel('2016-04-03', '2016-09-25', DELTA, 'Wikipedia Macross Delta infobox: first = April 3, 2016, last = September 25, 2016, episodes = 26'),
    }],
  },
  // ---- Macross II (parallel) ----
  single({
    id: 'macross-ii-lovers-again', title: 'Super Dimensional Fortress Macross II: Lovers Again', type: 'animated-series', wiki: 'Super Dimensional Fortress Macross II: Lovers Again', continuity: 'macross-ii',
    studio: 'anime-international-company', platform: 'home-media', chars: [],
    notes: 'Six-episode OVA made without Studio Nue; Wikipedia: "considered an alternate universe by them" and "parallel world alternate continuity". Year 2092 comes from the CD booklet of the Original Soundtrack Vol. 2, cited by the Macross article. It is a sequel to the TV series in name only (separate continuity; a link, not shared order). A 1993 compilation film (150 minutes, 1993-06-04) is not included.',
    unitLabel: 'OVA series (1992)', episodes: 6, iu: TBL(2092, undefined, 'Macross II at 2092, from the Original Soundtrack Vol. 2 CD booklet cited there', [MX, M2]),
    rel: rel('1992-05-21', '1992-11-21', M2, 'Wikipedia Macross II infobox: first = May 21, 1992, last = November 21, 1992; 6 episodes per the Macross article table'),
    links: [{ to: 'super-dimension-fortress-macross', kind: 'sequel', note: 'Billed as a sequel to the 1982 series but a parallel world by Studio Nue standards' }],
  }),
  // ---- Retellings ----
  single({
    id: 'macross-do-you-remember-love', title: 'Macross: Do You Remember Love?', type: 'animated-film', wiki: 'Macross: Do You Remember Love?', continuity: 'macross-dyrl',
    studio: 'tatsunoko-production', platform: 'theatrical', chars: [],
    notes: 'Alternate telling of TV episodes 2 to 27. The chronology table gives two periods: 2009–2012 (the events told) and 2031 (a story-within-a-story in Macross 7, where it is a fictional movie). 2009–2012 is used as the in-universe span; 2031 is the date of the in-universe film.',
    unitLabel: 'Film (1984)', iu: TBL(2009, 2012, 'Do You Remember Love? at "2009–2012 / 2031 (story within a story in Macross 7)"', [MX, DYRL]),
    rel: rel('1984-07-21', null, DYRL, 'Wikipedia Macross: Do You Remember Love? infobox: released = 1984-07-21'),
    links: [{ to: 'super-dimension-fortress-macross', kind: 'remake', note: 'Alternate telling of the events of episodes 2 to 27 (Wikipedia)' }],
  }),
  single({
    id: 'macross-flash-back-2012', title: 'The Super Dimension Fortress Macross: Flash Back 2012', type: 'animated-series', wiki: 'The Super Dimension Fortress Macross: Flash Back 2012', continuity: 'macross-dyrl',
    studio: 'tatsunoko-production', platform: 'home-media', chars: [],
    notes: 'One-episode OVA (30 minutes), "Epilogue of the 1984 movie"; segments were added to the film\'s Perfect Edition.',
    unitLabel: 'OVA (1987)', iu: TBL(2012, undefined, 'Flash Back 2012 at 2012', [MX, FB12]),
    rel: rel('1987-06-21', null, FB12, 'Wikipedia Flash Back 2012 infobox: released = 21 June 1987'),
    links: [{ to: 'macross-do-you-remember-love', kind: 'continues', note: 'Epilogue of the 1984 film (Wikipedia)' }],
  }),
  single({
    id: 'macross-plus-movie-edition', title: 'Macross Plus: Movie Edition', type: 'animated-film', wiki: null, continuity: 'macross-plus-movie',
    studio: 'triangle-staff', platform: 'theatrical', chars: [], extra_sources: [MX, PLUS],
    notes: 'Re-edit of the OVA (115 minutes) with different editing and additional scenes. The Macross Plus article\'s film box gives 1995-08-27; the Macross article table says 1995/09, so the dates disagree by a few days to a month (the film box is used).',
    unitLabel: 'Film (1995)', iu: TBL(2040, undefined, 'Macross Plus: Movie Edition at 2040', [MX, PLUS]),
    rel: rel('1995-08-27', null, PLUS, 'Wikipedia Macross Plus, film box: released = August 27, 1995 (Macross table: 1995/09)'),
    links: [{ to: 'macross-plus', kind: 're-edit-of', note: 'Alternative movie version of the OVA (Wikipedia)' }],
  }),
  single({
    id: 'macross-frontier-the-false-songstress', title: 'Macross Frontier: The False Songstress', type: 'animated-film', wiki: null, continuity: 'macross-frontier-films',
    studio: 'satelight', platform: 'theatrical', chars: [], extra_sources: [MX, FR],
    notes: 'Theatrical adaptation of the 2008 TV series, released 2009-11-21.',
    unitLabel: 'Film (2009)', iu: TBL(2059, undefined, 'Macross Frontier: The False Songstress at 2059', [MX, FR]),
    rel: rel('2009-11-21', null, FR, 'Wikipedia Macross Frontier, film box: released = 2009-11-21'),
    links: [{ to: 'macross-frontier', kind: 'remake', note: 'Theatrical movie adaptation of the 2008 TV series (Wikipedia)' }],
  }),
  single({
    id: 'macross-frontier-the-wings-of-farewell', title: 'Macross Frontier: The Wings of Farewell', type: 'animated-film', wiki: null, continuity: 'macross-frontier-films',
    studio: 'satelight', platform: 'theatrical', chars: [], extra_sources: [MX, FR],
    notes: 'Sequel to the 2009 film, released 2011-02-26. The Macross article titles it "The Wings of Goodbye" in one place.',
    unitLabel: 'Film (2011)', iu: TBL(2059, undefined, 'Macross Frontier: The Wings of Farewell at 2059', [MX, FR]),
    rel: rel('2011-02-26', null, FR, 'Wikipedia Macross Frontier, film box: released = 2011-02-26'),
    links: [{ to: 'macross-frontier-the-false-songstress', kind: 'sequel', note: 'Sequel to the 2009 film (Wikipedia)' }],
  }),
  single({
    id: 'macross-delta-passionate-walkure', title: 'Macross Delta: Passionate Walküre', type: 'animated-film', wiki: null, continuity: 'macross-delta-films',
    studio: 'satelight', platform: 'theatrical', chars: [], extra_sources: [MX, DELTA],
    notes: 'Compilation film of the TV series "with some changes", released 2018-02-09.',
    unitLabel: 'Film (2018)', iu: TBL(2067, undefined, 'Macross Delta: Passionate Walküre at 2067', [MX, DELTA]),
    rel: rel('2018-02-09', null, DELTA, 'Wikipedia Macross Delta, film box: released = 2018-02-09'),
    links: [{ to: 'macross-delta', kind: 'remake', note: 'Compilation movie of the TV series, with some changes (Wikipedia)' }],
  }),
  single({
    id: 'macross-delta-zettai-live', title: 'Macross Delta: Zettai Live!!!!!!', type: 'animated-film', wiki: null, continuity: 'macross-delta-films',
    studio: 'satelight', platform: 'theatrical', chars: [], extra_sources: [MX, DELTA],
    notes: 'Sequel to Passionate Walküre. Date conflict inside Wikipedia: the Macross Delta article (infobox and text, citing Anime News Network) says 2021-10-08; the Macross article table says 2021/08/08. 2021-10-08 is used (disputed in the sources, better cited).',
    unitLabel: 'Film (2021)', iu: TBL(2067, undefined, 'Macross Delta: Zettai Live!!!!!! at 2067', [MX, DELTA]),
    rel: rel('2021-10-08', null, DELTA, 'Wikipedia Macross Delta: "On October 8, 2021, a new film, Macross Delta: Zettai Live!!!!!!, ... was released" (Macross table says 2021/08/08)'),
    links: [{ to: 'macross-delta-passionate-walkure', kind: 'sequel', note: 'Sequel to Passionate Walküre (Wikipedia)' }],
  }),
];

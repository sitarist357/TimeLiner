// Voltron seed, hand-written 2026-12-02 from Wikipedia revisions cited in each unit (see DATA_NOTES / research-voltron.json).
import type { SeedIU, SeedTitle } from './seed-kit.ts';
import { R, single } from './seed-kit.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const V = W('Voltron', 1389202516), V3D = W('Voltron:_The_Third_Dimension', 1387259655);
const VF = W('Voltron_Force', 1387259642), LD = W('Voltron:_Legendary_Defender', 1387259648), VC = W('Voltron_(comics)', 1370794251);
const VFILM = W('Voltron_(film)', 1389229977), VGAME = W('Voltron:_Defender_of_the_Universe_(video_game)', 1379278523), FOD = W('Voltron:_Fleet_of_Doom', 1371134345);
const UNDATED = (src: string[], extra = ''): SeedIU => R('Undated', `No in-universe year is given in the cited sources, so year is null and precision is relative.${extra ? ' ' + extra : ''}`, src);
const rel = (date: string, end: string | null, src: string, note: string) => ({ date, end, src, note });

const LD_SEASONS: [number, number, string][] = [
  [1, 13, '2016-06-10'], [2, 13, '2017-01-20'], [3, 7, '2017-08-04'], [4, 6, '2017-10-13'], [5, 6, '2018-03-02'], [6, 7, '2018-06-15'], [7, 13, '2018-08-10'], [8, 13, '2018-12-14'],
];
const LD_COMICS: [string, string, string, string, string][] = [
  ['voltron-ld-comics-v1', 'Voltron: Legendary Defender (Lion Forge, volume 1)', '2016-07-13', '2016-11-30', 'Five issues, #1 2016-07-13 to #5 2016-11-30 (issue table in the Legendary Defender article).'],
  ['voltron-ld-comics-v2', 'Voltron: Legendary Defender (Lion Forge, volume 2)', '2017-10-04', '2017-12-13', 'Five issues, #1 2017-10-04 to #5 2017-12-13 per the issue table. The same article says that at WonderCon 2017 the series was announced to debut in May 2017, so the dates conflict (the debut slipped or the table is wrong); the table dates are used.'],
  ['voltron-ld-comics-v3', 'Voltron: Legendary Defender (Lion Forge, volume 3)', '2018-07-11', '2018-11-14', 'Five issues, #1 2018-07-11 to #5 2018-11-14 (issue table).'],
];

export const SEED: SeedTitle[] = [
  {
    id: 'voltron-defender-of-the-universe', title: 'Voltron: Defender of the Universe', type: 'animated-series', wiki: 'Voltron (TV series)', continuity: 'voltron-classic',
    studio: 'world-events-productions', platform: 'first-run-syndication', chars: [],
    notes: "English-language re-edit of Toei's Beast King GoLion (Lion Force Voltron) and Armored Fleet Dairugger XV (Vehicle Team Voltron); 124 episodes in total (infobox). Units are in release order: the Lion Force run, the Vehicle Team run, then the second Lion Force batch. Beast King GoLion and Dairugger XV are not in the dataset, so there is no adapts link.",
    units: [
      { key: 'lion-force-1', label: 'Lion Force Voltron, first run (1984)', episodes: 52, iu: UNDATED([V]), rel: rel('1984-09-10', '1984-11-27', V, 'Wikipedia Voltron, Series overview: Lion Force Voltron start1 = 1984-09-10, end1 = 1984-11-27, episodes1 = 52') },
      { key: 'vehicle-team', label: 'Vehicle Team Voltron (1984–85)', episodes: 52, iu: UNDATED([V], 'Wikipedia describes the Vehicle Team as set in the "Near Universe", a different region from Arus; no date relation to Lion Force is given, so this order follows release.'), rel: rel('1984-12-14', '1985-02-18', V, 'Wikipedia Voltron, Series overview: Vehicle Team Voltron start1 = 1984-12-14, end1 = 1985-02-18, episodes1 = 52') },
      { key: 'lion-force-2', label: 'Lion Force Voltron, second batch (1985)', episodes: 20, iu: UNDATED([V]), rel: rel('1985-10-21', '1985-11-18', V, 'Wikipedia Voltron, Series overview: Lion Force Voltron start2 = 1985-10-21, end2 = 1985-11-18, episodes2 = 20') },
    ],
  },
  single({
    id: 'voltron-fleet-of-doom', title: 'Voltron: Fleet of Doom', type: 'special', wiki: 'Voltron: Fleet of Doom', continuity: 'voltron-classic',
    studio: 'world-events-productions', platform: 'first-run-syndication', chars: [],
    notes: 'One-off crossover special mixing GoLion and Dairugger XV footage with new Toei animation; made for the international market.',
    unitLabel: 'Special', iu: UNDATED([V, FOD], 'The special crosses the Lion Force and Vehicle Team casts; placed after the 1984–85 episodes by release date only.'),
    rel: rel('1986-09-10', null, FOD, 'Wikipedia Voltron: Fleet of Doom infobox: released = 1986-09-10'),
    links: [{ to: 'voltron-defender-of-the-universe', kind: 'crossover', note: 'Mixes Lion Force and Vehicle Team footage with new animation' }],
  }),
  {
    id: 'voltron-the-third-dimension', title: 'Voltron: The Third Dimension', type: 'animated-series', wiki: 'Voltron: The Third Dimension', continuity: 'voltron-classic',
    studio: 'netter-digital', platform: 'first-run-syndication', chars: [],
    notes: 'Wikipedia: a sequel to Lion Force Voltron, "set five years after the end of the series (ignoring episodes 53 to 72)". 26 episodes in two seasons (infobox).',
    links: [{ to: 'voltron-defender-of-the-universe', kind: 'sequel', note: 'Set five years after the end of the Lion Force series' }],
    units: [
      { key: 's1', label: 'Season 1 (1998–99)', season: 1, episodes: 17, iu: UNDATED([V3D], 'It is set five years after the Lion Force series (Wikipedia), but that is a relation, not a year.'), rel: rel('1998-09-12', '1999-05-22', V, 'Wikipedia Voltron, Series overview: The Third Dimension start1 = 1998-09-12, end1 = 1999-05-22, episodes1 = 17') },
      { key: 's2', label: 'Season 2 (1999–2000)', season: 2, episodes: 9, iu: UNDATED([V3D]), rel: rel('1999-10-09', '2000-02-19', V, 'Wikipedia Voltron, Series overview: The Third Dimension start2 = 1999-10-09, end2 = 2000-02-19, episodes2 = 9') },
    ],
  },
  single({
    id: 'voltron-force', title: 'Voltron Force', type: 'animated-series', wiki: 'Voltron Force', continuity: 'voltron-classic',
    studio: 'world-events-productions', platform: 'nicktoons', chars: [],
    notes: 'Wikipedia: "a sequel to the 1980s animated series Voltron and the 1999 CGI series Voltron: The Third Dimension". 26 episodes, one season.',
    unitLabel: 'Season 1 (2011–12)', iu: UNDATED([VF]), rel: rel('2011-06-16', '2012-04-25', VF, 'Wikipedia Voltron Force infobox: first_aired = 2011-06-16, last_aired = 2012-04-25, num_episodes = 26'),
    links: [
      { to: 'voltron-the-third-dimension', kind: 'sequel', note: 'Sequel to the 1980s series and The Third Dimension (Wikipedia)' },
      { to: 'voltron-defender-of-the-universe', kind: 'sequel', note: 'Sequel to the 1980s series (Wikipedia)' },
    ],
  }),
  single({
    id: 'voltron-defender-of-the-universe-game', title: 'Voltron: Defender of the Universe (video game)', type: 'video-game', wiki: 'Voltron: Defender of the Universe (video game)', continuity: 'voltron-classic',
    studio: 'behaviour-interactive', platform: 'multiple-game-platforms', chars: [], tier: 'adjacent',
    notes: 'Twin-stick shooter by Behaviour Interactive, published by THQ, "based on the Voltron television series" (the 1984 show). PlayStation 3 on 2011-11-29, Xbox 360 on 2011-11-30; the first date is used.',
    unitLabel: 'Game', iu: UNDATED([VGAME], 'A game tie-in to the 1984 series; no story position is sourced.'),
    rel: rel('2011-11-29', null, VGAME, 'Wikipedia infobox: released = PlayStation 3 November 29, 2011; Xbox 360 November 30, 2011'),
    links: [{ to: 'voltron-defender-of-the-universe', kind: 'adapts', note: 'Based on the 1984 television series' }],
  }),
  // Legendary Defender
  {
    id: 'voltron-legendary-defender', title: 'Voltron: Legendary Defender', type: 'animated-series', wiki: 'Voltron: Legendary Defender', continuity: 'voltron-legendary-defender',
    studio: 'dreamworks-animation-television', platform: 'netflix', chars: [],
    notes: 'DreamWorks Animation Television and World Events Productions with Studio Mir for Netflix; 78 episodes in 8 seasons (infobox).',
    units: LD_SEASONS.map(([s, eps, d]) => ({
      key: `s${s}`, label: `Season ${s}`, season: s, episodes: eps, iu: UNDATED([LD]),
      rel: rel(d, null, V, `Wikipedia Voltron, Series overview: Legendary Defender released${s} = ${d}, episodes${s} = ${eps}`),
    })),
  },
  ...LD_COMICS.map(([id, title, d, e, note]) => single({
    id, title, type: 'comic', wiki: null, continuity: 'voltron-legendary-defender', studio: 'lion-forge-comics', platform: 'print-comic', chars: [], tier: 'adjacent',
    notes: `Lion Forge tie-in miniseries to the Netflix show. ${note}`, extra_sources: [LD],
    unitLabel: 'Miniseries', iu: UNDATED([LD], 'A tie-in miniseries; no story position is sourced.'), rel: rel(d, e, LD, `Wikipedia Voltron: Legendary Defender, Comics section issue table: ${d} to ${e}`),
    links: [{ to: 'voltron-legendary-defender', kind: 'spinoff', note: 'Tie-in comic to the Netflix series' }],
  })),
  // Live-action film
  single({
    id: 'voltron-2027-film', title: 'Voltron', type: 'film', wiki: 'Voltron (film)', continuity: 'voltron-live-action',
    studio: 'amazon-mgm-studios', platform: 'prime-video', chars: [],
    notes: 'Live-action film directed by Rawson Marshall Thurber. Wikipedia (revision cited): "scheduled to be released globally on Amazon Prime Video on May 5, 2027" (direct to streaming, announced May 2026). Not yet released, so the date is a schedule.',
    unitLabel: 'Film', iu: UNDATED([VFILM], 'The cast list describes a later generation (King Alrin, son of Princess Allura), but the article gives no year, so none is entered.'),
    rel: rel('2027-05-05', null, VFILM, 'Wikipedia Voltron (film) infobox: released = 2027-05-05 (scheduled)'),
    links: [{ to: 'voltron-defender-of-the-universe', kind: 'adapts', note: 'Live-action adaptation of the 1980s animated series (Wikipedia)' }],
  }),
  // Comics
  single({
    id: 'voltron-modern-comics-1985', title: 'Voltron: Defender of the Universe', type: 'comic', wiki: null, continuity: 'voltron-comics-modern',
    studio: 'modern-comics', platform: 'print-comic', chars: [], extra_sources: [VC],
    notes: 'Wikipedia: "In 1985, Modern Comics, an imprint of Charlton Comics, produced a three-issue mini-series based on the Lion Voltron television show." Only the year is given.',
    unitLabel: 'Miniseries (3 issues)', iu: UNDATED([VC]), rel: rel('1985', null, VC, 'Wikipedia Voltron (comics), Modern Comics: "In 1985 ... three-issue limited series"'),
  }),
  single({
    id: 'voltron-devils-due-ongoing', title: "Voltron", type: 'comic', wiki: null, continuity: 'voltron-comics-devils-due',
    studio: 'devils-due-publishing', platform: 'print-comic', chars: [], extra_sources: [VC, V],
    notes: "Devil's Due's first Voltron run: a #0 issue, a five-issue miniseries and an ongoing series of eleven issues (a twelfth was unpublished). Wikipedia gives \"In 2002 ... announced it had acquired the rights\" and lists the run in the categories 2002 comics debuts and 2005 comics endings, so the 2002 start and 2005 end are category-only (inferred). Adapted as the 2007 motion comic Revelations.",
    unitLabel: 'Series', iu: UNDATED([VC]), rel: rel('2002', '2005', VC, "Wikipedia Voltron (comics): Devil's Due acquired rights in 2002; categories '2002 comics debuts' and '2005 comics endings' (category-only years, inferred)"),
  }),
  single({
    id: 'voltron-a-legend-forged', title: "Voltron: A Legend Forged", type: 'comic', wiki: null, continuity: 'voltron-comics-devils-due',
    studio: 'devils-due-publishing', platform: 'print-comic', chars: [], extra_sources: [VC, V],
    notes: "Five-issue miniseries; Wikipedia: \"In July 2008, a new five issue mini-series was released by Devil's Due, which picked up where the ongoing series left off\" and explored the origins of Lion Voltron from 12,000 years in the past.",
    unitLabel: 'Miniseries (5 issues)', iu: UNDATED([VC], 'The series tells the origin of Lion Voltron "from 12,000 years in the past to the present day", a span with no calendar.'),
    rel: rel('2008-07', null, VC, "Wikipedia Voltron (comics): \"In July 2008, a new five issue mini-series was released by Devil's Due\""),
    links: [{ to: 'voltron-devils-due-ongoing', kind: 'continues', note: 'Picked up where the ongoing series left off' }],
  }),
  single({
    id: 'voltron-dynamite-2011', title: 'Voltron', type: 'comic', wiki: null, continuity: 'voltron-comics-dynamite',
    studio: 'dynamite-entertainment', platform: 'print-comic', chars: [], extra_sources: [VC],
    notes: 'Wikipedia: "Dynamite released the Voltron comic series in December 2011 and it lasted 12 issues until May 2013."',
    unitLabel: 'Series (12 issues)', iu: UNDATED([VC]), rel: rel('2011-12', '2013-05', VC, 'Wikipedia Voltron (comics), Dynamite: "December 2011 ... 12 issues until May 2013"'),
  }),
  single({
    id: 'voltron-year-one', title: 'Voltron: Year One (Dynamite)', type: 'comic', wiki: null, continuity: 'voltron-comics-dynamite',
    studio: 'dynamite-entertainment', platform: 'print-comic', chars: [], extra_sources: [VC],
    notes: 'Wikipedia: "a 6-issue series called Voltron: Year One in 2012". Only the year is given.',
    unitLabel: 'Series (6 issues)', iu: UNDATED([VC]), rel: rel('2012', null, VC, 'Wikipedia Voltron (comics), Dynamite: "6-issue series called Voltron: Year One in 2012"'),
  }),
  single({
    id: 'voltron-from-the-ashes', title: 'Voltron: From the Ashes (Dynamite)', type: 'comic', wiki: null, continuity: 'voltron-comics-dynamite',
    studio: 'dynamite-entertainment', platform: 'print-comic', chars: [], extra_sources: [VC, V],
    notes: 'Written by Cullen Bunn, art by Blacky Shepherd. The Voltron article says Dynamite released it in September 2015; the comics article says the 6-issue series ran 2015–16. September 2015 is used.',
    unitLabel: 'Series (6 issues)', iu: UNDATED([VC]), rel: rel('2015-09', null, V, 'Wikipedia Voltron, Comic books 2010s: "In September 2015, Dynamite released Voltron: From The Ashes"'),
  }),
];

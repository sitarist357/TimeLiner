// Tron seed, hand-written 2026-12-03 from Wikipedia revisions cited in each unit (see research-tron.json).
import type { SeedTitle } from './seed-kit.ts';
import { R, Y, single } from './seed-kit.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const FR = W('Tron_(franchise)', 1383967209), T82 = W('Tron', 1388489478), TL = W('Tron:_Legacy', 1388645236), TA = W('Tron:_Ares', 1389293489);
const TU = W('Tron:_Uprising', 1387258138), DOT = W('Discs_of_Tron', 1385482305), T20 = W('Tron_2.0', 1379573662), TE = W('Tron:_Evolution', 1388486033);
const TI = W('Tron:_Identity', 1350367324), TC = W('Tron:_Catalyst', 1382454695), TB = W('Tron:_Betrayal', 1354567948);
const rel = (date: string, end: string | null, src: string, note: string) => ({ date, end, src, note });
const CHRON = 'No in-universe year is stated; the position follows the "Tron story chronology" box in the franchise article.';

export const SEED: SeedTitle[] = [
  single({
    id: 'tron-1982', title: 'Tron', type: 'film', wiki: 'Tron', continuity: 'tron-main', studio: 'walt-disney-pictures', platform: 'theatrical', chars: [],
    notes: 'Kevin Flynn is digitized into the ENCOM mainframe and fights alongside the security program Tron. Directed by Steven Lisberger.',
    unitLabel: 'Film', iu: R('Undated', 'No in-universe year is stated in the cited sources; first entry of the story chronology.', [FR]),
    rel: rel('1982-07-09', null, T82, 'Wikipedia Tron infobox: released = 1982-07-09'),
  }),
  single({
    id: 'tron-discs-of-tron', title: 'Discs of Tron', type: 'video-game', wiki: 'Discs of Tron', continuity: 'tron-main', studio: 'midway', platform: 'arcade', tier: 'adjacent', chars: [],
    notes: "Second Tron arcade game, a single disc-battle game between Tron and Sark inspired by the film's jai alai sequence; later ported to Xbox Live Arcade (2008) and included in the Tron 2.0 mobile release (2004). It is not in the franchise chronology, so it is placed after the film as an adjacent tie-in (judgement call).",
    links: [{ to: 'tron-1982', kind: 'references', note: "Based on the film's disc battles" }],
    unitLabel: 'Arcade game', iu: R('Undated', 'The game has no story placement in the cited sources.', [DOT]),
    rel: rel('1983-09', null, DOT, 'Wikipedia Discs of Tron infobox: release = Arcade NA September 1983 (Xbox 360 NA 2008-02-13)'),
  }),
  single({
    id: 'tron-betrayal', title: 'Tron: Betrayal', type: 'comic', wiki: 'Tron: Betrayal', continuity: 'tron-main', studio: 'marvel-comics', platform: 'print-comic', chars: [],
    notes: 'Two-issue Marvel Comics miniseries, the official lead-in to Tron: Legacy; Flynn builds the Grid and creates Clu 2, and the ISOs appear.',
    links: [{ to: 'tron-legacy', kind: 'feeds-into', note: 'Official lead-in to Tron: Legacy' }],
    unitLabel: 'Miniseries (2 issues)', iu: Y(1983, '1983', 'stated', 'Wikipedia Tron: Betrayal: "The series is set in 1983, shortly after the events of the original film Tron."', [TB]),
    rel: rel('2010-10', null, TB, 'Wikipedia Tron: Betrayal: "published by Marvel Comics beginning in October 2010"'),
  }),
  single({
    id: 'tron-evolution', title: 'Tron: Evolution', type: 'video-game', wiki: 'Tron: Evolution', continuity: 'tron-main', studio: 'propaganda-games', platform: 'playstation-3', chars: [],
    notes: 'Action-adventure tie-in to Tron: Legacy published by Disney Interactive Studios; takes place before the film. Released for Windows, Xbox 360, PlayStation 3 and PlayStation Portable.',
    links: [{ to: 'tron-legacy', kind: 'feeds-into', note: 'Takes place before Tron: Legacy' }],
    unitLabel: 'Game', iu: R('Before Tron: Legacy', CHRON + ' Wikipedia: the game takes place before the events of the film.', [FR, TE]),
    rel: rel('2010-11-25', null, TE, 'Wikipedia Tron: Evolution infobox: released = AU November 25, 2010 (PC, PS3); EU November 26; NA December 7, 2010'),
  }),
  {
    id: 'tron-uprising', title: 'Tron: Uprising', type: 'animated-series', wiki: 'Tron: Uprising', continuity: 'tron-main', studio: 'disney-television-animation', platform: 'disney-xd', chars: [],
    notes: 'Disney XD animated series (one season, 19 episodes) following Beck, who becomes the warrior Tron in a revolution against Clu 2.0. Wikipedia: it takes place between the events of Tron and Tron: Legacy.',
    links: [{ to: 'tron-legacy', kind: 'feeds-into', note: 'Set between Tron and Tron: Legacy' }],
    units: [
      { key: 's1', label: 'Season 1', season: 1, episodes: 19, iu: R('Between Tron and Tron: Legacy', CHRON + ' Wikipedia: "the series takes place between the events of the films Tron (1982) and Tron: Legacy (2010)".', [TU, FR]), rel: rel('2012-05-18', '2013-01-28', TU, 'Wikipedia Tron: Uprising infobox: first_aired = 2012-05-18, last_aired = 2013-01-28, num_episodes = 19') },
    ],
  },
  single({
    id: 'tron-legacy', title: 'Tron: Legacy', type: 'film', wiki: 'Tron: Legacy', continuity: 'tron-main', studio: 'walt-disney-pictures', platform: 'theatrical', chars: [],
    notes: "Set 27 years after the first film: Kevin Flynn's son Sam is drawn into the Grid his father built. Directed by Joseph Kosinski; the canon sequel to the 1982 film (it retconned Tron 2.0).",
    links: [
      { to: 'tron-1982', kind: 'sequel', note: 'Set 27 years after the first film' },
      { to: 'tron-2-0', kind: 'ignores', note: 'Wikipedia: Tron 2.0 was retconned by the plot of Tron: Legacy' },
    ],
    unitLabel: 'Film', iu: R('27 years after Tron', 'Wikipedia (franchise article): "Set 27 years after the events of the first film"; no year is stated for the first film itself, so no year is given here.', [FR, TL]),
    rel: rel('2010-12-17', null, TL, 'Wikipedia Tron: Legacy infobox: released = 2010-11-30 (Tokyo premiere, not counted), 2010-12-17 United States'),
  }),
  single({
    id: 'tron-identity', title: 'Tron: Identity', type: 'video-game', wiki: 'Tron: Identity', continuity: 'tron-main', studio: 'bithell-games', platform: 'switch', chars: [],
    notes: 'Visual-novel puzzle game by Bithell Games; the player is the program Query investigating an explosion in a secure vault. Released for macOS, Nintendo Switch and Windows.',
    links: [{ to: 'tron-legacy', kind: 'sequel', note: 'Set thirteen years after Tron: Legacy' }],
    unitLabel: 'Game', iu: R('13 years after Tron: Legacy', 'Wikipedia: "Set thirteen years after the film Tron: Legacy (2010)"; no year is stated.', [TI, FR]),
    rel: rel('2023-04-11', null, TI, 'Wikipedia Tron: Identity infobox: released = WW April 11, 2023'),
  }),
  single({
    id: 'tron-catalyst', title: 'Tron: Catalyst', type: 'video-game', wiki: 'Tron: Catalyst', continuity: 'tron-main', studio: 'bithell-games', platform: 'windows', chars: [],
    notes: 'Isometric action-adventure by Bithell Games, published by Big Fan Games (Devolver Digital); the sequel to Tron: Identity. The player is the courier program Exo in the Arq Grid.',
    links: [{ to: 'tron-identity', kind: 'sequel', note: 'Sequel to Tron: Identity' }],
    unitLabel: 'Game', iu: R('After Tron: Identity', CHRON + ' Wikipedia: the game is the sequel to Tron: Identity.', [TC, FR]),
    rel: rel('2025-06-17', null, TC, 'Wikipedia Tron: Catalyst infobox: released = WW June 17, 2025'),
  }),
  single({
    id: 'tron-ares', title: 'Tron: Ares', type: 'film', wiki: 'Tron: Ares', continuity: 'tron-main', studio: 'walt-disney-pictures', platform: 'theatrical', chars: [],
    notes: 'Directed by Joachim Ronning, starring Jared Leto as the program Ares sent into the real world by Julian Dillinger, grandson of Ed Dillinger. Same chronology as the earlier films per the franchise article; it takes place on the Dillinger Grid and in the real world.',
    links: [{ to: 'tron-legacy', kind: 'sequel', note: 'Set fifteen years after Tron: Legacy' }],
    unitLabel: 'Film', iu: R('15 years after Tron: Legacy', 'Wikipedia (franchise article): "Set fifteen years after the events of the second film"; no year is stated.', [FR, TA]),
    rel: rel('2025-10-10', null, TA, 'Wikipedia Tron: Ares infobox: released = 2025-10-06 (Los Angeles premiere, not counted), 2025-10-10 United States'),
  }),
  single({
    id: 'tron-2-0', title: 'Tron 2.0', type: 'video-game', wiki: 'Tron 2.0', continuity: 'tron-2-0', studio: 'monolith-productions', platform: 'windows', chars: [],
    notes: "First-person shooter published by Buena Vista Interactive; ENCOM has been taken over by FCon and Alan Bradley's son Jet is digitized. Ports include Tron 2.0: Killer App (Xbox, Game Boy Advance, 2004).",
    links: [{ to: 'tron-1982', kind: 'sequel', note: 'Wikipedia: the game is a sequel to the original 1982 film' }],
    unitLabel: 'Game', iu: R('After Tron (1982)', 'Wikipedia: a sequel to the 1982 film, but set in an alternate continuity from later entries and retconned by Tron: Legacy; no year is stated.', [T20]),
    rel: rel('2003-08-26', null, T20, 'Wikipedia Tron 2.0 infobox: released = Windows NA August 26, 2003 (AU August 28, EU September 19, 2003)'),
  }),
];

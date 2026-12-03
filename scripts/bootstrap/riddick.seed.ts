// Riddick seed, hand-written 2026-12-03 from Wikipedia revisions cited in each unit (see research-riddick.json).
import type { SeedIU, SeedTitle } from './seed-kit.ts';
import { R, single } from './seed-kit.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const FR = W('The_Chronicles_of_Riddick_(franchise)', 1370738187), PB = W('Pitch_Black_(film)', 1380579123), CR = W('The_Chronicles_of_Riddick', 1384892278);
const DF = W('The_Chronicles_of_Riddick:_Dark_Fury', 1361837824), RD = W('Riddick_(film)', 1381536154);
const BB = W('The_Chronicles_of_Riddick:_Escape_from_Butcher_Bay', 1389252576), DA = W('The_Chronicles_of_Riddick:_Assault_on_Dark_Athena', 1386321609);
const rel = (date: string, end: string | null, src: string, note: string) => ({ date, end, src, note });
const UNDATED = (src: string[], extra = ''): SeedIU => R('Undated', `No in-universe year is given in the cited sources, so year is null and precision is relative.${extra ? ' ' + extra : ''}`, src);

export const SEED: SeedTitle[] = [
  single({
    id: 'riddick-escape-from-butcher-bay', title: 'The Chronicles of Riddick: Escape from Butcher Bay', type: 'video-game', wiki: 'The Chronicles of Riddick: Escape from Butcher Bay', continuity: 'riddick-main',
    studio: 'starbreeze-studios', platform: 'xbox', chars: [],
    notes: "First-person stealth action game by Starbreeze Studios and Tigon Studios, published by Vivendi Universal Games; Riddick's escape from the Butcher Bay prison. Released for Xbox and Windows.",
    unitLabel: 'Game', iu: UNDATED([FR, BB], 'Wikipedia: the game "acts as a prequel to Pitch Black".'),
    rel: rel('2004-06-01', null, BB, 'Wikipedia Escape from Butcher Bay infobox: released = Xbox NA June 1, 2004; EU August 13, 2004; Windows EU December 3, 2004'),
  }),
  single({
    id: 'riddick-assault-on-dark-athena', title: 'The Chronicles of Riddick: Assault on Dark Athena', type: 'video-game', wiki: 'The Chronicles of Riddick: Assault on Dark Athena', continuity: 'riddick-main',
    studio: 'starbreeze-studios', platform: 'windows', chars: [],
    notes: 'Published by Atari; includes an enhanced remake of Escape from Butcher Bay plus a new campaign set after it. Released for PlayStation 3, Xbox 360, Windows and (2010) Mac OS X.',
    links: [{ to: 'riddick-escape-from-butcher-bay', kind: 'remake', note: 'Includes an enhanced remake of Escape from Butcher Bay' }],
    unitLabel: 'Game', iu: UNDATED([FR, DA], 'Wikipedia: it "covers events between the previous game and Pitch Black".'),
    rel: rel('2009-04-07', null, DA, 'Wikipedia Assault on Dark Athena infobox: released = Windows, PS3, X360 NA April 7, 2009; EU April 24, 2009; Mac OS X April 16, 2010'),
  }),
  single({
    id: 'riddick-pitch-black', title: 'Pitch Black', type: 'film', wiki: 'Pitch Black (film)', continuity: 'riddick-main', studio: 'universal-pictures', platform: 'theatrical', chars: [],
    notes: 'Convict Riddick and the survivors of the crashed ship Hunter Gratzner face flying creatures on a desert planet. Directed by David Twohy; US distribution by USA Films, international by Universal.',
    unitLabel: 'Film', iu: UNDATED([FR, PB]),
    rel: rel('2000-02-18', null, PB, 'Wikipedia Pitch Black infobox: released = 2000-02-18'),
  }),
  single({
    id: 'riddick-dark-fury', title: 'The Chronicles of Riddick: Dark Fury', type: 'animated-film', wiki: 'The Chronicles of Riddick: Dark Fury', continuity: 'riddick-main', studio: 'universal-cartoon-studios', platform: 'home-video', chars: [],
    notes: 'Anime-influenced animated short (35 minutes) directed by Peter Chung, made for DVD; Riddick, Jack and Imam run into a mercenary ship. Wikipedia: it "acts as a bridge" between Pitch Black and The Chronicles of Riddick.',
    unitLabel: 'Short film', iu: UNDATED([FR, DF], 'Wikipedia: it takes place shortly after Pitch Black.'),
    rel: rel('2004-06-15', null, DF, 'Wikipedia Dark Fury infobox: released = 2004-06-15 (direct-to-video)'),
  }),
  single({
    id: 'riddick-the-chronicles-of-riddick', title: 'The Chronicles of Riddick', type: 'film', wiki: 'The Chronicles of Riddick', continuity: 'riddick-main', studio: 'one-race-films', platform: 'theatrical', chars: [],
    notes: 'Five years after Pitch Black, Riddick is pulled into a war with the Necromonger army. Directed by David Twohy; a director\'s cut runs 135 minutes.',
    unitLabel: 'Film', iu: UNDATED([FR, CR], 'Wikipedia: set five years after Pitch Black; no year is stated.'),
    rel: rel('2004-06-11', null, CR, 'Wikipedia The Chronicles of Riddick infobox: released = 2004-06-11'),
  }),
  single({
    id: 'riddick-2013', title: 'Riddick', type: 'film', wiki: 'Riddick (film)', continuity: 'riddick-main', studio: 'one-race-films', platform: 'theatrical', chars: [],
    notes: 'Betrayed by the Necromongers and left for dead on a desolate planet, Riddick fights alien predators and bounty hunters. The third film, a sequel to The Chronicles of Riddick; directed by David Twohy.',
    unitLabel: 'Film', iu: UNDATED([FR, RD]),
    rel: rel('2013-09-06', null, RD, 'Wikipedia Riddick infobox: released = 2013-09-06'),
  }),
  single({
    id: 'riddick-furya', title: 'Riddick: Furya', type: 'film', wiki: 'The Chronicles of Riddick (franchise)', continuity: 'riddick-main', studio: 'one-race-films', platform: 'theatrical', chars: [],
    notes: 'Announced fourth film, in development. Wikipedia (franchise article): first discussed in 2014, officially announced as Riddick: Furya in February 2023 with David Twohy writing and directing and Vin Diesel returning. No release date and no production start is given in that article, so the date is left empty; it is not placed in the story by any source.',
    links: [{ to: 'riddick-2013', kind: 'sequel', note: 'Fourth film of the series' }],
    unitLabel: 'Film (in development)', iu: R('Not yet placed (unreleased)', 'The film is unreleased and no source places it in the story.', [FR], 'disputed'),
    rel: { date: null, src: null, note: 'No release date in the cited Wikipedia article (in development, announced Feb 2023).' },
  }),
];

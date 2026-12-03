// Castlevania seed, hand-written 2026-12-03 from Wikipedia revisions cited in each unit (see research-castlevania.json).
import type { SeedIU, SeedTitle } from './seed-kit.ts';
import { R, Y, single } from './seed-kit.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const CHRON = W('Template:Castlevania_chronology', 1383841092), SERIES = W('Castlevania', 1388657878);
const CHRON_Q = "Wikipedia Template:Castlevania chronology (cites Konami's 2007 Japanese timeline page and the 2006 poster 'Castlevania The Timeline')";
const NETFLIX = W('Castlevania_(TV_series)', 1387197651), NOC = W('Castlevania:_Nocturne', 1387197658);
const rel = (date: string, end: string | null, src: string, note: string) => ({ date, end, src, note });
const yr = (y: number, game: string, src: string[] = [CHRON]): SeedIU =>
  Y(y, String(y), 'stated', `${CHRON_Q} lists '${y} - ${game}'.`, src);
const retcon = (y: number, game: string): SeedIU =>
  Y(y, String(y), 'disputed', `${CHRON_Q} lists '${y} - ${game}' but marks it as retconned. The series article says Konami excluded this game from the official chronology (Igarashi, 2002; still excluded on the 2007 Japanese site), so the year is the pre-retcon placement only.`, [CHRON, SERIES]);
const placed = (after: string, extra = ''): SeedIU =>
  R('Undated (placed after ' + after + ')', `The Konami chronology cited by Wikipedia gives no year for this game, so none is entered. It is placed after ${after} (the game it remakes or re-imagines) by judgement.${extra ? ' ' + extra : ''}`, [CHRON, SERIES]);

interface G {
  id: string; title: string; wiki: string; rev: number; cont?: string; studio?: string; platform: string; date: string; relNote: string; iu: SeedIU;
  notes: string; tier?: 'adjacent'; links?: { to: string; kind: string; note?: string }[];
}
const game = (g: G): SeedTitle => single({
  id: g.id, title: g.title, type: 'video-game', wiki: g.wiki, continuity: g.cont ?? 'castlevania-original', studio: g.studio ?? 'konami', platform: g.platform, chars: [],
  ...(g.tier ? { tier: g.tier } : {}), notes: g.notes, unitLabel: 'Game', iu: g.iu,
  rel: rel(g.date, null, W(g.wiki.replace(/ /g, '_'), g.rev), g.relNote), links: g.links,
});
const rn = (page: string, text: string) => `Wikipedia ${page} infobox: released = ${text}`;

export const SEED: SeedTitle[] = [
  game({ id: 'castlevania-lament-of-innocence', title: 'Castlevania: Lament of Innocence', wiki: 'Castlevania: Lament of Innocence', rev: 1378070417, studio: 'konami-computer-entertainment-tokyo', platform: 'playstation-2', date: '2003-10-21',
    relNote: rn('Castlevania: Lament of Innocence', 'PlayStation 2 NA October 21, 2003; JP November 27, 2003; EU February 13, 2004; AUS February 20, 2004 (earliest used)'),
    iu: Y(1094, '1094', 'stated', "Wikipedia Castlevania: Lament of Innocence: 'chronologically the first game in the Castlevania series. Set in 1094'. The chronology template agrees.", [W('Castlevania:_Lament_of_Innocence', 1378070417), CHRON]),
    notes: 'Chronologically the first game: the origin of the Belmont clan and the Vampire Killer whip.' }),
  game({ id: 'castlevania-legends', title: 'Castlevania Legends', wiki: 'Castlevania Legends', rev: 1387510789, studio: 'konami-computer-entertainment-nagoya', platform: 'game-boy', date: '1997-11-27', tier: 'adjacent',
    relNote: rn('Castlevania Legends', 'JP November 27, 1997; NA March 11, 1998; EU 1998'), iu: retcon(1450, 'Legends'),
    notes: 'Retconned out of the official chronology by Koji Igarashi in 2002 because it conflicted with the series plot; he called it a subseries.' }),
  game({ id: 'castlevania-dracula-s-curse', title: "Castlevania III: Dracula's Curse", wiki: "Castlevania III: Dracula's Curse", rev: 1388907593, platform: 'nes', date: '1989-12-22',
    relNote: rn("Castlevania III: Dracula's Curse", 'NES JP December 22, 1989; NA September 19, 1990; EU May 1992 (earliest used)'), iu: yr(1476, "Dracula's Curse"),
    notes: "The 1989 NES prequel starring Trevor Belmont. Netflix's Castlevania adapts it in its first two seasons." }),
  game({ id: 'castlevania-curse-of-darkness', title: 'Castlevania: Curse of Darkness', wiki: 'Castlevania: Curse of Darkness', rev: 1386597754, platform: 'playstation-2', date: '2005-11-01',
    relNote: rn('Castlevania: Curse of Darkness', 'NA November 1, 2005; JP November 24, 2005; EU February 17, 2006'), iu: yr(1479, 'Curse of Darkness'),
    notes: "Follows Dracula's Curse in the chronology (1479)." }),
  game({ id: 'castlevania-belmonts-curse', title: "Castlevania: Belmont's Curse", wiki: "Castlevania: Belmont's Curse", rev: 1389145060, studio: 'evil-empire', platform: 'multiple-game-platforms', date: '2026-10-15',
    relNote: rn("Castlevania: Belmont's Curse", '15 October 2026 (PS5, Xbox Series, Windows; Switch later in 2026)'),
    iu: Y(1499, '1499', 'stated', "Wikipedia Castlevania: Belmont's Curse: 'takes place in 1499 within the series' original timeline'; the chronology template agrees.", [W("Castlevania:_Belmont's_Curse", 1389145060), CHRON]),
    notes: 'Evil Empire (with advice from Motion Twin) for Konami; described as the 26th main entry, announced February 2026. Set in Paris.' }),
  game({ id: 'castlevania-the-adventure', title: 'Castlevania: The Adventure', wiki: 'Castlevania: The Adventure', rev: 1387541706, platform: 'game-boy', date: '1989-10-27',
    relNote: rn('Castlevania: The Adventure', 'JP October 27, 1989; NA December 1989; PAL August 8, 1991'), iu: yr(1576, 'The Adventure'),
    notes: 'Game Boy game starring Christopher Belmont; remade as The Adventure ReBirth (2009).' }),
  game({ id: 'castlevania-the-adventure-rebirth', title: 'Castlevania: The Adventure ReBirth', wiki: 'Castlevania: The Adventure ReBirth', rev: 1386309926, platform: 'wiiware', date: '2009-10-27',
    relNote: rn('Castlevania: The Adventure ReBirth', 'JP October 27, 2009; NA December 28, 2009; PAL February 26, 2010 (earliest used)'), iu: placed('The Adventure'),
    notes: 'WiiWare remake of The Adventure.', links: [{ to: 'castlevania-the-adventure', kind: 'remake', note: 'Remake' }] }),
  game({ id: 'castlevania-belmonts-revenge', title: "Castlevania II: Belmont's Revenge", wiki: "Castlevania II: Belmont's Revenge", rev: 1388907439, platform: 'game-boy', date: '1991-07-12',
    relNote: rn("Castlevania II: Belmont's Revenge", 'Game Boy JP July 12, 1991; NA August 1991; EU November 26, 1992'), iu: yr(1591, "Belmont's Revenge"),
    notes: 'Game Boy sequel to The Adventure (Christopher Belmont, 1591).', links: [{ to: 'castlevania-the-adventure', kind: 'sequel', note: 'Game Boy sequel' }] }),
  game({ id: 'castlevania-1986', title: 'Castlevania', wiki: 'Castlevania (1986 video game)', rev: 1388906526, platform: 'famicom-disk-system', date: '1986-09-26',
    relNote: rn('Castlevania (1986 video game)', 'Famicom Disk System JP September 26, 1986; NES NA April 30, 1987'),
    iu: yr(1691, 'Castlevania (1986 video game)', [CHRON, W('Super_Castlevania_IV', 1388907352)]),
    notes: 'The first game, starring Simon Belmont. Super Castlevania IV retells it on the SNES (the article places it in 1691 Transylvania).' }),
  game({ id: 'castlevania-vampire-killer', title: 'Vampire Killer', wiki: 'Vampire Killer', rev: 1385279583, platform: 'msx2', date: '1986-10-30',
    relNote: rn('Vampire Killer', 'MSX2 JP October 30, 1986; EU 1987'), iu: placed('Castlevania (1986)'),
    notes: 'MSX2 game released a month after the first Castlevania; a different, non-linear game with the same premise.' }),
  game({ id: 'castlevania-chronicles', title: 'Castlevania Chronicles', wiki: 'Castlevania Chronicles', rev: 1380482275, platform: 'x68000', date: '1993-07-23',
    relNote: rn('Castlevania Chronicles', 'X68000 (Akumajo Dracula) JP July 23, 1993; PlayStation JP May 24, 2001, NA October 9, 2001'), iu: placed('Castlevania (1986)'),
    notes: 'Originally the 1993 X68000 game Akumajo Dracula, a reimagining of the first Castlevania; PlayStation version in 2001.', links: [{ to: 'castlevania-1986', kind: 'remake', note: 'Reimagining of the first game' }] }),
  game({ id: 'castlevania-haunted-castle', title: 'Haunted Castle', wiki: 'Haunted Castle (video game)', rev: 1387773769, platform: 'arcade', date: '1987-12-26',
    relNote: rn('Haunted Castle (video game)', 'Arcade NA/EU December 26, 1987; JP February 22, 1988'), iu: placed('Castlevania (1986)', 'The 2024 remake Haunted Castle Revisited is part of the Castlevania Dominus Collection and is not listed separately.'),
    notes: 'Arcade game with Simon Belmont; not on the Konami chronology.' }),
  game({ id: 'castlevania-simons-quest', title: "Castlevania II: Simon's Quest", wiki: "Castlevania II: Simon's Quest", rev: 1387509629, platform: 'famicom-disk-system', date: '1987-08-28',
    relNote: rn("Castlevania II: Simon's Quest", 'Famicom Disk System JP August 28, 1987; NES NA November 24, 1988; PAL February 1990'), iu: yr(1698, "Simon's Quest"),
    notes: 'Sequel to the first game.', links: [{ to: 'castlevania-1986', kind: 'sequel', note: 'Sequel' }] }),
  game({ id: 'castlevania-harmony-of-dissonance', title: 'Castlevania: Harmony of Dissonance', wiki: 'Castlevania: Harmony of Dissonance', rev: 1389101272, studio: 'konami-computer-entertainment-tokyo', platform: 'game-boy-advance', date: '2002-06-06',
    relNote: rn('Castlevania: Harmony of Dissonance', 'JP June 6, 2002; NA September 17, 2002; EU October 11, 2002'),
    iu: Y(1748, '1748', 'stated', "Wikipedia Castlevania: Harmony of Dissonance: 'set in the year 1748, fifty years after Simon Belmont vanquished Dracula'. The chronology template agrees.", [W('Castlevania:_Harmony_of_Dissonance', 1389101272), CHRON]),
    notes: 'Starring Juste Belmont, grandson of Simon.' }),
  game({ id: 'castlevania-rondo-of-blood', title: 'Castlevania: Rondo of Blood', wiki: 'Castlevania: Rondo of Blood', rev: 1384195657, platform: 'pc-engine-super-cd-rom2', date: '1993-10-29',
    relNote: rn('Castlevania: Rondo of Blood', 'PC Engine Super CD-ROM2 JP October 29, 1993'),
    iu: Y(1792, '1792', 'stated', `${CHRON_Q} lists '1792 - Rondo of Blood'. The Rondo of Blood article also says the Nocturne series is set in France in 1792 with Richter Belmont and Maria Renard.`, [CHRON, W('Castlevania:_Rondo_of_Blood', 1384195657)]),
    notes: 'Richter Belmont rescues Annette and Maria Renard; not localised in English until The Dracula X Chronicles (2007).' }),
  game({ id: 'castlevania-dracula-x', title: 'Castlevania: Dracula X', wiki: 'Castlevania: Dracula X', rev: 1389101147, platform: 'super-nintendo-entertainment-system', date: '1995-07-21',
    relNote: rn('Castlevania: Dracula X', 'SNES JP July 21, 1995; NA September 1995; EU February 22, 1996; AUS June 22, 1996'), iu: placed('Rondo of Blood'),
    notes: 'SNES re-imagining of Rondo of Blood.', links: [{ to: 'castlevania-rondo-of-blood', kind: 'remake', note: 'SNES re-imagining of Rondo of Blood' }] }),
  game({ id: 'castlevania-dracula-x-chronicles', title: 'Castlevania: The Dracula X Chronicles', wiki: 'Castlevania: The Dracula X Chronicles', rev: 1386598058, platform: 'playstation-portable', date: '2007-10-23',
    relNote: rn('Castlevania: The Dracula X Chronicles', 'PSP NA October 23, 2007; JP November 8, 2007; EU February 15, 2008; AUS April 9, 2008'), iu: placed('Rondo of Blood'),
    notes: 'PSP remake of Rondo of Blood that also includes the original and Symphony of the Night.', links: [{ to: 'castlevania-rondo-of-blood', kind: 'remake', note: 'Remake of Rondo of Blood' }] }),
  game({ id: 'castlevania-symphony-of-the-night', title: 'Castlevania: Symphony of the Night', wiki: 'Castlevania: Symphony of the Night', rev: 1389046774, studio: 'konami-computer-entertainment-tokyo', platform: 'playstation', date: '1997-03-20',
    relNote: rn('Castlevania: Symphony of the Night', 'PlayStation JP March 20, 1997; NA October 3, 1997; PAL November 1, 1997'), iu: yr(1797, 'Symphony of the Night'),
    notes: 'Starring Alucard; follows Rondo of Blood (1792 to 1797 in the chronology).', links: [{ to: 'castlevania-rondo-of-blood', kind: 'sequel', note: 'Follows Rondo of Blood five years later in the chronology' }] }),
  game({ id: 'castlevania-order-of-ecclesia', title: 'Castlevania: Order of Ecclesia', wiki: 'Castlevania: Order of Ecclesia', rev: 1386309912, platform: 'nintendo-ds', date: '2008-10-21',
    relNote: rn('Castlevania: Order of Ecclesia', 'NA October 21, 2008; JP October 23, 2008; EU February 6, 2009; AUS March 12, 2009'),
    iu: Y(1800, '1800s', 'stated', `${CHRON_Q} lists '1800s - Order of Ecclesia' without a single year.`, [CHRON], undefined, 'approx'),
    notes: 'Nintendo DS game starring Shanoa.' }),
  game({ id: 'castlevania-circle-of-the-moon', title: 'Castlevania: Circle of the Moon', wiki: 'Castlevania: Circle of the Moon', rev: 1389101104, studio: 'konami-computer-entertainment-kobe', platform: 'game-boy-advance', date: '2001-03-21', tier: 'adjacent',
    relNote: rn('Castlevania: Circle of the Moon', 'GBA JP March 21, 2001; NA June 11, 2001; PAL June 22, 2001'), iu: retcon(1830, 'Circle of the Moon'),
    notes: 'Wikipedia: set in 1830 Europe. Retconned out of the official chronology; Igarashi said the development team intended it as a stand-alone title.' }),
  game({ id: 'castlevania-legacy-of-darkness', title: 'Castlevania: Legacy of Darkness', wiki: 'Castlevania: Legacy of Darkness', rev: 1380725159, studio: 'konami-computer-entertainment-kobe', platform: 'nintendo-64', date: '1999-12-08', tier: 'adjacent',
    relNote: rn('Castlevania: Legacy of Darkness', 'NA December 8, 1999; JP December 25, 1999; EU March 3, 2000'), iu: retcon(1844, 'Legacy of Darkness'),
    notes: 'Expanded version of the 1999 Nintendo 64 game; retconned out of the official chronology.' }),
  game({ id: 'castlevania-64', title: 'Castlevania (Nintendo 64)', wiki: 'Castlevania (1999 video game)', rev: 1387333555, studio: 'konami-computer-entertainment-kobe', platform: 'nintendo-64', date: '1999-01-26', tier: 'adjacent',
    relNote: rn('Castlevania (1999 video game)', 'NA January 26, 1999; JP March 11, 1999; EU May 14, 1999'), iu: retcon(1852, 'Castlevania (1999 video game)'),
    notes: 'First 3D Castlevania, with Reinhardt Schneider and Carrie Fernandez; retconned out of the official chronology.',
    links: [{ to: 'castlevania-legacy-of-darkness', kind: 'continues', note: 'Legacy of Darkness expanded this game' }] }),
  game({ id: 'castlevania-bloodlines', title: 'Castlevania: Bloodlines', wiki: 'Castlevania: Bloodlines', rev: 1388907876, platform: 'genesis', date: '1994-03-17',
    relNote: rn('Castlevania: Bloodlines', 'Genesis NA March 17, 1994; JP March 18, 1994; EU March 20, 1994'), iu: yr(1917, 'Bloodlines'),
    notes: 'Set in 1917 with John Morris and Eric Lecarde.' }),
  game({ id: 'castlevania-portrait-of-ruin', title: 'Castlevania: Portrait of Ruin', wiki: 'Castlevania: Portrait of Ruin', rev: 1388645686, platform: 'nintendo-ds', date: '2006-11-16',
    relNote: rn('Castlevania: Portrait of Ruin', 'JP November 16, 2006; NA December 5, 2006; EU March 9, 2007; AUS March 22, 2007'),
    iu: Y(1944, '1944', 'stated', "Wikipedia Castlevania: Portrait of Ruin: 'set in 1944 Europe during World War II'. The chronology template agrees.", [W('Castlevania:_Portrait_of_Ruin', 1388645686), CHRON]),
    notes: 'Jonathan Morris and Charlotte Aulin.' }),
  game({ id: 'castlevania-aria-of-sorrow', title: 'Castlevania: Aria of Sorrow', wiki: 'Castlevania: Aria of Sorrow', rev: 1389101857, studio: 'konami-computer-entertainment-tokyo', platform: 'game-boy-advance', date: '2003-05-06',
    relNote: rn('Castlevania: Aria of Sorrow', 'GBA NA May 6, 2003; JP May 8, 2003; EU May 9, 2003'), iu: yr(2035, 'Aria of Sorrow'),
    notes: 'The only original-chronology game set in the future (2035), starring Soma Cruz.' }),
  game({ id: 'castlevania-dawn-of-sorrow', title: 'Castlevania: Dawn of Sorrow', wiki: 'Castlevania: Dawn of Sorrow', rev: 1373823617, platform: 'nintendo-ds', date: '2005-08-25',
    relNote: rn('Castlevania: Dawn of Sorrow', 'JP August 25, 2005; EU September 30, 2005; NA October 4, 2005; AUS October 6, 2005'), iu: yr(2036, 'Dawn of Sorrow'),
    notes: 'Sequel to Aria of Sorrow.', links: [{ to: 'castlevania-aria-of-sorrow', kind: 'sequel', note: 'Sequel' }] }),

  // Lords of Shadow
  game({ id: 'castlevania-lords-of-shadow', title: 'Castlevania: Lords of Shadow', wiki: 'Castlevania: Lords of Shadow', rev: 1386309889, cont: 'castlevania-lords-of-shadow', studio: 'mercurysteam', platform: 'multiple-game-platforms', date: '2010-10-05',
    relNote: rn('Castlevania: Lords of Shadow', 'PlayStation 3 and Xbox 360 NA October 5, 2010; EU October 8, 2010; JP December 16, 2010; Windows August 27, 2013'),
    iu: Y(1047, '1047', 'stated', "Wikipedia Castlevania: Lords of Shadow: 'during the end of days in the year 1047'; in-game quote 'this night in the year of our Lord 1047'. The chronology template agrees.", [W('Castlevania:_Lords_of_Shadow', 1386309889), CHRON]),
    notes: 'MercurySteam reboot co-produced by Hideo Kojima; starring Gabriel Belmont.' }),
  game({ id: 'castlevania-lords-of-shadow-mirror-of-fate', title: 'Castlevania: Lords of Shadow - Mirror of Fate', wiki: 'Castlevania: Lords of Shadow – Mirror of Fate', rev: 1386309903, cont: 'castlevania-lords-of-shadow', studio: 'mercurysteam', platform: 'nintendo-3ds', date: '2013-03-05',
    relNote: rn('Castlevania: Lords of Shadow - Mirror of Fate', 'Nintendo 3DS NA March 5, 2013; EU March 8, 2013; JP March 20, 2013; HD versions from October 2013'),
    iu: Y(1073, '1073–1103', 'stated', `${CHRON_Q} lists '1073-1103 - Mirror of Fate'.`, [CHRON], 1103),
    notes: 'Follows Lords of Shadow.', links: [{ to: 'castlevania-lords-of-shadow', kind: 'sequel', note: 'Sequel to Lords of Shadow' }] }),
  game({ id: 'castlevania-lords-of-shadow-2', title: 'Castlevania: Lords of Shadow 2', wiki: 'Castlevania: Lords of Shadow 2', rev: 1389369550, cont: 'castlevania-lords-of-shadow', studio: 'mercurysteam', platform: 'multiple-game-platforms', date: '2014-02-25',
    relNote: rn('Castlevania: Lords of Shadow 2', 'NA February 25, 2014; EU February 28, 2014; AUS March 6, 2014; JP September 4, 2014'),
    iu: Y(1547, '1547–2057', 'stated', `${CHRON_Q} lists '1547-2057 - Lords of Shadow 2' (a span from the Middle Ages to the modern day).`, [CHRON], 2057),
    notes: 'Final game of the reboot trilogy; at the time the last mainline Castlevania game before Konami shifted to mobile and gambling.', links: [{ to: 'castlevania-lords-of-shadow-mirror-of-fate', kind: 'sequel', note: 'Third game of the trilogy' }] }),

  // Netflix
  {
    id: 'castlevania-netflix', title: 'Castlevania', type: 'animated-series', wiki: 'Castlevania (TV series)', continuity: 'castlevania-netflix',
    studio: 'frederator-studios', platform: 'netflix', chars: [], tier: 'core',
    notes: "Adult animated series by Warren Ellis, produced by Frederator Studios and Powerhouse Animation for Netflix; 32 episodes over four seasons. Wikipedia: the first two seasons adapt Castlevania III: Dracula's Curse and Alucard's backstory is drawn from Symphony of the Night.",
    links: [
      { to: 'castlevania-dracula-s-curse', kind: 'adapts', note: "First two seasons adapt Castlevania III: Dracula's Curse (cross-continuity: game chronology and Netflix series stay separate)" },
      { to: 'castlevania-symphony-of-the-night', kind: 'references', note: "Alucard's backstory is drawn from Symphony of the Night" },
    ],
    units: [
      { key: 's1', label: 'Season 1', season: 1, episodes: 4, iu: Y(1476, '1476', 'inferred', "Derived: the article's plot says Lisa is burned at the stake in 1475 and Dracula gives Wallachia 'one year', and the war begins 'one year later'. 1475 + 1 = 1476, which is also the year the game chronology gives for Dracula's Curse.", [NETFLIX, CHRON]),
        rel: rel('2017-07-07', null, NETFLIX, 'Wikipedia Castlevania (TV series) season table: released1 = 2017-07-07, 4 episodes') },
      { key: 's2', label: 'Season 2', season: 2, episodes: 8, iu: R('After season 1', 'No year is given for season 2; it continues directly from season 1.', [NETFLIX]),
        rel: rel('2018-10-26', null, NETFLIX, 'Wikipedia Castlevania (TV series) season table: released2 = 2018-10-26') },
      { key: 's3', label: 'Season 3', season: 3, episodes: 10, iu: R('After season 2', 'No year is given for season 3.', [NETFLIX]),
        rel: rel('2020-03-05', null, NETFLIX, 'Wikipedia Castlevania (TV series) season table: released3 = 2020-03-05') },
      { key: 's4', label: 'Season 4', season: 4, episodes: 10, iu: R('After season 3', 'No year is given for season 4.', [NETFLIX]),
        rel: rel('2021-05-13', null, NETFLIX, 'Wikipedia Castlevania (TV series) season table: released4 = 2021-05-13') },
    ],
  },
  {
    id: 'castlevania-nocturne', title: 'Castlevania: Nocturne', type: 'animated-series', wiki: 'Castlevania: Nocturne', continuity: 'castlevania-netflix',
    studio: 'powerhouse-animation-studios', platform: 'netflix', chars: [], tier: 'core',
    notes: 'Sequel to the Netflix Castlevania, following Richter Belmont and Maria Renard during the French Revolution; adapts elements of Rondo of Blood. 16 episodes over two seasons.',
    links: [
      { to: 'castlevania-netflix', kind: 'sequel', note: 'Sequel to the Netflix series, set about 300 years later' },
      { to: 'castlevania-rondo-of-blood', kind: 'adapts', note: 'Adapts elements of Rondo of Blood (cross-continuity)' },
    ],
    units: [
      { key: 's1', label: 'Season 1', season: 1, episodes: 8, iu: Y(1792, '1792', 'stated', "Wikipedia Castlevania: Nocturne: 'Set in 1792 during the French Revolution'.", [NOC]),
        rel: rel('2023-09-28', null, NOC, 'Wikipedia Castlevania: Nocturne infobox: first_aired = 2023-09-28') },
      { key: 's2', label: 'Season 2', season: 2, episodes: 8, iu: Y(1792, '1792', 'stated', "Series-level statement on Wikipedia Castlevania: Nocturne: 'Set in 1792 during the French Revolution'; season 2 is not dated separately.", [NOC]),
        rel: rel('2025-01-16', null, NOC, 'Wikipedia Castlevania: Nocturne: second season premiered on January 16, 2025 (last_aired = 2025-01-16)') },
    ],
  },
];

// The Crow seed, hand-written 2026-12-03 from Wikipedia revisions cited in each unit (see research-the-crow.json).
import type { SeedIU, SeedTitle } from './seed-kit.ts';
import { R, single } from './seed-kit.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const COMICS = W('The_Crow_(comics)', 1379649144), FR = W('The_Crow_(franchise)', 1388608085), F94 = W('The_Crow_(1994_film)', 1387237363), COA = W('The_Crow:_City_of_Angels', 1382959621);
const SAL = W('The_Crow:_Salvation', 1385981266), WP = W('The_Crow:_Wicked_Prayer', 1382363101), F24 = W('The_Crow_(2024_film)', 1386310915), STH = W('The_Crow:_Stairway_to_Heaven', 1379649204), GAME = W('The_Crow:_City_of_Angels_(video_game)', 1382960147);
const UNDATED = (src: string[], extra = ''): SeedIU => R('Undated', `No in-universe year is given in the cited sources, so year is null and precision is relative.${extra ? ' ' + extra : ''}`, src);
const rel = (date: string | null, end: string | null, src: string, note: string) => ({ date, end, src, note });

export const SEED: SeedTitle[] = [
  // ---- Comics ----
  single({
    id: 'crow-comic-1989', title: 'The Crow', type: 'comic', wiki: 'The Crow (comics)', continuity: 'crow-comic-original',
    studio: 'caliber-press', platform: 'print-comic', chars: [],
    notes: "James O'Barr's original limited series: Eric and his fiancee Shelly are attacked by a gang; Eric is resurrected by a crow and hunts the killers. Written by O'Barr as a way of coping with the death of his fiancee. Issues #1-4 (\"Pain\", \"Fear\", \"Irony\", \"Despair\"), February to May 1989; the fifth issue (\"Death\") was previewed in 1990 but left unpublished. Its prelude \"Inertia\" appeared in Caliber Presents #1 (January 1989). Tundra reprinted it and Kitchen Sink collected it as a graphic novel in 1993.",
    unitLabel: 'Limited series (4 issues)', iu: UNDATED([COMICS]),
    rel: rel('1989-02', '1989-05', COMICS, 'Wikipedia The Crow (comics), Caliber Press: "The character\'s first limited series was The Crow #1-4 (February-May 1989)"'),
  }),
  {
    id: 'crow-kitchen-sink-miniseries', title: 'The Crow: Kitchen Sink miniseries', type: 'comic', wiki: null, continuity: 'crow-comics-kitchen-sink',
    studio: 'kitchen-sink-press', platform: 'print-comic', chars: [], tier: 'adjacent',
    notes: 'Wikipedia: "From 1996-98, Kitchen Sink published five mini-series and a one-shot based on The Crow concept with a new avatar in each series." The franchise article lists Dead Time, Flesh & Blood, City of Angels, Wild Justice and Waking Nightmares with years only; the one-shot is not named in the cited text.',
    units: [
      { key: 'dead-time', label: 'Dead Time (1996)', iu: UNDATED([COMICS, FR]), rel: rel('1996', null, FR, 'Wikipedia The Crow (franchise), comics list: The Crow: Dead Time (1996); year only') },
      { key: 'flesh-and-blood', label: 'Flesh & Blood (1996)', iu: UNDATED([COMICS, FR]), rel: rel('1996', null, FR, 'Wikipedia The Crow (franchise), comics list: The Crow: Flesh & Blood (1996); year only') },
      { key: 'city-of-angels-comic', label: 'City of Angels (comic, 1996)', iu: UNDATED([COMICS, FR]), rel: rel('1996', null, FR, 'Wikipedia The Crow (franchise), comics list: The Crow: City of Angels (1996); year only') },
      { key: 'wild-justice', label: 'Wild Justice (1996)', iu: UNDATED([COMICS, FR]), rel: rel('1996', null, FR, 'Wikipedia The Crow (franchise), comics list: The Crow: Wild Justice (1996); year only') },
      { key: 'waking-nightmares', label: 'Waking Nightmares (1997-1998)', iu: UNDATED([COMICS, FR]), rel: rel('1997', '1998', FR, 'Wikipedia The Crow (franchise), comics list: The Crow: Waking Nightmares (1997-1998); years only') },
    ],
  },
  single({
    id: 'crow-razor-kill-the-pain', title: 'The Crow/Razor: Kill the Pain', type: 'comic', wiki: null, continuity: 'crow-comics-london-night',
    studio: 'london-night-studios', platform: 'print-comic', chars: [], tier: 'adjacent', extra_sources: [FR],
    notes: 'London Night Studios crossover pairing Eric Draven with Everette Hartsoe\'s character Razor in five numbered issues (#0-4), plus "Finale" and "The Lost Chapter" in February 1999.',
    unitLabel: 'Series (#0-4 and specials)', iu: UNDATED([COMICS]),
    rel: rel('1998', '1999-02', COMICS, 'Wikipedia The Crow (comics), London Night Studios: "published The Crow/Razor: Kill the Pain in 1998 ... The Lost Chapter in February 1999"'),
  }),
  single({
    id: 'crow-image-1999', title: 'The Crow', type: 'comic', wiki: null, continuity: 'crow-comics-image',
    studio: 'image-comics', platform: 'print-comic', chars: [], tier: 'adjacent',
    notes: 'Wikipedia: "In 1999, Image Comics released a new Crow comic series with yet another take on the Eric Draven story. It ran for ten issues, ending in November of that year." The start month is not given.',
    unitLabel: 'Series (10 issues)', iu: UNDATED([COMICS]),
    rel: rel('1999', '1999-11', COMICS, 'Wikipedia The Crow (comics), Image Comics: "released a new Crow comic series ... ten issues, ending in November of that year"'),
  }),
  {
    id: 'crow-idw-series', title: 'The Crow', type: 'comic', wiki: null, continuity: 'crow-comics-idw',
    studio: 'idw-publishing', platform: 'print-comic', chars: [], tier: 'adjacent',
    notes: 'IDW Publishing\'s run, starting with the five-issue Death and Rebirth (July 2012, John Shirley and Kevin Colden) and followed by six more series. Two IDW one-shots (The X-Files/The Crow: Conspiracy, 2014, and Hark the Herald, 2019) are not listed.',
    units: [
      { key: 'death-and-rebirth', label: 'Death and Rebirth (2012)', iu: UNDATED([COMICS]), rel: rel('2012-07', null, COMICS, 'Wikipedia The Crow (comics), IDW: "In July 2012 ... published a new five-issue Crow series, The Crow: Death and Rebirth"') },
      { key: 'skinning-the-wolves', label: 'Skinning the Wolves (2013)', iu: UNDATED([COMICS]), rel: rel('2013', null, COMICS, 'Wikipedia The Crow (comics), IDW: Skinning the Wolves (2013); year only') },
      { key: 'curare', label: 'Curare (2013)', iu: UNDATED([COMICS]), rel: rel('2013', null, COMICS, 'Wikipedia The Crow (comics), IDW: Curare (2013); year only') },
      { key: 'pestilence', label: 'Pestilence (2014)', iu: UNDATED([COMICS]), rel: rel('2014', null, COMICS, 'Wikipedia The Crow (comics), IDW: Pestilence (2014); year only') },
      { key: 'memento-mori', label: 'Memento Mori (2018)', iu: UNDATED([COMICS]), rel: rel('2018', null, COMICS, 'Wikipedia The Crow (comics), IDW: Memento Mori (2018); year only') },
      { key: 'hack-slash', label: 'Hack/Slash (2019)', iu: UNDATED([COMICS]), rel: rel('2019', null, COMICS, 'Wikipedia The Crow (comics), IDW: Hack/Slash (2019); year only') },
      { key: 'lethe', label: 'Lethe (2020)', iu: UNDATED([COMICS]), rel: rel('2020', null, COMICS, 'Wikipedia The Crow (comics), IDW: Lethe (2020); year only') },
    ],
  },

  // ---- Original films (release order) ----
  single({
    id: 'crow-film-1994', title: 'The Crow', type: 'film', wiki: 'The Crow (1994 film)', continuity: 'crow-films-original',
    studio: 'miramax', platform: 'theatrical', chars: [], extra_sources: [FR],
    notes: "Alex Proyas's film starring Brandon Lee as Eric Draven, set in Detroit on Devil's Night; based on James O'Barr's comic. Distributed by Miramax and Dimension; Brandon Lee died during production.",
    unitLabel: 'Film', iu: UNDATED([F94], "The plot is set on Devil's Night in Detroit, but the article gives no year."),
    rel: rel('1994-05-13', null, F94, 'Wikipedia infobox: released = Film date 1994-05-13 United States'),
    links: [{ to: 'crow-comic-1989', kind: 'adapts', note: "Based on James O'Barr's comic" }],
  }),
  single({
    id: 'crow-city-of-angels', title: 'The Crow: City of Angels', type: 'film', wiki: 'The Crow: City of Angels', continuity: 'crow-films-original',
    studio: 'miramax', platform: 'theatrical', chars: [],
    notes: 'Tim Pope\'s film with Vincent Perez as Ashe Corven; "a stand-alone sequel" to the 1994 film (Wikipedia).',
    unitLabel: 'Film', iu: UNDATED([COA]), rel: rel('1996-08-30', null, COA, 'Wikipedia infobox: released = Film date 1996-08-30'),
    links: [{ to: 'crow-film-1994', kind: 'sequel', note: 'Stand-alone sequel to the 1994 film' }],
  }),
  single({
    id: 'crow-game-city-of-angels', title: 'The Crow: City of Angels (video game)', type: 'video-game', wiki: 'The Crow: City of Angels (video game)', continuity: 'crow-films-original',
    studio: 'gray-matter-studios', platform: 'multiple-game-platforms', chars: [], tier: 'adjacent',
    notes: 'Beat-em-up by Gray Matter, published by Acclaim Entertainment for PlayStation, Sega Saturn and Windows, "loosely based on" the 1996 film and playing as Ashe Corven. PlayStation North America 1997-02-26; the Windows release is dated only to February 1997 (NA) and April 1997 (EU), so the month is used.',
    unitLabel: 'Game', iu: UNDATED([GAME], 'A tie-in game; no story position is sourced.'),
    rel: rel('1997-02', null, GAME, 'Wikipedia infobox: released = PlayStation NA February 26, 1997; Windows NA February 1997, EU April 1997 (month used because the Windows day is not given)'),
    links: [{ to: 'crow-city-of-angels', kind: 'adapts', note: 'Loosely based on the film (Wikipedia)' }],
  }),
  single({
    id: 'crow-salvation', title: 'The Crow: Salvation', type: 'film', wiki: 'The Crow: Salvation', continuity: 'crow-films-original',
    studio: 'dimension-films', platform: 'direct-to-video', chars: [],
    notes: 'Bharat Nalluri\'s film with Kirsten Dunst and Eric Mabius; the third installment, with "no returning characters from previous entries". Wikipedia: one-week "test run" theatrical release in Spokane, Washington on 2000-09-15, then direct to video on 2001-03-20 (the franchise article lists a January 23, 2000 date, which conflicts and is not used). The Spokane run is a venue release and does not count.',
    unitLabel: 'Film', iu: UNDATED([SAL]),
    rel: rel('2001-03-20', null, SAL, 'Wikipedia The Crow: Salvation: "released direct to video on March 20, 2001"; infobox Film date 2000-09-15 Spokane (venue test run, not counted), 2001-03-20 United States'),
    links: [{ to: 'crow-city-of-angels', kind: 'sequel', note: 'Third installment of the film series, no returning characters' }],
  }),
  single({
    id: 'crow-wicked-prayer', title: 'The Crow: Wicked Prayer', type: 'film', wiki: 'The Crow: Wicked Prayer', continuity: 'crow-films-original',
    studio: 'dimension-films', platform: 'direct-to-video', chars: [],
    notes: 'Lance Mungia\'s film with Edward Furlong, based on Norman Partridge\'s 2000 novel Wicked Prayer; "the standalone sequel" to Salvation and the fourth installment. The infobox gives a 2005-06-03 Seattle date (a festival, not counted) and 2005-07-19 for the United States.',
    unitLabel: 'Film', iu: UNDATED([WP]), rel: rel('2005-07-19', null, WP, 'Wikipedia infobox: released = Film date 2005-06-03 Seattle (festival, not counted); 2005-07-19 United States'),
    links: [{ to: 'crow-salvation', kind: 'sequel', note: 'Standalone sequel to Salvation (Wikipedia)' }],
  }),

  // ---- TV ----
  single({
    id: 'crow-stairway-to-heaven', title: 'The Crow: Stairway to Heaven', type: 'series', wiki: 'The Crow: Stairway to Heaven', continuity: 'crow-tv-stairway-to-heaven',
    studio: 'alliance-films', platform: 'first-run-syndication', chars: [],
    notes: 'Syndicated series created by Bryce Zabel, starring Mark Dacascos as Eric Draven; 22 episodes in one season. Wikipedia: "an alternative sequel to the film" that "ignores the film\'s sequels".',
    unitLabel: 'Season 1 (1998-99)', iu: UNDATED([STH]),
    rel: rel('1998-09-25', '1999-05-22', STH, 'Wikipedia infobox: first_aired = 1998-09-25, last_aired = 1999-05-22, num_episodes = 22'),
    links: [
      { to: 'crow-film-1994', kind: 'sequel', note: 'An alternative sequel to the 1994 film (Wikipedia)' },
      { to: 'crow-city-of-angels', kind: 'ignores', note: "Ignores the film's sequels (Wikipedia)" },
      { to: 'crow-salvation', kind: 'ignores', note: "Ignores the film's sequels (Wikipedia)" },
      { to: 'crow-wicked-prayer', kind: 'ignores', note: "Ignores the film's sequels (Wikipedia)" },
    ],
  }),

  // ---- 2024 reboot ----
  single({
    id: 'crow-film-2024', title: 'The Crow', type: 'film', wiki: 'The Crow (2024 film)', continuity: 'crow-2024-film',
    studio: 'lionsgate-films', platform: 'theatrical', chars: [],
    notes: "Rupert Sanders's film with Bill Skarsgard as Eric and FKA twigs as Shelly; a co-production of France, the United States and the United Kingdom. Released in France on 2024-08-21 (Metropolitan Filmexport), the US and UK on 2024-08-23 (Lionsgate / Entertainment Film Distributors).",
    unitLabel: 'Film', iu: UNDATED([F24]), rel: rel('2024-08-21', null, F24, 'Wikipedia infobox: released = Film date 2024-08-21 France; 2024-08-23 United States and United Kingdom'),
    links: [
      { to: 'crow-comic-1989', kind: 'adapts', note: "A second film adaptation of O'Barr's 1989 comic (Wikipedia, The Crow (comics))" },
      { to: 'crow-film-1994', kind: 'reboot-of', note: 'Reboot of the film series' },
    ],
  }),
];

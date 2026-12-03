// Goosebumps seed, hand-written 2026-12-03 from Wikipedia revisions cited in each unit (see research-goosebumps.json).
import type { SeedIU, SeedTitle } from './seed-kit.ts';
import { R, single } from './seed-kit.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const GB = W('Goosebumps', 1388538304), LB = W('List_of_Goosebumps_books', 1384330895), GYG = W('Give_Yourself_Goosebumps', 1385877422), S2K = W('Goosebumps_Series_2000', 1373589321);
const HL = W('Goosebumps_HorrorLand', 1380433492), MW = W('Goosebumps_Most_Wanted', 1327566192), SW = W('Goosebumps_SlappyWorld', 1373589779), GC = W('Goosebumps_(comics)', 1384448668);
const TV95 = W('Goosebumps_(1995_TV_series)', 1387913270), EP95 = W('List_of_Goosebumps_episodes', 1384669937);
const F1 = W('Goosebumps_(film)', 1386999626), F2 = W('Goosebumps_2:_Haunted_Halloween', 1386315477), TV23 = W('Goosebumps_(2023_TV_series)', 1387215964);
const NOORDER = (src: string[], extra = ''): SeedIU => R('Standalone stories', `Each book has its own characters and setting and no in-universe year is given in the cited sources, so year is null and precision is relative.${extra ? ' ' + extra : ''}`, src);
const UNDATED = (src: string[], extra = ''): SeedIU => R('Undated', `No in-universe year is given in the cited sources, so year is null and precision is relative.${extra ? ' ' + extra : ''}`, src);
const rel = (date: string | null, end: string | null, src: string | null, note: string) => ({ date, end, src, note });

const TV95_SEASONS: [number, number, string, string, string][] = [
  [1, 19, '1995-10-27', '1996-05-17', 'Season 1 (1995-96)'], [2, 25, '1996-05-11', '1997-07-20', 'Season 2 (1996-97)'],
  [3, 22, '1997-09-06', '1998-05-16', 'Season 3 (1997-98, Ultimate Goosebumps)'], [4, 8, '1998-09-14', '1998-11-16', 'Season 4 (1998)'],
];

export const SEED: SeedTitle[] = [
  single({
    id: 'goosebumps-original-series', title: 'Goosebumps (original series)', type: 'novel', wiki: 'Goosebumps', continuity: 'goosebumps-books',
    studio: 'scholastic', platform: 'print-paperback', chars: [], extra_sources: ['List of Goosebumps books'],
    notes: 'The 62 original Goosebumps novellas, from Welcome to Dead House (July 1992) to Monster Blood IV (December 1997). Treated as one title; individual books are not listed. Published by Scholastic (US) and Scholastic Hippo (UK).',
    unitLabel: 'Book series (62 books)', iu: NOORDER([GB, LB]),
    rel: rel('1992-07', '1997-12', 'Goosebumps', 'Wikipedia Goosebumps infobox: pub_date = Original series: July 1992 - December 1997; first book Welcome to Dead House "in July 1992"'),
  }),
  single({
    id: 'goosebumps-give-yourself', title: 'Give Yourself Goosebumps', type: 'novel', wiki: 'Give Yourself Goosebumps', continuity: 'goosebumps-books',
    studio: 'scholastic', platform: 'print-game-book', chars: [],
    notes: 'Gamebook spin-off with multiple endings, 50 books (including special editions) published 1995-2000; ghostwritten by several authors including Kathryn Lance and Megan Stine (Goosebumps article). First book: Escape from the Carnival of Horrors.',
    unitLabel: 'Gamebook series (50 books)', iu: NOORDER([GYG, GB]),
    rel: rel('1995-07', '2000', 'Give Yourself Goosebumps', 'Wikipedia Give Yourself Goosebumps book list: Escape from the Carnival of Horrors publish_date = July 1995; lead: "published between 1995 and 2000"'),
  }),
  single({
    id: 'goosebumps-series-2000', title: 'Goosebumps Series 2000', type: 'novel', wiki: 'Goosebumps Series 2000', continuity: 'goosebumps-books',
    studio: 'scholastic', platform: 'print-paperback', chars: [], extra_sources: ['Goosebumps'],
    notes: 'Successor series with 25 books, beginning with Cry of the Cat; "much scarier" according to Stine (Goosebumps article). Some books are sequels to original-series books. The Goosebumps article dates the series 1998-2000, but the Series 2000 article\'s own book table gives Cry of the Cat as December 1997; the earlier date is used.',
    unitLabel: 'Book series (25 books)', iu: NOORDER([S2K, GB]),
    rel: rel('1997-12', '2000', 'Goosebumps Series 2000', 'Wikipedia Goosebumps Series 2000 book table: Cry of the Cat publish_date = December 1997 (the Goosebumps article says "From 1998 to 2000, 25 books"); end year from the Goosebumps article'),
    links: [{ to: 'goosebumps-original-series', kind: 'continues', note: 'Wikipedia: "the successor to the original Goosebumps series"' }],
  }),
  single({
    id: 'goosebumps-horrorland', title: 'Goosebumps HorrorLand', type: 'novel', wiki: 'Goosebumps HorrorLand', continuity: 'goosebumps-books',
    studio: 'scholastic', platform: 'print-paperback', chars: [], extra_sources: ['Goosebumps'],
    notes: 'Revival series with 19 books, begun with Revenge of the Living Dummy on 1 April 2008; the first Goosebumps series in which every book is part of one plot and the first Goosebumps crossover. Based loosely on One Day at HorrorLand and Return to HorrorLand (Wikipedia). End date not given in the cited articles.',
    unitLabel: 'Book series (19 books)', iu: UNDATED([HL, GB], 'Its books form one connected story arc, but no year is stated.'),
    rel: rel('2008-04-01', null, 'Goosebumps HorrorLand', 'Wikipedia Goosebumps HorrorLand book list: Revenge of the Living Dummy publish_date = start date 2008|04|01'),
    links: [{ to: 'goosebumps-original-series', kind: 'spinoff', note: 'Wikipedia: title and setting taken from One Day at HorrorLand and Return to HorrorLand' }],
  }),
  single({
    id: 'goosebumps-most-wanted', title: 'Goosebumps Most Wanted', type: 'novel', wiki: 'Goosebumps Most Wanted', continuity: 'goosebumps-books',
    studio: 'scholastic', platform: 'print-paperback', chars: [], extra_sources: ['Goosebumps'],
    notes: 'Line of books with a recurring story arc bringing back the series\' most infamous villains, launched with Planet of the Lawn Gnomes; 14 books in the Goosebumps article count. End date not given in the cited articles.',
    unitLabel: 'Book series (14 books)', iu: UNDATED([MW, GB], 'Its books form a recurring story arc, but no year is stated.'),
    rel: rel('2012-10-01', null, 'Goosebumps Most Wanted', 'Wikipedia Goosebumps Most Wanted book table: first book publish_date = October 1, 2012; "the new series launched in October 2012"'),
    links: [{ to: 'goosebumps-horrorland', kind: 'continues', note: 'Wikipedia: "the 4th [story arc] since the two-arc Goosebumps HorrorLand and Goosebumps Hall of Horrors"' }],
  }),
  single({
    id: 'goosebumps-slappyworld', title: 'Goosebumps SlappyWorld', type: 'novel', wiki: 'Goosebumps SlappyWorld', continuity: 'goosebumps-books',
    studio: 'scholastic', platform: 'print-paperback', chars: [], extra_sources: ['Goosebumps'],
    notes: 'Series of Goosebumps books narrated around Slappy the Dummy, begun with Slappy Birthday to You (2017); 15 books in the Goosebumps article count. End date not given in the cited articles.',
    unitLabel: 'Book series (15 books)', iu: NOORDER([SW, GB]),
    rel: rel('2017-02-28', null, 'Goosebumps SlappyWorld', 'Wikipedia Goosebumps SlappyWorld book table: Slappy Birthday to You publish_date = February 28, 2017'),
  }),
  single({
    id: 'goosebumps-house-of-shivers', title: 'Goosebumps House of Shivers', type: 'novel', wiki: null, continuity: 'goosebumps-books',
    studio: 'scholastic', platform: 'print-paperback', chars: [], extra_sources: ['Goosebumps'],
    notes: 'Series begun with the book Scariest. Book. Ever.; it has no Wikipedia article of its own (a hidden comment in the Goosebumps article asks for one), so only the start year from the Goosebumps article is used. The Goosebumps infobox says the spin-off lines run "April 2008 - present".',
    unitLabel: 'Book series', iu: NOORDER([GB]),
    rel: rel('2024', null, 'Goosebumps', 'Wikipedia Goosebumps, Spin-off series: "In 2024, the series Goosebumps House of Shivers started with the first book being: Scariest. Book. Ever." (year only)'),
  }),
  single({
    id: 'goosebumps-graphix', title: 'Goosebumps Graphix', type: 'graphic-novel', wiki: 'Goosebumps (comics)', continuity: 'goosebumps-books',
    studio: 'scholastic', platform: 'print-graphic-novel', chars: [],
    notes: 'Comic and graphic-novel adaptations of Goosebumps books, from 2006 to 2019 (Wikipedia). The first, Creepy Creatures, is a compilation in the Goosebumps Graphix line. Treated as one title; individual volumes are not listed.',
    unitLabel: 'Comic series', iu: NOORDER([GC], 'These are adaptations of existing books, not new stories.'),
    rel: rel('2006-09-01', '2019', 'Goosebumps (comics)', 'Wikipedia Goosebumps (comics) infobox: publication_date = September 1, 2006 (Creepy Creatures); lead: "From 2006 to 2019, several comic book adaptations have been printed"'),
    links: [{ to: 'goosebumps-original-series', kind: 'adapts', note: 'Comic adaptations of original-series books' }],
  }),
  {
    id: 'goosebumps-1995-tv', title: 'Goosebumps', type: 'series', wiki: 'Goosebumps (1995 TV series)', continuity: 'goosebumps-1995-tv',
    studio: 'protocol-entertainment', platform: 'fox-kids', chars: [], extra_sources: ['List of Goosebumps episodes'],
    notes: 'Live-action anthology produced by Protocol Entertainment and Scholastic Productions, mostly filmed in Ontario, Canada; 4 seasons, 74 episodes (infobox). Aired on Fox Kids in the US from 27 October 1995 (the article also says it began airing on YTV in Canada in 1995 without a date). Season 3 was titled Ultimate Goosebumps. Season dates are US dates from the episode list.',
    links: [
      { to: 'goosebumps-original-series', kind: 'adapts', note: 'Each episode adapts a Goosebumps book' },
      { to: 'goosebumps-series-2000', kind: 'adapts', note: 'Wikipedia: Cry of the Cat and Bride of the Living Dummy were adapted for the TV series' },
    ],
    units: TV95_SEASONS.map(([n, eps, start, end, label]) => ({
      key: `s${n}`, label, season: n, episodes: eps, iu: UNDATED([TV95], 'Anthology: every episode is a separate story.'),
      rel: rel(start, end, 'List of Goosebumps episodes', `Wikipedia List of Goosebumps episodes series overview: episodes${n} = ${eps}, start${n} = ${start}, end${n} = ${end}`),
    })),
  },
  single({
    id: 'goosebumps-2015-film', title: 'Goosebumps', type: 'film', wiki: 'Goosebumps (film)', continuity: 'goosebumps-films',
    studio: 'original-film', platform: 'theatrical', chars: [],
    notes: 'Comedy-horror film with Jack Black as a fictionalised, exaggerated R. L. Stine whose monsters escape from his manuscripts; distributed by Sony Pictures Releasing.',
    unitLabel: 'Film', iu: UNDATED([F1], 'Wikipedia categorises it as a film set in 2015 (the year of release), not a stated story date.'),
    rel: rel('2015-10-16', null, 'Goosebumps (film)', 'Wikipedia Goosebumps (film) infobox: released = Film date 2015|10|16; "theatrically released in the United States on October 16, 2015"'),
    links: [{ to: 'goosebumps-original-series', kind: 'adapts', note: 'Based on the Goosebumps books (infobox: based on Goosebumps by R. L. Stine); its monsters come from the books' }],
  }),
  single({
    id: 'goosebumps-2-haunted-halloween', title: 'Goosebumps 2: Haunted Halloween', type: 'film', wiki: 'Goosebumps 2: Haunted Halloween', continuity: 'goosebumps-films',
    studio: 'original-film', platform: 'theatrical', chars: [],
    notes: 'Sequel to the 2015 film; marketed as Goosebumps 2 on home release. Jack Black returns as Stine. Distributed by Sony Pictures Releasing through Columbia Pictures. The Culver City red-carpet event on 8 October 2018 is a premiere and is not used as the release date.',
    unitLabel: 'Film', iu: UNDATED([F2]),
    rel: rel('2018-10-12', null, 'Goosebumps 2: Haunted Halloween', 'Wikipedia Goosebumps 2: Haunted Halloween: "was released in the United States on October 12, 2018" (infobox lists 2018-10-08 Culver City, a premiere)'),
    links: [
      { to: 'goosebumps-2015-film', kind: 'sequel', note: 'Wikipedia: a sequel to Goosebumps (2015)' },
      { to: 'goosebumps-original-series', kind: 'adapts', note: 'Based on the Goosebumps books (infobox)' },
    ],
  }),
  {
    id: 'goosebumps-2023-tv', title: 'Goosebumps', type: 'series', wiki: 'Goosebumps (2023 TV series)', continuity: 'goosebumps-2023-tv',
    studio: 'sony-pictures-television', platform: 'disney-plus', chars: [], extra_sources: [],
    notes: 'Live-action horror-comedy for Disney+ and Hulu from Original Film, Scholastic Entertainment and Sony Pictures Television; 2 seasons, 18 episodes. Season 2 is titled Goosebumps: The Vanishing. Wikipedia: cancelled in August 2025 after two seasons.',
    links: [{ to: 'goosebumps-original-series', kind: 'adapts', note: 'Adapts Goosebumps books (Wikipedia: "adapted additional Goosebumps books" in later-season plans)' }],
    units: [
      { key: 's1', label: 'Season 1 (2023)', season: 1, episodes: 10, iu: UNDATED([TV23]), rel: rel('2023-10-13', '2023-11-17', 'Goosebumps (2023 TV series)', 'Wikipedia Goosebumps (2023 TV series) series overview: episodes1 = 10, start1 = 2023|10|13, end1 = 2023|11|17; released on Disney+ and Hulu simultaneously') },
      { key: 's2', label: 'Season 2: The Vanishing (2025)', season: 2, episodes: 8, iu: UNDATED([TV23]), rel: rel('2025-01-10', null, 'Goosebumps (2023 TV series)', 'Wikipedia Goosebumps (2023 TV series) series overview: episodes2 = 8, released2 = 2025|1|10') },
    ],
  },
];

// Paddington seed, hand-written 2026-12-03 from Wikipedia revisions cited in each unit (see data/sources/research/research-paddington.json).
import type { SeedIU, SeedTitle } from './seed-kit.ts';
import { R, single } from './seed-kit.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const rel = (date: string, end: string | null, src: string, note: string) => ({ date, end, src, note });
const PB = W('Paddington_Bear', 1387028700), MB = W('Michael_Bond', 1384526035);
const F1 = W('Paddington_(film)', 1386966966), F2 = W('Paddington_2', 1385750177), F3 = W('Paddington_in_Peru', 1389154756), FS = W('Paddington_(film_series)', 1379962998);
const T76 = W('Paddington_(TV_series)', 1389102509), T89 = W('Paddington_Bear_(TV_series)', 1389103093), T97 = W('The_Adventures_of_Paddington_Bear', 1389102962);
const T19 = W('The_Adventures_of_Paddington_(2019_TV_series)', 1389102718), T19L = W('List_of_The_Adventures_of_Paddington_episodes', 1357040638), MUS = W('Paddington:_The_Musical', 1389202279);
const UNDATED = (src: string[], extra = ''): SeedIU => R('Undated', `No in-universe year is given in the cited sources.${extra ? ' ' + extra : ''}`, src);

// Main-series collections as numbered in the Wikipedia "Books" section (ordinal wording quoted there); year is the only date the list gives.
const BOOKS: [string, string, string, number, string][] = [
  ['a-bear-called-paddington', 'A Bear Called Paddington', 'first book in the series', 1958, 'collins-publishers'],
  ['more-about-paddington', 'More About Paddington', 'second book in the series', 1959, 'collins-publishers'],
  ['paddington-helps-out', 'Paddington Helps Out', 'third book in the series', 1960, 'collins-publishers'],
  ['paddington-abroad', 'Paddington Abroad', 'fourth book in the series', 1961, 'collins-publishers'],
  ['paddington-at-large', 'Paddington at Large', 'fifth book in the series', 1962, 'collins-publishers'],
  ['paddington-marches-on', 'Paddington Marches On', 'sixth collection', 1964, 'collins-publishers'],
  ['paddington-at-work', 'Paddington at Work', 'seventh collection', 1966, 'collins-publishers'],
  ['paddington-goes-to-town', 'Paddington Goes to Town', 'eighth collection', 1968, 'collins-publishers'],
  ['paddington-takes-the-air', 'Paddington Takes the Air', 'ninth collection', 1970, 'collins-publishers'],
  ['paddington-on-top', 'Paddington on Top', 'tenth collection', 1974, 'collins-publishers'],
  ['paddington-takes-the-test', 'Paddington Takes the Test', 'eleventh collection in the main series', 1979, 'collins-publishers'],
  ['paddington-here-and-now', 'Paddington Here and Now', 'twelfth collection in the main series', 2008, 'harpercollins'],
  ['paddington-races-ahead', 'Paddington Races Ahead', 'thirteenth collection in the main series', 2012, 'harpercollins'],
  ['paddingtons-finest-hour', "Paddington's Finest Hour", 'fourteenth collection of the main series', 2017, 'harpercollins'],
];
const BOOK_SEED: SeedTitle[] = BOOKS.map(([id, title, ord, year, pub], i) => single({
  id: `paddington-${id}`, title, type: 'novel', wiki: null, continuity: 'paddington-books', studio: pub, platform: 'print-hardcover', chars: [],
  extra_sources: [PB, MB],
  notes: `Wikipedia (Paddington Bear, Books section) describes this as the ${ord}. A collection of stand-alone stories about Paddington, listed by year only. Publisher per Michael Bond's bibliography: ${pub === 'collins-publishers' ? 'Collins (London)' : 'HarperCollins'}.`,
  unitLabel: 'Story collection', iu: UNDATED([PB], 'The stories are stand-alone, so order is publication order.'),
  rel: rel(String(year), null, PB, `Wikipedia Paddington Bear, Books section: "${title}" (${year}); the same year appears in the bibliography of the Michael Bond article. Only the year is given.`),
}));

const withEps = (n: number, t: SeedTitle): SeedTitle => { t.units[0]!.episodes = n; return t; };

export const SEED: SeedTitle[] = [
  ...BOOK_SEED,
  // Films
  single({
    id: 'paddington-2014-film', title: 'Paddington', type: 'film', wiki: 'Paddington (film)', continuity: 'paddington-films', studio: 'studiocanal', platform: 'theatrical', chars: [],
    extra_sources: [F1, FS],
    notes: 'Live-action/CGI film directed by Paul King, with Ben Whishaw as the voice of Paddington (Colin Firth dropped out in June 2014). Studios per the infobox: StudioCanal, Heyday Films, TF1 Films Production, Anton Capital Entertainment.',
    unitLabel: 'Film', iu: UNDATED([F1]),
    rel: rel('2014-11-28', null, F1, 'Wikipedia Paddington (film): "released in the United Kingdom on 28 November 2014 and in France on 3 December"; infobox Film date: 2014-11-28 (UK), 2014-12-03 (France). US release 2015-01-16.'),
    links: [{ to: 'paddington-a-bear-called-paddington', kind: 'adapts', note: "Based on Michael Bond's Paddington books" }],
  }),
  single({
    id: 'paddington-2-film', title: 'Paddington 2', type: 'film', wiki: 'Paddington 2', continuity: 'paddington-films', studio: 'studiocanal', platform: 'theatrical', chars: [],
    extra_sources: [F2, FS],
    notes: 'Sequel directed by Paul King, dedicated to the memory of Michael Bond. The world premiere in London on 2017-11-05 is not counted as the release.',
    unitLabel: 'Film', iu: UNDATED([F2]),
    rel: rel('2017-11-10', null, F2, 'Wikipedia Paddington 2: "world premiere in London on 5 November 2017 and was theatrically released in the United Kingdom on 10 November"; infobox Film date: 2017-11-05 (London), 2017-11-10 (UK), 2017-12-06 (France)'),
    links: [{ to: 'paddington-2014-film', kind: 'sequel', note: 'Sequel to Paddington (2014)' }],
  }),
  single({
    id: 'paddington-in-peru-film', title: 'Paddington in Peru', type: 'film', wiki: 'Paddington in Peru', continuity: 'paddington-films', studio: 'studiocanal', platform: 'theatrical', chars: [],
    extra_sources: [F3, FS],
    notes: 'Third film, directed by Dougal Wilson; the sequel to Paddington 2. Studios per the infobox: StudioCanal and Marmalade Pictures. World premiere in London on 2024-11-03 is not counted; released in France on 2025-02-05 and by Sony Pictures Releasing in the US on 2025-02-14.',
    unitLabel: 'Film', iu: UNDATED([F3]),
    rel: rel('2024-11-08', null, F3, 'Wikipedia Paddington in Peru: "released in cinemas in the United Kingdom ... on 8 November 2024"; infobox Film date: 2024-11-08 (UK), 2025-02-05 (France), 2025-02-14 (US)'),
    links: [{ to: 'paddington-2-film', kind: 'sequel', note: 'Sequel to Paddington 2' }],
  }),
  single({
    id: 'paddington-4-film', title: 'Paddington 4', type: 'film', wiki: null, continuity: 'paddington-films', studio: 'studiocanal', platform: 'theatrical', chars: [],
    extra_sources: [F3, FS],
    notes: 'Announced fourth film. Wikipedia (Paddington in Peru): "A fourth film is in development" and Canal+ announced it at Brand Licensing Europe 2024, estimating release in 2027 or 2028. No title, cast, director or date has been confirmed in the cited revisions. Title is a placeholder.',
    unitLabel: 'Film', iu: UNDATED([F3, FS]),
    rel: { date: null, src: F3, note: 'Wikipedia Paddington in Peru: "A fourth film is in development"; release estimated 2027 or 2028, not a confirmed date' },
    links: [{ to: 'paddington-in-peru-film', kind: 'sequel', note: 'Fourth film in development' }],
  }),
  // BBC 1976
  {
    id: 'paddington-bbc-1976', title: 'Paddington', type: 'animated-series', wiki: 'Paddington (TV series)', continuity: 'paddington-bbc-1976', studio: 'filmfair', platform: 'bbc-one', chars: [],
    extra_sources: [T76],
    notes: 'FilmFair stop-motion series for BBC1; 56 episodes in two series (infobox: 1976-01-05 to 1980-04-18). Series 2 was retitled The Adventures of Paddington. Three later specials (1980, 1984, 1986) are not included: the article gives only years and its prose and tables disagree on them. The article is inconsistent on when series 2 aired (prose: 1978-79 in one place, October 1979 to April 1980 in another); the episode-table dates are used.',
    links: [{ to: 'paddington-a-bear-called-paddington', kind: 'adapts', note: 'Episodes adapt stories from the Paddington books, from A Bear Called Paddington onward' }],
    units: [
      { key: 's1', label: 'Series 1 (1976)', season: 1, episodes: 30, iu: UNDATED([T76]), rel: rel('1976-01-05', '1976-05-20', T76, 'Wikipedia Paddington (TV series), Episodes: first episode OriginalAirDate 1976-01-05, last 1976-05-20; "first series ... comprised 30 episodes"') },
      { key: 's2', label: 'Series 2: The Adventures of Paddington (1979-80)', season: 2, episodes: 26, iu: UNDATED([T76]), rel: rel('1979-10-22', '1980-04-18', T76, 'Wikipedia Paddington (TV series), Episodes: first episode 1979-10-22; infobox last_aired = 1980-04-18; "second series ... comprised 26 episodes"') },
    ],
  },
  // Hanna-Barbera 1989
  withEps(13, single({
    id: 'paddington-hanna-barbera-1989', title: 'Paddington Bear', type: 'animated-series', wiki: 'Paddington Bear (TV series)', continuity: 'paddington-hanna-barbera-1989', studio: 'hanna-barbera', platform: 'first-run-syndication', chars: [],
    extra_sources: [T89, PB],
    notes: 'Hanna-Barbera and Central Independent Television co-production, the first Paddington series by a North American company; 13 episodes (infobox). It added an American cousin of the Browns named David (Paddington Bear article). Aired in syndication in the US and on ITV in the UK.',
    unitLabel: 'Series (13 episodes)', iu: UNDATED([T89]),
    rel: rel('1989-12-02', '1990-01-21', T89, 'Wikipedia Paddington Bear (TV series) infobox: first_aired = 1989-12-02, last_aired = 1990-01-21, num_episodes = 13'),
    links: [{ to: 'paddington-a-bear-called-paddington', kind: 'adapts', note: "Based on Michael Bond's Paddington stories" }],
  })),
  // CINAR 1997
  {
    id: 'paddington-cinar-1997', title: 'The Adventures of Paddington Bear', type: 'animated-series', wiki: 'The Adventures of Paddington Bear', continuity: 'paddington-cinar-1997', studio: 'cinar', platform: 'teletoon', chars: [],
    extra_sources: [T97],
    notes: 'CINAR Corporation with Protecrea and FilmFair; 39 episodes (117 segments) in three seasons, broadcast from 1997-06-14 to 2000-02-02 (infobox). Original networks per the infobox include Teletoon (Canada), Canal J and TF1 (France) and ITV/CITV (UK).',
    links: [{ to: 'paddington-a-bear-called-paddington', kind: 'adapts', note: "Based on Michael Bond's Paddington stories" }],
    units: [
      { key: 's1', label: 'Season 1 (1997-98)', season: 1, episodes: 13, iu: UNDATED([T97]), rel: rel('1997-06-14', '1998-03-28', T97, 'Wikipedia The Adventures of Paddington Bear, Season 1 episode table: first air date 1997-06-14, last 1998-03-28 (13 episodes)') },
      { key: 's2', label: 'Season 2 (1998-99)', season: 2, episodes: 13, iu: UNDATED([T97]), rel: rel('1998-05-02', '1999-01-09', T97, 'Wikipedia The Adventures of Paddington Bear, Season 2 episode table: first air date 1998-05-02, last 1999-01-09 (13 episodes)') },
      { key: 's3', label: 'Season 3 (2000)', season: 3, episodes: 13, iu: UNDATED([T97]), rel: rel('2000-01-03', '2000-02-02', T97, 'Wikipedia The Adventures of Paddington Bear, Season 3 episode table: first air date 2000-01-03, last 2000-02-02 (13 episodes)') },
    ],
  },
  // 2019 series
  {
    id: 'paddington-nick-2019', title: 'The Adventures of Paddington', type: 'animated-series', wiki: 'The Adventures of Paddington (2019 TV series)', continuity: 'paddington-nick-2019', studio: 'heyday-films', platform: 'gulli', chars: [],
    extra_sources: [T19, T19L],
    notes: 'Heyday Films and StudioCanal with Blue Zoo Animation Studio and Superprod, with Nickelodeon, M6 and Piwi+ participating; a younger Paddington writes letters to Aunt Lucy. Aired from 2019-12-20 to 2025-02-21. The infobox gives 117 episodes in total; the episode list article gives 41, 50 and 34 for the three seasons (125), so the season counts and the total disagree. The first date is from the infobox network field (Gulli, France); the article text says it premiered on Nickelodeon in the US on 2020-01-20 (Paddington in Peru article).',
    links: [{ to: 'paddington-a-bear-called-paddington', kind: 'adapts', note: "Based on Michael Bond's Paddington stories" }],
    units: [
      { key: 's1', label: 'Season 1 (2019-20)', season: 1, episodes: 41, iu: UNDATED([T19]), rel: rel('2019-12-20', '2020-12-18', T19L, 'Wikipedia List of The Adventures of Paddington episodes, Series overview: start1 = 2019-12-20, end1 = 2020-12-18, episodes1 = 41') },
      { key: 's2', label: 'Season 2 (2021-22)', season: 2, episodes: 50, iu: UNDATED([T19]), rel: rel('2021-02-19', '2022-10-01', T19L, 'Wikipedia List of The Adventures of Paddington episodes, Series overview: start2 = 2021-02-19, end2 = 2022-10-01, episodes2 = 50') },
      { key: 's3', label: 'Season 3 (2023-25)', season: 3, episodes: 34, iu: UNDATED([T19]), rel: rel('2023-04-03', '2025-02-21', T19L, 'Wikipedia List of The Adventures of Paddington episodes, Series overview: start3 = 2023-04-03, end3 = 2025-02-21, episodes3 = 34') },
    ],
  },
  // Musical
  single({
    id: 'paddington-the-musical', title: 'Paddington: The Musical', type: 'musical', wiki: 'Paddington: The Musical', continuity: 'paddington-musical', studio: 'sonia-friedman-productions', platform: 'theatre', chars: [],
    extra_sources: [MUS],
    notes: 'Music and lyrics by Tom Fletcher, book by Jessica Swale, directed by Luke Sheppard; developed by Sonia Friedman Productions, StudioCanal and Eliza Lumley Productions. Based on the 1958 book and the 2014 film. Won the Laurence Olivier Award for Best New Musical (infobox). Opened in previews at the Savoy Theatre, London, on 2025-11-01; a second company began on 2026-10-28 and a Broadway transfer is announced for 2027 (previews from 2027-03-30, opening 2027-04-18, Al Hirschfeld Theatre).',
    unitLabel: 'West End production', iu: UNDATED([MUS]),
    rel: rel('2025-11-01', null, MUS, 'Wikipedia Paddington: The Musical infobox: premiere_date = 1 November 2025 (previews, Savoy Theatre, London)'),
    links: [
      { to: 'paddington-a-bear-called-paddington', kind: 'adapts', note: 'Based on the 1958 book' },
      { to: 'paddington-2014-film', kind: 'adapts', note: 'Also based on the 2014 film' },
    ],
  }),
];

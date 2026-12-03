// Poirot seed, hand-written 2026-12-03 from Wikipedia revisions cited in each unit (see research-poirot.json).
import type { SeedIU, SeedTitle } from './seed-kit.ts';
import { R, Y, single } from './seed-kit.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t.replace(/ /g, '_')}&oldid=${rev}`;
const HP = W('Hercule Poirot', 1388607940), ITV = W("Agatha Christie's Poirot", 1387272715), FS = W('Hercule Poirot (film series)', 1373368614), SH = W('Sophie Hannah', 1372991051);
const UNDATED = (src: string[], extra = ''): SeedIU => R('Undated', `No in-universe year is stated in the cited sources, so year is null and precision is relative.${extra ? ' ' + extra : ''}`, src);
const rel = (date: string | null, end: string | null, src: string | null, note: string) => ({ date, end, src, note });

// [slug, title, wikipedia page, revid, type, first book publication, studio, note, in-universe]
type Book = [string, string, string, number, 'novel' | 'anthology', string, string, string, SeedIU?];
const BOOKS: Book[] = [
  ['styles', 'The Mysterious Affair at Styles', 'The Mysterious Affair at Styles', 1384224398, 'novel', '1920-10', 'john-lane',
    'First Poirot novel (Christie\'s first book). Release date: John Lane, New York, October 1920 (infobox publication_date = October 1920; the edition list gives John Lane (New York) October 1920 and John Lane (The Bodley Head, London) 21 January 1921).'],
  ['murder-on-the-links', 'The Murder on the Links', 'The Murder on the Links', 1384853442, 'novel', '1923-03', 'dodd-mead-and-company',
    'Release date: Dodd, Mead (New York), March 1923; the Bodley Head (UK) edition followed in May 1923. The article says its "first true publication" was a four-part serialisation in the Grand Magazine, December 1922 to March 1923, as "The Girl with the Anxious Eyes".'],
  ['poirot-investigates', 'Poirot Investigates', 'Poirot Investigates', 1384862683, 'anthology', '1924-03', 'the-bodley-head',
    'Collection of eleven Poirot stories. Release date: the Bodley Head (UK), March 1924 (infobox). The US Dodd, Mead edition of 1925 added three stories.'],
  ['the-murder-of-roger-ackroyd', 'The Murder of Roger Ackroyd', 'The Murder of Roger Ackroyd', 1384224826, 'novel', '1926-06', 'william-collins-sons',
    'Release date: William Collins first edition, June 1926 (the article gives only the month); Dodd, Mead (New York) published it on 19 June 1926. The story first appeared as a 54-part serialisation in the London Evening News from 16 July to 16 September 1925 as Who Killed Ackroyd?, which is earlier than any book edition and is not used as the release date.'],
  ['the-big-four', 'The Big Four', 'The Big Four (novel)', 1384449842, 'novel', '1927-01-27', 'william-collins-sons',
    'Release date: William Collins and Sons (London), 27 January 1927 (infobox and edition list).'],
  ['the-mystery-of-the-blue-train', 'The Mystery of the Blue Train', 'The Mystery of the Blue Train', 1387955735, 'novel', '1928-03-29', 'william-collins-sons',
    'Release date: William Collins and Sons (London), 29 March 1928 (infobox and edition list).'],
  ['peril-at-end-house', 'Peril at End House', 'Peril at End House', 1384227552, 'novel', '1932-02', 'dodd-mead-and-company',
    'Release date: Dodd, Mead (New York), February 1932; the Collins Crime Club (UK) edition followed in March 1932. The article says the "first true publication" was a US serialisation in Liberty from 13 June to 22 August 1931.'],
  ['lord-edgware-dies', 'Lord Edgware Dies', 'Lord Edgware Dies', 1384667359, 'novel', '1933-09', 'collins-crime-club',
    'Release date: Collins Crime Club (London), September 1933 (infobox); the Dodd, Mead US edition is dated only 1933. It first appeared serialised in The American Magazine, March to August 1933, as 13 For Dinner.'],
  ['murder-on-the-orient-express', 'Murder on the Orient Express', 'Murder on the Orient Express', 1384708785, 'novel', '1934-01-01', 'collins-crime-club',
    'Release date: Collins Crime Club (London), 1 January 1934 (edition list); the US Dodd, Mead edition is dated only 1934. The article says its "first true publication" was the US serialisation in the Saturday Evening Post, 30 September to 4 November 1933, as Murder in the Calais Coach.'],
  ['three-act-tragedy', 'Three Act Tragedy', 'Three Act Tragedy', 1384246632, 'novel', '1934-10', 'dodd-mead-and-company',
    'Release date: Dodd, Mead (US), October 1934 (infobox); the Collins Crime Club (UK) edition followed in January 1935. The article says the "true first publication" was the Saturday Evening Post serialisation from 9 June 1934 as Murder in Three Acts.'],
  ['death-in-the-clouds', 'Death in the Clouds', 'Death in the Clouds', 1384224389, 'novel', '1935-03-10', 'dodd-mead-and-company',
    'Release date: Dodd, Mead (New York), 10 March 1935, titled Death in the Air; the Collins Crime Club (UK) edition followed in July 1935.'],
  ['the-abc-murders', 'The A.B.C. Murders', 'The A.B.C. Murders', 1384698054, 'novel', '1936-01-06', 'collins-crime-club',
    'Release date: Collins Crime Club (London), 6 January 1936; the Dodd, Mead US edition is dated 14 February 1936. The article says the "first true publication" was an abridged US version in Cosmopolitan, November 1935.'],
  ['murder-in-mesopotamia', 'Murder in Mesopotamia', 'Murder in Mesopotamia', 1384246637, 'novel', '1936-07-06', 'collins-crime-club',
    'Release date: Collins Crime Club (London), 6 July 1936; the US edition followed later in 1936. First serialised in the Saturday Evening Post, 9 November to 14 December 1935.',
    Y(1933, '1933', 'inferred', 'The article says: "Although this novel was published in 1936, the events described are stated to have taken place three years earlier", so 1933 is derived from the publication year.', [W('Murder in Mesopotamia', 1384246637)])],
  ['cards-on-the-table', 'Cards on the Table', 'Cards on the Table', 1384223927, 'novel', '1936-11-02', 'collins-crime-club',
    'Release date: Collins Crime Club (London), 2 November 1936; the US edition followed in 1937. First serialised in the Saturday Evening Post, 2 May to 6 June 1936.'],
  ['murder-in-the-mews', 'Murder in the Mews and Other Stories', 'Murder in the Mews', 1384252651, 'anthology', '1937-03-15', 'collins-crime-club',
    'Collection of four Poirot novellas. Release date: Collins Crime Club (UK), 15 March 1937; the US edition (Dodd, Mead) was titled Dead Man\'s Mirror, June 1937, with one story missing.'],
  ['dumb-witness', 'Dumb Witness', 'Dumb Witness', 1384246641, 'novel', '1937-07-05', 'collins-crime-club',
    'Release date: Collins Crime Club (London), 5 July 1937; the US edition (Poirot Loses a Client) followed later in 1937. First serialised in the Saturday Evening Post from 7 November 1936 as Poirot Loses a Client.'],
  ['death-on-the-nile', 'Death on the Nile', 'Death on the Nile', 1384229482, 'novel', '1937-11-01', 'collins-crime-club',
    'Release date: Collins Crime Club (UK), 1 November 1937; the US Dodd, Mead edition followed the next year.'],
  ['appointment-with-death', 'Appointment with Death', 'Appointment with Death', 1384246383, 'novel', '1938-05-02', 'collins-crime-club',
    'Release date: Collins Crime Club (UK), 2 May 1938; the US edition followed later in 1938. The article says the "first true publication" was a US serialisation in Collier\'s Weekly from 28 August to 23 October 1937.'],
  ['hercule-poirots-christmas', "Hercule Poirot's Christmas", "Hercule Poirot's Christmas", 1384246642, 'novel', '1938-12-19', 'collins-crime-club',
    'Release date: Collins Crime Club (UK), 19 December 1938 (copyright-dated 1939); US edition (Murder for Christmas) February 1939. First serialised in Collier\'s Weekly from 12 November 1938.'],
  ['sad-cypress', 'Sad Cypress', 'Sad Cypress', 1384245209, 'novel', '1940-03', 'collins-crime-club',
    'Release date: Collins Crime Club (UK), March 1940; the US edition followed later in 1940. First serialised in Collier\'s Weekly from 25 November 1939.'],
  ['one-two-buckle-my-shoe', 'One, Two, Buckle My Shoe', 'One, Two, Buckle My Shoe (novel)', 1384270283, 'novel', '1940-11', 'collins-crime-club',
    'Release date: Collins Crime Club (UK), November 1940; US edition (The Patriotic Murders) February 1941. First serialised in Collier\'s Weekly from 3 August 1940.'],
  ['evil-under-the-sun', 'Evil Under the Sun', 'Evil Under the Sun', 1384234718, 'novel', '1941-06', 'collins-crime-club',
    'Release date: Collins Crime Club (UK), June 1941; US edition October 1941. First serialised in Collier\'s Weekly from 14 December 1940.'],
  ['five-little-pigs', 'Five Little Pigs', 'Five Little Pigs', 1384235766, 'novel', '1942-05', 'dodd-mead-and-company',
    'Release date: Dodd, Mead (US), May 1942, titled Murder in Retrospect; the article calls this the "true first" edition. The UK Collins Crime Club edition followed in January 1943 (some sources say November 1942).'],
  ['the-hollow', 'The Hollow', 'The Hollow', 1384234238, 'novel', '1946', 'dodd-mead-and-company',
    'Release date: first published in the United States by Dodd, Mead in 1946 (the article gives no month); the UK Collins Crime Club edition followed in November 1946 (so the year is the most the source supports).'],
  ['the-labours-of-hercules', 'The Labours of Hercules', 'The Labours of Hercules', 1385516304, 'anthology', '1947', 'dodd-mead-and-company',
    'Collection of twelve connected Poirot cases. Release date: first published in the US by Dodd, Mead in 1947 (no month in the article); the UK Collins Crime Club edition followed in September 1947.'],
  ['taken-at-the-flood', 'Taken at the Flood', 'Taken at the Flood', 1384247057, 'novel', '1948-03', 'dodd-mead-and-company',
    'Release date: Dodd, Mead (US), March 1948, titled There Is a Tide...; the UK edition followed in November 1948.'],
  ['the-under-dog', 'The Under Dog and Other Stories', 'The Under Dog and Other Stories', 1386836239, 'anthology', '1951', 'dodd-mead-and-company',
    'Collection of Poirot stories. Release date: first published in the US in 1951 by Dodd, Mead (the article gives no month). The title story had earlier appeared in the booklet 2 New Crime Stories (The Reader\'s Library, September 1929).'],
  ['mrs-mcgintys-dead', "Mrs McGinty's Dead", "Mrs McGinty's Dead", 1386909096, 'novel', '1952-02', 'dodd-mead-and-company',
    'Release date: Dodd, Mead (US), February 1952; UK Collins Crime Club 3 March 1952. Serialised in the Chicago Tribune from 7 October 1951 as Blood Will Tell.'],
  ['after-the-funeral', 'After the Funeral', 'After the Funeral', 1384226598, 'novel', '1953-03', 'dodd-mead-and-company',
    'Release date: Dodd, Mead (US), March 1953, titled Funerals are Fatal; UK Collins Crime Club 18 May 1953. Serialised in the Chicago Tribune from 20 January 1953.'],
  ['hickory-dickory-dock', 'Hickory Dickory Dock', 'Hickory Dickory Dock (novel)', 1384247077, 'novel', '1955-10-31', 'collins-crime-club',
    'Release date: Collins Crime Club (UK), 31 October 1955; US edition (Hickory Dickory Death) November 1955. Serialised in John Bull from 28 May 1955.'],
  ['dead-mans-folly', "Dead Man's Folly", "Dead Man's Folly", 1384243752, 'novel', '1956-10', 'dodd-mead-and-company',
    'Release date: Dodd, Mead (US), October 1956; UK Collins Crime Club 5 November 1956. Serialised in Collier\'s Weekly from 20 July 1956.'],
  ['cat-among-the-pigeons', 'Cat Among the Pigeons', 'Cat Among the Pigeons', 1384247187, 'novel', '1959-11-02', 'collins-crime-club',
    'Release date: Collins Crime Club (UK), 2 November 1959; US Dodd, Mead edition March 1960. Serialised in John Bull from 26 September 1959.'],
  ['the-clocks', 'The Clocks', 'The Clocks', 1384247198, 'novel', '1963-11-07', 'collins-crime-club',
    'Release date: Collins Crime Club (UK), 7 November 1963; US edition 1964.'],
  ['third-girl', 'Third Girl', 'Third Girl', 1384247201, 'novel', '1966-11', 'collins-crime-club',
    'Release date: Collins Crime Club (UK), November 1966; US edition 1967.'],
  ['hallowe-en-party', "Hallowe'en Party", "Hallowe'en Party", 1386953412, 'novel', '1969-11', 'collins-crime-club',
    'Release date: Collins Crime Club (UK), November 1969; the US edition followed later in 1969. Serialised in Woman\'s Own from 15 November 1969.'],
  ['elephants-can-remember', 'Elephants Can Remember', 'Elephants Can Remember', 1384245439, 'novel', '1972-11', 'collins-crime-club',
    'Release date: Collins Crime Club (UK), November 1972 (the Dodd, Mead US edition is dated only 1972). Last Christie novel to feature Ariadne Oliver.'],
  ['poirots-early-cases', "Poirot's Early Cases", "Poirot's Early Cases", 1387007841, 'anthology', '1974-09', 'collins-crime-club',
    'Collection of Poirot stories first collected from earlier US volumes. Release date: Collins Crime Club (UK), September 1974 (infobox); the US edition (Hercule Poirot\'s Early Cases) followed later in 1974.'],
  ['curtain', "Curtain: Poirot's Last Case", "Curtain: Poirot's Last Case", 1387383198, 'novel', '1975-09', 'collins-crime-club',
    'Poirot\'s final case, written in the early 1940s but published last. Release date: Collins Crime Club (UK), September 1975; US edition later in 1975.'],
];
const bid = (slug: string) => `poirot-${slug}`;
const bookSeed = (b: Book): SeedTitle => {
  const [slug, title, wiki, rev, type, date, studio, note, iu] = b;
  const src = W(wiki, rev);
  const base: SeedIU = slug === 'styles'
    ? Y(1916, '1916', 'stated', 'Wikipedia, Hercule Poirot, Life: "On 16 July 1916 he again met his lifelong friend, Captain Arthur Hastings, and solved the first of his cases to be published, The Mysterious Affair at Styles." (The ITV series places the case in 1917.)', [HP, src])
    : UNDATED([src], 'Christie rarely states years; her novels are set contemporaneously with their writing (Wikipedia, Agatha Christie\'s Poirot).');
  return single({
    id: bid(slug), title, type, wiki, continuity: 'poirot-christie-books', studio, platform: 'print-hardcover', chars: [], notes: note,
    unitLabel: type === 'anthology' ? 'Short-story collection' : 'Novel', iu: iu ?? base,
    rel: rel(date, null, wiki, `Wikipedia ${wiki}: first book publication anywhere. ${note.split('. ')[0]}`),
  });
};

// Hannah: [slug, title, wiki|null, rev, date, note, iu, extra]
const HANNAH: [string, string, string | null, number, string, string, SeedIU, string][] = [
  ['monogram-murders', 'The Monogram Murders', 'The Monogram Murders', 1384427660, '2014-09-09',
    'First of Sophie Hannah\'s Poirot continuation novels, introducing her Inspector Edward Catchpool; "the first original novel featuring Hercule Poirot to be commissioned by the Christie estate". Release date: infobox published = September 9, 2014 (HarperCollins, UK).',
    Y(1929, '1929', 'stated', 'Wikipedia: "The novel is set in 1929, placing it shortly after The Mystery of the Blue Train, published 1928, and roughly three years before Peril at End House, published 1932."', [W('The Monogram Murders', 1384427660)]), ''],
  ['closed-casket', 'Closed Casket', 'Closed Casket (novel)', 1388055259, '2016-09-06',
    'Second Hannah continuation; set in the Irish Free State. Release date: infobox published = 6 September 2016 (HarperCollins).',
    UNDATED([W('Closed Casket (novel)', 1388055259)], 'Wikipedia: it "takes place mere months after The Monogram Murders" (1929); no year is stated.'), ''],
  ['mystery-of-three-quarters', 'The Mystery of Three Quarters', 'The Mystery of Three Quarters', 1388666634, '2018-08-23',
    'Third Hannah continuation. Release date: infobox published = August 23, 2018 (HarperCollins).',
    UNDATED([W('The Mystery of Three Quarters', 1388666634)]), ''],
  ['killings-at-kingfisher-hill', 'The Killings at Kingfisher Hill', 'The Killings at Kingfisher Hill', 1388849944, '2020-08-20',
    'Fourth Hannah continuation (the Hercule Poirot article writes it as Kingfisher Hall). Release date: published in the United Kingdom on 20 August 2020; US edition 15 September 2020.',
    UNDATED([W('The Killings at Kingfisher Hill', 1388849944)]), ''],
  ['silent-night', "Hercule Poirot's Silent Night", null, 0, '2023',
    'Fifth Hannah continuation. It has no Wikipedia article in the cited revisions; the year comes from the Sophie Hannah article list ("Hercule Poirot\'s Silent Night (2023)"), so no month or day is given.',
    UNDATED([SH]), 'Sophie Hannah'],
  ['last-death-of-the-year', 'The Last Death of the Year', null, 0, '2025',
    'Sixth Hannah continuation. It has no Wikipedia article in the cited revisions; the year comes from the Sophie Hannah article list ("The Last Death of The Year (2025)"), so no month or day is given.',
    UNDATED([SH]), 'Sophie Hannah'],
];
const hannahSeed = (h: (typeof HANNAH)[number], i: number): SeedTitle => {
  const [slug, title, wiki, , date, note, iu, extra] = h;
  const links: NonNullable<SeedTitle['links']> = [];
  if (i > 0) links.push({ to: bid(HANNAH[i - 1]![0]), kind: 'continues', note: 'Next Hannah continuation novel' });
  if (slug === 'monogram-murders') links.push({ to: bid('the-mystery-of-the-blue-train'), kind: 'continues', note: 'Wikipedia: set "shortly after The Mystery of the Blue Train" and before Peril at End House (Christie continuity)' });
  return single({
    id: bid(slug), title, type: 'novel', wiki, continuity: 'poirot-hannah-books', studio: 'harpercollins', platform: 'print-hardcover', chars: [],
    extra_sources: extra ? [extra] : [], notes: note, unitLabel: 'Novel', iu,
    rel: rel(date, null, wiki ?? 'Sophie Hannah', wiki ? `Wikipedia ${wiki}: ${note.split('Release date: ')[1] ?? note}` : `Wikipedia Sophie Hannah, Fiction: Hercule Poirot mysteries list: year only (${date})`),
    links,
  });
};

// ITV series: [n, episodes, start, end]
const ITV_SERIES: [number, number, string, string][] = [
  [1, 10, '1989-01-08', '1989-03-19'], [2, 9, '1990-01-07', '1990-03-04'], [3, 11, '1990-09-16', '1991-03-10'], [4, 3, '1992-01-05', '1992-01-19'],
  [5, 8, '1993-01-17', '1993-03-07'], [6, 4, '1995-01-01', '1996-03-16'], [7, 2, '2000-01-02', '2000-02-19'], [8, 2, '2001-04-20', '2001-07-08'],
  [9, 4, '2003-12-14', '2004-04-26'], [10, 4, '2005-12-11', '2006-04-02'], [11, 4, '2008-09-01', '2008-09-22'], [12, 4, '2009-12-30', '2010-07-11'],
  [13, 5, '2013-06-09', '2013-11-13'],
];
const ITV_IU = (n: number): SeedIU => Y(1935, 'c. 1935-1939', 'inferred',
  `Wikipedia (Agatha Christie's Poirot): "the series as a whole is set roughly in chronological order between 1935 and 1939"; references place early series in 1935, 1936 by series four, 1937 by series eleven; The Big Four is set "explicitly in early 1939". The range is for the whole series, not this series alone${n === 3 ? '; series 3 also contains The Mysterious Affair at Styles, a 1917 case' : n === 13 ? '; series 13 also contains Curtain, set long after the 1930s episodes' : ''}.`,
  [ITV], 1939, 'approx');
const ITV_ADAPTED = BOOKS.map((b) => b[0]);

const adapts = (slug: string, note: string) => ({ to: bid(slug), kind: 'adapts', note });
const FINNEY = W('Murder on the Orient Express (1974 film)', 1388390908);

export const SEED: SeedTitle[] = [
  ...BOOKS.map(bookSeed),
  ...HANNAH.map(hannahSeed),
  {
    id: 'poirot-itv-series', title: "Agatha Christie's Poirot", type: 'series', wiki: "Agatha Christie's Poirot", continuity: 'poirot-itv-suchet',
    studio: 'london-weekend-television', platform: 'itv', chars: [], extra_sources: ['Hercule Poirot'],
    notes: "David Suchet as Poirot, 13 series and 70 episodes on ITV (infobox: first_aired 1989-01-08, last_aired 2013-11-13, num_series 13, num_episodes 70). Produced by LWT (1989-2002) and later by Granada/ITV Productions together with Agatha Christie Ltd. Wikipedia (Hercule Poirot): the series \"adapted every single novel and short story Christie had written about Poirot\", ending with Curtain on 13 November 2013, so every Christie Poirot novel and collection in the dataset is linked as adapted. The Mysterious Affair at Styles is placed in 1917 in the series.",
    links: ITV_ADAPTED.map((s) => adapts(s, 'Adapted in the series (Wikipedia, Hercule Poirot: it adapted every Poirot novel and short story)')),
    units: ITV_SERIES.map(([n, eps, start, end]) => ({
      key: `s${n}`, label: `Series ${n}`, season: n, episodes: eps, iu: ITV_IU(n),
      rel: rel(start, end, "Agatha Christie's Poirot", `Wikipedia Agatha Christie's Poirot, Series overview: episodes${n} = ${eps}, start${n} = ${start}, end${n} = ${end} (UK ITV broadcast)`),
    })),
  },
  single({
    id: 'poirot-murder-on-the-orient-express-2017', title: 'Murder on the Orient Express', type: 'film', wiki: 'Murder on the Orient Express (2017 film)', continuity: 'poirot-branagh-films',
    studio: 'scott-free-productions', platform: 'theatrical', chars: [],
    notes: 'Kenneth Branagh directs and stars as Poirot; written by Michael Green; Scott Free, Kinberg Genre and The Mark Gordon Company, distributed by 20th Century Fox. The Royal Albert Hall event on 2 November 2017 was the world premiere; it opened in the UK on 3 November and in the US on 10 November 2017.',
    unitLabel: 'Film', iu: Y(1934, '1934', 'stated', 'Wikipedia plot summary: "In 1934, famed Belgian detective Hercule Poirot solves a theft at the Church of the Holy Sepulchre in Jerusalem..." and category Films set in 1934.', [W('Murder on the Orient Express (2017 film)', 1387850885)]),
    rel: rel('2017-11-03', null, 'Murder on the Orient Express (2017 film)', 'Wikipedia Murder on the Orient Express (2017 film): "world premiere on November 2, 2017, at the Royal Albert Hall ... released theatrically in the United Kingdom on November 3, 2017, and in the United States on November 10, 2017" (premiere not used)'),
    links: [adapts('murder-on-the-orient-express', 'Infobox: based on Murder on the Orient Express by Agatha Christie')],
  }),
  single({
    id: 'poirot-death-on-the-nile-2022', title: 'Death on the Nile', type: 'film', wiki: 'Death on the Nile (2022 film)', continuity: 'poirot-branagh-films',
    studio: 'scott-free-productions', platform: 'theatrical', chars: [],
    notes: 'Branagh\'s second Poirot film, delayed from 20 December 2019 by production issues and COVID-19. The infobox lists 9 February 2022 in France and South Korea (called the world premiere in the text) and 11 February 2022 in the UK and US; the text says "released in the United Kingdom and the United States on February 11, 2022", which is used.',
    unitLabel: 'Film', iu: Y(1937, '1937', 'stated', 'Wikipedia plot summary: "In 1937, at a London club, Poirot watches blues singer Salome Otterbourne perform..." and category Films set in 1937. The film also has a 1914 prologue (category Films set in 1914).', [W('Death on the Nile (2022 film)', 1387869013)]),
    rel: rel('2022-02-11', null, 'Death on the Nile (2022 film)', 'Wikipedia Death on the Nile (2022 film): "released in the United Kingdom and the United States on February 11, 2022"; the 9 February 2022 France and South Korea date is called a world premiere'),
    links: [adapts('death-on-the-nile', 'Infobox: based on the 1937 novel Death on the Nile'), { to: 'poirot-murder-on-the-orient-express-2017', kind: 'sequel', note: 'Wikipedia: the second film of the Hercule Poirot film series' }],
  }),
  single({
    id: 'poirot-a-haunting-in-venice', title: 'A Haunting in Venice', type: 'film', wiki: 'A Haunting in Venice', continuity: 'poirot-branagh-films',
    studio: 'scott-free-productions', platform: 'theatrical', chars: [],
    notes: 'Third Branagh film, a supernatural mystery "loosely based on" Hallowe\'en Party. The Leicester Square event on 11 September 2023 was a red-carpet premiere; the film was released in the US on 15 September 2023. The article gives no separate UK general release date. No fourth film is announced; in September 2026 Branagh said he is open to returning and interested in Hercule Poirot\'s Christmas (Wikipedia, Hercule Poirot film series).',
    unitLabel: 'Film', iu: Y(1947, '1947', 'stated', 'Wikipedia plot summary: "In 1947, Hercule Poirot lives in retirement in post-war Venice..."', [W('A Haunting in Venice', 1381195893)]),
    rel: rel('2023-09-15', null, 'A Haunting in Venice', 'Wikipedia A Haunting in Venice: "released in the United States on 15 September" (infobox also lists 2023-09-11 at Odeon Luxe Leicester Square, a premiere)'),
    links: [adapts('hallowe-en-party', 'Infobox: loosely based on Hallowe\'en Party'), { to: 'poirot-death-on-the-nile-2022', kind: 'sequel', note: 'Wikipedia: the third film of the Hercule Poirot film series, a sequel to Death on the Nile' }],
  }),
  single({
    id: 'poirot-death-on-the-nile-1978', title: 'Death on the Nile', type: 'film', wiki: 'Death on the Nile (1978 film)', continuity: 'poirot-ustinov-films',
    studio: 'emi-films', platform: 'theatrical', chars: [],
    notes: 'Peter Ustinov\'s first Poirot film, directed by John Guillermin; EMI Films and Mersham Productions. Infobox: 29 September 1978 (United States) and 23 October 1978 (United Kingdom); the earlier US date is used.',
    unitLabel: 'Film', iu: Y(1937, '1937', 'stated', 'Wikipedia: "It takes place in Egypt in 1937, mostly on a period paddle steamer on the Nile."', [W('Death on the Nile (1978 film)', 1388343384)]),
    rel: rel('1978-09-29', null, 'Death on the Nile (1978 film)', 'Wikipedia Death on the Nile (1978 film) infobox: released = Film date 1978|09|29 United States, 1978|10|23 United Kingdom'),
    links: [adapts('death-on-the-nile', 'Infobox: based on Agatha Christie\'s Death on the Nile')],
  }),
  single({
    id: 'poirot-evil-under-the-sun-1982', title: 'Evil Under the Sun', type: 'film', wiki: 'Evil Under the Sun (1982 film)', continuity: 'poirot-ustinov-films',
    studio: 'emi-films', platform: 'theatrical', chars: [],
    notes: 'Ustinov\'s second Poirot film, directed by Guy Hamilton; EMI Films, Titan Productions and Mersham Productions.',
    unitLabel: 'Film', iu: Y(1941, '1941', 'stated', 'Wikipedia category: Films set in 1941 (the article text gives only the 1941 date of the novel).', [W('Evil Under the Sun (1982 film)', 1369258642)]),
    rel: rel('1982-03-05', null, 'Evil Under the Sun (1982 film)', 'Wikipedia Evil Under the Sun (1982 film) infobox: released = Film date 1982|3|5 (country = United Kingdom)'),
    links: [adapts('evil-under-the-sun', 'Infobox: based on Agatha Christie\'s Evil Under the Sun')],
  }),
  single({
    id: 'poirot-thirteen-at-dinner-1985', title: 'Thirteen at Dinner', type: 'film', wiki: 'Thirteen at Dinner (film)', continuity: 'poirot-ustinov-films',
    studio: 'warner-bros-television', platform: 'cbs', chars: [],
    notes: 'British-American made-for-television film (CBS Entertainment Productions and Warner Bros. Television) based on Lord Edgware Dies; David Suchet appears as Inspector Japp. Set in the contemporary era, unlike earlier adaptations (Wikipedia, Hercule Poirot).',
    unitLabel: 'Television film', iu: UNDATED([W('Thirteen at Dinner (film)', 1385200926)], 'Wikipedia says the Ustinov TV films were "set in the contemporary era" (1980s) but gives no year.'),
    rel: rel('1985-10-19', null, 'Thirteen at Dinner (film)', 'Wikipedia Thirteen at Dinner (film) infobox: released = Start date 1985|10|19'),
    links: [adapts('lord-edgware-dies', 'Infobox: based on Lord Edgware Dies')],
  }),
  single({
    id: 'poirot-dead-mans-folly-1986', title: "Dead Man's Folly", type: 'film', wiki: "Dead Man's Folly (film)", continuity: 'poirot-ustinov-films',
    studio: 'warner-bros-television', platform: 'cbs', chars: [],
    notes: 'Made-for-television film for CBS (Warner Bros. Television) based on the novel, with Ustinov as Poirot; set in the contemporary era.',
    unitLabel: 'Television film', iu: UNDATED([W("Dead Man's Folly (film)", 1370079388)], 'Contemporary-era setting per Wikipedia (Hercule Poirot), no year given.'),
    rel: rel('1986-01-08', null, "Dead Man's Folly (film)", "Wikipedia Dead Man's Folly (film) infobox: released = Start date 1986|01|08"),
    links: [adapts('dead-mans-folly', "Infobox: based on Dead Man's Folly")],
  }),
  single({
    id: 'poirot-murder-in-three-acts-1986', title: 'Murder in Three Acts', type: 'film', wiki: 'Murder in Three Acts', continuity: 'poirot-ustinov-films',
    studio: 'warner-bros-television', platform: 'cbs', chars: [],
    notes: 'Made-for-television film for CBS (Warner Bros. Television) based on Three Act Tragedy, with Ustinov as Poirot; set in the contemporary era.',
    unitLabel: 'Television film', iu: UNDATED([W('Murder in Three Acts', 1388607013)], 'Contemporary-era setting per Wikipedia (Hercule Poirot), no year given.'),
    rel: rel('1986-09-30', null, 'Murder in Three Acts', 'Wikipedia Murder in Three Acts infobox: released = Start date 1986|09|30'),
    links: [adapts('three-act-tragedy', 'Infobox: based on Three Act Tragedy')],
  }),
  single({
    id: 'poirot-appointment-with-death-1988', title: 'Appointment with Death', type: 'film', wiki: 'Appointment with Death (film)', continuity: 'poirot-ustinov-films',
    studio: 'the-cannon-group', platform: 'theatrical', chars: [],
    notes: 'Ustinov\'s last Poirot film (1938 novel adapted), a Cannon Films production distributed by Cannon Film Distributors. Infobox release: 15 April 1988 (US).',
    unitLabel: 'Film', iu: UNDATED([W('Appointment with Death (film)', 1387208688)]),
    rel: rel('1988-04-15', null, 'Appointment with Death (film)', 'Wikipedia Appointment with Death (film) infobox: released = Film date 1988|04|15 US'),
    links: [adapts('appointment-with-death', 'Infobox: based on the 1938 novel Appointment with Death')],
  }),
  single({
    id: 'poirot-murder-on-the-orient-express-1974', title: 'Murder on the Orient Express', type: 'film', wiki: 'Murder on the Orient Express (1974 film)', continuity: 'poirot-finney-1974',
    studio: 'emi-films', platform: 'theatrical', chars: [],
    notes: 'Sidney Lumet\'s film with Albert Finney as Poirot (Oscar and BAFTA nominee); G.W. Films and EMI Films, distributed by Anglo-EMI. The infobox gives 21 November 1974 (UK) but the text says it was released theatrically in the UK on 22 November 1974 and in the US on 24 November 1974; the text date is used.',
    unitLabel: 'Film', iu: Y(1935, '1935', 'stated', 'Wikipedia plot summary: "In December 1935, Hercule Poirot travels from Istanbul to London on the Orient Express." (The article categories list both 1930 and 1935; the plot text is used.)', [FINNEY]),
    rel: rel('1974-11-22', null, 'Murder on the Orient Express (1974 film)', 'Wikipedia Murder on the Orient Express (1974 film): "released theatrically in the UK on 22 November 1974 and in the USA on 24 November 1974" (infobox: 1974-11-21 UK)'),
    links: [adapts('murder-on-the-orient-express', 'Infobox: based on the 1934 novel Murder on the Orient Express')],
  }),
  {
    id: 'poirot-trevor-alibi-1931', title: 'Alibi', type: 'film', wiki: 'Alibi (1931 film)', continuity: 'poirot-trevor-films',
    studio: 'twickenham-film-studios', platform: 'theatrical', chars: [],
    notes: 'Austin Trevor\'s debut as Poirot (the first screen Poirot, Wikipedia). The film is based on the 1928 play adapted from The Murder of Roger Ackroyd (infobox). Release is given only as 1931.',
    units: [{ key: '', label: 'Film', iu: UNDATED([W('Alibi (1931 film)', 1347583961)]), rel: rel('1931', null, 'Alibi (1931 film)', 'Wikipedia Alibi (1931 film) infobox: released = Film date 1931 (year only)') }],
    links: [adapts('the-murder-of-roger-ackroyd', 'Infobox: based on The Murder of Roger Ackroyd (1926 novel) and Michael Morton\'s 1928 play')],
  },
  single({
    id: 'poirot-trevor-black-coffee-1931', title: 'Black Coffee', type: 'film', wiki: 'Black Coffee (1931 film)', continuity: 'poirot-trevor-films',
    studio: 'twickenham-film-studios', platform: 'theatrical', chars: [],
    notes: 'Austin Trevor\'s second Poirot film, an adaptation of Christie\'s play Black Coffee (the play is not in the dataset, so there is no adapts link). Directed by Leslie S. Hiscott.',
    unitLabel: 'Film', iu: UNDATED([W('Black Coffee (1931 film)', 1356628903)]),
    rel: rel('1931-12-14', null, 'Black Coffee (1931 film)', 'Wikipedia Black Coffee (1931 film) infobox: released = film date 1931|12|14'),
    links: [{ to: 'poirot-trevor-alibi-1931', kind: 'shares-characters', note: 'Trevor reprised Poirot in Black Coffee and Lord Edgware Dies (Wikipedia, Hercule Poirot); no story link is stated' }],
  }),
  single({
    id: 'poirot-trevor-lord-edgware-dies-1934', title: 'Lord Edgware Dies', type: 'film', wiki: 'Lord Edgware Dies (film)', continuity: 'poirot-trevor-films',
    studio: 'twickenham-film-studios', platform: 'theatrical', chars: [],
    notes: 'Austin Trevor\'s third Poirot film, directed by Henry Edwards; distributed by Radio Pictures. Infobox gives the release as August 1934.',
    unitLabel: 'Film', iu: UNDATED([W('Lord Edgware Dies (film)', 1372984418)]),
    rel: rel('1934-08', null, 'Lord Edgware Dies (film)', 'Wikipedia Lord Edgware Dies (film) infobox: released = Film date 1934|08 (month only)'),
    links: [adapts('lord-edgware-dies', 'Infobox: based on the 1933 novel Lord Edgware Dies'), { to: 'poirot-trevor-black-coffee-1931', kind: 'shares-characters', note: 'Trevor\'s third Poirot film; no story link is stated' }],
  }),
  single({
    id: 'poirot-the-alphabet-murders-1965', title: 'The Alphabet Murders', type: 'film', wiki: 'The Alphabet Murders', continuity: 'poirot-alphabet-murders-1965',
    studio: 'mgm-british-studios', platform: 'theatrical', chars: [],
    notes: 'Tony Randall as Poirot in a comedy that is "more a satire of Poirot than a straightforward adaptation", "set in modern times", with Robert Morley as Hastings (Wikipedia, Hercule Poirot). Also known as The ABC Murders; distributed by Metro-Goldwyn-Mayer. Infobox: August 1965 (UK), 17 May 1966 (US).',
    unitLabel: 'Film', iu: UNDATED([W('The Alphabet Murders', 1375556117)], 'Wikipedia says it is set in modern times (the 1960s) without a year.'),
    rel: rel('1965-08', null, 'The Alphabet Murders', 'Wikipedia The Alphabet Murders infobox: released = Film date 1965|08 UK; 1966|05|17 U.S.'),
    links: [adapts('the-abc-murders', 'Infobox: based on the 1936 novel The A.B.C. Murders')],
  }),
];

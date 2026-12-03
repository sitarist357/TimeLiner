// Bridgerton seed, hand-written 2026-12-03 from Wikipedia revisions cited in each unit (see data/sources/research/research-bridgerton.json).
import type { SeedIU, SeedTitle } from './seed-kit.ts';
import { R, UNRELEASED, Y, single } from './seed-kit.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const rel = (date: string, end: string | null, src: string, note: string) => ({ date, end, src, note });
const NS = W('Bridgerton_(novel_series)', 1377616068), JQ = W('Julia_Quinn', 1380129996);
const DI = W('The_Duke_and_I', 1384472177), VW = W('The_Viscount_Who_Loved_Me', 1384481792), AO = W('An_Offer_from_a_Gentleman', 1384482378);
const RM = W('Romancing_Mister_Bridgerton', 1384482383), OW = W('On_the_Way_to_the_Wedding', 1384408797);
const TV = W('Bridgerton', 1389031053), QC = W('Queen_Charlotte:_A_Bridgerton_Story', 1387245490);

const SPAN = 'The novel-series article says the series is "Set between 1813 and 1827", but this book\'s own year is not given in the cited revisions, so only its order is recorded (publication order).';
const orderOnly = (): SeedIU => R('Order only', SPAN, [NS], 'inferred');
const book = (o: { id: string; title: string; wiki: string | null; src: string; date: string; dnote: string; pages?: number; iu: SeedIU; notes: string }) => single({
  id: o.id, title: o.title, type: 'novel', wiki: o.wiki, continuity: 'bridgerton-books', studio: 'avon', platform: 'print-paperback', chars: [],
  extra_sources: [o.src, NS], notes: o.notes, unitLabel: 'Novel', pages: o.pages, iu: o.iu, rel: rel(o.date, null, o.src, o.dnote),
});
const box = (d: string) => `Wikipedia article infobox: publication_date = ${d}`;
const jq = (d: string, t: string) => `Wikipedia Julia Quinn, Bibliography table: "${t}" published ${d}`;

const withEps = (n: number, t: SeedTitle): SeedTitle => { t.units[0]!.episodes = n; return t; };

export const SEED: SeedTitle[] = [
  book({ id: 'bridgerton-the-duke-and-i', title: 'The Duke and I', wiki: 'The Duke and I', src: DI, date: '2000-01-05', dnote: box('January 5, 2000'), pages: 384,
    iu: Y(1813, '1813', 'stated', 'Wikipedia The Duke and I plot: "In 1813, Simon Basset, Duke of Hastings, returns to London".', [DI]), notes: "Daphne's story. First Bridgerton novel; basis of Netflix season 1." }),
  book({ id: 'bridgerton-the-viscount-who-loved-me', title: 'The Viscount Who Loved Me', wiki: 'The Viscount Who Loved Me', src: VW, date: '2000-12-05', dnote: box('December 5, 2000') + '; the Julia Quinn bibliography table says December 1, 2000', pages: 354,
    iu: Y(1814, '1814', 'stated', 'Wikipedia The Viscount Who Loved Me plot: "In 1814, after years as one of the most notorious rakes of the ton, Anthony, Viscount Bridgerton ...".', [VW]), notes: "Anthony's story; basis of Netflix season 2." }),
  book({ id: 'bridgerton-an-offer-from-a-gentleman', title: 'An Offer from a Gentleman', wiki: 'An Offer from a Gentleman', src: AO, date: '2001-07-03', dnote: box('July 3, 2001'), pages: 384,
    iu: Y(1815, '1815', 'stated', 'Wikipedia An Offer from a Gentleman plot: "In 1815, Sophie is 20 and assists her stepmother and stepsisters as they prepare for the Bridgerton family\'s masquerade ball".', [AO]), notes: "Benedict's story; basis of Netflix season 4." }),
  book({ id: 'bridgerton-romancing-mister-bridgerton', title: 'Romancing Mister Bridgerton', wiki: 'Romancing Mister Bridgerton', src: RM, date: '2002-07-01', dnote: box('July 1, 2002') + '; the Julia Quinn bibliography table says July 2, 2002', pages: 370,
    iu: Y(1824, '1824', 'stated', 'Wikipedia Romancing Mister Bridgerton: "The novel takes place in 1824, during the Regency era in London, but includes some flashbacks" (to 1812, 1813 and 1817).', [RM]), notes: "Colin's story (with Penelope Featherington); basis of Netflix season 3." }),
  book({ id: 'bridgerton-to-sir-phillip-with-love', title: 'To Sir Phillip, with Love', wiki: null, src: JQ, date: '2003-06-24', dnote: jq('June 24, 2003', 'To Sir Phillip, With Love'), iu: orderOnly(),
    notes: "Eloise's story. No separate Wikipedia article was found; listed in the novel-series article and the Julia Quinn bibliography." }),
  book({ id: 'bridgerton-when-he-was-wicked', title: 'When He Was Wicked', wiki: null, src: JQ, date: '2004-06-29', dnote: jq('June 29, 2004', 'When He Was Wicked'), iu: orderOnly(),
    notes: "Francesca's story. No separate Wikipedia article (the title redirects to the novel-series article)." }),
  book({ id: 'bridgerton-its-in-his-kiss', title: "It's in His Kiss", wiki: null, src: JQ, date: '2005-06-28', dnote: jq('June 28, 2005', "It's In His Kiss"), iu: orderOnly(),
    notes: "Hyacinth's story. The title redirects to an article about the song, not the novel, so no article is cited." }),
  book({ id: 'bridgerton-on-the-way-to-the-wedding', title: 'On the Way to the Wedding', wiki: 'On the Way to the Wedding', src: OW, date: '2006-06-27', dnote: box('June 27, 2006'), pages: 371, iu: orderOnly(),
    notes: "Gregory's story; the eighth and last novel. It won the Romance Writers of America RITA Award in 2007 (series article)." }),
  single({
    id: 'bridgerton-happily-ever-after', title: 'The Bridgertons: Happily Ever After', type: 'anthology', wiki: null, continuity: 'bridgerton-books', studio: 'avon', platform: 'print-paperback', chars: [],
    extra_sources: [JQ, NS],
    notes: 'Companion collection published after the eight novels. The cited revisions give only the title and date (the series infobox counts "9 short stories, and 3 companions"); the contents are not described there, so the placement after the novels is by publication date.',
    unitLabel: 'Collection', iu: R('After the eight novels (by publication)', 'No story year or story position is given; placed after the novels by publication date only.', [NS, JQ], 'inferred'),
    rel: rel('2013-04-02', null, JQ, 'Wikipedia Julia Quinn, Bibliography table: "The Bridgertons: Happily Ever After" published April 2, 2013'),
  }),
  // Netflix
  {
    id: 'bridgerton-series', title: 'Bridgerton', type: 'series', wiki: 'Bridgerton', continuity: 'bridgerton-netflix', studio: 'shondaland', platform: 'netflix', chars: [],
    extra_sources: [TV, QC],
    notes: "Created by Chris Van Dusen for Netflix; produced by Shondaland and CVD Productions, with Shonda Rhimes as executive producer; showrunners Chris Van Dusen and Jess Brownell. Each season adapts one novel: season 1 The Duke and I, 2 The Viscount Who Loved Me, 3 Romancing Mister Bridgerton, 4 An Offer from a Gentleman. Seasons 3 and 4 were released in two parts. Renewed for a fifth and sixth season (article).",
    links: [
      { to: 'bridgerton-the-duke-and-i', kind: 'adapts', note: 'Season 1' },
      { to: 'bridgerton-the-viscount-who-loved-me', kind: 'adapts', note: 'Season 2' },
      { to: 'bridgerton-romancing-mister-bridgerton', kind: 'adapts', note: 'Season 3' },
      { to: 'bridgerton-an-offer-from-a-gentleman', kind: 'adapts', note: 'Season 4' },
    ],
    units: [
      { key: 's1', label: 'Season 1', season: 1, episodes: 8, iu: Y(1813, '1813', 'stated', 'Wikipedia Bridgerton, season 1 episode 1 summary: "The 1813 season begins".', [TV]), notes: 'Adapts The Duke and I.', rel: rel('2020-12-25', null, TV, 'Wikipedia Bridgerton, Series overview: released1 = 2020-12-25, episodes1 = 8') },
      { key: 's2', label: 'Season 2', season: 2, episodes: 8, iu: Y(1814, '1814', 'inferred', 'The Queen Charlotte article footnote says its plotline "is set between Seasons 2 and 3 (1814–1815) in the fictional timeline of Bridgerton"; reading that as season 2 = 1814 and season 3 = 1815 is an inference, not an explicit statement.', [QC, TV]), notes: 'Adapts The Viscount Who Loved Me.', rel: rel('2022-03-25', null, TV, 'Wikipedia Bridgerton, Series overview: released2 = 2022-03-25, episodes2 = 8') },
      { key: 's3', label: 'Season 3', season: 3, episodes: 8, iu: Y(1815, '1815', 'inferred', 'Inferred from the Queen Charlotte article footnote ("set between Seasons 2 and 3 (1814–1815)"); the Bridgerton article gives no year for season 3.', [QC, TV]), notes: 'Adapts Romancing Mister Bridgerton. Released in two parts of four episodes each (2024-05-16 and 2024-06-13).', rel: rel('2024-05-16', '2024-06-13', TV, 'Wikipedia Bridgerton, Series overview: released3A = 2024-05-16 (4 episodes), released3B = 2024-06-13 (4 episodes)') },
      { key: 's4', label: 'Season 4', season: 4, rank: 1, episodes: 8, iu: R('Undated', 'No in-universe year is given in the cited article for season 4.', [TV]), notes: 'Adapts An Offer from a Gentleman. Released in two parts of four episodes each (2026-01-29 and 2026-02-26).', rel: rel('2026-01-29', '2026-02-26', TV, 'Wikipedia Bridgerton, Series overview: released4A = 2026-01-29 (4 episodes), released4B = 2026-02-26 (4 episodes)') },
      { key: 's5', label: 'Season 5', season: 5, rank: 2, iu: R('Undated', 'Renewed; no in-universe year given.', [TV]), notes: 'Renewed (article: "renewed for a fifth and sixth season"). The cast list mentions Tega Alexander as Christopher Anderson in season 5. No date announced in the cited revision.', rel: { date: null, src: TV, note: 'Wikipedia Bridgerton: renewed for a fifth season; no release date given' } },
      { key: 's6', label: 'Season 6', season: 6, rank: 3, iu: R('Undated', 'Renewed; no in-universe year given.', [TV]), notes: 'Renewed with season 5. No date or source novel named in the cited revision.', rel: { date: null, src: TV, note: 'Wikipedia Bridgerton: renewed for a sixth season; no release date given' } },
    ],
  },
  single({
    id: 'bridgerton-queen-charlotte-tie-in-novel', title: 'Queen Charlotte (tie-in novel)', type: 'novel', wiki: null, continuity: 'bridgerton-netflix', studio: 'publisher-not-stated', platform: 'print-paperback', chars: [],
    extra_sources: [JQ],
    notes: 'Novel by Julia Quinn with Shonda Rhimes, listed by Wikipedia as a "2023 TV tie-in for Queen Charlotte: A Bridgerton Story" and as a mass market paperback. It follows the television version of the story, so it sits in the Netflix continuity rather than the books. The cited revision names no publisher. No separate Wikipedia article was found.',
    unitLabel: 'Novel', rank: 2, iu: Y(1814, '1814–1815 (as Queen Charlotte)', 'inferred', 'The Wikipedia entry gives no story years. It is a tie-in to the Queen Charlotte limited series, so it is placed with that series (1814–1815 per the Queen Charlotte article footnote).', [JQ, QC], 1815, 'range'),
    rel: rel('2023-05-09', null, JQ, 'Wikipedia Julia Quinn, Bibliography table: "Queen Charlotte" published May 9, 2023 (mass market paperback)'),
    links: [{ to: 'bridgerton-queen-charlotte', kind: 'adapts', note: 'TV tie-in for Queen Charlotte: A Bridgerton Story (Wikipedia, Julia Quinn, Adaptations)' }],
  }),
  withEps(6, single({
    id: 'bridgerton-queen-charlotte', title: 'Queen Charlotte: A Bridgerton Story', type: 'series', wiki: 'Queen Charlotte: A Bridgerton Story', continuity: 'bridgerton-netflix', studio: 'shondaland', platform: 'netflix', chars: [],
    extra_sources: [QC, TV],
    notes: "Limited prequel series about young Queen Charlotte, written by Shonda Rhimes (a character who does not appear in the novels); six episodes released together on Netflix.",
    unitLabel: 'Limited series (6 episodes)', rank: 1,
    iu: Y(1814, '1814–1815', 'inferred', 'Wikipedia footnote: "set between Seasons 2 and 3 (1814–1815) in the fictional timeline of Bridgerton"; second plotline categorised as set in 1761.', [QC], 1815, 'range'),
    rel: rel('2023-05-04', null, QC, 'Wikipedia Queen Charlotte: A Bridgerton Story infobox: released = 2023-05-04; num_episodes = 6'),
    links: [{ to: 'bridgerton-series', kind: 'spinoff', note: 'Prequel limited series set between seasons 2 and 3' }],
  })),
  single({
    id: 'bridgerton-violet-prequel', title: 'Violet Bridgerton prequel (untitled)', type: 'series', wiki: null, continuity: 'bridgerton-netflix', studio: 'shondaland', platform: 'netflix', chars: [],
    extra_sources: [TV],
    notes: 'Limited prequel series greenlit by Netflix in October 2026, focusing on the early life of a young Violet Bridgerton and her romance with Viscount Edmund Bridgerton. Shonda Rhimes is writer, executive producer and co-showrunner with Nicholas Nardini; Betsy Beers and Tom Verica are also executive producers. No title, cast or date in the cited revision; the title is a placeholder.',
    unitLabel: 'Limited series', rank: 4, iu: UNRELEASED('Early life of Violet Bridgerton before the main series, but no year is stated and nothing is released; left unplaced at the end of the order.', [TV]),
    rel: { date: null, src: TV, note: 'Wikipedia Bridgerton, Prequel miniseries: "In October 2026, Netflix greenlit a limited prequel series"; no release date given' },
    links: [{ to: 'bridgerton-series', kind: 'spinoff', note: 'Prequel about the early life of Violet Bridgerton' }],
  }),
];

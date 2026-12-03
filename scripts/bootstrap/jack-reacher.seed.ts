// Jack Reacher seed, hand-written 2026-12-03 from Wikipedia revisions cited in each unit (see data/sources/research/research-jack-reacher.json).
import type { SeedIU, SeedTitle } from './seed-kit.ts';
import { R, Y, single } from './seed-kit.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const NS = W('Jack_Reacher_(novel_series)', 1388880127);
const rel = (date: string, end: string | null, src: string, note: string) => ({ date, end, src, note });
const ORDER_ONLY = (extra = ''): SeedIU => R('Order only', `The "In-story chronology" list in the Wikipedia article on the novel series puts this book here but gives no story year for it.${extra ? ' ' + extra : ''}`, [NS]);
const LISTED = (y: number, what: string): SeedIU => Y(y, String(y), 'stated', `Wikipedia "In-story chronology" list: "${y} – ${what}".`, [NS]);

type Nv = { id: string; title: string; wiki: string | null; rev: number | null; date: string; pages: number | null; pub: string; src: string; dnote: string; iu: SeedIU; extra?: string };
const art = (wiki: string, rev: number) => ({ wiki, rev, src: W(wiki.replace(/ /g, '_'), rev) });
const tbl = (m: string) => `Wikipedia Jack Reacher (novel series), Novel series table: date of publication = ${m}`;
const boxNote = (a: string) => `Wikipedia article infobox: publication_date = ${a}`;
const NOART = { wiki: null, rev: null, src: NS };

const NOVELS: Nv[] = [
  { id: 'reacher-the-enemy', title: 'The Enemy', ...art('The Enemy (Child novel)', 1387677539), date: '2004-04-05', pages: 400, pub: 'bantam-press', dnote: boxNote('2004-04-05'), iu: LISTED(1990, 'The Enemy (2004)'), extra: 'Eighth novel published, first in story order among the full novels.' },
  { id: 'reacher-the-secret', title: 'The Secret', ...NOART, date: '2023-10-24', pages: null, pub: 'delacorte-press', dnote: tbl('24 October 2023'), iu: LISTED(1992, 'The Secret (2023)'), extra: 'Twenty-eighth novel published; second in story order. Co-written by Lee Child and Andrew Child. No separate Wikipedia article was found.' },
  { id: 'reacher-night-school', title: 'Night School', ...art('Night School (novel)', 1387676939), date: '2016-11-07', pages: null, pub: 'bantam-press', dnote: boxNote('7 November 2016'), iu: LISTED(1996, 'Night School (2016)'), extra: 'Twenty-first novel published; third in story order.' },
  { id: 'reacher-the-affair', title: 'The Affair', ...art('The Affair (Child novel)', 1387677326), date: '2011-09-27', pages: 416, pub: 'bantam-press', dnote: boxNote('27 September 2011 (US), 29 September 2011 (UK)') + '; the US date is the earlier one', iu: LISTED(1997, 'The Affair (2011)'), extra: 'Sixteenth novel published; fourth in story order, before Killing Floor.' },
  { id: 'reacher-killing-floor', title: 'Killing Floor', ...art('Killing Floor (novel)', 1387677556), date: '1997-03-25', pages: 522, pub: 'bantam-press', dnote: boxNote('1997-03-25'), iu: ORDER_ONLY('It is the first novel published but fifth in story order.'), extra: 'First novel published (1997). Page count is the paperback edition (infobox).' },
  { id: 'reacher-die-trying', title: 'Die Trying', ...art('Die Trying (novel)', 1387677555), date: '1998-07-07', pages: 374, pub: 'bantam-press', dnote: boxNote('1998-07-07'), iu: ORDER_ONLY() },
  { id: 'reacher-tripwire', title: 'Tripwire', ...art('Tripwire (novel)', 1387677552), date: '1999-04-15', pages: 343, pub: 'bantam-press', dnote: boxNote('15 April 1999 (UK edition cited in the article)'), iu: ORDER_ONLY() },
  { id: 'reacher-the-visitor', title: 'The Visitor', ...art('The Visitor (Child novel)', 1387677551), date: '2000-04-20', pages: 512, pub: 'bantam-press', dnote: boxNote('20 April 2000'), iu: ORDER_ONLY(), extra: 'Published in the US as Running Blind.' },
  { id: 'reacher-echo-burning', title: 'Echo Burning', ...art('Echo Burning', 1387677547), date: '2001-04-02', pages: 384, pub: 'bantam-press', dnote: boxNote('2 April 2001'), iu: ORDER_ONLY() },
  { id: 'reacher-without-fail', title: 'Without Fail', ...art('Without Fail', 1387677542), date: '2002-05-09', pages: 432, pub: 'bantam-press', dnote: boxNote('9 May 2002'), iu: ORDER_ONLY() },
  { id: 'reacher-persuader', title: 'Persuader', ...art('Persuader (novel)', 1387677541), date: '2003-04-07', pages: 480, pub: 'bantam-press', dnote: boxNote('2003-04-07'), iu: ORDER_ONLY(), extra: 'Basis of Reacher season 3.' },
  { id: 'reacher-one-shot', title: 'One Shot', ...art('One Shot (novel)', 1387677534), date: '2005-04-04', pages: 471, pub: 'bantam-press', dnote: boxNote('2005-04-04'), iu: ORDER_ONLY(), extra: 'Basis of the 2012 film Jack Reacher.' },
  { id: 'reacher-the-hard-way', title: 'The Hard Way', ...art('The Hard Way (novel)', 1388063260), date: '2006-05-16', pages: 477, pub: 'bantam-press', dnote: boxNote('16 May 2006'), iu: ORDER_ONLY(), extra: 'Page count is the paperback edition (infobox).' },
  { id: 'reacher-bad-luck-and-trouble', title: 'Bad Luck and Trouble', ...art('Bad Luck and Trouble', 1387677340), date: '2007-04-02', pages: null, pub: 'bantam-press', dnote: boxNote('2007-04-02'), iu: ORDER_ONLY(), extra: 'Basis of Reacher season 2.' },
  { id: 'reacher-nothing-to-lose', title: 'Nothing to Lose', ...art('Nothing to Lose (novel)', 1387677336), date: '2008-03-24', pages: 426, pub: 'bantam-press', dnote: boxNote('2008-03-24'), iu: ORDER_ONLY() },
  { id: 'reacher-gone-tomorrow', title: 'Gone Tomorrow', ...art('Gone Tomorrow', 1387677334), date: '2009-04-23', pages: 396, pub: 'bantam-press', dnote: boxNote('2009-04-23'), iu: ORDER_ONLY(), extra: 'Basis of Reacher season 4.' },
  { id: 'reacher-61-hours', title: '61 Hours', ...art('61 Hours', 1387677331), date: '2010-03-18', pages: 448, pub: 'bantam-press', dnote: boxNote('18 March 2010 (UK, Bantam Press)'), iu: ORDER_ONLY() },
  { id: 'reacher-worth-dying-for', title: 'Worth Dying For', ...art('Worth Dying For (novel)', 1387677328), date: '2010-09-30', pages: 440, pub: 'bantam-press', dnote: boxNote('2010-09-30'), iu: ORDER_ONLY() },
  { id: 'reacher-a-wanted-man', title: 'A Wanted Man', ...art('A Wanted Man', 1387677108), date: '2012-08-30', pages: 304, pub: 'bantam-press', dnote: boxNote('2012-08-30') + '; the series table in the novel-series article says 11 September 2012 (probably the US date)', iu: ORDER_ONLY() },
  { id: 'reacher-never-go-back', title: 'Never Go Back', ...art('Never Go Back (novel)', 1387636365), date: '2013-08-29', pages: 416, pub: 'bantam-press', dnote: boxNote('2013-08-29') + '; the series table says 3 September 2013 (probably the US date)', iu: ORDER_ONLY(), extra: 'Basis of the 2016 film Jack Reacher: Never Go Back.' },
  { id: 'reacher-personal', title: 'Personal', ...art('Personal (novel)', 1387684759), date: '2014-08-28', pages: 416, pub: 'bantam-press', dnote: boxNote('28 August 2014 (UK, Ireland, NZ, Aus); 2 September 2014 (US)'), iu: ORDER_ONLY() },
  { id: 'reacher-make-me', title: 'Make Me', ...art('Make Me (novel)', 1387677053), date: '2015-09-08', pages: 402, pub: 'bantam-press', dnote: boxNote('8 September 2015'), iu: ORDER_ONLY(), extra: 'Announced basis of Reacher season 5.' },
  { id: 'reacher-the-midnight-line', title: 'The Midnight Line', ...art('The Midnight Line', 1387684975), date: '2017-11-07', pages: 400, pub: 'delacorte-press', dnote: tbl('7 November 2017') + '; the article infobox gives only "November 2017"', iu: ORDER_ONLY() },
  { id: 'reacher-past-tense', title: 'Past Tense', ...art('Past Tense (novel)', 1387676930), date: '2018-11-05', pages: 400, pub: 'delacorte-press', dnote: boxNote('5 November 2018'), iu: ORDER_ONLY() },
  { id: 'reacher-blue-moon', title: 'Blue Moon', ...art('Blue Moon (Child novel)', 1387676860), date: '2019-10-29', pages: 447, pub: 'delacorte-press', dnote: boxNote('29 October 2019'), iu: ORDER_ONLY() },
  { id: 'reacher-the-sentinel', title: 'The Sentinel', ...art('The Sentinel (Child novel)', 1387636348), date: '2020-10-27', pages: 351, pub: 'delacorte-press', dnote: boxNote('2020-10-27'), iu: ORDER_ONLY(), extra: 'First novel co-written by Lee Child and his brother Andrew Child (announced 18 January 2020).' },
  { id: 'reacher-better-off-dead', title: 'Better Off Dead', ...NOART, date: '2021-10-26', pages: null, pub: 'delacorte-press', dnote: tbl('26 October 2021'), iu: ORDER_ONLY(), extra: 'Co-written by Lee Child and Andrew Child. No separate Wikipedia article was found.' },
  { id: 'reacher-no-plan-b', title: 'No Plan B', ...NOART, date: '2022-10-25', pages: null, pub: 'delacorte-press', dnote: tbl('25 October 2022'), iu: ORDER_ONLY(), extra: 'Co-written by Lee Child and Andrew Child. No separate Wikipedia article was found.' },
  { id: 'reacher-in-too-deep', title: 'In Too Deep', ...NOART, date: '2024-10-21', pages: null, pub: 'delacorte-press', dnote: tbl('21 October 2024'), iu: ORDER_ONLY(), extra: 'Co-written by Lee Child and Andrew Child. No separate Wikipedia article was found.' },
  { id: 'reacher-exit-strategy', title: 'Exit Strategy', ...NOART, date: '2025-11-11', pages: null, pub: 'delacorte-press', dnote: tbl('11 November 2025'), iu: ORDER_ONLY(), extra: 'Thirtieth entry in the series table. No separate Wikipedia article was found.' },
];
const NOVEL_SEED: SeedTitle[] = NOVELS.map((n) => single({
  id: n.id, title: n.title, type: 'novel', wiki: n.wiki, continuity: 'reacher-books', studio: n.pub, platform: 'print-hardcover', chars: [],
  extra_sources: n.rev && n.wiki ? [n.src, NS] : [NS],
  notes: n.extra ?? '', unitLabel: 'Novel', iu: n.iu, pages: n.pages ?? undefined,
  rel: rel(n.date, null, n.src, n.dnote),
}));

const SS = W('Second_Son_(short_story)', 1384382193);
const secondSon = single({
  id: 'reacher-second-son', title: 'Second Son', type: 'short-story', wiki: 'Second Son (short story)', continuity: 'reacher-books', studio: 'delacorte-press', platform: 'ebook', chars: [],
  extra_sources: [SS, NS],
  notes: 'Short story of about 40 pages, first released for the Amazon Kindle and later included in the American and Canadian paperback and Kindle editions of The Affair. It is the only Reacher short story with its own Wikipedia article.',
  unitLabel: 'Short story', pages: 40,
  iu: Y(1974, 'c. 1974', 'stated', 'Wikipedia Second Son (short story): "a snapshot of the life of Reacher and his family circa 1974"; the novel-series article\'s In-story chronology list: "1974 – Second Son (short story, 2011)".', [NS, SS]),
  rel: rel('2011-08-15', null, SS, 'Wikipedia Second Son (short story) infobox: publication_date = 15 August 2011'),
});

// Films
const FJ = W('Jack_Reacher_(film)', 1387843810), FN = W('Jack_Reacher:_Never_Go_Back', 1384223320);
const FILM_IU = (src: string) => R('Undated', 'No in-universe year is given in the cited article.', [src]);
// Prime Video
const TV = W('Reacher_(TV_series)', 1389231933), NG = W('Neagley', 1389271666);
const TVU = (note = '') => R('Undated', `No in-universe year is given in the cited article.${note ? ' ' + note : ''}`, [TV]);

export const SEED: SeedTitle[] = [
  secondSon,
  ...NOVEL_SEED,
  single({
    id: 'reacher-jack-reacher-2012', title: 'Jack Reacher', type: 'film', wiki: 'Jack Reacher (film)', continuity: 'reacher-films', studio: 'paramount-pictures', platform: 'theatrical', chars: [],
    extra_sources: [FJ],
    notes: 'Directed by Christopher McQuarrie, starring Tom Cruise. Studios per the infobox: Paramount Pictures, Skydance Productions, TC Productions. The 2012-12-10 London screening (infobox) is a premiere and is not counted; the North American release one week later is the first general release in the article.',
    unitLabel: 'Film', iu: FILM_IU(FJ),
    rel: rel('2012-12-21', null, FJ, 'Wikipedia Jack Reacher (film): "released in North America ... on December 21, 2012"; infobox Film date: 2012-12-10 (Odeon Leicester Square premiere), 2012-12-21 (United States)'),
    links: [{ to: 'reacher-one-shot', kind: 'adapts', note: 'Adapted from the ninth novel, One Shot' }],
  }),
  single({
    id: 'reacher-never-go-back-film', title: 'Jack Reacher: Never Go Back', type: 'film', wiki: 'Jack Reacher: Never Go Back', continuity: 'reacher-films', studio: 'paramount-pictures', platform: 'theatrical', chars: [],
    extra_sources: [FN],
    notes: 'Directed by Edward Zwick, starring Tom Cruise. Adapts the eighteenth novel, Never Go Back (2013). Released in 42 countries alongside the US release (article text), so 2016-10-21 is also the first general release; the 2016-10-16 New Orleans screening is a premiere.',
    unitLabel: 'Film', iu: FILM_IU(FN),
    rel: rel('2016-10-21', null, FN, 'Wikipedia Jack Reacher: Never Go Back: "the film was released on October 21, 2016"; infobox Film date: 2016-10-16 (New Orleans premiere), 2016-10-21 (United States)'),
    links: [
      { to: 'reacher-jack-reacher-2012', kind: 'sequel', note: 'Sequel with Tom Cruise' },
      { to: 'reacher-never-go-back', kind: 'adapts', note: 'Adapted from the eighteenth novel, Never Go Back' },
    ],
  }),
  {
    id: 'reacher-series', title: 'Reacher', type: 'series', wiki: 'Reacher (TV series)', continuity: 'reacher-prime-video', studio: 'amazon-mgm-studios', platform: 'prime-video', chars: [],
    extra_sources: [TV],
    notes: 'Developed by Nick Santora for Amazon Prime Video, starring Alan Ritchson. Wikipedia: season 1 from Killing Floor, season 2 from Bad Luck and Trouble, season 3 from Persuader, season 4 from Gone Tomorrow; renewed for a fifth season based on Make Me and a sixth season. Season 5 principal photography began on 2026-07-20 (article). Company credits include Blackjack Films, Paramount Television Studios, Skydance Television (seasons 1-3) and Amazon MGM Studios.',
    links: [
      { to: 'reacher-killing-floor', kind: 'adapts', note: 'Season 1' },
      { to: 'reacher-bad-luck-and-trouble', kind: 'adapts', note: 'Season 2' },
      { to: 'reacher-persuader', kind: 'adapts', note: 'Season 3' },
      { to: 'reacher-gone-tomorrow', kind: 'adapts', note: 'Season 4' },
      { to: 'reacher-make-me', kind: 'adapts', note: 'Season 5 (announced)' },
      { to: 'reacher-jack-reacher-2012', kind: 'reboot-of', note: 'Wikipedia (Never Go Back article): after the films, the series was a reboot with a new actor' },
    ],
    units: [
      { key: 's1', label: 'Season 1', season: 1, episodes: 8, iu: TVU('Adapts Killing Floor.'), notes: 'Adapts Killing Floor.', rel: rel('2022-02-04', null, TV, 'Wikipedia Reacher (TV series), Series overview: released1 = 2022-02-04, episodes1 = 8 (all episodes released that day per the Release section)') },
      { key: 's2', label: 'Season 2', season: 2, episodes: 8, iu: TVU('Adapts Bad Luck and Trouble.'), notes: 'Adapts Bad Luck and Trouble.', rel: rel('2023-12-15', '2024-01-19', TV, 'Wikipedia Reacher (TV series), Series overview: start2 = 2023-12-15, end2 = 2024-01-19, episodes2 = 8') },
      { key: 's3', label: 'Season 3', season: 3, episodes: 8, iu: TVU('Adapts Persuader.'), notes: 'Adapts Persuader.', rel: rel('2025-02-20', '2025-03-27', TV, 'Wikipedia Reacher (TV series), Series overview: start3 = 2025-02-20, end3 = 2025-03-27, episodes3 = 8') },
      { key: 's4', label: 'Season 4', season: 4, episodes: 8, iu: TVU('Adapts Gone Tomorrow.'), notes: 'Adapts Gone Tomorrow.', rel: rel('2026-08-12', '2026-09-16', TV, 'Wikipedia Reacher (TV series), Series overview: start4 = 2026-08-12, end4 = 2026-09-16, episodes4 = 8') },
      { key: 's5', label: 'Season 5', season: 5, iu: TVU('Adapts Make Me.'), notes: 'Renewed; adapts Make Me. Principal photography began on 2026-07-20 per the article. Cast added on 2026-07-29: Kevin Durand, Amanda Ip and Ciara Bravo as series regulars, with Jay Baruchel returning as a series regular. No release date in the cited revision.', rel: { date: null, src: TV, note: 'Wikipedia Reacher (TV series): renewed for a fifth season based on Make Me; no release date given' } },
      { key: 's6', label: 'Season 6', season: 6, iu: TVU('Season 6 has been renewed but the cited article names no source novel.'), notes: 'Renewed (announced together with season 5). No source novel, date or cast named in the cited revision.', rel: { date: null, src: TV, note: 'Wikipedia Reacher (TV series): "renewed for a fifth season ... and a sixth season"; nothing else announced' } },
    ],
  },
  {
    id: 'reacher-neagley', title: 'Neagley', type: 'series', wiki: 'Neagley', continuity: 'reacher-prime-video', studio: 'amazon-mgm-studios', platform: 'prime-video', chars: [],
    extra_sources: [NG],
    notes: 'Spin-off about Frances Neagley (Maria Sten), created by Nick Santora and Nicholas Wootton; ordered by Prime Video in October 2024. Company credits include Nicholas Wootton Productions, Blackjack Films and Paramount Television Studios. All eight episodes of season 1 were released at once.',
    links: [{ to: 'reacher-series', kind: 'spinoff', note: 'Spin-off focused on Reacher series regular Frances Neagley' }],
    units: [
      { key: 's1', label: 'Season 1', season: 1, episodes: 8, iu: R('Undated', 'No in-universe year is given in the cited article, and its place relative to Reacher season 4 is not stated, so it follows season 4 by release only.', [NG]), rel: rel('2026-09-16', null, NG, 'Wikipedia Neagley, Episodes: released1 = 2026-09-16; text: released in its entirety on 2026-09-16') },
      { key: 's2', label: 'Season 2', season: 2, iu: R('Undated', 'Renewed in October 2026 (article); nothing else announced.', [NG]), notes: 'Renewed in October 2026; no date or cast announced in the cited revision.', rel: { date: null, src: NG, note: 'Wikipedia Neagley: "In October 2026, the series was renewed for a second season." No release date given.' } },
    ],
  },
];

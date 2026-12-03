// His Dark Materials seed, hand-written 2026-12-03 from Wikipedia revisions cited in each unit (see data/sources/research/research-his-dark-materials.json).
import type { SeedIU, SeedTitle } from './seed-kit.ts';
import { R, single } from './seed-kit.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const rel = (date: string, end: string | null, src: string, note: string) => ({ date, end, src, note });
const HDM = W('His_Dark_Materials', 1388028480), BOD = W('The_Book_of_Dust', 1380153256);
const NL = W('Northern_Lights_(Pullman_novel)', 1384229577), SK = W('The_Subtle_Knife', 1384227570), AS = W('The_Amber_Spyglass', 1384228936);
const LBS = W('La_Belle_Sauvage', 1384437508), TSC = W('The_Secret_Commonwealth', 1384379566), RF = W('The_Rose_Field', 1384506630);
const LO = W("Lyra's_Oxford", 1384228939), OUN = W('Once_Upon_a_Time_in_the_North', 1384295293), SER = W('Serpentine_(book)', 1384469760);
const FILM = W('The_Golden_Compass_(film)', 1387237818), TV = W('His_Dark_Materials_(TV_series)', 1388597041), PLAY = W('His_Dark_Materials_(play)', 1360035231);

const NOYEAR = 'No in-universe year is given in the cited sources, so the position is a relation only.';
const trilogyIU = (src: string, n: string): SeedIU => R('Main trilogy', `${NOYEAR} ${n}`, [src, HDM], 'stated');
const book = (o: { id: string; title: string; wiki: string; src: string; type?: 'novel' | 'novella'; pub: string; plat?: string; date: string; pages: number; iu: SeedIU; notes: string; dnote: string; label?: string }) => single({
  id: o.id, title: o.title, type: o.type ?? 'novel', wiki: o.wiki, continuity: 'hdm-books', studio: o.pub, platform: o.plat ?? 'print-hardcover', chars: [],
  extra_sources: [o.src], notes: o.notes, unitLabel: o.type === 'novella' ? 'Novella' : 'Novel', pages: o.pages || undefined, iu: o.iu,
  rel: rel(o.date, null, o.src, o.dnote),
});

export const SEED: SeedTitle[] = [
  book({
    id: 'hdm-once-upon-a-time-in-the-north', title: 'Once Upon a Time in the North', wiki: 'Once Upon a Time in the North', src: OUN, type: 'novella', pub: 'david-fickling-books', date: '2008-04-03', pages: 104,
    iu: R('Before La Belle Sauvage (inferred)', 'Wikipedia: "a prequel to Pullman\'s His Dark Materials trilogy", the first meeting of Iorek Byrnison and Lee Scoresby; the plot summary says Lee dies in his final gunfight "thirty-five years later" (in The Subtle Knife). La Belle Sauvage is set twelve years before Northern Lights, so this novella is placed first by inference; no source gives an exact relation between the two prequels.', [OUN, LBS], 'inferred'),
    notes: 'Prequel novella: the meeting of the aeronaut Lee Scoresby and the armoured bear Iorek Byrnison. Infobox lists David Fickling Books and Alfred A. Knopf; the UK edition is used.',
    dnote: 'Wikipedia Once Upon a Time in the North infobox: publication_date = United Kingdom 2008-04-03 (US 2008-04-22, Australia 2008-05-01)',
  }),
  book({
    id: 'hdm-la-belle-sauvage', title: 'La Belle Sauvage', wiki: 'La Belle Sauvage', src: LBS, pub: 'david-fickling-books', date: '2017-10-19', pages: 560,
    iu: R('12 years before Northern Lights', 'Wikipedia La Belle Sauvage: "set twelve years before Pullman\'s His Dark Materials", before the six-month-old Lyra arrives at Jordan College. The Book of Dust article says "12 years" in one place and "around 11 years" in another, so the exact gap is disputed.', [LBS, BOD], 'disputed'),
    notes: 'First volume of The Book of Dust. Infobox pages = 560 (UK).',
    dnote: 'Wikipedia La Belle Sauvage infobox: publication_date = 19 October 2017',
  }),
  book({
    id: 'hdm-northern-lights', title: 'Northern Lights', wiki: 'Northern Lights (Pullman novel)', src: NL, pub: 'scholastic', date: '1995-07-09', pages: 399,
    iu: trilogyIU(NL, 'First book of the trilogy.'),
    notes: 'Published in North America as The Golden Compass. Infobox publishers: Scholastic Point (UK) and Alfred A. Knopf (US).',
    dnote: 'Wikipedia Northern Lights infobox: publication_date = 9 July 1995',
  }),
  book({
    id: 'hdm-the-subtle-knife', title: 'The Subtle Knife', wiki: 'The Subtle Knife', src: SK, pub: 'scholastic', date: '1997-07-22', pages: 341,
    iu: trilogyIU(SK, 'Second book of the trilogy.'),
    notes: 'Second book of the trilogy; infobox publisher Scholastic Point.',
    dnote: 'Wikipedia The Subtle Knife infobox: publication_date = 22 July 1997',
  }),
  book({
    id: 'hdm-the-amber-spyglass', title: 'The Amber Spyglass', wiki: 'The Amber Spyglass', src: AS, pub: 'scholastic', date: '2000-10-10', pages: 518,
    iu: trilogyIU(AS, 'Final book of the trilogy.'),
    notes: 'Final book of the trilogy; infobox publisher Scholastic/David Fickling Books.',
    dnote: 'Wikipedia The Amber Spyglass infobox: publication_date = 10 October 2000',
  }),
  book({
    id: 'hdm-lyras-oxford', title: "Lyra's Oxford", wiki: "Lyra's Oxford", src: LO, type: 'novella', pub: 'alfred-a-knopf', date: '2003-10-28', pages: 64,
    iu: R('2 years after The Amber Spyglass', 'Wikipedia Lyra\'s Oxford: "set when Lyra Belacqua is 15, two years after the end of the trilogy" (quoting "Since she and Will parted two years before").', [LO], 'stated'),
    notes: 'Short companion novella, published by Knopf Books for Young Readers (infobox).',
    dnote: "Wikipedia Lyra's Oxford infobox: publication_date = 28 October 2003",
  }),
  book({
    id: 'hdm-serpentine', title: 'Serpentine', wiki: 'Serpentine (book)', src: SER, type: 'novella', pub: 'penguin-random-house-childrens', date: '2020-10-15', pages: 80,
    iu: R('After The Amber Spyglass, before The Secret Commonwealth', 'Wikipedia Serpentine: "set after the events of his His Dark Materials trilogy and before the events of The Secret Commonwealth", with a teenage Lyra. Its order relative to Lyra\'s Oxford (also set when Lyra is a teenager) is not stated; it is placed after it as a default.', [SER], 'inferred'),
    notes: 'Novella written in 2004 for a National Theatre charity auction and publicly released in October 2020. An audiobook narrated by Olivia Colman was released the same day.',
    dnote: 'Wikipedia Serpentine infobox: publication_date = United Kingdom 2020-10-15',
  }),
  book({
    id: 'hdm-the-secret-commonwealth', title: 'The Secret Commonwealth', wiki: 'The Secret Commonwealth', src: TSC, pub: 'david-fickling-books', date: '2019-10-03', pages: 633,
    iu: R('10 years after His Dark Materials', 'Wikipedia The Secret Commonwealth: "set twenty years or so after the events of La Belle Sauvage and ten years after the conclusion of the His Dark Materials trilogy".', [TSC], 'stated'),
    notes: 'Second volume of The Book of Dust.',
    dnote: 'Wikipedia The Secret Commonwealth infobox: publication_date = 3 October 2019',
  }),
  book({
    id: 'hdm-the-rose-field', title: 'The Rose Field', wiki: 'The Rose Field', src: RF, pub: 'david-fickling-books', date: '2025-10-23', pages: 0,
    iu: R('Immediately after The Secret Commonwealth', 'Wikipedia The Rose Field: "The story immediately follows the events of the previous novel, The Secret Commonwealth", i.e. about ten years after the trilogy.', [RF], 'stated'),
    notes: 'Third and final volume of The Book of Dust, announced on 29 April 2025 as the final book about Lyra Silvertongue. Published by David Fickling Books in association with Penguin Random House and Alfred A. Knopf. No page count in the cited revision.',
    dnote: 'Wikipedia The Rose Field infobox: publication_date = 23 October 2025',
  }),
  // Golden Compass film
  single({
    id: 'hdm-the-golden-compass-film', title: 'The Golden Compass', type: 'film', wiki: 'The Golden Compass (film)', continuity: 'hdm-golden-compass-film', studio: 'new-line-cinema', platform: 'theatrical', chars: [],
    extra_sources: [FILM],
    notes: 'Directed by Chris Weitz, starring Dakota Blue Richards, Nicole Kidman and Daniel Craig. Studios per the infobox: New Line Cinema, Ingenious Film Partners, Scholastic Entertainment, Depth of Field; distributed by Entertainment Film Distributors in the UK and New Line in the US. The article has a "Cancelled sequels" section: the planned adaptations of the other two books were never made. The London premiere on 2007-11-27 is not counted as the release.',
    unitLabel: 'Film', iu: R('Undated', 'No in-universe year is given; the film adapts Northern Lights.', [FILM]),
    rel: rel('2007-12-05', null, FILM, 'Wikipedia The Golden Compass (film): "released in the United Kingdom ... on 5 December and in the United States ... on 7 December"; infobox Film date: 2007-11-27 (London premiere), 2007-12-05 (UK), 2007-12-07 (US)'),
    links: [{ to: 'hdm-northern-lights', kind: 'adapts', note: 'Adapts Northern Lights (The Golden Compass in North America)' }],
  }),
  // BBC/HBO series
  {
    id: 'hdm-bbc-hbo-series', title: 'His Dark Materials', type: 'series', wiki: 'His Dark Materials (TV series)', continuity: 'hdm-bbc-hbo', studio: 'bad-wolf', platform: 'bbc-one', chars: [],
    extra_sources: [TV],
    notes: 'Produced by Bad Wolf and New Line Cinema for BBC One and HBO; 3 series and 23 episodes (infobox). Series 1 adapts Northern Lights, series 2 The Subtle Knife, series 3 The Amber Spyglass. Series 1 and 2 premiered on BBC One first; series 3 premiered on HBO first.',
    links: [
      { to: 'hdm-northern-lights', kind: 'adapts', note: 'Series 1' },
      { to: 'hdm-the-subtle-knife', kind: 'adapts', note: 'Series 2' },
      { to: 'hdm-the-amber-spyglass', kind: 'adapts', note: 'Series 3' },
    ],
    units: [
      { key: 's1', label: 'Series 1', season: 1, episodes: 8, iu: R('Undated', 'No in-universe year is given; adapts Northern Lights.', [TV]), rel: rel('2019-11-03', '2019-12-22', TV, 'Wikipedia His Dark Materials (TV series), Series overview: start1 = 2019-11-03, end1 = 2019-12-22, episodes1 = 8 (UK BBC One; HBO 2019-11-04)') },
      { key: 's2', label: 'Series 2', season: 2, episodes: 7, iu: R('Undated', 'No in-universe year is given; adapts The Subtle Knife.', [TV]), rel: rel('2020-11-08', '2020-12-20', TV, 'Wikipedia His Dark Materials (TV series), Series overview: start2 = 2020-11-08, end2 = 2020-12-20, episodes2 = 7 (UK; US 2020-11-16)') },
      { key: 's3', label: 'Series 3', season: 3, episodes: 8, platform: 'hbo', iu: R('Undated', 'No in-universe year is given; adapts The Amber Spyglass.', [TV]), rel: rel('2022-12-05', '2022-12-26', TV, 'Wikipedia His Dark Materials (TV series), Series overview: start3 = 2022-12-05, end3 = 2022-12-26, episodes3 = 8; note: premiered on HBO on 2022-12-05, released in full on BBC iPlayer on 2022-12-18') },
    ],
  },
  // Stage play
  single({
    id: 'hdm-national-theatre-play', title: 'His Dark Materials', type: 'stage-play', wiki: 'His Dark Materials (play)', continuity: 'hdm-national-theatre-play', studio: 'royal-national-theatre', platform: 'theatre', chars: [],
    extra_sources: [PLAY],
    notes: 'Two-part stage adaptation of the trilogy by Nicholas Wright, directed by Nicholas Hytner at the Olivier Theatre; the two parts were performed in alternate performances. Cast included Anna Maxwell Martin as Lyra, Dominic Cooper as Will and Timothy Dalton as Lord Asriel. Published by Nick Hern Books.',
    unitLabel: 'Original production (2003-04)', iu: R('Undated', 'No in-universe year is given; the play dramatises the whole trilogy.', [PLAY]),
    rel: rel('2003-12-20', '2004-03-27', PLAY, 'Wikipedia His Dark Materials (play), Original production: "ran from 20 December 2003 until 27 March 2004" at the Olivier Theatre; infobox premiere_date = 20 December 2003'),
    links: [{ to: 'hdm-northern-lights', kind: 'adapts', note: 'Dramatises the whole trilogy' }],
  }),
];

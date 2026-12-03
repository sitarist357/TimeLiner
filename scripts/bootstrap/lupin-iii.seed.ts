// Lupin III seed, hand-written 2026-12-03 from Wikipedia revisions cited in each unit (see DATA_NOTES / research-lupin-iii.json).
import type { SeedIU, SeedTitle } from './seed-kit.ts';
import { R, single } from './seed-kit.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const L = W('Lupin_III', 1387970487), SP = W('List_of_Lupin_III_television_specials', 1374289080);
const UNDATED = (src: string[], extra = ''): SeedIU => R('Undated', `No in-universe year is given in the cited sources, so year is null and precision is relative.${extra ? ' ' + extra : ''}`, src);
const rel = (date: string, end: string | null, src: string, note: string) => ({ date, end, src, note });
const FR = 'Wikipedia Lupin III, ';

// [id suffix, title, air date] from the Specials table of the list article (OriginalAirDate column).
const SPECIALS: [string, string, string][] = [
  ['1989', 'Bye Bye, Lady Liberty', '1989-04-01'],
  ['1990', 'The Mystery of the Hemingway Papers', '1990-07-20'],
  ['1991', "Steal Napoleon's Dictionary!", '1991-08-09'],
  ['1992', 'From Russia with Love', '1992-07-24'],
  ['1993', 'Orders to Assassinate Lupin', '1993-07-23'],
  ['1994', 'Burn, Zantetsuken!', '1994-07-29'],
  ['1995', "The Pursuit of Harimao's Treasure", '1995-08-04'],
  ['1996', 'The Secret of Twilight Gemini', '1996-08-02'],
  ['1997', 'Walther P-38', '1997-08-01'],
  ['1998', 'Memories of Blaze: Tokyo Crisis', '1998-07-24'],
  ['1999', "Da Capo of Love: Fujiko's Unlucky Days", '1999-07-30'],
  ['2000', '$1 Money Wars', '2000-07-28'],
  ['2001', 'Alcatraz Connection', '2001-08-03'],
  ['2002', 'Episode 0: First Contact', '2002-07-26'],
  ['2003', 'Operation Return the Treasure', '2003-08-01'],
  ['2004', "Stolen Lupin: The Copy Cat is a Midsummer's Butterfly", '2004-07-30'],
  ['2005', "An Angel's Tactics: Fragments of a Dream Are the Scent of Murder", '2005-07-22'],
  ['2006', 'Seven Days Rhapsody', '2006-09-08'],
  ['2007', 'The Elusiveness of the Fog', '2007-07-27'],
  ['2008', "Sweet Lost Night: The Magic Lamp's Nightmare Premonition", '2008-07-25'],
  ['2010', 'The Last Job', '2010-02-12'],
  ['2011', 'Blood Seal of the Eternal Mermaid', '2011-12-02'],
  ['2012', 'The Travels of Marco Polo: Another Page', '2012-11-02'],
  ['2013', 'Princess of the Breeze: The Skyward Hidden City', '2013-11-15'],
  ['2019a', 'Goodbye Partner', '2019-01-25'],
  ['2019b', 'Prison of the Past', '2019-11-29'],
];

export const SEED: SeedTitle[] = [
  // ---- Manga ----
  {
    id: 'lupin-manga-lupin-iii', title: 'Lupin III (manga)', type: 'comic', wiki: 'Lupin III (manga)', continuity: 'lupin-manga',
    studio: 'futabasha', platform: 'print-comic', chars: [],
    notes: "Monkey Punch's original manga, serialized in Futabasha's Weekly Manga Action: 94 chapters collected in 14 volumes. Additional chapters, Lupin III New Adventures, ran from 12 August 1971 (not given a separate entry).",
    units: [{
      key: '', label: 'Lupin III (1967–1969)', iu: UNDATED([L]),
      rel: rel('1967-08-10', '1969-05-22', W('Lupin_III_(manga)', 1381221465), 'Wikipedia Lupin III (manga) infobox: first = August 10, 1967, last = May 22, 1969, volumes = 14; the franchise article agrees'),
    }],
  },
  single({
    id: 'lupin-manga-shin', title: 'Shin Lupin III (manga)', type: 'comic', wiki: null, continuity: 'lupin-manga',
    studio: 'futabasha', platform: 'print-comic', chars: [], extra_sources: [L],
    notes: 'The second Lupin manga by Monkey Punch, published in Weekly Manga Action. Tokyopop released the first nine volumes as Lupin III: World\'s Most Wanted.',
    unitLabel: 'Shin Lupin III (1977–1981)', iu: UNDATED([L]),
    rel: rel('1977-06-23', '1981', L, `${FR}Manga: "Monkey Punch began publishing the second Lupin manga, Shin Lupin III, in Weekly Manga Action on June 23, 1977, until 1981" (end year only)`),
    links: [{ to: 'lupin-manga-lupin-iii', kind: 'sequel', note: 'The second Lupin manga by Monkey Punch' }],
  }),
  // ---- TV series ----
  single({
    id: 'lupin-part1', title: 'Lupin the 3rd Part I', type: 'animated-series', wiki: 'Lupin the 3rd Part I', continuity: 'lupin-part1',
    studio: 'tms-entertainment', platform: 'nippon-tv', chars: [],
    notes: 'The first Lupin III anime, produced by Tokyo Movie (now TMS) with production assistance by A Production (now Shin-Ei Animation); directed first by Masaaki Osumi, then by Hayao Miyazaki and Isao Takahata. Broadcast as simply Lupin III on YTV, NTV and other stations; 23 episodes.',
    unitLabel: 'Series (23 episodes)', iu: UNDATED([W('Lupin_the_3rd_Part_I', 1388845401)]),
    rel: rel('1971-10-24', '1972-03-26', W('Lupin_the_3rd_Part_I', 1388845401), 'Wikipedia Lupin the 3rd Part I infobox: first_aired = 1971-10-24, last_aired = 1972-03-26, num_episodes = 23'),
    links: [{ to: 'lupin-manga-lupin-iii', kind: 'adapts', note: 'First anime adaptation of the manga' }],
  }),
  single({
    id: 'lupin-part2', title: 'Lupin the 3rd Part II', type: 'animated-series', wiki: 'Lupin the 3rd Part II', continuity: 'lupin-part2',
    studio: 'tms-entertainment', platform: 'nns', chars: [],
    notes: 'The second TV series, 155 episodes on NNS (NTV), made after Part I became popular during reruns.',
    unitLabel: 'Series (155 episodes)', iu: UNDATED([W('Lupin_the_3rd_Part_II', 1379469371)]),
    rel: rel('1977-10-03', '1980-10-06', W('Lupin_the_3rd_Part_II', 1379469371), 'Wikipedia Lupin the 3rd Part II infobox: first_aired = 1977-10-03, last_aired = 1980-10-06, num_episodes = 155'),
    links: [{ to: 'lupin-manga-lupin-iii', kind: 'adapts', note: 'Anime adaptation of the manga' }],
  }),
  single({
    id: 'lupin-part3', title: 'Lupin the 3rd Part III', type: 'animated-series', wiki: 'Lupin the 3rd Part III', continuity: 'lupin-part3',
    studio: 'tms-entertainment', platform: 'nns', chars: [],
    notes: 'The third TV series, 50 episodes on NNS (YTV, NTV). The Part III infobox gives the last air date as 25 December 1985, while the franchise article says the series "ended on November 6, 1985"; the series article is used.',
    unitLabel: 'Series (50 episodes)', iu: UNDATED([W('Lupin_the_3rd_Part_III', 1379126727)]),
    rel: rel('1984-03-03', '1985-12-25', W('Lupin_the_3rd_Part_III', 1379126727), 'Wikipedia Lupin the 3rd Part III infobox: first_aired = 1984-03-03, last_aired = 1985-12-25, num_episodes = 50 (the franchise article says 1985-11-06)'),
    links: [{ to: 'lupin-manga-lupin-iii', kind: 'adapts', note: 'Anime adaptation of the manga' }],
  }),
  single({
    id: 'lupin-fujiko-mine', title: 'Lupin the Third: The Woman Called Fujiko Mine', type: 'animated-series', wiki: 'Lupin the Third: The Woman Called Fujiko Mine', continuity: 'lupin-fujiko-mine',
    studio: 'tms-entertainment', platform: 'nippon-tv', chars: [],
    notes: 'The fourth TV series, 13 episodes on NTV, produced by TMS/Po10tial with Fujiko Mine as the lead.',
    unitLabel: 'Series (13 episodes)', iu: UNDATED([W('Lupin_the_Third:_The_Woman_Called_Fujiko_Mine', 1380979924)]),
    rel: rel('2012-04-04', '2012-06-27', W('Lupin_the_Third:_The_Woman_Called_Fujiko_Mine', 1380979924), 'Wikipedia The Woman Called Fujiko Mine infobox: first = April 4, 2012, last = June 27, 2012; the franchise article says 13 episodes'),
    links: [{ to: 'lupin-manga-lupin-iii', kind: 'adapts', note: 'Anime adaptation of the manga' }],
  }),
  single({
    id: 'lupin-jigens-gravestone', title: "Lupin the IIIrd: Daisuke Jigen's Gravestone", type: 'animated-film', wiki: "Jigen's Gravestone", continuity: 'lupin-fujiko-mine',
    studio: 'telecom-animation-film', platform: 'theatrical', chars: [], extra_sources: [L],
    notes: 'Directed by Takeshi Koike; a "continuation spin-off" to the Fujiko Mine TV series about how Jigen and Lupin became partners (Fujiko Mine article).',
    unitLabel: 'Film', iu: UNDATED([W('Lupin_the_Third:_The_Woman_Called_Fujiko_Mine', 1380979924)]),
    rel: rel('2014-06-21', null, L, `${FR}Animated films table: Jigen's Gravestone, Release date = 2014-06-21`),
    links: [{ to: 'lupin-fujiko-mine', kind: 'continues', note: 'A "continuation spin-off" to the TV series' }],
  }),
  single({
    id: 'lupin-goemons-blood-spray', title: "Lupin the IIIrd: Goemon Ishikawa's Blood Spray", type: 'animated-film', wiki: null, continuity: 'lupin-fujiko-mine',
    studio: 'telecom-animation-film', platform: 'theatrical', chars: [], extra_sources: [W('Lupin_the_Third:_The_Woman_Called_Fujiko_Mine', 1380979924)],
    notes: "A follow-up to Jigen's Gravestone by the same staff (Fujiko Mine article).",
    unitLabel: 'Film', iu: UNDATED([W('Lupin_the_Third:_The_Woman_Called_Fujiko_Mine', 1380979924)]),
    rel: rel('2017-02-04', null, L, `${FR}Animated films table: Goemon's Blood Spray, Release date = 2017-02-04`),
    links: [{ to: 'lupin-jigens-gravestone', kind: 'sequel', note: 'Follow-up by the same staff' }],
  }),
  single({
    id: 'lupin-fujikos-lie', title: "Lupin the IIIrd: Fujiko's Lie", type: 'animated-film', wiki: "Fujiko's Lie", continuity: 'lupin-fujiko-mine',
    studio: 'telecom-animation-film', platform: 'theatrical', chars: [], extra_sources: [W('Lupin_the_Third:_The_Woman_Called_Fujiko_Mine', 1380979924)],
    notes: "Third Takeshi Koike film, 57 minutes, produced by Telecom Animation Film.",
    unitLabel: 'Film', iu: UNDATED([W('Lupin_the_Third:_The_Woman_Called_Fujiko_Mine', 1380979924)]),
    rel: rel('2019-05-31', null, W('Lupin_the_Third:_The_Woman_Called_Fujiko_Mine', 1380979924), 'Wikipedia The Woman Called Fujiko Mine, Fujiko\'s Lie infobox: released = 2019-05-31'),
    links: [{ to: 'lupin-goemons-blood-spray', kind: 'sequel', note: 'Third film by the same staff' }],
  }),
  single({
    id: 'lupin-zenigata-two-lupins', title: 'Lupin the IIIrd: Zenigata and the Two Lupins', type: 'animated-film', wiki: null, continuity: 'lupin-fujiko-mine',
    studio: 'telecom-animation-film', platform: 'streaming', chars: [], extra_sources: [L],
    notes: "ONA by Takeshi Koike: \"A follow-up to Fujiko's Lie and a prequel to The Immortal Bloodline by the same staff\". Released on Japanese streaming platforms on 20 June 2025, and in English on Amazon Prime Video on 2 March 2026; the Japanese date is used.",
    unitLabel: 'ONA', iu: UNDATED([W('Lupin_the_Third:_The_Woman_Called_Fujiko_Mine', 1380979924)]),
    rel: rel('2025-06-20', null, W('Lupin_the_Third:_The_Woman_Called_Fujiko_Mine', 1380979924), 'Wikipedia The Woman Called Fujiko Mine, Zenigata and the Two Lupins: "released on June 20, 2025, on Japanese streaming platforms and in English on March 2, 2026, on Amazon Prime Video"'),
    links: [{ to: 'lupin-fujikos-lie', kind: 'sequel', note: "Follow-up to Fujiko's Lie" }],
  }),
  single({
    id: 'lupin-immortal-bloodline', title: 'Lupin the IIIrd the Movie: The Immortal Bloodline', type: 'animated-film', wiki: 'Lupin the IIIrd the Movie: The Immortal Bloodline', continuity: 'lupin-fujiko-mine',
    studio: 'telecom-animation-film', platform: 'theatrical', chars: [],
    notes: 'Directed by Takeshi Koike: "the first traditionally-animated feature-length solo Lupin the 3rd film in nearly 30 years" (franchise article).',
    unitLabel: 'Film', iu: UNDATED([L]),
    rel: rel('2025-06-27', null, L, `${FR}Animated films table: The Immortal Bloodline, Release date = 2025-06-27`),
    links: [{ to: 'lupin-zenigata-two-lupins', kind: 'sequel', note: 'The ONA is a prequel to this film' }],
  }),
  single({
    id: 'lupin-part4', title: 'Lupin the 3rd Part IV: The Italian Adventure', type: 'animated-series', wiki: 'Lupin the 3rd Part IV: The Italian Adventure', continuity: 'lupin-part4',
    studio: 'telecom-animation-film', platform: 'italia-1', chars: [],
    notes: 'The fifth TV series, produced by Telecom Animation Film for TMS; set in Italy and San Marino with Lupin in a blue jacket. It aired in Italy on Italia 1 for 26 episodes before Japan, where it aired on NTV for 24 episodes (2015-10-01 per the franchise article, 2015-10-02 per the series infobox, to March 2016). The first broadcast anywhere (Italy) is used.',
    unitLabel: 'Series (26 episodes in Italy)', iu: UNDATED([W('Lupin_the_3rd_Part_IV:_The_Italian_Adventure', 1379126750)]),
    rel: rel('2015-08-30', '2015-11-30', W('Lupin_the_3rd_Part_IV:_The_Italian_Adventure', 1379126750), 'Wikipedia Lupin the 3rd Part IV infobox: Italia 1 first_aired = 2015-08-30, last_aired = 2015-11-30, num_episodes = 26; Japan (NTV) first_aired2 = 2015-10-02, last_aired2 = 2016-03-18'),
    links: [{ to: 'lupin-manga-lupin-iii', kind: 'adapts', note: 'Anime adaptation of the manga' }],
  }),
  single({
    id: 'lupin-special-2016', title: 'Lupin the 3rd: Italian Game', type: 'special', wiki: null, continuity: 'lupin-part4',
    studio: 'tms-entertainment', platform: 'nippon-tv', chars: [], extra_sources: [SP],
    notes: 'TV special tie-in with Part IV: "a spinoff of Part IV ... around 40 minutes of original content, it reuses scenes from three episodes of that series" (list article).',
    unitLabel: 'TV special', iu: UNDATED([SP]),
    rel: rel('2016-01-08', null, SP, 'Wikipedia List of Lupin III television specials: Italian Game, OriginalAirDate = 2016-01-08'),
    links: [{ to: 'lupin-part4', kind: 'spinoff', note: 'Spinoff of Part IV reusing three of its episodes' }],
  }),
  single({
    id: 'lupin-part5', title: 'Lupin the 3rd Part 5', type: 'animated-series', wiki: 'Lupin the 3rd Part 5', continuity: 'lupin-part5',
    studio: 'tms-entertainment', platform: 'nippon-tv', chars: [],
    notes: 'The sixth TV series, set in modern-day France: 24 episodes and an OVA (the memorial episode Is Lupin Still Burning?) on Nippon TV.',
    unitLabel: 'Series (24 episodes + OVA)', iu: UNDATED([W('Lupin_the_3rd_Part_5', 1379126634)]),
    rel: rel('2018-04-04', '2018-09-18', W('Lupin_the_3rd_Part_5', 1379126634), 'Wikipedia Lupin the 3rd Part 5 infobox: first_aired = 2018-04-04, last_aired = 2018-09-18, num_episodes = 24 + OVA'),
    links: [{ to: 'lupin-manga-lupin-iii', kind: 'adapts', note: 'Anime adaptation of the manga' }],
  }),
  single({
    id: 'lupin-part6', title: 'Lupin the 3rd Part 6', type: 'animated-series', wiki: 'Lupin the 3rd Part 6', continuity: 'lupin-part6',
    studio: 'tms-entertainment', platform: 'nippon-tv', chars: [],
    notes: 'The seventh TV series, directed by Eiji Suganuma; 24 episodes plus Episode 0; premiered during the 50th anniversary of the first anime.',
    unitLabel: 'Series (24 episodes + Episode 0)', iu: UNDATED([W('Lupin_the_3rd_Part_6', 1379126665)]),
    rel: rel('2021-10-10', '2022-03-27', W('Lupin_the_3rd_Part_6', 1379126665), 'Wikipedia Lupin the 3rd Part 6 infobox: first_aired = 2021-10-10, last_aired = 2022-03-27, num_episodes = 24 + Episode 0'),
    links: [{ to: 'lupin-manga-lupin-iii', kind: 'adapts', note: 'Anime adaptation of the manga' }],
  }),
  // ---- TV specials ----
  ...SPECIALS.map(([k, title, d], i) => single({
    id: `lupin-special-${k}`, title, type: 'special', wiki: null, continuity: 'lupin-tv-specials',
    studio: 'tms-entertainment', platform: 'nippon-tv', chars: [], extra_sources: [SP],
    notes: `TV special number ${i + 1} in the list article (90 minutes, TMS Entertainment, NTV). Standalone story.${k === '1989' ? ' The list article gives 1 April 1989; the franchise article says April 4, 1989 (conflict, the list article is used).' : ''}`,
    unitLabel: 'TV special', iu: UNDATED([SP], 'Each special has its own unique story; no year is given.'),
    rel: rel(d, null, SP, `Wikipedia List of Lupin III television specials: special ${i + 1}, OriginalAirDate = ${d}`),
  })),
  // ---- Standalone animated films, OVAs, ONAs (by release) ----
  single({
    id: 'lupin-film-mamo', title: 'Lupin III: The Mystery of Mamo', type: 'animated-film', wiki: 'Lupin the 3rd: The Mystery of Mamo', continuity: 'lupin-films-standalone',
    studio: 'tms-entertainment', platform: 'theatrical', chars: [],
    notes: "The first entry in the franchise article's feature-length animated films table, directed by Soji Yoshikawa; distributed by Toho. (The 1969 Pilot Film was made to secure funding and is not listed.)",
    unitLabel: 'Film', iu: UNDATED([L]), rel: rel('1978-12-16', null, W('Lupin_the_3rd:_The_Mystery_of_Mamo', 1379126865), 'Wikipedia The Mystery of Mamo infobox: released = Film date 1978-12-16'),
  }),
  single({
    id: 'lupin-film-cagliostro', title: 'Lupin III: The Castle of Cagliostro', type: 'animated-film', wiki: 'The Castle of Cagliostro', continuity: 'lupin-films-standalone',
    studio: 'tms-entertainment', platform: 'theatrical', chars: [],
    notes: 'Directed by Hayao Miyazaki; distributed by Toho.',
    unitLabel: 'Film', iu: UNDATED([L]), rel: rel('1979-12-15', null, W('The_Castle_of_Cagliostro', 1388548844), 'Wikipedia The Castle of Cagliostro infobox: released = Film date 1979-12-15'),
  }),
  single({
    id: 'lupin-film-babylon', title: 'Lupin III: The Legend of the Gold of Babylon', type: 'animated-film', wiki: 'Legend of the Gold of Babylon', continuity: 'lupin-films-standalone',
    studio: 'tms-entertainment', platform: 'theatrical', chars: [],
    notes: 'Directed by Seijun Suzuki and Shigetsugu Yoshida; distributed by Toho.',
    unitLabel: 'Film', iu: UNDATED([L]), rel: rel('1985-07-13', null, W('Legend_of_the_Gold_of_Babylon', 1374279518), 'Wikipedia Legend of the Gold of Babylon infobox: released = Film date 1985-07-13'),
  }),
  single({
    id: 'lupin-film-fuma', title: 'Lupin III: The Fuma Conspiracy', type: 'animated-film', wiki: 'The Fuma Conspiracy', continuity: 'lupin-films-standalone',
    studio: 'tms-entertainment', platform: 'theatrical', chars: [],
    notes: "Directed by Masayuki Ozeki; distributed by Toho. The franchise infobox files it under direct-to-video titles, but the article gives a theatrical release by Toho and the film table lists it among the feature films.",
    unitLabel: 'Film', iu: UNDATED([L]), rel: rel('1987-12-26', null, W('The_Fuma_Conspiracy', 1372291948), 'Wikipedia The Fuma Conspiracy infobox: released = Film date 1987-12-26'),
  }),
  single({
    id: 'lupin-film-nostradamus', title: 'Lupin III: Farewell to Nostradamus', type: 'animated-film', wiki: 'Farewell to Nostradamus', continuity: 'lupin-films-standalone',
    studio: 'tms-entertainment', platform: 'theatrical', chars: [],
    notes: 'Directed by Shunya Ito and Takeshi Shirato; produced by TMS and Telecom Animation Film, distributed by Toho.',
    unitLabel: 'Film', iu: UNDATED([L]), rel: rel('1995-04-22', null, W('Farewell_to_Nostradamus', 1326644154), 'Wikipedia Farewell to Nostradamus infobox: released = Film date 1995-04-22'),
  }),
  single({
    id: 'lupin-film-dead-or-alive', title: 'Lupin III: Dead or Alive', type: 'animated-film', wiki: 'Lupin III: Dead or Alive', continuity: 'lupin-films-standalone',
    studio: 'tms-entertainment', platform: 'theatrical', chars: [],
    notes: 'Directed by Monkey Punch himself; distributed by Toho.',
    unitLabel: 'Film', iu: UNDATED([L]), rel: rel('1996-04-20', null, W('Lupin_III:_Dead_or_Alive', 1373973226), 'Wikipedia Lupin III: Dead or Alive infobox: released = Film date 1996-04-20'),
  }),
  single({
    id: 'lupin-ova-pycal', title: 'Lupin III: Return of Pycal', type: 'animated-film', wiki: 'Return of Pycal', continuity: 'lupin-films-standalone',
    studio: 'tms-entertainment', platform: 'ova', chars: [],
    notes: 'OVA for the 30th anniversary of the first TV series, bringing back the magician Pycal.',
    unitLabel: 'OVA', iu: UNDATED([L]), rel: rel('2002-04-03', null, W('Return_of_Pycal', 1372278056), 'Wikipedia Return of Pycal infobox: released = April 3, 2002'),
  }),
  single({
    id: 'lupin-ova-green-vs-red', title: 'Lupin III: Green vs. Red', type: 'animated-film', wiki: 'Green vs. Red', continuity: 'lupin-films-standalone',
    studio: 'tms-entertainment', platform: 'ova', chars: [],
    notes: 'OVA that pits the green-jacket and red-jacket Lupins against each other.',
    unitLabel: 'OVA', iu: UNDATED([L]), rel: rel('2008-04-02', null, W('Green_vs._Red', 1352461759), 'Wikipedia Green vs. Red infobox: released = April 2, 2008'),
  }),
  single({
    id: 'lupin-film-the-first', title: 'Lupin III: The First', type: 'animated-film', wiki: 'Lupin III: The First', continuity: 'lupin-films-standalone',
    studio: 'marza-animation-planet', platform: 'theatrical', chars: [],
    notes: 'Produced by TMS Entertainment and Marza Animation Planet, directed by Takashi Yamazaki and distributed by Toho. The infobox lists a 2019-10-18 premiere at Tokyo Midtown Hibiya (a venue premiere, not used) and the Japanese release on 2019-12-06.',
    unitLabel: 'Film', iu: UNDATED([L]), rel: rel('2019-12-06', null, W('Lupin_III:_The_First', 1387677580), 'Wikipedia Lupin III: The First infobox: released = Film date 2019-10-18 (Tokyo Midtown Hibiya premiere), 2019-12-06 (Japan)'),
  }),
  {
    id: 'lupin-zero', title: 'Lupin Zero', type: 'animated-series', wiki: 'Lupin Zero', continuity: 'lupin-films-standalone',
    studio: 'tms-entertainment', platform: 'streaming', chars: [],
    notes: 'Six-episode ONA prequel for the 50th anniversary of the first anime, about the young Lupin; animated by Telecom Animation Film, produced by TMS. Streamed on HIDIVE in North America.',
    units: [{
      key: '', label: 'ONA (6 episodes)', episodes: 6, iu: UNDATED([W('Lupin_Zero', 1379126499)], 'It is a prequel about Lupin\'s adolescence, but no year is given.'),
      rel: rel('2022-12-16', '2023-01-13', W('Lupin_Zero', 1379126499), 'Wikipedia Lupin Zero infobox: first = December 16, 2022, last = January 13, 2023, episodes = 6'),
    }],
  },
  single({
    id: 'lupin-vs-cats-eye', title: "Lupin the 3rd vs. Cat's Eye", type: 'animated-film', wiki: "Lupin the 3rd vs. Cat's Eye", continuity: 'lupin-films-standalone',
    studio: 'tms-entertainment', platform: 'prime-video', chars: [],
    notes: "CGI crossover with the Cat's Eye franchise, released worldwide on Amazon Prime Video; Cat's Eye is not in this dataset, so there is no link to it.",
    unitLabel: 'ONA film', iu: UNDATED([W("Lupin_the_3rd_vs._Cat's_Eye", 1379126774)], 'The film article puts it in the 1980s by category only.'),
    rel: rel('2023-01-27', null, W("Lupin_the_3rd_vs._Cat's_Eye", 1379126774), "Wikipedia Lupin the 3rd vs. Cat's Eye infobox: released = Film date 2023-01-27, distributor = Amazon Prime Video"),
  }),
  // ---- Live action ----
  single({
    id: 'lupin-la-1974', title: 'Lupin III: Strange Psychokinetic Strategy', type: 'film', wiki: 'Lupin III: Strange Psychokinetic Strategy', continuity: 'lupin-live-action',
    studio: 'studio-not-stated', platform: 'theatrical', chars: [], extra_sources: [L],
    notes: 'The first Lupin III theatrical feature, a live-action film directed by Takashi Tsuboshima; all main cast except Goemon. Heavy on slapstick humour.',
    unitLabel: 'Film', iu: UNDATED([L]), rel: rel('1974-08-03', null, L, `${FR}Live action films table: Strange Psychokinetic Strategy, Release date = 1974-08-03`),
  }),
  single({
    id: 'lupin-la-2014', title: 'Lupin III', type: 'film', wiki: 'Lupin the 3rd (film)', continuity: 'lupin-live-action',
    studio: 'tms-entertainment', platform: 'theatrical', chars: [],
    notes: 'Live-action film directed by Ryuhei Kitamura with Shun Oguri as Lupin; distributed by Toho. A sequel was announced to be in development (franchise article).',
    unitLabel: 'Film', iu: UNDATED([L]), rel: rel('2014-08-30', null, W('Lupin_the_3rd_(film)', 1379126538), 'Wikipedia Lupin the 3rd (film) infobox: released = Film date 2014-08-30'),
  }),
  single({
    id: 'lupin-la-daisuke-jigen', title: 'Daisuke Jigen', type: 'film', wiki: null, continuity: 'lupin-live-action',
    studio: 'tms-entertainment', platform: 'prime-video', chars: [], extra_sources: [L],
    notes: 'Live-action film about Jigen with Tetsuji Tamayama reprising his 2014 role; produced by TMS Entertainment with Amazon MGM Studios and "released internationally on Amazon Prime Video on October 13, 2023" (franchise article).',
    unitLabel: 'Film', iu: UNDATED([L]), rel: rel('2023-10-13', null, L, `${FR}Live action films table: Daisuke Jigen, Release date = 2023-10-13`),
    links: [{ to: 'lupin-la-2014', kind: 'shares-characters', note: 'Tamayama reprises Jigen from the 2014 film' }],
  }),
];

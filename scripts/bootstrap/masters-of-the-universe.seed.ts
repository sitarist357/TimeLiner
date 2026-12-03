// Masters of the Universe seed, hand-written 2026-12-02 (see data/DATA_NOTES.md and research-masters-of-the-universe.json).
import { R, type SeedTitle, type SeedIU } from './seed-kit.ts';

const W = (t: string, id: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${id}`;
const HM = W('He-Man_and_the_Masters_of_the_Universe', 1389156926);
const HML = W('List_of_He-Man_and_the_Masters_of_the_Universe_episodes', 1386644535);
const SR = W('She-Ra:_Princess_of_Power', 1387249712);
const SRL = W('List_of_She-Ra:_Princess_of_Power_episodes', 1381134024);
const SOS = W('The_Secret_of_the_Sword', 1387239619);
const NA = W('The_New_Adventures_of_He-Man', 1387239969);
const F87 = W('Masters_of_the_Universe_(1987_film)', 1388001835);
const M02 = W('He-Man_and_the_Masters_of_the_Universe_(2002_TV_series)', 1387218622);
const SR18 = W('She-Ra_and_the_Princesses_of_Power', 1387249707);
const REV = W('Masters_of_the_Universe_(TV_series)', 1387235237);
const M21 = W('He-Man_and_the_Masters_of_the_Universe_(2021_TV_series)', 1387218637);
const F26 = W('Masters_of_the_Universe_(2026_film)', 1388937634);

const undated = (src: string[], extra = ''): SeedIU =>
  R('Undated', `No in-universe year is given in the cited sources, so year is null and precision is relative.${extra ? ' ' + extra : ''}`, src);

const SR18_LIST = 'List of She-Ra and the Princesses of Power episodes';
const sr18 = (n: number, eps: number, date: string, d: string) => ({
  key: `s${n}`, label: `Season ${n}`, season: n, episodes: eps, iu: undated([SR18]),
  rel: { date, end: null, src: SR18_LIST, note: `Wikipedia episode list overview: released${n} = {{Start date|${d}}}, episodes${n} = ${eps}.` },
});

export const SEED: SeedTitle[] = [
  {
    id: 'motu-he-man-1983', title: 'He-Man and the Masters of the Universe', type: 'animated-series', wiki: 'He-Man and the Masters of the Universe',
    continuity: 'motu-original', studio: 'filmation', platform: 'first-run-syndication', chars: [],
    notes: 'Infobox: num_seasons 2, num_episodes 130; the article says it consists of two seasons of 65 episodes each. Season dates are not in the cited pages, so one unit covers the run (infobox first_aired/last_aired).',
    units: [{ key: '', label: 'Series (2 seasons, 1983–84)', episodes: 130, iu: undated([HM]),
      rel: { date: '1983-09-05', end: '1984-12-07', src: 'He-Man and the Masters of the Universe', note: 'Wikipedia infobox: first_aired = {{Start date|1983|09|05}}, last_aired = {{End date|1984|12|07}}, num_episodes = 130. (The article text says it "made its television debut in September 1983 and ran until 1985"; the infobox end date is used.)' } }],
  },
  {
    id: 'motu-secret-of-the-sword', title: 'He-Man and She-Ra: The Secret of the Sword', type: 'animated-film', wiki: 'The Secret of the Sword',
    continuity: 'motu-original', studio: 'filmation', platform: 'theatrical', chars: [],
    links: [{ to: 'motu-he-man-1983', kind: 'continues', note: 'Wikipedia (episode list): the theatrical movie is "directly in the same continuity as the regular episodes of the show".' }],
    notes: 'Infobox: studio Filmation, distributor Atlantic Releasing, released 1985-03-22. A New York Times quote on the page says it "consists of three half-hour television programs stitched together". Introduces She-Ra.',
    units: [{ key: '', label: 'Film', iu: undated([SOS, HML]),
      rel: { date: '1985-03-22', end: null, src: 'The Secret of the Sword', note: 'Wikipedia infobox: released = {{Film date|1985|03|22}}.' } }],
  },
  {
    id: 'motu-she-ra-1985', title: 'She-Ra: Princess of Power', type: 'animated-series', wiki: 'She-Ra: Princess of Power',
    continuity: 'motu-original', studio: 'filmation', platform: 'first-run-syndication', chars: [],
    links: [{ to: 'motu-he-man-1983', kind: 'spinoff', note: 'Related series per the infobox of both articles; same Filmation continuity (episode-list text for the film and Christmas special).' }],
    notes: 'Infobox: num_seasons 2, num_episodes 93 (and one Christmas special). Revelation and Revolution ignore these events (see the Revelation title).',
    units: [
      { key: 's1', label: 'Season 1 (1985)', season: 1, episodes: 65, iu: undated([SR, SRL]),
        rel: { date: '1985-09-09', end: '1985-12-06', src: 'List of She-Ra: Princess of Power episodes', note: 'Wikipedia episode list overview: start1 = September 9, 1985; end1 = December 6, 1985; episodes1 = 65.' } },
      { key: 's2', label: 'Season 2 (1986–87)', season: 2, episodes: 28, iu: undated([SR, SRL]),
        rel: { date: '1986-09-13', end: '1987-12-12', src: 'List of She-Ra: Princess of Power episodes', note: 'Wikipedia episode list overview: start2 = September 13, 1986; end2 = December 12, 1987; episodes2 = 28.' } },
    ],
  },
  {
    id: 'motu-christmas-special', title: 'He-Man and She-Ra: A Christmas Special', type: 'special', wiki: 'He-Man and She-Ra: A Christmas Special',
    continuity: 'motu-original', studio: 'filmation', platform: 'first-run-syndication', chars: [],
    links: [{ to: 'motu-he-man-1983', kind: 'continues', note: 'Wikipedia (episode list): the Christmas special is "directly in the same continuity as the regular episodes of the show".' }],
    notes: "Release date from the She-Ra episode list overview (released1S = December 25, 1985); the special's own article could not be fetched at the time (HTTP 429).",
    units: [{ key: '', label: 'Special (1985)', iu: undated([HML, SRL]),
      rel: { date: '1985-12-25', end: null, src: 'List of She-Ra: Princess of Power episodes', note: 'Wikipedia She-Ra episode list overview: Special released1S = December 25, 1985.' } }],
  },
  {
    id: 'motu-new-adventures', title: 'The New Adventures of He-Man', type: 'animated-series', wiki: 'The New Adventures of He-Man',
    continuity: 'motu-original', studio: 'parafrance-communications', platform: 'first-run-syndication', chars: [],
    links: [{ to: 'motu-he-man-1983', kind: 'continues', note: 'Wikipedia: "existing in the same continuity" as the Filmation series; "the final entry in the original Masters of the Universe continuity".' }],
    notes: 'Infobox: num_seasons 1, num_episodes 65; company Parafrance Communications, Jetlag Productions, Mattel. Set on the planet Primus. The release start is the pre-syndication early clearance (December 1989), the first public airing.',
    units: [{ key: '', label: 'Series (1989–90)', episodes: 65, iu: undated([NA]),
      rel: { date: '1989-12-04', end: '1990-12-07', src: 'The New Adventures of He-Man', note: 'Wikipedia infobox: first_aired = {{start date|1989|12|4}}, last_aired = {{end date|1990|12|7}}; text: "A pre-syndication early clearance of the series began in December, 1989 on select market independent stations".' } }],
  },
  {
    id: 'motu-revelation', title: 'Masters of the Universe: Revelation', type: 'animated-series', wiki: 'Masters of the Universe (TV series)',
    continuity: 'motu-original', studio: 'powerhouse-animation-studios', platform: 'netflix', chars: [],
    links: [
      { to: 'motu-he-man-1983', kind: 'continues', note: 'Wikipedia: "A sequel to the 1983–1985 series He-Man and the Masters of the Universe by Filmation".' },
      { to: 'motu-she-ra-1985', kind: 'ignores', note: 'Wikipedia: "ignoring the events of She-Ra: Princess of Power (1985–1987)".' },
    ],
    notes: 'Wikipedia: 2 series in 3 parts, 15 episodes (Revelation 10 + Revolution 5). On the Revelation branch of the Filmation continuity; the New Adventures article says it "branches off into its own continuity from before the events of this series".',
    units: [
      { key: 'p1', label: 'Part 1', branch: 'revelation', episodes: 5, iu: undated([REV, NA], 'It is a sequel to the 1983–85 series; Wikipedia states no in-universe date.'),
        rel: { date: '2021-07-23', end: null, src: 'Masters of the Universe (TV series)', note: 'Wikipedia series overview: released1A = {{Start date|2021|7|23}}, episodes1A = 5; text: "five episodes debuting July 23, 2021".' } },
      { key: 'p2', label: 'Part 2', branch: 'revelation', episodes: 5, iu: undated([REV, NA]),
        rel: { date: '2021-11-23', end: null, src: 'Masters of the Universe (TV series)', note: 'Wikipedia series overview: released1B = {{Start date|2021|11|23}}, episodes1B = 5.' } },
    ],
  },
  {
    id: 'motu-revolution', title: 'Masters of the Universe: Revolution', type: 'animated-series', wiki: 'Masters of the Universe (TV series)',
    continuity: 'motu-original', studio: 'powerhouse-animation-studios', platform: 'netflix', chars: [],
    links: [{ to: 'motu-revelation', kind: 'sequel', note: 'Wikipedia: "the third and final part overall".' }],
    notes: 'Second series (Revolution) of the Netflix Masters of the Universe show: 5 episodes. On the Revelation branch.',
    units: [{ key: '', label: 'Revolution', branch: 'revelation', episodes: 5, iu: undated([REV, NA]),
      rel: { date: '2024-01-25', end: null, src: 'Masters of the Universe (TV series)', note: 'Wikipedia series overview: released2 = {{Start date|2024|1|25}}, episodes2 = 5.' } }],
  },
  {
    id: 'motu-film-1987', title: 'Masters of the Universe', type: 'film', wiki: 'Masters of the Universe (1987 film)',
    continuity: 'motu-1987-film', studio: 'the-cannon-group', platform: 'theatrical', chars: [],
    notes: 'Infobox: studio and distributor The Cannon Group; released 1987-08-07; text: "released theatrically in the United States on August 7, 1987".',
    units: [{ key: '', label: 'Film', iu: undated([F87]),
      rel: { date: '1987-08-07', end: null, src: 'Masters of the Universe (1987 film)', note: 'Wikipedia infobox: released = {{Film date|1987|08|07}}; text: "released theatrically in the United States on August 7, 1987".' } }],
  },
  {
    id: 'motu-2002-series', title: 'He-Man and the Masters of the Universe (2002)', type: 'animated-series', wiki: 'He-Man and the Masters of the Universe (2002 TV series)',
    continuity: 'motu-2002', studio: 'mike-young-productions', platform: 'cartoon-network', chars: [],
    notes: 'Infobox: 2 seasons, 39 episodes; season 2 was later retitled Masters of the Universe vs. The Snake Men. Season 1 is 26 episodes, season 2 is 13.',
    units: [
      { key: 's1', label: 'Season 1 (2002–03)', season: 1, episodes: 26, iu: undated([M02]),
        rel: { date: '2002-08-16', end: '2003-10-11', src: 'He-Man and the Masters of the Universe (2002 TV series)', note: 'Wikipedia episode list overview: episodes1 = 26, start1 = {{Start date|2002|8|16}}, end1 = {{End date|2003|10|11}}.' } },
      { key: 's2', label: 'Season 2 (2003–04)', season: 2, episodes: 13, iu: undated([M02]),
        rel: { date: '2003-10-18', end: '2004-01-10', src: 'He-Man and the Masters of the Universe (2002 TV series)', note: 'Wikipedia episode list overview: episodes2 = 13, start2 = {{Start date|2003|10|18}}, end2 = {{End date|2004|1|10}}.' } },
    ],
  },
  {
    id: 'motu-she-ra-2018', title: 'She-Ra and the Princesses of Power', type: 'animated-series', wiki: 'She-Ra and the Princesses of Power',
    continuity: 'motu-she-ra-2018', studio: 'mattel-television', platform: 'netflix', chars: [],
    links: [{ to: 'motu-she-ra-1985', kind: 'reboot-of', note: 'Wikipedia: "It is a reboot of the 1985 Filmation series She-Ra: Princess of Power".' }],
    notes: 'Infobox: 5 seasons, 52 episodes (13+7+6+13+13); set on the planet Etheria. Companies: Mattel Television, DreamWorks Animation Television.',
    units: [sr18(1, 13, '2018-11-13', '2018|11|13'), sr18(2, 7, '2019-04-26', '2019|4|26'), sr18(3, 6, '2019-08-02', '2019|8|2'), sr18(4, 13, '2019-11-05', '2019|11|5'), sr18(5, 13, '2020-05-15', '2020|5|15')],
  },
  {
    id: 'motu-2021-cgi-series', title: 'He-Man and the Masters of the Universe (2021)', type: 'animated-series', wiki: 'He-Man and the Masters of the Universe (2021 TV series)',
    continuity: 'motu-2021-cgi', studio: 'mattel-television', platform: 'netflix', chars: [],
    links: [
      { to: 'motu-he-man-1983', kind: 'reboot-of', note: 'Wikipedia hatnote: "the September 2021 reboot of the ... series of the same name".' },
      { to: 'motu-revelation', kind: 'references', note: 'Announced together with Revelation (December 2019) as a separate project; the two are distinct series.' },
    ],
    notes: 'Infobox: 3 seasons, 26 episodes; first_aired 2021-09-16, last_aired 2022-08-18. Season dates are not in the cited page, so one unit covers the run.',
    units: [{ key: '', label: 'Series (3 seasons, 2021–22)', episodes: 26, iu: undated([M21]),
      rel: { date: '2021-09-16', end: '2022-08-18', src: 'He-Man and the Masters of the Universe (2021 TV series)', note: 'Wikipedia infobox: first_aired = {{Start date|2021|09|16}}, last_aired = {{End date|2022|08|18}}.' } }],
  },
  {
    id: 'motu-film-2026', title: 'Masters of the Universe', type: 'film', wiki: 'Masters of the Universe (2026 film)',
    continuity: 'motu-2026-film', studio: 'metro-goldwyn-mayer', platform: 'theatrical', chars: [],
    links: [{ to: 'motu-film-1987', kind: 'reboot-of', note: 'The 1987 film article calls it a reboot of the 1987 Cannon version; the director said it should work as a standalone film.' }],
    notes: 'Premiered May 18, 2026 at the TCL Chinese Theatre (a premiere, not used as the release date) and was released in the United States on June 5, 2026; on Prime Video July 22, 2026. International release dates are not in the article.',
    units: [{ key: '', label: 'Film', iu: undated([F26], 'The film is set on Eternia and on Earth (Oklahoma City); no year is given.'),
      rel: { date: '2026-06-05', end: null, src: 'Masters of the Universe (2026 film)', note: 'Wikipedia infobox: released = {{Film date|2026|5|18|TCL Chinese Theatre|2026|6|5|United States}}; text: "was released by Amazon MGM Studios in the United States on June 5, 2026". May 18 is the premiere.' } }],
  },
];

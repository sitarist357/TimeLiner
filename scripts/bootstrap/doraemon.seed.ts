// Doraemon seed, hand-written 2026-12-03 from Wikipedia revisions cited in each unit (see DATA_NOTES / research-doraemon.json).
import type { SeedIU, SeedTitle } from './seed-kit.ts';
import { R, single } from './seed-kit.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const DM = W('Doraemon', 1387826464), A73 = W('Doraemon_(1973_TV_series)', 1381893288), A79 = W('Doraemon_(1979_TV_series)', 1381893447), A05 = W('Doraemon_(2005_TV_series)', 1387814665);
const LF = W('List_of_Doraemon_films', 1388934070), SBM1 = W('Stand_by_Me_Doraemon', 1386648481), SBM2 = W('Stand_by_Me_Doraemon_2', 1385535949);
const UNDATED = (src: string[], extra = ''): SeedIU => R('Undated', `No in-universe year is given in the cited sources, so year is null and precision is relative.${extra ? ' ' + extra : ''}`, src);
const rel = (date: string, end: string | null, src: string, note: string) => ({ date, end, src, note });
const SETTING = 'Wikipedia (Doraemon, Synopsis): "Set in 20th century Tokyo, Japan, the series revolves around Nobita Nobi" and Doraemon comes from the 22nd century; that is a setting, not a dated story position.';

// [film number, title, Japanese release date] from the Feature films table of the list article (OriginalAirDate column).
const FILMS: [number, string, string][] = [
  [1, "Doraemon: Nobita's Dinosaur", '1980-03-15'],
  [2, "Doraemon: The Records of Nobita, Spaceblazer", '1981-03-14'],
  [3, "Doraemon: Nobita and the Haunts of Evil", '1982-03-13'],
  [4, "Doraemon: Nobita and the Castle of the Undersea Devil", '1983-03-12'],
  [5, "Doraemon: Nobita's Great Adventure into the Underworld", '1984-03-17'],
  [6, "Doraemon: Nobita's Little Star Wars", '1985-03-16'],
  [7, "Doraemon: Nobita and the Steel Troops", '1986-03-15'],
  [8, "Doraemon: Nobita and the Knights on Dinosaurs", '1987-03-14'],
  [9, "Doraemon: The Record of Nobita's Parallel Visit to the West", '1988-03-12'],
  [10, "Doraemon: Nobita and the Birth of Japan", '1989-03-11'],
  [11, "Doraemon: Nobita and the Animal Planet", '1990-03-10'],
  [12, "Doraemon: Nobita's Dorabian Nights", '1991-03-09'],
  [13, "Doraemon: Nobita and the Kingdom of Clouds", '1992-03-07'],
  [14, "Doraemon: Nobita and the Tin Labyrinth", '1993-03-06'],
  [15, "Doraemon: Nobita's Three Visionary Swordsmen", '1994-03-12'],
  [16, "Doraemon: Nobita's Diary on the Creation of the World", '1995-03-04'],
  [17, "Doraemon: Nobita and the Galaxy Super-express", '1996-03-02'],
  [18, "Doraemon: Nobita and the Spiral City", '1997-03-08'],
  [19, "Doraemon: Nobita's Great Adventure in the South Seas", '1998-03-07'],
  [20, "Doraemon: Nobita Drifts in the Universe", '1999-03-06'],
  [21, "Doraemon: Nobita and the Legend of the Sun King", '2000-03-04'],
  [22, "Doraemon: Nobita and the Winged Braves", '2001-03-10'],
  [23, "Doraemon: Nobita in the Robot Kingdom", '2002-03-09'],
  [24, "Doraemon: Nobita and the Windmasters", '2003-03-08'],
  [25, "Doraemon: Nobita in the Wan-Nyan Spacetime Odyssey", '2004-03-06'],
  [26, "Doraemon: Nobita's Dinosaur 2006", '2006-03-04'],
  [27, "Doraemon: Nobita's New Great Adventure into the Underworld", '2007-03-10'],
  [28, "Doraemon: Nobita and the Green Giant Legend", '2008-03-08'],
  [29, "Doraemon: The New Record of Nobita's Spaceblazer", '2009-03-07'],
  [30, "Doraemon: Nobita's Great Battle of the Mermaid King", '2010-03-06'],
  [31, "Doraemon: Nobita and the New Steel Troops ~Winged Angels~", '2011-03-05'],
  [32, "Doraemon: Nobita and the Island of Miracles ~Animal Adventure~", '2012-03-03'],
  [33, "Doraemon: Nobita's Secret Gadget Museum", '2013-03-09'],
  [34, "Doraemon: Nobita in the New Haunts of Evil ~ Peko and the Five Explorers ~", '2014-03-08'],
  [35, "Doraemon: Nobita's Space Heroes", '2015-03-07'],
  [36, "Doraemon: Nobita and the Birth of Japan 2016", '2016-03-05'],
  [37, "Doraemon: Nobita's Great Adventure in the Antarctic Kachi Kochi", '2017-03-04'],
  [38, "Doraemon: Nobita's Treasure Island", '2018-03-03'],
  [39, "Doraemon: Nobita's Chronicle of the Moon Exploration", '2019-03-01'],
  [40, "Doraemon: Nobita's New Dinosaur", '2020-08-07'],
  [41, "Doraemon: Nobita's Little Star Wars 2021", '2022-03-04'],
  [42, "Doraemon: Nobita's Sky Utopia", '2023-03-03'],
  [43, "Doraemon: Nobita's Earth Symphony", '2024-03-01'],
  [44, "Doraemon: Nobita's Art World Tales", '2025-03-07'],
  [45, "Doraemon: New Nobita and the Castle of the Undersea Devil", '2026-02-27'],
  [46, "Doraemon: Nobita's Steam-Powered Time Machine", '2027-03-05'],
];

export const SEED: SeedTitle[] = [
  single({
    id: 'doraemon-manga', title: 'Doraemon (manga)', type: 'comic', wiki: 'Doraemon', continuity: 'doraemon-manga',
    studio: 'shogakukan', platform: 'print-comic', chars: [],
    notes: "Written and illustrated by Fujiko F. Fujio (credited as Fujiko Fujio until 1988); selected chapters were collected in 45 tankōbon volumes (Tentōmushi Comics imprint). It first ran in December 1969 in six Shogakukan children's monthly magazines, later chiefly in CoroCoro Comic. The infobox gives 1969 to 1996 as the publication span.",
    unitLabel: 'Manga (1969–1996)', iu: UNDATED([DM], SETTING),
    rel: rel('1969-12', '1996', DM, 'Wikipedia Doraemon: "In December 1969, the Doraemon manga appeared in six different children\'s monthly magazines published by Shogakukan"; Print infobox: first = 1969, last = 1996 (end year only)'),
  }),
  single({
    id: 'doraemon-anime-1973', title: 'Doraemon', type: 'animated-series', wiki: 'Doraemon (1973 TV series)', continuity: 'doraemon-anime-1973',
    studio: 'nippon-telemovie-productions', platform: 'nippon-tv', chars: [],
    notes: 'The first anime adaptation of the manga; 26 episodes on NNS (Nippon Television), 1 April to 30 September 1973. The 1979 series is a separate successor, not a continuation.',
    unitLabel: 'Series (26 episodes)', iu: UNDATED([A73], SETTING),
    rel: rel('1973-04-01', '1973-09-30', A73, 'Wikipedia Doraemon (1973 TV series) infobox: first_aired = 1973-04-01, last_aired = 1973-09-30, num_episodes = 26'),
    links: [{ to: 'doraemon-manga', kind: 'adapts', note: 'First anime adaptation of the Fujiko F. Fujio manga' }],
  }),
  single({
    id: 'doraemon-anime-1979', title: 'Doraemon', type: 'animated-series', wiki: 'Doraemon (1979 TV series)', continuity: 'doraemon-anime-1979',
    studio: 'shin-ei-animation', platform: 'tv-asahi', chars: [],
    notes: 'Produced by Shin-Ei Animation, Asatsu-DK and TV Asahi (ANN); 1,787 episodes plus 30 specials over 26 years. Runtime was 10 minutes (episodes 1–617) and 23–24 minutes (618–1787). Wikipedia: "the successor to the original 1973 anime series".',
    unitLabel: 'Series (1,787 episodes + 30 specials)', iu: UNDATED([A79], SETTING),
    rel: rel('1979-04-02', '2005-03-18', A79, 'Wikipedia Doraemon (1979 TV series) infobox: first_aired = 1979-04-02, last_aired = 2005-03-18, num_episodes = 1,787 + 30 specials'),
    links: [{ to: 'doraemon-manga', kind: 'adapts', note: 'Anime adaptation of the manga' }, { to: 'doraemon-anime-1973', kind: 'references', note: 'Described as the successor to the 1973 series (no story link)' }],
  }),
  single({
    id: 'doraemon-anime-2005', title: 'Doraemon', type: 'animated-series', wiki: 'Doraemon (2005 TV series)', continuity: 'doraemon-anime-2005',
    studio: 'shin-ei-animation', platform: 'tv-asahi', chars: [],
    notes: 'Produced by TV Asahi, ADK Emotions and Shin-Ei Animation; replaced the 1979 series with a new voice cast and is still airing (infobox last_aired = present). 915 episodes (1,750+ segments) as of 6 December 2025 per the infobox comment. A fourth English dub (Cake Entertainment) was announced in June 2026 for release during 2027.',
    unitLabel: 'Series (ongoing)', iu: UNDATED([A05], SETTING),
    rel: rel('2005-04-15', null, A05, 'Wikipedia Doraemon (2005 TV series) infobox: first_aired = 2005-04-15, last_aired = present; end left empty because it is still airing'),
    links: [{ to: 'doraemon-manga', kind: 'adapts', note: 'Anime adaptation of the manga' }, { to: 'doraemon-anime-1979', kind: 'references', note: 'Replaced the 1979 series in 2005; not a continuation' }],
  }),
  ...FILMS.map(([n, title, d]) => single({
    id: `doraemon-film-${d.slice(0, 4)}`, title, type: 'animated-film', wiki: title, continuity: 'doraemon-films',
    studio: 'shin-ei-animation', platform: 'theatrical', chars: [],
    notes: n === 46
      ? 'The 46th feature film, directed by Rushio Moriyama from a screenplay by Makoto Ueda; announced in July 2026 for spring 2027. Not yet released, so the date is a schedule. Produced by Shin-Ei Animation, distributed by Toho.'
      : n === 45
        ? 'The 45th feature film, "a remake of the 1983 film" Nobita and the Castle of the Undersea Devil (Wikipedia film article). Produced by Shin-Ei Animation, distributed by Toho.'
        : `Feature film number ${n} in the list article; released by Toho. Standalone story.`,
    unitLabel: 'Film', iu: UNDATED([LF], 'Each film is a standalone adventure; no year is given.'),
    rel: rel(d, null, LF, `Wikipedia List of Doraemon films, Feature films table: film ${n}, OriginalAirDate = ${d}${n === 46 ? ' (scheduled)' : ''}`),
    ...(n === 45 ? { links: [{ to: 'doraemon-film-1983', kind: 'remake', note: 'Wikipedia: serves as a remake of the 1983 film' }] } : {}),
  })),
  single({
    id: 'doraemon-sbm-2014', title: 'Stand by Me Doraemon', type: 'animated-film', wiki: 'Stand by Me Doraemon', continuity: 'doraemon-stand-by-me',
    studio: 'shirogumi', platform: 'theatrical', chars: [],
    notes: 'Computer-animated special feature film from Shirogumi, Robot Communications and Shin-Ei Animation, distributed by Toho. Listed in the Stand by Me films section of the list article, apart from the annual feature films.',
    unitLabel: 'Film', iu: UNDATED([SBM1]),
    rel: rel('2014-08-08', null, SBM1, 'Wikipedia Stand by Me Doraemon infobox: released = 2014-08-08 (Japan); also List of Doraemon films, Stand by Me films table'),
  }),
  single({
    id: 'doraemon-sbm-2020', title: 'Stand by Me Doraemon 2', type: 'animated-film', wiki: 'Stand by Me Doraemon 2', continuity: 'doraemon-stand-by-me',
    studio: 'shirogumi', platform: 'theatrical', chars: [],
    notes: 'Computer-animated sequel to Stand by Me Doraemon from Shirogumi, Robot Communications and Shin-Ei Animation, distributed by Toho.',
    unitLabel: 'Film', iu: UNDATED([SBM2]),
    rel: rel('2020-11-20', null, SBM2, 'Wikipedia Stand by Me Doraemon 2 infobox: released = 2020-11-20'),
    links: [{ to: 'doraemon-sbm-2014', kind: 'sequel', note: 'Sequel to Stand by Me Doraemon' }],
  }),
];

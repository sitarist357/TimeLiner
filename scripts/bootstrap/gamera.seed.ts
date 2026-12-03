// Gamera seed, hand-written 2026-12-03 from Wikipedia revisions cited in each unit (see DATA_NOTES / research-gamera.json).
import type { SeedIU, SeedTitle } from './seed-kit.ts';
import { R, Y, single } from './seed-kit.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const G = W('Gamera', 1387700006);
const UNDATED = (src: string[], extra = ''): SeedIU => R('Undated', `No in-universe year is given in the cited sources, so year is null and precision is relative.${extra ? ' ' + extra : ''}`, src);
const rel = (date: string, end: string | null, src: string, note: string) => ({ date, end, src, note });

// [id, title, wiki page, revid, date, note]. Dates are the Japanese release dates from each film's infobox (released = Film date ... Japan).
const SHOWA: [string, string, string, number, string, string][] = [
  ['gamera-showa-1965', 'Gamera, the Giant Monster', 'Gamera, the Giant Monster', 1378935620, '1965-11-27', 'Directed by Noriaki Yuasa; the only film in the series shot in black and white (Wikipedia Gamera).'],
  ['gamera-showa-1966', 'Gamera vs. Barugon', 'Gamera vs. Barugon', 1380425119, '1966-04-17', 'Directed by Shigeo Tanaka; co-star Barugon.'],
  ['gamera-showa-1967', 'Gamera vs. Gyaos', 'Gamera vs. Gyaos', 1359090267, '1967-03-15', 'Directed by Noriaki Yuasa; introduces Gyaos.'],
  ['gamera-showa-1968', 'Gamera vs. Viras', 'Gamera vs. Viras', 1369238340, '1968-03-20', 'Directed by Noriaki Yuasa; co-star Viras.'],
  ['gamera-showa-1969', 'Gamera vs. Guiron', 'Gamera vs. Guiron', 1381468844, '1969-03-21', 'Directed by Noriaki Yuasa; co-stars Guiron and Space Gyaos.'],
  ['gamera-showa-1970', 'Gamera vs. Jiger', 'Gamera vs. Jiger', 1384768081, '1970-03-21', 'Directed by Noriaki Yuasa; co-star Jiger.'],
  ['gamera-showa-1971', 'Gamera vs. Zigra', 'Gamera vs. Zigra', 1389040068, '1971-07-17', 'Directed by Noriaki Yuasa; co-star Zigra. The seventh and last Daiei-era film; Wikipedia says seven films were produced 1965 to 1971.'],
  ['gamera-showa-1980', 'Gamera: Super Monster', 'Gamera: Super Monster', 1389040075, '1980-03-20', 'Made after Daiei was bought by Tokuma Shoten, to fulfil a contract for one more film; about one-third is stock footage from six of the previous seven films. Wikipedia: the Gamera of this film is "potentially a different individual from the previous films".'],
];

export const SEED: SeedTitle[] = [
  ...SHOWA.map(([id, title, wiki, rev, date, note]) => single({
    id, title, type: 'film', wiki, continuity: 'gamera-showa', studio: 'daiei-film', platform: 'theatrical', chars: [],
    notes: `${note} The date is the Japan release in the film's infobox.`,
    unitLabel: 'Film', iu: UNDATED([G], 'Wikipedia gives no in-universe year for the Shōwa films; the order follows release.'),
    rel: rel(date, null, W(wiki.replace(/ /g, '_'), rev), `Wikipedia ${wiki} infobox: released = Film date ${date} Japan`),
    ...(id === 'gamera-showa-1980' ? { links: [{ to: 'gamera-showa-1971', kind: 'sequel', note: 'Released after the seven Daiei films; depicted as potentially a different Gamera' }] } : {}),
  })),
  single({
    id: 'gamera-heisei-1995', title: 'Gamera: Guardian of the Universe', type: 'film', wiki: 'Gamera: Guardian of the Universe', continuity: 'gamera-heisei', studio: 'daiei-film', platform: 'theatrical', chars: [],
    notes: 'Directed by Shusuke Kaneko; the 1995 reboot that begins the Heisei trilogy. Distributed by Toho. The infobox gives the date without a country, and it is a Japanese film, so the Japanese date is used.',
    unitLabel: 'Film', iu: UNDATED([G], 'No in-universe year is given.'),
    rel: rel('1995-03-11', null, W('Gamera:_Guardian_of_the_Universe', 1352454881), 'Wikipedia Gamera: Guardian of the Universe infobox: released = Film date 1995-03-11 (no country given)'),
  }),
  single({
    id: 'gamera-heisei-1996', title: 'Gamera 2: Attack of Legion', type: 'film', wiki: 'Gamera 2: Attack of Legion', continuity: 'gamera-heisei', studio: 'daiei-film', platform: 'theatrical', chars: [],
    notes: 'Directed by Shusuke Kaneko; Gamera defends the Earth against the alien Legion (Wikipedia Gamera). Distributed by Toho.',
    unitLabel: 'Film', iu: UNDATED([G], 'No in-universe year is given.'),
    rel: rel('1996-07-13', null, W('Gamera_2:_Attack_of_Legion', 1350155311), 'Wikipedia Gamera 2: Attack of Legion infobox: released = Film date 1996-07-13 Japan'),
    links: [{ to: 'gamera-heisei-1995', kind: 'sequel', note: 'Sequel in the Heisei trilogy' }],
  }),
  single({
    id: 'gamera-heisei-1999', title: 'Gamera 3: Revenge of Iris', type: 'film', wiki: 'Gamera 3: Revenge of Iris', continuity: 'gamera-heisei', studio: 'daiei-film', platform: 'theatrical', chars: [],
    notes: 'Directed by Shusuke Kaneko; Gamera faces hordes of Gyaos Hyper and Iris (Wikipedia Gamera). Distributed by Toho.',
    unitLabel: 'Film', iu: UNDATED([G], 'No in-universe year is given.'),
    rel: rel('1999-03-06', null, W('Gamera_3:_Revenge_of_Iris', 1388317583), 'Wikipedia Gamera 3: Revenge of Iris infobox: released = Film date 1999-03-06 Japan'),
    links: [{ to: 'gamera-heisei-1996', kind: 'sequel', note: 'Sequel in the Heisei trilogy' }],
  }),
  single({
    id: 'gamera-the-brave', title: 'Gamera the Brave', type: 'film', wiki: 'Gamera the Brave', continuity: 'gamera-brave', studio: 'kadokawa-daiei-studio', platform: 'theatrical', chars: [],
    notes: 'Directed by Ryuta Tasaki; distributed by Shochiku. Wikipedia (Gamera): "The franchise was rebooted a second time with the 2006 film Gamera the Brave." The opening scene is set in 1973 (the original "Avant Gamera" dies saving a coastal village) and the story proper is 33 years later.',
    unitLabel: 'Film', iu: Y(2006, '1973 prologue; story in 2006', 'inferred', 'The film article says the opening is set in 1973 and the main story is "33 years later"; 1973 + 33 = 2006 is derived, not stated as a year.', [W('Gamera_the_Brave', 1389039918)]),
    rel: rel('2006-04-29', null, W('Gamera_the_Brave', 1389039918), 'Wikipedia Gamera the Brave infobox: released = Film date 2006-04-29 Japan'),
  }),
  single({
    id: 'gamera-rebirth', title: 'Gamera Rebirth', type: 'animated-series', wiki: 'Gamera Rebirth', continuity: 'gamera-rebirth', studio: 'engi', platform: 'netflix', chars: [],
    notes: 'Original net animation directed by Hiroyuki Seshita, produced by Kadokawa and animated by ENGI; six episodes on Netflix (twelve when broadcast on NHK G, per the Gamera filmography table). Wikipedia: "a reboot of the Gamera franchise" and the 13th entry. A manga, Gamera Rebirth Code Thyrsos, tied in.',
    unitLabel: 'Series (6 episodes)', iu: Y(1989, 'Summer 1989', 'stated', 'Wikipedia Gamera Rebirth: "the time setting of the series (1989)" and "During summer 1989, three elementary students witness Gamera in battle".', [W('Gamera_Rebirth', 1385893177)]),
    rel: rel('2023-09-07', null, W('Gamera_Rebirth', 1385893177), 'Wikipedia Gamera Rebirth infobox: released = September 7, 2023 (Netflix), episodes = 6'),
  }),
];

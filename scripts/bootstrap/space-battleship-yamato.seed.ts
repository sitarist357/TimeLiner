// Space Battleship Yamato seed, hand-written 2026-12-03 from Wikipedia revisions cited in each unit (see DATA_NOTES / research-space-battleship-yamato.json).
import type { SeedTitle } from './seed-kit.ts';
import { Y, single } from './seed-kit.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const F = W('Space_Battleship_Yamato', 1389353123);
const rel = (date: string, end: string | null, src: string, note: string) => ({ date, end, src, note });
const ORIG = 'Wikipedia Space Battleship Yamato, Timeline(s), Original continuity list';
const REMAKE = 'Wikipedia Space Battleship Yamato, Timeline(s), Remakes list';

export const SEED: SeedTitle[] = [
  // ---- Original continuity, in story order ----
  {
    id: 'yamato-1974-series', title: 'Space Battleship Yamato', type: 'animated-series', wiki: 'Space Battleship Yamato', continuity: 'yamato-original',
    studio: 'academy-productions', platform: 'nns', chars: [],
    notes: 'Created by Yoshinobu Nishizaki and Leiji Matsumoto; 26 episodes on NNS (YTV). Aired in the US in a re-edit as Star Blazers, which has no separate content in this dataset. The story opens in 2199: "In the year 2199, Earth is threatened by the Gamilons", and the Yamato returns in 2200.',
    units: [{
      key: '', label: 'Series (26 episodes)', episodes: 26,
      iu: Y(2199, '2199–2200', 'stated', 'Wikipedia Storyline: "In the year 2199, Earth is threatened by the Gamilons"; the Timeline section lists "2199–2200: Space Battleship Yamato (1974–1975) / Yamato: The Movie (1977)". The Earth-Gamilas war article text says the Yamato returned "in late August-early September 2200".', [F], 2200),
      rel: rel('1974-10-06', '1975-03-30', F, 'Wikipedia Space Battleship Yamato, TV series infobox: first = October 6, 1974, last = March 30, 1975, episodes = 26'),
    }],
  },
  single({
    id: 'yamato-1977-film', title: 'Space Battleship Yamato', type: 'animated-film', wiki: 'Space Battleship Yamato (1977 film)', continuity: 'yamato-original',
    studio: 'academy-productions', platform: 'theatrical', chars: [],
    notes: 'The first series condensed into a feature film with some new animation; distributed by Toei. Wikipedia: "The series was condensed into a 130-minute-long movie"; the film article infobox gives a 145-minute runtime.',
    unitLabel: 'Film', iu: Y(2199, '2199–2200', 'stated', `${ORIG}: "2199–2200: Space Battleship Yamato (1974–1975) / Yamato: The Movie (1977)".`, [F], 2200),
    rel: rel('1977-08-06', null, W('Space_Battleship_Yamato_(1977_film)', 1380092345), 'Wikipedia Space Battleship Yamato (1977 film) infobox: released = Film date 1977-08-06; the franchise article agrees: "released in Japan on August 6, 1977"'),
    links: [{ to: 'yamato-1974-series', kind: 're-edit-of', note: 'Condenses the first TV series into a film' }],
  }),
  {
    id: 'yamato-ii', title: 'Space Battleship Yamato II', type: 'animated-series', wiki: 'Space Battleship Yamato II', continuity: 'yamato-original',
    studio: 'academy-productions', platform: 'nns', chars: [],
    notes: 'Second TV season, 26 episodes on NNS (YTV). Wikipedia: it "retconned the film" Farewell to Space Battleship Yamato and "presented a slightly different plot against Emperor Zwordar ... and ended without killing off the Yamato".',
    units: [{
      key: '', label: 'Series (26 episodes)', episodes: 26,
      iu: Y(2201, '2201', 'stated', 'Wikipedia: "Like Arrivederci, the story is set in the year 2201"; Timeline: "2201: Arrivederci Yamato (1978) / Space Battleship Yamato II (1978–1979)".', [F]),
      rel: rel('1978-10-14', '1979-04-04', W('Space_Battleship_Yamato_II', 1361073027), 'Wikipedia Space Battleship Yamato II infobox: first = October 14, 1978, last = April 4, 1979, episodes = 26'),
    }],
    links: [
      { to: 'yamato-1974-series', kind: 'sequel', note: 'Sequel to the first series' },
      { to: 'yamato-farewell-1978', kind: 'remake', note: 'Retells the Farewell story as an open-ended TV season; the film is regarded as an alternate timeline' },
    ],
  },
  single({
    id: 'yamato-new-voyage', title: 'Yamato: The New Voyage', type: 'animated-film', wiki: 'Yamato: The New Voyage', continuity: 'yamato-original',
    studio: 'academy-productions', platform: 'fuji-tv', chars: [],
    notes: 'Television movie first broadcast on Fuji TV, later modified into a theatrical movie; the Black Nebula Empire destroys Gamilas and Dessler allies with the Yamato. The story opens in late 2201.',
    unitLabel: 'Television film', iu: Y(2201, 'Late 2201', 'stated', 'Wikipedia: "The story opens in late 2201"; Timeline: "2201: ... Yamato: The New Voyage (1979)".', [F]),
    rel: rel('1979-07-14', null, W('Yamato:_The_New_Voyage', 1380092406), 'Wikipedia Yamato: The New Voyage infobox: released = Start date 1979-07-14; article lead: "first broadcast on Fuji TV"'),
    links: [{ to: 'yamato-ii', kind: 'sequel', note: 'Follows the second series' }],
  }),
  single({
    id: 'yamato-be-forever', title: 'Be Forever Yamato', type: 'animated-film', wiki: 'Be Forever Yamato', continuity: 'yamato-original',
    studio: 'tokyo-doga', platform: 'theatrical', chars: [],
    notes: 'Theatrical film distributed by Toei; the Black Nebula Empire threatens Earth with a hyperon bomb.',
    unitLabel: 'Film', iu: Y(2202, '2202', 'stated', 'Wikipedia: "set in the year 2202"; Timeline: "2202: Be Forever Yamato (1980)".', [F]),
    rel: rel('1980-08-02', null, W('Be_Forever_Yamato', 1387317308), 'Wikipedia Be Forever Yamato infobox: released = Film date 1980-08-02'),
    links: [{ to: 'yamato-new-voyage', kind: 'sequel', note: 'Follows The New Voyage' }],
  }),
  {
    id: 'yamato-iii', title: 'Space Battleship Yamato III', type: 'animated-series', wiki: 'Space Battleship Yamato III', continuity: 'yamato-original',
    studio: 'tokyo-doga', platform: 'nns', chars: [],
    notes: 'Third TV season, 25 episodes (originally planned as 52, truncated by funding cuts); a stray proton missile accelerates the Sun and the Galman Empire turns out to be the forebears of the Gamilas.',
    units: [{
      key: '', label: 'Series (25 episodes)', episodes: 25,
      iu: Y(2205, '2205 or 2202–2203 (disputed)', 'disputed', 'The year is not stated in the broadcast. Design documents and industry publications cited 2205 (Wikipedia: "cited the year 2205 as the time it takes place"), but Final Yamato (1983) is set in 2203 and its opening narration mentions the Bolar/Galman conflict, "implying that the date for Yamato III was to be regarded as some time between 2202 and 2203". The story order is kept before Final Yamato.', [F]),
      rel: rel('1980-10-11', '1981-04-04', W('Space_Battleship_Yamato_III', 1384983901), 'Wikipedia Space Battleship Yamato III infobox: first = October 11, 1980, last = April 4, 1981, episodes = 25'),
    }],
    links: [{ to: 'yamato-be-forever', kind: 'sequel', note: 'Follows Be Forever Yamato' }],
  },
  single({
    id: 'yamato-final', title: 'Final Yamato', type: 'animated-film', wiki: 'Final Yamato', continuity: 'yamato-original',
    studio: 'west-cape-corporation', platform: 'theatrical', chars: [],
    notes: 'Theatrical film distributed by Toei; the Denguilu plan to flood Earth with the water planet Aquarius and Captain Okita returns and sacrifices himself. Intended as the finale. The infobox lists 35mm on 1983-03-19, 70mm on 1983-11-05 and a special edition on 1985-08-10; the first date is used.',
    unitLabel: 'Film', iu: Y(2203, '2203', 'stated', 'Wikipedia: "The story is set in the year 2203, contradicting earlier assumptions that its predecessor, Yamato III, took place in 2205"; Timeline: "2203: Space Battleship Yamato III (1980–1981), Final Yamato (1983)".', [F]),
    rel: rel('1983-03-19', null, W('Final_Yamato', 1380437268), 'Wikipedia Final Yamato infobox: released = Film date 1983-03-19 (35mm), 1983-11-05 (70mm), 1985-08-10 (Special Edition); franchise article: "Premiering in Japanese theaters on March 19, 1983"'),
    links: [{ to: 'yamato-iii', kind: 'sequel', note: 'Follows Yamato III' }],
  }),
  single({
    id: 'yamato-resurrection', title: 'Space Battleship Yamato: Resurrection', type: 'animated-film', wiki: 'Space Battleship Yamato: Resurrection', continuity: 'yamato-original',
    studio: 'enagio', platform: 'theatrical', chars: [],
    notes: 'Nishizaki\'s film, distributed by Toho: "Set 17 years after the events of Final Yamato" (franchise article). Planned as the first of a series, but no others followed.',
    unitLabel: 'Film', iu: Y(2220, '2220', 'stated', 'Wikipedia Timeline: "2220: Yamato: Resurrection (2009)", and "Set 17 years after the events of Final Yamato" (2203 + 17 = 2220 agrees).', [F]),
    rel: rel('2009-12-12', null, W('Space_Battleship_Yamato:_Resurrection', 1361074599), 'Wikipedia Space Battleship Yamato: Resurrection infobox: released = Film date 2009-12-12'),
    links: [{ to: 'yamato-final', kind: 'sequel', note: 'Set 17 years after Final Yamato' }],
  }),
  // ---- Alternate timeline ----
  single({
    id: 'yamato-farewell-1978', title: 'Farewell to Space Battleship Yamato', type: 'animated-film', wiki: 'Farewell to Space Battleship Yamato', continuity: 'yamato-arrivederci',
    studio: 'academy-productions', platform: 'theatrical', chars: [],
    notes: 'Also called Arrivederci Yamato; distributed by Toei. The Yamato crew fights the White Comet Empire (Gatlantis) and the ship is lost in a suicide mission. Wikipedia: "The film has been considered as a non-canonical, alternate timeline"; Yamato II later retold the story.',
    unitLabel: 'Film', iu: Y(2201, '2201', 'stated', 'Wikipedia: "set in the year 2201, shows the Yamato crew going up against the White Comet Empire"; Timeline: "2201: Arrivederci Yamato (1978)".', [F]),
    rel: rel('1978-07-14', null, W('Farewell_to_Space_Battleship_Yamato', 1372183294), 'Wikipedia Farewell to Space Battleship Yamato infobox: released = Film date 1978-07-14'),
    links: [{ to: 'yamato-1977-film', kind: 'sequel', note: 'Sequel to the first film (in this alternate timeline)' }],
  }),
  // ---- Yamato 2520 ----
  {
    id: 'yamato-2520', title: 'Yamato 2520', type: 'animated-series', wiki: 'Yamato 2520', continuity: 'yamato-2520',
    studio: 'west-cape-corporation', platform: 'home-video', chars: [],
    notes: 'Unfinished OVA by Nishizaki with concept art by Syd Mead, about the eighteenth ship to bear the name and its battle with the Seiren Federation. Only three of ten planned episodes were released (the infobox says 3 plus 2 extra) because of West Cape\'s bankruptcy and legal disputes over the copyrights.',
    units: [{
      key: '', label: 'OVA (3 episodes released)', episodes: 3,
      iu: Y(2520, '2520', 'stated', 'Wikipedia Timeline: "2520: Yamato 2520 (1995–1996) (unfinished)"; the title and the sequel description ("set hundreds of years after the original") agree.', [F]),
      rel: rel('1994-12-17', '1996-08-25', W('Yamato_2520', 1349257176), 'Wikipedia Yamato 2520 infobox: first = December 17, 1994, last = August 25, 1996 (home video). The franchise article heading says 1994–1996 while its timeline list says 1995–1996; the infobox dates are used.'),
    }],
    links: [{ to: 'yamato-1974-series', kind: 'ignores', note: 'Wikipedia: much of the original series continuity is ignored' }],
  },
  // ---- Live action ----
  single({
    id: 'yamato-2010-live-action', title: 'Space Battleship Yamato', type: 'film', wiki: 'Space Battleship Yamato (2010 film)', continuity: 'yamato-live-action',
    studio: 'robot-communications', platform: 'theatrical', chars: [],
    notes: 'The franchise\'s first live-action film, directed by Takashi Yamazaki with Takuya Kimura as Susumu Kodai; distributed by Toho. Its plot is based on the 1974 series.',
    unitLabel: 'Film', iu: Y(2199, '2199', 'stated', 'Wikipedia film article: "In 2199, after years of attacks by alien Gamilas..."; Timeline Remakes list: "2199: Space Battleship Yamato (2010, live action)".', [F, W('Space_Battleship_Yamato_(2010_film)', 1379275262)]),
    rel: rel('2010-12-01', null, W('Space_Battleship_Yamato_(2010_film)', 1379275262), 'Wikipedia Space Battleship Yamato (2010 film) infobox: released = Film date 2010-12-01 Japan'),
    links: [{ to: 'yamato-1974-series', kind: 'adapts', note: 'Live-action version of the 1974 series' }],
  }),
  // ---- Remake line ----
  {
    id: 'yamato-2199', title: 'Space Battleship Yamato 2199', type: 'animated-series', wiki: 'Space Battleship Yamato 2199', continuity: 'yamato-2199-remake',
    studio: 'anime-international-company', platform: 'theatrical', chars: [],
    notes: 'Remake of the 1974 series by AIC (episodes 1–10) and Xebec (11–26); released as seven theatrical films from 7 April 2012 (the first covering episodes 1–2) and as a 26-episode TV series (weekly from 7 April 2013). The TV infobox also records a Family Gekijo premiere on 6 April 2012, one day before the first film, which is the earliest date and is used here. A compilation film, A Voyage to Remember (2014), is not listed separately.',
    units: [{
      key: '', label: 'Series (26 episodes / 7 films)', episodes: 26,
      iu: Y(2199, '2199', 'stated', `${REMAKE}: "2199: ... Yamato 2199 (2012–2013)".`, [F]),
      rel: rel('2012-04-06', '2013-09-29', W('Space_Battleship_Yamato_2199', 1384637730), 'Wikipedia Space Battleship Yamato 2199, TV infobox: first = April 6, 2012 (premiere on Family Gekijo) and April 7, 2013; last = September 29, 2013; the film series ran 2012-04-07 to 2013-08-24'),
    }],
    links: [{ to: 'yamato-1974-series', kind: 'remake', note: 'Remake of the 1974 series' }],
  },
  single({
    id: 'yamato-2199-odyssey', title: 'Space Battleship Yamato 2199: Odyssey of the Celestial Ark', type: 'animated-film', wiki: 'Space Battleship Yamato 2199: Odyssey of the Celestial Ark', continuity: 'yamato-2199-remake',
    studio: 'xebec', platform: 'theatrical', chars: [],
    notes: 'Original film based on the 2199 series; distributed by Shochiku.',
    unitLabel: 'Film', iu: Y(2199, '2199', 'stated', `${REMAKE}: "2199: ... Odyssey of the Celestial Ark (2014)".`, [F]),
    rel: rel('2014-12-06', null, W('Space_Battleship_Yamato_2199:_Odyssey_of_the_Celestial_Ark', 1384983548), 'Wikipedia Odyssey of the Celestial Ark infobox: released = Film date 2014-12-06'),
    links: [{ to: 'yamato-2199', kind: 'sequel', note: 'Original film set after the 2199 series' }],
  }),
  {
    id: 'yamato-2202', title: 'Space Battleship Yamato 2202', type: 'animated-series', wiki: 'Star Blazers: Space Battleship Yamato 2202', continuity: 'yamato-2199-remake',
    studio: 'xebec', platform: 'theatrical', chars: [],
    notes: 'Sequel to the 2199 remake and a remake of the second series, directed by Nobuyoshi Habara; seven films from 25 February 2017 and a 26-episode TV series on TXN (6 October 2018 to 30 March 2019).',
    units: [{
      key: '', label: 'Series (26 episodes / 7 films)', episodes: 26,
      iu: Y(2202, '2202–2203', 'stated', `${REMAKE}: "2202–2203: Space Battleship Yamato 2202 (2017–2019)".`, [F], 2203),
      rel: rel('2017-02-25', '2019-03-30', W('Star_Blazers:_Space_Battleship_Yamato_2202', 1384692591), 'Wikipedia Star Blazers: Space Battleship Yamato 2202, infobox: films first = February 25, 2017, last = March 1, 2019; TV first = October 6, 2018, last = March 30, 2019, episodes = 26'),
    }],
    links: [{ to: 'yamato-2199-odyssey', kind: 'sequel', note: 'Sequel to the first remake (heptalogy)' }],
  },
  {
    id: 'yamato-2205', title: 'Space Battleship Yamato 2205', type: 'animated-series', wiki: 'Star Blazers: Space Battleship Yamato 2205', continuity: 'yamato-2199-remake',
    studio: 'satelight', platform: 'theatrical', chars: [],
    notes: 'Sequel to the 2202 remake and a remake of The New Voyage, directed by Kenji Yasuda; two films (8 October 2021 and 4 February 2022) and an 8-episode TV broadcast on BS11 (2 May to 19 June 2022).',
    units: [{
      key: '', label: 'Films and TV (2 films / 8 episodes)', episodes: 8,
      iu: Y(2205, '2205', 'stated', `${REMAKE}: "2205: Space Battleship Yamato 2205 (2021–2022)".`, [F]),
      rel: rel('2021-10-08', '2022-06-19', W('Star_Blazers:_Space_Battleship_Yamato_2205', 1384694265), 'Wikipedia Star Blazers: Space Battleship Yamato 2205, infobox: film 1 released = 2021-10-08, film 2 = 2022-02-04, TV first = May 2, 2022, last = June 19, 2022, episodes = 8'),
    }],
    links: [{ to: 'yamato-2202', kind: 'sequel', note: 'Sequel to the 2202 remake' }],
  },
  {
    id: 'yamato-3199', title: 'Be Forever Yamato: Rebel 3199', type: 'animated-series', wiki: 'Star Blazers: Space Battleship Yamato 3199', continuity: 'yamato-2199-remake',
    studio: 'studio-mother', platform: 'theatrical', chars: [],
    notes: 'Sequel to the 2205 remake and a remake of both Be Forever Yamato and Yamato III; seven films released in theatres and on TV streaming simultaneously for 26 episodes, from 19 July 2024 to 30 October 2026 (Studio Mother films 1–3, Satelight films 4–7). The title says 3199, but Wikipedia\'s remake timeline places the story in 2207.',
    units: [{
      key: '', label: 'Series (26 episodes / 7 films)', episodes: 26,
      iu: Y(2207, '2207', 'stated', `${REMAKE}: "2207: Be Forever Yamato: Rebel 3199 (2024–2026)". The "3199" in the title is not the story year.`, [F]),
      rel: rel('2024-07-19', '2026-10-30', W('Star_Blazers:_Space_Battleship_Yamato_3199', 1387517128), 'Wikipedia Star Blazers: Space Battleship Yamato 3199, infobox: first = 2024-07-19, last = 2026-10-30, episodes = 26'),
    }],
    links: [{ to: 'yamato-2205', kind: 'sequel', note: 'Sequel to the 2205 remake' }],
  },
];

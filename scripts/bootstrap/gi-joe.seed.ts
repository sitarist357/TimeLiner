// G.I. Joe seed, hand-written 2026-12-02 from data/sources/research/research-gi-joe.json (see DATA_NOTES).
// No cited source dates any G.I. Joe title inside its story, so every in-universe value is "relative" and order within a continuity is release order (inferred).
import type { SeedIU, SeedTitle, SeedUnit } from './seed-kit.ts';

const W = (t: string, o: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${o}`;
const P = {
  gij: W('G.I._Joe', 1384093932),
  comics: W('G.I._Joe_(comic_books)', 1377298939),
  tv83: W('G.I._Joe:_A_Real_American_Hero_(1983_TV_series)', 1387213319),
  eps: W('List_of_G.I._Joe:_A_Real_American_Hero_episodes', 1381928546),
  movie: W('G.I._Joe:_The_Movie', 1386661963),
  tv89: W('G.I._Joe:_A_Real_American_Hero_(1989_TV_series)', 1387213325),
  extreme: W('G.I._Joe_Extreme', 1387213308),
  sigma: W('G.I._Joe:_Sigma_6', 1387213348),
  resolute: W('G.I._Joe:_Resolute', 1387213341),
  renegades: W('G.I._Joe:_Renegades', 1387213338),
  cobra: W('G.I._Joe:_The_Rise_of_Cobra', 1388424106),
  retaliation: W('G.I._Joe:_Retaliation', 1381929706),
  snake: W('Snake_Eyes_(2021_film)', 1384388662),
  marvel: W('G.I._Joe:_A_Real_American_Hero_(Marvel_Comics)', 1385503125),
  ddp: W('G.I._Joe:_A_Real_American_Hero_(Devil\'s_Due_Publishing)', 1386964473),
  elite: W('G.I._Joe:_America\'s_Elite', 1370692909),
  idw: W('G.I._Joe_(IDW_Publishing)', 1382867714),
  sky: W('G.I._Joe:_A_Real_American_Hero_(Skybound_Entertainment)', 1387415032),
  sky2: W('G.I._Joe_(Skybound_Entertainment)', 1384335674),
};

const iu = (extra: string, src: string[], label = 'Release order'): SeedIU => ({
  label, precision: 'relative', confidence: 'inferred',
  note: `No cited source gives an in-universe date for this title, so the year is null. It is placed by release order within its continuity (an inference). ${extra}`.trim(), src,
});

const tvUnit = (key: string, label: string, episodes: number, start: string, end: string, src: string, relSrc: string, what: string): SeedUnit => ({
  key, label, episodes, iu: iu('', [src]),
  rel: { date: start, end, src: relSrc, note: `Wikipedia: ${what}: ${episodes} episodes, first aired ${start}, last aired ${end}.` },
});
const single = (o: { id: string; title: string; type: SeedTitle['type']; wiki: string | null; cont: string; studio: string; platform: string; unitLabel: string; src: string; date: string; end?: string | null; relNote: string; notes?: string; links?: SeedTitle['links']; extra?: string; episodes?: number }): SeedTitle => ({
  id: o.id, title: o.title, type: o.type, wiki: o.wiki, continuity: o.cont, studio: o.studio, platform: o.platform, chars: [], notes: o.notes ?? '', links: o.links ?? [],
  units: [{ key: '', label: o.unitLabel, episodes: o.episodes, iu: iu(o.extra ?? '', [o.src]), rel: { date: o.date, end: o.end ?? null, src: o.src, note: o.relNote } }],
});

export const SEED: SeedTitle[] = [
  // ---- Animated continuity 1983-1992 ----
  {
    id: 'gij-sunbow-series', title: 'G.I. Joe: A Real American Hero (Sunbow, 1983-86)', type: 'animated-series', wiki: 'G.I. Joe: A Real American Hero (1983 TV series)', continuity: 'gij-animated-1983',
    studio: 'sunbow-productions', platform: 'first-run-syndication', chars: [],
    notes: 'Infobox: 95 episodes over 2 seasons, 1983-09-12 to 1986-11-20, first-run syndication, Sunbow Productions and Marvel Productions. The Wikipedia episode list splits it into two miniseries (1983, 1984) and two seasons (1985, 1986); those four units sum to 95 episodes. The series was "canceled after the release of G.I. Joe: The Movie" (Wikipedia, G.I. Joe).',
    units: [
      tvUnit('mini1', 'Miniseries #1 (1983)', 5, '1983-09-12', '1983-09-16', P.tv83, P.eps, 'List of G.I. Joe: A Real American Hero episodes, Miniseries #1'),
      tvUnit('mini2', 'Miniseries #2 (1984)', 5, '1984-09-10', '1984-09-14', P.tv83, P.eps, 'List of G.I. Joe: A Real American Hero episodes, Miniseries #2'),
      { ...tvUnit('s1', 'Season 1 (1985)', 55, '1985-09-16', '1985-12-13', P.tv83, P.eps, 'List of G.I. Joe: A Real American Hero episodes, Season 1'), season: 1 },
      { ...tvUnit('s2', 'Season 2 (1986)', 30, '1986-09-15', '1986-11-20', P.tv83, P.eps, 'List of G.I. Joe: A Real American Hero episodes, Season 2'), season: 2 },
    ],
  },
  single({ id: 'gij-the-movie', title: 'G.I. Joe: The Movie', type: 'animated-film', wiki: 'G.I. Joe: The Movie', cont: 'gij-animated-1983', studio: 'hasbro', platform: 'home-video', unitLabel: 'Film', src: P.movie, date: '1987-08-25',
    relNote: 'Wikipedia infobox: released = {{film date|1987|8|25|home video|}}. It "had been released direct-to-video in 1987" (G.I. Joe article); the 2022 Fathom Events screenings are not the first release.',
    notes: 'Infobox studio list: Hasbro, Sunbow Productions, Marvel Productions, Toei Animation. Distributor Celebrity Home Entertainment. Follows the Sunbow series ("The animated series was canceled after the release of G.I. Joe: The Movie").',
    links: [{ to: 'gij-sunbow-series', kind: 'sequel', note: 'Feature film that followed the Sunbow series (G.I. Joe article)' }] }),
  {
    id: 'gij-dic-series', title: 'G.I. Joe: A Real American Hero (DiC, 1989-92)', type: 'animated-series', wiki: 'G.I. Joe: A Real American Hero (1989 TV series)', continuity: 'gij-animated-1983',
    studio: 'dic-enterprises', platform: 'first-run-syndication', chars: [],
    notes: 'Infobox: 44 episodes over 2 seasons, 1989-09-04 to 1992-01-20, first-run syndication, DIC Enterprises, Claster Television, Sunbow. Wikipedia: "The DiC series is a continuation of the Sunbow show", so it shares the Sunbow continuity. The opening five-part miniseries is "Operation: Dragonfire"; 5 + 19 + 20 = 44 episodes.',
    links: [{ to: 'gij-sunbow-series', kind: 'continues', note: 'Wikipedia: "The DiC series is a continuation of the Sunbow show"' }],
    units: [
      tvUnit('mini', 'Miniseries: Operation: Dragonfire (1989)', 5, '1989-09-04', '1989-09-08', P.tv89, P.eps, 'List of G.I. Joe: A Real American Hero episodes, DiC Miniseries'),
      { ...tvUnit('s1', 'Season 1 (1990-91)', 19, '1990-09-25', '1991-02-13', P.tv89, P.eps, 'List of G.I. Joe: A Real American Hero episodes, DiC Season 1'), season: 1 },
      { ...tvUnit('s2', 'Season 2 (1991-92)', 20, '1991-09-23', '1992-01-20', P.tv89, P.eps, 'List of G.I. Joe: A Real American Hero episodes, DiC Season 2'), season: 2 },
    ],
  },

  // ---- Other animated series, each its own continuity ----
  single({ id: 'gij-extreme', title: 'G.I. Joe Extreme', type: 'animated-series', wiki: 'G.I. Joe Extreme', cont: 'gij-extreme', studio: 'sunbow-productions', platform: 'first-run-syndication', unitLabel: 'Series (2 seasons)', src: P.extreme, date: '1995-09-24', end: '1997-02-21', episodes: 26,
    relNote: 'Wikipedia infobox: first_aired = {{start date|1995|9|24}}, last_aired = {{end date|1997|2|21}}, num_seasons = 2, num_episodes = 26.',
    notes: 'Infobox company: Sunbow Entertainment (season 1 with Graz Entertainment, season 2 with Gunther-Wahl Productions). One unit for both seasons: the per-season dates were not read.' }),
  single({ id: 'gij-sigma-6', title: 'G.I. Joe: Sigma 6', type: 'animated-series', wiki: 'G.I. Joe: Sigma 6', cont: 'gij-sigma-6', studio: '4kids-productions', platform: '4kids-tv', unitLabel: 'Series (2 seasons)', src: P.sigma, date: '2005-09-10', end: '2006-10-28', episodes: 26,
    relNote: 'Wikipedia infobox: first_aired = {{Start date|2005|9|10}}, last_aired = {{End date|2006|10|28}}, num_seasons = 2, num_episodes = 26.',
    notes: 'Infobox company: 4Kids Productions, Gonzo (animation); network 4Kids TV (Fox). It "did not finish airing its twenty-six episodes in the United States" (it completed on YTV in Canada in June 2007). One unit for both seasons: the per-season dates were not read.' }),
  single({ id: 'gij-resolute', title: 'G.I. Joe: Resolute', type: 'animated-series', wiki: 'G.I. Joe: Resolute', cont: 'gij-resolute', studio: 'titmouse', platform: 'adult-swim-video', unitLabel: 'Web series', src: P.resolute, date: '2009-04-17', end: '2009-04-25', episodes: 11,
    relNote: 'Wikipedia infobox: first_aired = {{Start date|2009|4|17}}, last_aired = {{End date|2009|4|25}}, num_episodes = 11 (4-5 minute webisodes on Adult Swim Video).',
    notes: 'Written by Warren Ellis. Wikipedia: "originally released as mini webisodes, with the full series later broadcast on Cartoon Network\'s Adult Swim". The later broadcast is not the first release.' }),
  single({ id: 'gij-renegades', title: 'G.I. Joe: Renegades', type: 'animated-series', wiki: 'G.I. Joe: Renegades', cont: 'gij-renegades', studio: 'darby-pop-productions', platform: 'the-hub', unitLabel: 'Series', src: P.renegades, date: '2010-11-26', end: '2011-07-23', episodes: 26,
    relNote: 'Wikipedia infobox: first_aired = {{Start date|2010|11|26}}, last_aired = {{End date|2011|7|23}}, num_seasons = 1, num_episodes = 26.',
    notes: 'Infobox company: Darby Pop Productions and Hasbro Studios (Allspark); network The Hub.' }),

  // ---- Films ----
  single({ id: 'gij-rise-of-cobra', title: 'G.I. Joe: The Rise of Cobra', type: 'film', wiki: 'G.I. Joe: The Rise of Cobra', cont: 'gij-live-action', studio: 'paramount-pictures', platform: 'theatrical', unitLabel: 'Film', src: P.cobra, date: '2009-08-07',
    relNote: 'Wikipedia infobox: released = {{Film date|2009|07|31|Andrews Air Force Base|2009|08|07|United States}}; text: it "premiered at the Andrews Air Force Base on July 31, 2009, and was released in the United States on August 7". The base premiere is not a public release, so the US release is used. Release dates in other countries were not checked and may be earlier.',
    notes: 'Infobox studios: Paramount Pictures, Spyglass Entertainment, Hasbro Studios, di Bonaventura Pictures, The Sommers Company.' }),
  single({ id: 'gij-retaliation', title: 'G.I. Joe: Retaliation', type: 'film', wiki: 'G.I. Joe: Retaliation', cont: 'gij-live-action', studio: 'paramount-pictures', platform: 'theatrical', unitLabel: 'Film', src: P.retaliation, date: '2013-03-27',
    relNote: 'Wikipedia infobox: released = {{Film date|2013|3|27|France|2013|3|28|United States}}: France first, United States on March 28, 2013.',
    notes: 'Sequel to The Rise of Cobra. Infobox production companies: Paramount Pictures, Metro-Goldwyn-Mayer Pictures, Skydance Productions, Hasbro Studios, di Bonaventura Pictures.',
    links: [{ to: 'gij-rise-of-cobra', kind: 'sequel', note: 'Sequel to the 2009 film (G.I. Joe article)' }] }),
  single({ id: 'gij-snake-eyes', title: 'Snake Eyes', type: 'film', wiki: 'Snake Eyes (2021 film)', cont: 'gij-snake-eyes', studio: 'paramount-pictures', platform: 'theatrical', unitLabel: 'Film', src: P.snake, date: '2021-07-23',
    relNote: 'Wikipedia infobox: released = {{Film date|2021|07|23}}; text: "released by Paramount Pictures in the United States on July 23, 2021".',
    notes: 'Reboot origin story of Snake Eyes (G.I. Joe article: "A reboot, Snake Eyes ... tells an origin story of the title character"). Infobox studios: Paramount Pictures, Metro-Goldwyn-Mayer Pictures, Skydance Media, Entertainment One Films, di Bonaventura Pictures.',
    links: [{ to: 'gij-rise-of-cobra', kind: 'reboot-of', note: 'Wikipedia calls it a reboot of the live-action films' }] }),

  // ---- Comics ----
  single({ id: 'gij-marvel-arah', title: 'G.I. Joe: A Real American Hero (Marvel, 1982-94)', type: 'comic', wiki: 'G.I. Joe: A Real American Hero (Marvel Comics)', cont: 'gij-comics-arah', studio: 'marvel-comics', platform: 'print-comic', unitLabel: 'Series (#1-155)', src: P.marvel, date: '1982-06', end: '1994-12', episodes: undefined,
    relNote: 'Wikipedia infobox: startmo = June, startyr = 1982, endmo = December, endyr = 1994, issues = 155. Only month precision is given.',
    notes: 'The 155-issue Marvel series, written almost entirely by Larry Hama. The 28-issue spin-off G.I. Joe: Special Missions was not dated in the sources read and is not included.' }),
  single({ id: 'gij-idw-arah', title: 'G.I. Joe: A Real American Hero (IDW revival, 2010-22)', type: 'comic', wiki: null, cont: 'gij-comics-arah', studio: 'idw-publishing', platform: 'print-comic', unitLabel: 'Series (#155 1/2 onward)', src: P.comics, date: '2010-05', end: null,
    relNote: 'Wikipedia (G.I. Joe (comic books)): the Marvel series "was revived as an ongoing series in May 2010 with a special #155 1/2 issue, released on Free Comic Book Day, and followed by #156 onward in July". End date not given; IDW lost the licence at the end of 2022 and Skybound resumed with #301.',
    notes: 'Wikipedia: it "directly picks up from the end of the Marvel Comics series and ignores the Devil\'s Due continuity completely". Larry Hama returned as writer.',
    links: [{ to: 'gij-marvel-arah', kind: 'continues', note: 'Picks up from the end of the Marvel series (Wikipedia)' }, { to: 'gij-ddp-arah', kind: 'ignores', note: 'Ignores the Devil\'s Due continuity (Wikipedia)' }] }),
  single({ id: 'gij-skybound-arah', title: 'G.I. Joe: A Real American Hero (Skybound, #301-)', type: 'comic', wiki: 'G.I. Joe: A Real American Hero (Skybound Entertainment)', cont: 'gij-comics-arah', studio: 'skybound-entertainment', platform: 'print-comic', unitLabel: 'Series (#301 onward)', src: P.comics, date: '2023-11-14', end: null,
    relNote: 'Wikipedia (G.I. Joe (comic books)), Skybound table: ARAH #301, premiere November 14, 2023, finale TBA. The series article\'s infobox says November 15, 2023; the comic-books table is used.',
    notes: 'Wikipedia: Skybound would "resume publishing A Real American Hero, with issue #301 in November 2023 picking up where the IDW revival had left off". It is not part of the Energon Universe continuity.',
    links: [{ to: 'gij-idw-arah', kind: 'continues', note: 'Picks up where the IDW revival left off (Wikipedia)' }] }),
  single({ id: 'gij-ddp-arah', title: "G.I. Joe: A Real American Hero (Devil's Due, 2001-05)", type: 'comic', wiki: "G.I. Joe: A Real American Hero (Devil's Due Publishing)", cont: 'gij-comics-ddp', studio: 'devils-due-publishing', platform: 'print-comic', unitLabel: 'Series (#1-43)', src: P.ddp, date: '2001-10', end: '2005-06',
    relNote: 'Wikipedia infobox: startmo = October, startyr = 2001, endmo = June, endyr = 2005, issues = 43. The comic-books article says the four-issue limited series appeared after Devil\'s Due acquired the rights in July 2001.',
    notes: 'Known as A Real American Hero (vol. 2) or Reinstated. Wikipedia: it "picked up seven years after the end of the Marvel Comics series". Hasbro\'s stance: "It can be viewed as a continuation of the 80\'s continuity, or as an alternate universe that was inspired by the 80\'s continuity." Kept as its own continuity with a link rather than merged (open question for the user).',
    links: [{ to: 'gij-marvel-arah', kind: 'continues', note: 'Picks up seven years after the end of the Marvel series; Hasbro: may be seen as a continuation or an alternate universe' }] }),
  single({ id: 'gij-americas-elite', title: "G.I. Joe: America's Elite", type: 'comic', wiki: "G.I. Joe: America's Elite", cont: 'gij-comics-ddp', studio: 'devils-due-publishing', platform: 'print-comic', unitLabel: 'Series', src: P.elite, date: '2005-06', end: '2007-06',
    relNote: "Wikipedia infobox: date = June 2005 - June 2007, issues = 37. Only month precision is given.",
    notes: 'Wikipedia (G.I. Joe (comic books)): it "picked up the story one year after the events of the last issue of G.I. Joe: A Real American Hero (vol. 2)".',
    links: [{ to: 'gij-ddp-arah', kind: 'continues', note: 'Picks up one year after the last issue of A Real American Hero (vol. 2)' }] }),
  single({ id: 'gij-idw-reboot', title: 'G.I. Joe (IDW, 2008-18)', type: 'comic', wiki: 'G.I. Joe (IDW Publishing)', cont: 'gij-comics-idw', studio: 'idw-publishing', platform: 'print-comic', unitLabel: 'Series (#0 onward)', src: P.idw, date: '2008-10', end: '2018-03',
    relNote: 'Wikipedia infobox: date = October 2008 - May 2015, August 2016 - March 2018, issues = 243 (36 IDW-wide crossovers). #0 appeared in October 2008 and the monthly series began in January 2009. The end date is the end of the second run.',
    notes: 'Wikipedia: IDW\'s series "is a complete reboot of the property, ignoring the continuity from the Marvel and Devil\'s Due incarnations".',
    links: [{ to: 'gij-marvel-arah', kind: 'reboot-of', note: 'Complete reboot ignoring the Marvel and Devil\'s Due continuity (Wikipedia)' }] }),
  single({ id: 'gij-idw-origins', title: 'G.I. Joe: Origins (IDW)', type: 'comic', wiki: null, cont: 'gij-comics-idw', studio: 'idw-publishing', platform: 'print-comic', unitLabel: 'Series (#1-23)', src: P.comics, date: '2009-02', end: '2011-01',
    relNote: 'Wikipedia (G.I. Joe (comic books), IDW section): "an ongoing series that started in February 2009, and ended with issue #23 in January 2011".',
    notes: 'Set "several years before the events of the main series" (the formation of the G.I. Joe team), per Wikipedia; placed by release date only.' }),
  single({ id: 'gij-energon-duke', title: 'G.I. Joe: Duke (Energon Universe)', type: 'comic', wiki: null, cont: 'gij-comics-energon', studio: 'skybound-entertainment', platform: 'print-comic', unitLabel: 'Series (#1 onward)', src: P.comics, date: '2023-12-27', end: null,
    relNote: 'Wikipedia (G.I. Joe (comic books)), Energon Universe table: Duke, issues 1-, premiere December 27, 2023, finale TBA.',
    notes: 'Written by Joshua Williamson. Part of the Skybound Energon Universe, a new shared universe with Transformers and Void Rivals (Wikipedia). The Transformers entries of that universe are filed under the transformers universe, not here.' }),
  single({ id: 'gij-energon-cobra-commander', title: 'G.I. Joe: Cobra Commander (Energon Universe)', type: 'comic', wiki: null, cont: 'gij-comics-energon', studio: 'skybound-entertainment', platform: 'print-comic', unitLabel: 'Series (#1 onward)', src: P.comics, date: '2024-01-17', end: null,
    relNote: 'Wikipedia (G.I. Joe (comic books)), Energon Universe table: Cobra Commander, premiere January 17, 2024, finale TBA.',
    notes: 'Part of the Skybound Energon Universe.' }),
];

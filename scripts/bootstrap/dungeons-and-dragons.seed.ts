// Dungeons & Dragons seed, hand-written 2026-12-03 from Wikipedia revisions cited in each unit (see research-dungeons-and-dragons.json).
import type { SeedIU, SeedTitle } from './seed-kit.ts';
import { R, UNRELEASED, Y, single } from './seed-kit.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const DND = W('Dungeons_&_Dragons', 1389065068), TV83 = W('Dungeons_&_Dragons_(TV_series)', 1387206324), F00 = W('Dungeons_&_Dragons_(2000_film)', 1384295901);
const WRATH = W('Dungeons_&_Dragons:_Wrath_of_the_Dragon_God', 1384539297), VILE = W('Dungeons_&_Dragons_3:_The_Book_of_Vile_Darkness', 1370994046), HAT = W('Dungeons_&_Dragons:_Honor_Among_Thieves', 1387149998);
const BG1 = W("Baldur's_Gate_(video_game)", 1388610857), BG2 = W("Baldur's_Gate_II:_Shadows_of_Amn", 1389191192), BG3 = W("Baldur's_Gate_3", 1388317968);
const DA1 = W("Baldur's_Gate:_Dark_Alliance", 1386411342), DA2 = W("Baldur's_Gate:_Dark_Alliance_II", 1382851186), DA21 = W('Dungeons_&_Dragons:_Dark_Alliance', 1384323161);
const NWN = W('Neverwinter_Nights_(2002_video_game)', 1389191553), NWN2 = W('Neverwinter_Nights_2', 1388075894), IWD = W('Icewind_Dale', 1382871762), IWD2 = W('Icewind_Dale_II', 1379615975);
const PST = W('Planescape:_Torment', 1384342232), POR = W('Pool_of_Radiance', 1386387742), TOEE = W('The_Temple_of_Elemental_Evil_(video_game)', 1386325097);
const DRIZZT = W('The_Legend_of_Drizzt', 1384446103), CHR = W('Dragonlance_Chronicles', 1380131457), LEG = W('Dragonlance_Legends', 1346903694), DL = W('Dragonlance', 1379356809), DLF = W('Dragonlance:_Dragons_of_Autumn_Twilight', 1372705581);
const FR = W('Forgotten_Realms', 1386058714);
const UNDATED = (src: string[], extra = ''): SeedIU => R('Undated', `No in-universe year is given in the cited sources, so year is null and precision is relative.${extra ? ' ' + extra : ''}`, src);
const rel = (date: string | null, end: string | null, src: string, note: string) => ({ date, end, src, note });
const game = (o: { id: string; title: string; wiki: string; cont: string; studio: string; platform: string; src: string; date: string; note: string; relNote: string; iu?: SeedIU; links?: { to: string; kind: string; note?: string }[] }): SeedTitle => single({
  id: o.id, title: o.title, type: 'video-game', wiki: o.wiki, continuity: o.cont, studio: o.studio, platform: o.platform, chars: [], notes: o.note,
  unitLabel: 'Game', iu: o.iu ?? UNDATED([o.src]), rel: rel(o.date, null, o.src, o.relNote), links: o.links,
});

export const SEED: SeedTitle[] = [
  // ================= Forgotten Realms (release order) =================
  game({ id: 'dnd-pool-of-radiance', title: 'Pool of Radiance', wiki: 'Pool of Radiance', cont: 'dnd-forgotten-realms', studio: 'strategic-simulations', platform: 'multiple-game-platforms', src: POR, date: '1988-06',
    note: 'First of the SSI Gold Box series of Advanced Dungeons & Dragons computer role-playing games; Wikipedia: it "takes place in the Forgotten Realms fantasy setting". Commodore 64/128 and MS-DOS June 1988, Mac 1989, Amiga 1990, NES April 1992.',
    relNote: 'Wikipedia infobox: released = June 1988: C64/128, MS-DOS; 1989: Mac; 1990: Amiga; April 1992: NES' }),
  single({
    id: 'dnd-legend-of-drizzt', title: 'The Legend of Drizzt', type: 'novel', wiki: 'The Legend of Drizzt', continuity: 'dnd-forgotten-realms',
    studio: 'r-a-salvatore', platform: 'print-paperback', chars: [],
    notes: 'R. A. Salvatore\'s Forgotten Realms novel series about the drow Drizzt Do\'Urden; "began in 1988" (the series continues; the article\'s main-title list runs to at least book 36). Series-level entry; the individual trilogies are not listed.',
    unitLabel: 'Series (from 1988)', iu: UNDATED([DRIZZT], 'The novels are numbered in the order of events in Drizzt\'s life, but the article gives no years.'),
    rel: rel('1988', null, DRIZZT, 'Wikipedia The Legend of Drizzt: "a series of fantasy novels by R. A. Salvatore that began in 1988"'),
  }),
  game({ id: 'dnd-baldurs-gate', title: "Baldur's Gate", wiki: "Baldur's Gate (video game)", cont: 'dnd-forgotten-realms', studio: 'bioware', platform: 'windows', src: BG1, date: '1998-12-21',
    note: 'BioWare role-playing game published by Interplay. The infobox gives North America 1998-12-21; a footnote says some later online sources point to 1998-11-30, which is not used.',
    relNote: 'Wikipedia infobox: released = Microsoft Windows NA December 21, 1998 (a footnote mentions a November 30, 1998 date reported by later sources)',
    iu: Y(1368, '1368 DR', 'stated', 'Wikipedia: "Baldur\'s Gate takes place in the world of Ed Greenwood\'s Forgotten Realms setting, during the year 1368 DR".', [BG1]) }),
  game({ id: 'dnd-icewind-dale', title: 'Icewind Dale', wiki: 'Icewind Dale', cont: 'dnd-forgotten-realms', studio: 'black-isle-studios', platform: 'windows', src: IWD, date: '2000-06-29',
    note: 'Black Isle Studios role-playing game; "takes place in the Dungeons & Dragons Forgotten Realms campaign setting and the region of Icewind Dale". Windows 2000-06-29, Mac 2002-03-26.',
    relNote: 'Wikipedia infobox: released = Microsoft Windows NA June 29, 2000; AU July 7, 2000; EU July 21, 2000' }),
  game({ id: 'dnd-baldurs-gate-2', title: "Baldur's Gate II: Shadows of Amn", wiki: "Baldur's Gate II: Shadows of Amn", cont: 'dnd-forgotten-realms', studio: 'bioware', platform: 'windows', src: BG2, date: '2000-09-21',
    note: "BioWare role-playing game published by Black Isle Studios/Interplay; sequel to Baldur's Gate. Windows NA 2000-09-21, PAL 2000-09-29, Mac OS 2001-10-15.",
    relNote: 'Wikipedia infobox: released = Windows NA September 21, 2000; PAL September 29, 2000',
    iu: Y(1369, '1369 DR', 'stated', "Wikipedia: \"Baldur's Gate II is set in the year 1369 DR (Dale Reckoning)\".", [BG2]),
    links: [{ to: 'dnd-baldurs-gate', kind: 'sequel', note: "Opens shortly after the events of Baldur's Gate (Wikipedia)" }] }),
  game({ id: 'dnd-baldurs-gate-dark-alliance', title: "Baldur's Gate: Dark Alliance", wiki: "Baldur's Gate: Dark Alliance", cont: 'dnd-forgotten-realms', studio: 'snowblind-studios', platform: 'playstation-2', src: DA1, date: '2001-12-04',
    note: "Action role-playing game for consoles by Snowblind Studios with Black Isle Studios, published by Interplay; a Forgotten Realms game in the Baldur's Gate series name. PlayStation 2 first (2001-12-04); Xbox, GameCube, Game Boy Advance and later re-releases followed.",
    relNote: 'Wikipedia infobox: released = collapsible list title December 4, 2001; PlayStation 2 listed first' }),
  game({ id: 'dnd-neverwinter-nights', title: 'Neverwinter Nights', wiki: 'Neverwinter Nights (2002 video game)', cont: 'dnd-forgotten-realms', studio: 'bioware', platform: 'windows', src: NWN, date: '2002-06-18',
    note: 'BioWare role-playing game published by Infogrames (Atari brand), set in the Forgotten Realms with 3rd-edition rules. Windows NA 2002-06-18, EU 2002-06-28, AU 2002-07-03. Not the 1991 online game of the same name.',
    relNote: 'Wikipedia infobox: released = Windows NA June 18, 2002; EU June 28, 2002; AU July 3, 2002' }),
  game({ id: 'dnd-icewind-dale-2', title: 'Icewind Dale II', wiki: 'Icewind Dale II', cont: 'dnd-forgotten-realms', studio: 'black-isle-studios', platform: 'windows', src: IWD2, date: '2002-08-27',
    note: 'Black Isle Studios role-playing game; like its predecessor "set in the Forgotten Realms setting".', relNote: 'Wikipedia infobox: released = NA August 27, 2002; UK August 30, 2002',
    links: [{ to: 'dnd-icewind-dale', kind: 'sequel', note: 'Sequel to Icewind Dale' }] }),
  game({ id: 'dnd-baldurs-gate-dark-alliance-2', title: "Baldur's Gate: Dark Alliance II", wiki: "Baldur's Gate: Dark Alliance II", cont: 'dnd-forgotten-realms', studio: 'black-isle-studios', platform: 'multiple-game-platforms', src: DA2, date: '2004-01-20',
    note: 'Action role-playing game by Black Isle Studios (Interplay) for PlayStation 2 and Xbox; sequel to Dark Alliance.', relNote: 'Wikipedia infobox: released = PlayStation 2 and Xbox NA January 20, 2004',
    links: [{ to: 'dnd-baldurs-gate-dark-alliance', kind: 'sequel', note: 'Sequel to Dark Alliance' }] }),
  game({ id: 'dnd-neverwinter-nights-2', title: 'Neverwinter Nights 2', wiki: 'Neverwinter Nights 2', cont: 'dnd-forgotten-realms', studio: 'obsidian-entertainment', platform: 'windows', src: NWN2, date: '2006-10-31',
    note: 'Obsidian Entertainment role-playing game published by Atari; "set in the Forgotten Realms campaign setting". Windows NA 2006-10-31, EU 2006-11-03, AU 2006-11-16.',
    relNote: 'Wikipedia infobox: released = Microsoft Windows NA October 31, 2006; EU November 3, 2006; AU November 16, 2006',
    links: [{ to: 'dnd-neverwinter-nights', kind: 'sequel', note: 'Sequel to Neverwinter Nights' }] }),
  game({ id: 'dnd-dark-alliance-2021', title: 'Dungeons & Dragons: Dark Alliance', wiki: 'Dungeons & Dragons: Dark Alliance', cont: 'dnd-forgotten-realms', studio: 'tuque-games', platform: 'multiple-game-platforms', src: DA21, date: '2021-06-22',
    note: 'Action role-playing game by Tuque Games published by Wizards of the Coast, set in the Forgotten Realms. Not the 2001 Baldur\'s Gate: Dark Alliance.', relNote: 'Wikipedia infobox: released = 22 June 2021' }),
  single({
    id: 'dnd-honor-among-thieves', title: 'Dungeons & Dragons: Honor Among Thieves', type: 'film', wiki: 'Dungeons & Dragons: Honor Among Thieves', continuity: 'dnd-forgotten-realms',
    studio: 'paramount-pictures', platform: 'theatrical', chars: [], extra_sources: [DND],
    notes: 'Fantasy heist film directed by Jonathan Goldstein and John Francis Daley; set in the Forgotten Realms and, per Wikipedia, with "no connections to the previous Dungeons & Dragons films". World premiere at SXSW 2023-03-10 (festival, not counted); Australia 2023-03-30, North America 2023-03-31.',
    unitLabel: 'Film', iu: UNDATED([HAT, FR]), rel: rel('2023-03-30', null, HAT, 'Wikipedia infobox: released = Film date 2023-03-10 SXSW; 2023-03-30 Australia; 2023-03-31 North America (the festival date is not counted)'),
    links: [{ to: 'dnd-cartoon-1983-series', kind: 'cameo', note: 'The main characters of the 1983 cartoon make live-action cameos during the High Sun Games (Wikipedia)' }],
  }),
  game({ id: 'dnd-baldurs-gate-3', title: "Baldur's Gate 3", wiki: "Baldur's Gate 3", cont: 'dnd-forgotten-realms', studio: 'larian-studios', platform: 'multiple-game-platforms', src: BG3, date: '2023-08-03',
    note: 'Larian Studios role-playing game. Full release on Windows 2023-08-03, PS5 2023-09-06, macOS 2023-09-22, Xbox Series X/S 2023-12-07. An unfinished first act was in early access from October 2020 (not used as the release date).',
    relNote: 'Wikipedia infobox: released = Windows 3 August 2023; PlayStation 5 6 September 2023; macOS 22 September 2023; Xbox Series X/S 7 December 2023',
    links: [{ to: 'dnd-baldurs-gate-2', kind: 'sequel', note: "Third main game in the Baldur's Gate series" }] }),
  single({
    id: 'dnd-honor-among-thieves-tv-spinoff', title: 'Honor Among Thieves spin-off series (in development)', type: 'series', wiki: null, continuity: 'dnd-forgotten-realms',
    studio: 'hasbro', platform: 'platform-not-stated', chars: [], tier: 'adjacent', extra_sources: [DND],
    notes: 'Wikipedia: in February 2022 a spin-off television series was announced to be in development, the "flagship" live-action series of Hasbro/eOne\'s TV projects; Drew Crevello was set as executive producer and showrunner and Rawson Marshall Thurber to write and direct the pilot. Later reports say it will be overseen by Hasbro Entertainment and "undergo a creative update before being taken out to other potential buyers". No release date or platform is given.',
    unitLabel: 'Series (in development)', iu: UNRELEASED('Announced February 2022 (Wikipedia, Honor Among Thieves); not yet released, so it has no story position.', [HAT]),
    rel: rel(null, null, HAT, 'Wikipedia Honor Among Thieves, "Spin-off television series": announced February 2022, in development; no date'),
    links: [{ to: 'dnd-honor-among-thieves', kind: 'spinoff', note: 'Spin-off of the 2023 film' }],
  }),

  // ================= Dragonlance (novels) =================
  single({
    id: 'dnd-dragonlance-chronicles', title: 'Dragonlance Chronicles', type: 'novel', wiki: 'Dragonlance Chronicles', continuity: 'dnd-dragonlance',
    studio: 'tsr', platform: 'print-paperback', chars: [], extra_sources: [DL],
    notes: 'Margaret Weis and Tracy Hickman\'s trilogy about the War of the Lance, based on D&D game modules: Dragons of Autumn Twilight (November 1984), Dragons of Winter Night (July 1985), Dragons of Spring Dawning (September 1985).',
    unitLabel: 'Trilogy (1984–1985)', iu: UNDATED([CHR]),
    rel: rel('1984-11', '1985-09', CHR, 'Wikipedia Dragonlance Chronicles: Dragons of Autumn Twilight (November 1984), Dragons of Winter Night (July 1985), Dragons of Spring Dawning (September 1985)'),
  }),
  single({
    id: 'dnd-dragonlance-legends', title: 'Dragonlance Legends', type: 'novel', wiki: 'Dragonlance Legends', continuity: 'dnd-dragonlance',
    studio: 'tsr', platform: 'print-paperback', chars: [], extra_sources: [DL],
    notes: 'Margaret Weis and Tracy Hickman\'s trilogy; Wikipedia: "the sequel to the Dragonlance Chronicles", focused on Raistlin and Caramon. The infobox gives the year 1986 for the series; month dates are not given in the cited text.',
    unitLabel: 'Trilogy (from 1986)', iu: UNDATED([LEG, DL], 'It is a sequel to the Chronicles (a relation); the Dragonlance article says Legends covers "the Blue Lady\'s War" and earlier adventures of Raistlin and Caramon, with no years.'),
    rel: rel('1986', null, LEG, 'Wikipedia Dragonlance Legends infobox: pub_date = 1986 (year only)'),
    links: [{ to: 'dnd-dragonlance-chronicles', kind: 'sequel', note: 'Sequel to the Dragonlance Chronicles' }],
  }),
  single({
    id: 'dnd-dragonlance-dragons-of-autumn-twilight-film', title: 'Dragonlance: Dragons of Autumn Twilight', type: 'animated-film', wiki: 'Dragonlance: Dragons of Autumn Twilight', continuity: 'dnd-dragonlance-film',
    studio: 'toonz-animation', platform: 'direct-to-video', chars: [],
    notes: 'Animated film directed by Will Meugniot, voiced by Kiefer Sutherland, Lucy Lawless, Michael Rosenbaum and Michelle Trachtenberg; animated by Toonz Animation, distributed by Paramount Home Entertainment. Adapts the first Chronicles novel.',
    unitLabel: 'Film', iu: UNDATED([DLF]), rel: rel('2008-01-15', null, DLF, 'Wikipedia infobox: released = Film date 2008-01-15'),
    links: [{ to: 'dnd-dragonlance-chronicles', kind: 'adapts', note: 'Adapts Dragons of Autumn Twilight, the first Chronicles novel' }],
  }),

  // ================= Greyhawk / Planescape =================
  game({ id: 'dnd-temple-of-elemental-evil', title: 'The Temple of Elemental Evil', wiki: 'The Temple of Elemental Evil (video game)', cont: 'dnd-greyhawk', studio: 'troika-games', platform: 'windows', src: TOEE, date: '2003-09-16',
    note: 'Troika Games role-playing game published by Atari, based on the Greyhawk adventure module of the same name (listed in the Greyhawk series in the infobox).', relNote: 'Wikipedia infobox: released = NA September 16, 2003' }),
  game({ id: 'dnd-planescape-torment', title: 'Planescape: Torment', wiki: 'Planescape: Torment', cont: 'dnd-planescape', studio: 'black-isle-studios', platform: 'windows', src: PST, date: '1999-12-10',
    note: 'Black Isle Studios role-playing game published by Interplay; "takes place in locations from the multiverse of Planescape". The protagonist is the Nameless One. Windows NA 1999-12-10, UK 2000-01-07; the Enhanced Edition came later.', relNote: 'Wikipedia infobox: released = Windows NA December 10, 1999; UK January 7, 2000' }),

  // ================= 1983 cartoon =================
  {
    id: 'dnd-cartoon-1983-series', title: 'Dungeons & Dragons', type: 'animated-series', wiki: 'Dungeons & Dragons (TV series)', continuity: 'dnd-cartoon-1983',
    studio: 'marvel-productions', platform: 'cbs', chars: [],
    notes: 'CBS Saturday-morning animated series by Marvel Productions and D&D Entertainment (TSR): 27 episodes in three seasons. The planned final episode, "Requiem", was never produced because of the cancellation (Wikipedia).',
    units: [
      { key: 's1', label: 'Season 1 (1983)', season: 1, episodes: 13, iu: UNDATED([TV83]), rel: rel('1983-09-17', '1983-12-10', TV83, 'Wikipedia episode table, Season 1: first Start date 1983-09-17, last 1983-12-10 (13 episodes)') },
      { key: 's2', label: 'Season 2 (1984)', season: 2, episodes: 8, iu: UNDATED([TV83]), rel: rel('1984-09-08', '1984-10-27', TV83, 'Wikipedia episode table, Season 2: first Start date 1984-09-08, last 1984-10-27 (8 episodes)') },
      { key: 's3', label: 'Season 3 (1985)', season: 3, episodes: 6, iu: UNDATED([TV83]), rel: rel('1985-09-14', '1985-12-07', TV83, 'Wikipedia episode table, Season 3: first Start date 1985-09-14, last 1985-12-07 (6 episodes)') },
    ],
  },

  // ================= 2000-2012 film series =================
  single({
    id: 'dnd-film-2000', title: 'Dungeons & Dragons', type: 'film', wiki: 'Dungeons & Dragons (2000 film)', continuity: 'dnd-films-2000-2012',
    studio: 'new-line-cinema', platform: 'theatrical', chars: [],
    notes: "Fantasy-adventure film directed by Courtney Solomon (feature debut), starring Justin Whalin, Marlon Wayans and Thora Birch; New Line Cinema bought the US distribution rights in August 2000. The infobox gives a single date with no country.",
    unitLabel: 'Film', iu: UNDATED([F00]), rel: rel('2000-12-08', null, F00, 'Wikipedia infobox: released = Film date 2000-12-08 (no country given)'),
  }),
  single({
    id: 'dnd-wrath-of-the-dragon-god', title: 'Dungeons & Dragons: Wrath of the Dragon God', type: 'film', wiki: 'Dungeons & Dragons: Wrath of the Dragon God', continuity: 'dnd-films-2000-2012',
    studio: 'studio-not-stated', platform: 'syfy', chars: [],
    notes: 'Gerry Lively\'s 2005 film, "a stand-alone sequel" to the 2000 film; also released as The Elemental Might in some markets. The infobox gives 2005-10-08, but the article text says it premiered on the Sci-Fi Channel on October 10, 2005 and was also released in theaters in Europe and other regions; the infobox date is used. DVD 2006-02-07.',
    unitLabel: 'Film', iu: UNDATED([WRATH]), rel: rel('2005-10-08', null, WRATH, 'Wikipedia infobox: released = Start date 2005-10-08 (the prose says the Sci-Fi Channel premiere was October 10, 2005)'),
    links: [{ to: 'dnd-film-2000', kind: 'sequel', note: 'Stand-alone sequel to the 2000 film (Wikipedia)' }],
  }),
  single({
    id: 'dnd-book-of-vile-darkness', title: 'Dungeons & Dragons 3: The Book of Vile Darkness', type: 'film', wiki: 'Dungeons & Dragons 3: The Book of Vile Darkness', continuity: 'dnd-films-2000-2012',
    studio: 'studio-not-stated', platform: 'direct-to-video', chars: [],
    notes: 'Gerry Lively\'s direct-to-video film, "the third installment" in the film series, shot in Bulgaria in 2011. Released direct-to-DVD in the UK on 2012-08-09 (its own article; the Wrath article says August 29, so the two conflict), then on Syfy in the US on 2012-11-24.',
    unitLabel: 'Film', iu: UNDATED([VILE]), rel: rel('2012-08-09', null, VILE, 'Wikipedia infobox: released = Film date 2012-08-09 (UK direct-to-DVD); the lead says the same'),
    links: [{ to: 'dnd-wrath-of-the-dragon-god', kind: 'sequel', note: 'Third installment of the film series (Wikipedia)' }],
  }),
];

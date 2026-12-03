// Warhammer 40,000 seed, hand-written 2026-12-03 from Wikipedia revisions cited in each unit (see research-warhammer-40k.json).
import type { SeedIU, SeedTitle } from './seed-kit.ts';
import { R, UNRELEASED, single } from './seed-kit.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const WH = W('Warhammer_40,000', 1389370054), ULT = W('Ultramarines:_A_Warhammer_40,000_Movie', 1385194457), HAB = W('Hammer_and_Bolter', 1389144621), SL = W('Secret_Level', 1387497147);
const DOW = W('Warhammer_40,000:_Dawn_of_War', 1384511088), DOW2 = W('Warhammer_40,000:_Dawn_of_War_II', 1376854562), DOW3 = W('Warhammer_40,000:_Dawn_of_War_III', 1384355597);
const SM = W('Warhammer_40,000:_Space_Marine', 1378381927), SM2 = W('Warhammer_40,000:_Space_Marine_2', 1378453632), DT = W('Warhammer_40,000:_Darktide', 1385811916);
const RT = W('Warhammer_40,000:_Rogue_Trader_(video_game)', 1381469044), MECH = W('Warhammer_40,000:_Mechanicus', 1355259357), BOLT = W('Warhammer_40,000:_Boltgun', 1388276466);
const FW = W('Warhammer_40,000:_Fire_Warrior', 1376918456), CG = W('Warhammer_40,000:_Chaos_Gate_–_Daemonhunters', 1360265588), IM = W('Warhammer_40,000:_Inquisitor_–_Martyr', 1371517951);
const GL = W('Warhammer_40,000:_Gladius_–_Relics_of_War', 1340692710), BS = W('Warhammer_40,000:_Battlesector', 1340645235);
const HH = W('The_Horus_Heresy', 1365721398), GG = W("Gaunt's_Ghosts", 1384954254), EIS = W('Eisenhorn', 1380151346);
const UNDATED = (src: string[], extra = ''): SeedIU => R('Undated', `No in-universe year is given in the cited sources, so year is null and precision is relative.${extra ? ' ' + extra : ''}`, src);
const rel = (date: string | null, end: string | null, src: string, note: string) => ({ date, end, src, note });
const game = (o: { id: string; title: string; wiki: string; studio: string; platform: string; src: string; date: string; note: string; relNote: string; links?: { to: string; kind: string; note?: string }[] }): SeedTitle => single({
  id: o.id, title: o.title, type: 'video-game', wiki: o.wiki, continuity: 'wh40k-games', studio: o.studio, platform: o.platform, chars: [], notes: o.note,
  unitLabel: 'Game', iu: UNDATED([o.src]), rel: rel(o.date, null, o.src, o.relNote), links: o.links,
});

export const SEED: SeedTitle[] = [
  // ---- Video games (release order) ----
  game({ id: 'wh40k-fire-warrior', title: 'Warhammer 40,000: Fire Warrior', wiki: 'Warhammer 40,000: Fire Warrior', studio: 'kuju-entertainment', platform: 'multiple-game-platforms', src: FW, date: '2003-09-24',
    note: "First-person shooter from the T'au point of view, developed by Kuju Entertainment and published by THQ for PlayStation 2 and Windows. Germany 2003-09-24, Europe 2003-09-26, US 2003-11-17; the first date is used.",
    relNote: 'Wikipedia infobox: released = GER September 24, 2003; EU September 26, 2003; US November 17, 2003' }),
  game({ id: 'wh40k-dawn-of-war', title: 'Warhammer 40,000: Dawn of War', wiki: 'Warhammer 40,000: Dawn of War', studio: 'relic-entertainment', platform: 'windows', src: DOW, date: '2004-09-20',
    note: 'Real-time strategy game by Relic Entertainment, published by THQ. The expansions (Winter Assault, Dark Crusade, Soulstorm) are not separate titles here.',
    relNote: 'Wikipedia infobox: released = Original release NA September 20, 2004; PAL September 24, 2004' }),
  game({ id: 'wh40k-dawn-of-war-2', title: 'Warhammer 40,000: Dawn of War II', wiki: 'Warhammer 40,000: Dawn of War II', studio: 'relic-entertainment', platform: 'windows', src: DOW2, date: '2009-02-19',
    note: 'Real-time tactics and role-playing hybrid by Relic Entertainment; sequel to Dawn of War.', relNote: 'Wikipedia infobox: released = Windows NA February 19, 2009',
    links: [{ to: 'wh40k-dawn-of-war', kind: 'sequel', note: 'Sequel to Dawn of War' }] }),
  game({ id: 'wh40k-space-marine', title: 'Warhammer 40,000: Space Marine', wiki: 'Warhammer 40,000: Space Marine', studio: 'relic-entertainment', platform: 'multiple-game-platforms', src: SM, date: '2011-09-06',
    note: 'Third-person shooter and hack-and-slash by Relic Entertainment, published by THQ; Ultramarines Captain Titus. North America 2011-09-06, Australia 2011-09-08, Europe 2011-09-09. A remaster (Master Crafted Edition) followed on 2025-06-10 and is not a separate title.',
    relNote: 'Wikipedia infobox: released = Original release NA September 6, 2011; AU September 8, 2011; EU September 9, 2011' }),
  game({ id: 'wh40k-dawn-of-war-3', title: 'Warhammer 40,000: Dawn of War III', wiki: 'Warhammer 40,000: Dawn of War III', studio: 'relic-entertainment', platform: 'windows', src: DOW3, date: '2017-04-27',
    note: 'Real-time strategy with MOBA influences by Relic Entertainment, published by Sega. Windows 2017-04-27, macOS and Linux 2017-06-08.', relNote: 'Wikipedia infobox: released = Windows April 27, 2017; macOS, Linux June 8, 2017',
    links: [{ to: 'wh40k-dawn-of-war-2', kind: 'sequel', note: 'Third game of the Dawn of War series' }] }),
  game({ id: 'wh40k-inquisitor-martyr', title: 'Warhammer 40,000: Inquisitor – Martyr', wiki: 'Warhammer 40,000: Inquisitor – Martyr', studio: 'neocore-games', platform: 'windows', src: IM, date: '2018-06-05',
    note: 'Action role-playing game by NeocoreGames. Windows 2018-06-05, PS4 and Xbox One 2018-08-23, PS5 and Xbox Series X/S 2022-10-27.', relNote: 'Wikipedia infobox: released = Microsoft Windows June 5, 2018' }),
  game({ id: 'wh40k-gladius', title: 'Warhammer 40,000: Gladius – Relics of War', wiki: 'Warhammer 40,000: Gladius – Relics of War', studio: 'proxy-studios', platform: 'windows', src: GL, date: '2018-07-12',
    note: 'Turn-based 4X strategy game by Proxy Studios, published by Slitherine Software.', relNote: 'Wikipedia infobox: released = July 12, 2018' }),
  game({ id: 'wh40k-mechanicus', title: 'Warhammer 40,000: Mechanicus', wiki: 'Warhammer 40,000: Mechanicus', studio: 'bulwark-studios', platform: 'windows', src: MECH, date: '2018-11-15',
    note: 'Turn-based tactics game by Bulwark Studios, published by Kasedo Games. PC 2018-11-15; PS4, Switch and Xbox One 2020-07-17.', relNote: 'Wikipedia infobox: released = November 15, 2018 (PC); July 17, 2020 (PS4, Switch, Xbox One)' }),
  game({ id: 'wh40k-battlesector', title: 'Warhammer 40,000: Battlesector', wiki: 'Warhammer 40,000: Battlesector', studio: 'black-lab-games', platform: 'windows', src: BS, date: '2021-07-22',
    note: 'Turn-based tactics game by Black Lab Games, published by Slitherine Software. Windows 2021-07-22, consoles 2021-12-02.', relNote: 'Wikipedia infobox: released = July 22, 2021 (Windows); December 2, 2021 (consoles)' }),
  game({ id: 'wh40k-chaos-gate-daemonhunters', title: 'Warhammer 40,000: Chaos Gate – Daemonhunters', wiki: 'Warhammer 40,000: Chaos Gate – Daemonhunters', studio: 'complex-games', platform: 'windows', src: CG, date: '2022-05-05',
    note: 'Turn-based tactics game by Complex Games with the Grey Knights; Wikipedia calls it "a sequel to the 1998 game Warhammer 40,000: Chaos Gate", which is not in the dataset. Windows 2022-05-05, consoles 2024-02-20.', relNote: 'Wikipedia infobox: released = Windows 5 May 2022; consoles 20 February 2024' }),
  game({ id: 'wh40k-darktide', title: 'Warhammer 40,000: Darktide', wiki: 'Warhammer 40,000: Darktide', studio: 'fatshark', platform: 'windows', src: DT, date: '2022-11-30',
    note: 'Cooperative action game by Fatshark (writer Dan Abnett among others). Windows 2022-11-30, Xbox Series X/S 2023-10-04, PS5 2024-12-03.', relNote: 'Wikipedia infobox: released = Microsoft Windows 30 November 2022; Xbox Series X/S 4 October 2023; PlayStation 5 3 December 2024' }),
  game({ id: 'wh40k-boltgun', title: 'Warhammer 40,000: Boltgun', wiki: 'Warhammer 40,000: Boltgun', studio: 'auroch-digital', platform: 'multiple-game-platforms', src: BOLT, date: '2023-05-23',
    note: 'Retro-style first-person shooter by Auroch Digital, published by Focus Entertainment. Released 2023-05-23; a Nintendo Switch 2 version is listed for 2026-10-14 (a future date in the cited revision).', relNote: 'Wikipedia infobox: released = 23 May 2023; Nintendo Switch 2 14 October 2026' }),
  game({ id: 'wh40k-rogue-trader', title: 'Warhammer 40,000: Rogue Trader', wiki: 'Warhammer 40,000: Rogue Trader (video game)', studio: 'owlcat-games', platform: 'multiple-game-platforms', src: RT, date: '2023-12-07',
    note: 'Computer role-playing game by Owlcat Games. Windows, macOS, PS5 and Xbox Series X/S 2023-12-07; Switch 2 2025-12-11. Not the 1987 tabletop edition of the same name.', relNote: 'Wikipedia infobox: released = Win, macOS, PS5, XSX/S December 7, 2023; Switch 2 December 11, 2025' }),
  game({ id: 'wh40k-space-marine-2', title: 'Warhammer 40,000: Space Marine 2', wiki: 'Warhammer 40,000: Space Marine 2', studio: 'saber-interactive', platform: 'multiple-game-platforms', src: SM2, date: '2024-09-09',
    note: 'Third-person shooter by Saber Interactive (Saber St. Petersburg), published by Focus Entertainment; sequel to Space Marine.', relNote: 'Wikipedia infobox: released = 9 September 2024',
    links: [{ to: 'wh40k-space-marine', kind: 'sequel', note: 'Sequel to Space Marine (Wikipedia: "A sequel ... was released in 2024")' }] }),
  single({
    id: 'wh40k-secret-level-episode', title: 'Secret Level: Warhammer 40,000 – And They Shall Know No Fear', type: 'special', wiki: 'Secret Level', continuity: 'wh40k-games',
    studio: 'amazon-mgm-studios', platform: 'prime-video', chars: [], extra_sources: [WH],
    notes: 'Episode of the Amazon Prime Video video-game anthology Secret Level (creator Tim Miller); the first-season episodes carry the release date 2024-12-10. The Warhammer 40,000 article says it "takes place after the events of Space Marine 2" and follows Ultramarines lieutenant Demetrian Titus.',
    unitLabel: 'Episode', iu: UNDATED([WH, SL], 'It takes place after Space Marine 2 per the Warhammer 40,000 article, a relation rather than a date.'),
    rel: rel('2024-12-10', null, SL, 'Wikipedia Secret Level infobox: first_aired = 2024-12-10; the Warhammer 40,000 episode row: OriginalAirDate = 2024-12-10'),
    links: [{ to: 'wh40k-space-marine-2', kind: 'sequel', note: 'Takes place after the events of Space Marine 2 (Wikipedia, Warhammer 40,000)' }],
  }),
  single({
    id: 'wh40k-animated-series-announced', title: 'Warhammer 40,000 animated series (Amazon, announced)', type: 'animated-series', wiki: null, continuity: 'wh40k-games',
    studio: 'blur-studio', platform: 'platform-not-stated', chars: [], tier: 'adjacent', extra_sources: [WH],
    notes: 'Announced in August 2026 as in development at Amazon: an animated series based on the Secret Level episode, created by Dave Wilson and John Orloff, Wilson directing, Henry Cavill executive producing, Blur Studio animating. No release date or platform is given in the source.',
    unitLabel: 'Series (in development)', iu: UNRELEASED('Announced in August 2026 (Warhammer 40,000 article, citing Variety); not yet released, so it has no story position.', [WH]),
    rel: rel(null, null, WH, 'Wikipedia Warhammer 40,000: "In August 2026, it was announced that an animated series based on the Secret Level episode was in development"; no date given'),
    links: [{ to: 'wh40k-secret-level-episode', kind: 'spinoff', note: 'Series based on the Secret Level episode' }],
  }),

  // ---- Black Library (Horus Heresy first, then release order) ----
  single({
    id: 'wh40k-horus-heresy', title: 'The Horus Heresy', type: 'novel', wiki: 'The Horus Heresy', continuity: 'wh40k-black-library',
    studio: 'black-library', platform: 'print-paperback', chars: [],
    notes: 'Black Library novel series by various authors (65 volumes per the infobox). First title (Horus Rising, by Dan Abnett) April 2006; the concluding volume, The End and the Death: Volume III, January 2024. Wikipedia: set "in the 31st millennium, 10,000 years before the main setting of Warhammer 40,000".',
    unitLabel: 'Series (65 volumes, 2006–2024)',
    iu: R('31st millennium (M31)', 'Wikipedia: the series "takes place during the Horus Heresy, a fictional galaxy-spanning civil war occurring in the 31st millennium, 10,000 years before the main setting of Warhammer 40,000". Only the millennium is stated (precision relative); no year.', [HH], 'stated'),
    rel: rel('2006-04', '2024-01', HH, 'Wikipedia The Horus Heresy: "the first title released in April 2006"; concluding volume "being released in January 2024"; infobox pub_date = 2006–2024'),
  }),
  single({
    id: 'wh40k-gaunts-ghosts', title: "Gaunt's Ghosts", type: 'novel', wiki: "Gaunt's Ghosts", continuity: 'wh40k-black-library',
    studio: 'black-library', platform: 'print-paperback', chars: [],
    notes: "Dan Abnett's military science-fiction series (16 novels as of the article) following the Tanith First regiment of the Imperial Guard in the Sabbat Worlds Crusade.",
    unitLabel: 'Series (16 novels, 1999–2022)', iu: UNDATED([GG]),
    rel: rel('1999', '2022-12', GG, "Wikipedia Gaunt's Ghosts infobox: pub_date = 1999 – December 2022"),
  }),
  {
    id: 'wh40k-eisenhorn', title: 'Eisenhorn', type: 'novel', wiki: 'Eisenhorn', continuity: 'wh40k-black-library',
    studio: 'black-library', platform: 'print-paperback', chars: [],
    notes: "Dan Abnett's Inquisitor series: the Eisenhorn trilogy (Xenos 2001, Malleus 2001, Hereticus 2002) and the Ravenor series (Ravenor 2004, Ravenor Returned 2005, Ravenor Rogue 2007) as listed in the article. A TV adaptation was announced in July 2019 (showrunner Frank Spotnitz) and is not in the dataset.",
    units: [
      { key: 'eisenhorn-trilogy', label: 'Eisenhorn trilogy (2001–2002)', iu: UNDATED([EIS]), rel: rel('2001', '2002', EIS, 'Wikipedia Eisenhorn book list: Xenos (2001), Malleus (2001), Hereticus (2002)') },
      { key: 'ravenor', label: 'Ravenor series (2004–2007)', iu: UNDATED([EIS], 'The article does not give a story order between Eisenhorn and Ravenor, so release order is used.'), rel: rel('2004', '2007', EIS, 'Wikipedia Eisenhorn book list: Ravenor (2004), Ravenor Returned (2005), Ravenor Rogue (2007)') },
    ],
  },

  // ---- Films and animation ----
  single({
    id: 'wh40k-ultramarines-movie', title: 'Ultramarines: A Warhammer 40,000 Movie', type: 'animated-film', wiki: 'Ultramarines: A Warhammer 40,000 Movie', continuity: 'wh40k-screen',
    studio: 'codex-pictures', platform: 'direct-to-video', chars: [],
    notes: 'CGI film about the Ultramarines Chapter, written by Dan Abnett, produced by Codex Pictures under licence from Games Workshop; released direct to DVD (Anchor Bay Entertainment). Voice cast includes Terence Stamp, Sean Pertwee, John Hurt and Donald Sumpter.',
    unitLabel: 'Film', iu: UNDATED([ULT, WH]), rel: rel('2010-12-13', null, ULT, 'Wikipedia Ultramarines infobox: released = Film date 2010-12-13'),
  }),
  single({
    id: 'wh40k-hammer-and-bolter', title: 'Hammer and Bolter', type: 'animated-series', wiki: 'Hammer and Bolter', continuity: 'wh40k-screen',
    studio: 'games-workshop', platform: 'warhammer-plus', chars: [], extra_sources: [WH],
    notes: 'Games Workshop anthology of animated shorts, 16 episodes in one season, based on both Warhammer 40,000 and Warhammer Age of Sigmar (so it is not purely 40K). First aired 2021-08-21, last aired 2025-01-22.',
    unitLabel: 'Season 1 (2021–25)', iu: UNDATED([HAB], 'An anthology of unconnected stories; no story position is sourced.'),
    rel: rel('2021-08-21', '2025-01-22', HAB, 'Wikipedia Hammer and Bolter infobox: first_aired = 2021-08-21, last_aired = 2025-01-22, num_episodes = 16'),
  }),
  single({
    id: 'wh40k-angels-of-death', title: 'Angels of Death', type: 'animated-series', wiki: null, continuity: 'wh40k-screen',
    studio: 'games-workshop', platform: 'warhammer-plus', chars: [], extra_sources: [WH],
    notes: 'Games Workshop animated series listed among the "Warhammer 40,000 animations" in the Warhammer 40,000 article. It has no article of its own (the Wikipedia title is a stub), so nothing beyond the release date is sourced.',
    unitLabel: 'Series', iu: UNDATED([WH]),
    rel: rel('2021-11-25', null, WH, 'Wikipedia Warhammer 40,000, animations list: "Angels of Death released on Nov 25, 2021"'),
  }),

  // ---- Amazon live action (announced) ----
  single({
    id: 'wh40k-amazon-live-action-series', title: 'Warhammer 40,000', type: 'series', wiki: null, continuity: 'wh40k-amazon',
    studio: 'amazon-mgm-studios', platform: 'platform-not-stated', chars: [], extra_sources: [WH],
    notes: 'Announced live-action series: Amazon MGM Studios acquired TV and film rights in December 2022. Henry Cavill will star and executive produce, with Vertigo Entertainment and Games Workshop; Mike Flanagan was announced as a writer in July 2026. No release date or platform is given in the source.',
    unitLabel: 'Series (in development)', iu: UNRELEASED('Announced (December 2022, with the Flanagan update in July 2026); not yet released, so it has no story position.', [WH]),
    rel: rel(null, null, WH, 'Wikipedia Warhammer 40,000, TV section: rights acquired December 2022; no release date given'),
  }),
];

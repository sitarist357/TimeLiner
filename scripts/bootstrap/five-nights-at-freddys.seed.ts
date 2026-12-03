// Five Nights at Freddy's seed, hand-written 2026-12-03 from Wikipedia revisions cited in each unit (see research-five-nights-at-freddys.json).
import type { SeedIU, SeedTitle } from './seed-kit.ts';
import { R, single } from './seed-kit.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const FR = W("Five_Nights_at_Freddy's", 1388837000), LIST = W("List_of_Five_Nights_at_Freddy's_media", 1386751427);
const rel = (date: string, end: string | null, src: string, note: string) => ({ date, end, src, note });
const UNDATED = (src: string[], extra = ''): SeedIU => R('Undated', `No in-universe year is given in the cited sources, so year is null and precision is relative.${extra ? ' ' + extra : ''}`, src);
const G = (id: string, title: string, wiki: string | null, rev: number, studio: string, platform: string, date: string, srcNote: string, notes: string, extra: Partial<SeedTitle> = {}): SeedTitle => {
  const src = wiki ? W(wiki.replace(/ /g, '_'), rev) : LIST;
  return single({
    id, title, type: 'video-game', wiki, continuity: 'fnaf-games', studio, platform, chars: [], notes, extra_sources: wiki ? undefined : [FR, LIST],
    unitLabel: 'Game', iu: UNDATED([src]), rel: rel(date, null, src, srcNote), ...extra,
  });
};

export const SEED: SeedTitle[] = [
  G('fnaf-1', "Five Nights at Freddy's", "Five Nights at Freddy's (video game)", 1388400053, 'scott-cawthon', 'windows', '2014-08-08',
    "Wikipedia Five Nights at Freddy's (video game) infobox: released = Windows August 8, 2014 (Android August 26, iOS September 11)", 'The first game; Scott Cawthon alone developed and published it (ports by Clickteam).'),
  G('fnaf-2', "Five Nights at Freddy's 2", "Five Nights at Freddy's 2", 1388633674, 'scott-cawthon', 'windows', '2014-11-10',
    "Wikipedia Five Nights at Freddy's 2 infobox: released = Windows November 10, 2014. The list article gives November 11, 2014; the game's own infobox date is used.", 'Second game.'),
  G('fnaf-3', "Five Nights at Freddy's 3", "Five Nights at Freddy's 3", 1387602261, 'scott-cawthon', 'windows', '2015-03-02',
    "Wikipedia Five Nights at Freddy's 3 infobox: released = Windows March 2, 2015", 'Third game.'),
  G('fnaf-4', "Five Nights at Freddy's 4", "Five Nights at Freddy's 4", 1381953197, 'scott-cawthon', 'windows', '2015-07-23',
    "Wikipedia Five Nights at Freddy's 4 infobox: released = Windows July 23, 2015", "Fourth game, teased as 'The Final Chapter'."),
  G('fnaf-sister-location', "Five Nights at Freddy's: Sister Location", "Five Nights at Freddy's: Sister Location", 1388817552, 'scott-cawthon', 'windows', '2016-10-07',
    "Wikipedia Five Nights at Freddy's: Sister Location infobox: released = Windows October 7, 2016", "Often referred to as Five Nights at Freddy's 5."),
  G('fnaf-pizzeria-simulator', "Freddy Fazbear's Pizzeria Simulator", null, 0, 'scott-cawthon', 'windows', '2017-12-04',
    "Wikipedia List of Five Nights at Freddy's media, core series: date = Video game release WW December 4, 2017", 'Management-simulation entry that followed the cancellation of Five Nights at Freddy\'s 6 (franchise article).'),
  G('fnaf-ultimate-custom-night', 'Ultimate Custom Night', null, 0, 'scott-cawthon', 'windows', '2018-06-27',
    'Wikipedia List of Five Nights at Freddy\'s media, core series: date = Video game release WW June 27, 2018', 'Freeware customisable night with fifty animatronics from earlier games.'),
  G('fnaf-help-wanted', "Five Nights at Freddy's: Help Wanted", "Five Nights at Freddy's: Help Wanted", 1386544976, 'steel-wool-studios', 'playstation-4', '2019-05-28',
    "Wikipedia Five Nights at Freddy's: Help Wanted infobox: released = PlayStation 4 and Windows May 28, 2019", 'Virtual-reality anthology developed by Cawthon with Steel Wool Studios; the Windows and PlayStation 4 (PS VR) versions came first.'),
  G('fnaf-security-breach', "Five Nights at Freddy's: Security Breach", "Five Nights at Freddy's: Security Breach", 1388596224, 'steel-wool-studios', 'multiple-game-platforms', '2021-12-16',
    "Wikipedia Five Nights at Freddy's: Security Breach infobox: released = PlayStation 4, PlayStation 5, Windows December 16, 2021", 'Steel Wool Studios, published by ScottGames; free DLC Ruin followed on 2023-07-25.'),
  G('fnaf-help-wanted-2', "Five Nights at Freddy's: Help Wanted 2", null, 0, 'steel-wool-studios', 'multiple-game-platforms', '2023-12-14',
    "Wikipedia List of Five Nights at Freddy's media: date = Video game release WW December 14, 2023; the Security Breach article also gives 'release date of December 14, 2023'", "Direct sequel to Help Wanted (franchise article). It has no separate Wikipedia article in the revisions read; the title redirects to the Help Wanted article.",
    { extra_sources: [LIST, W("Five_Nights_at_Freddy's:_Security_Breach", 1388596224)], links: [{ to: 'fnaf-help-wanted', kind: 'sequel', note: 'Direct sequel' }] }),
  G('fnaf-secret-of-the-mimic', "Five Nights at Freddy's: Secret of the Mimic", null, 0, 'steel-wool-studios', 'multiple-game-platforms', '2025-06-13',
    "Wikipedia Five Nights at Freddy's (franchise) infobox: latest release date = 2025-06-13; list article: date = June 13, 2025 (Windows, PlayStation 5, Xbox Series X)", "Described as the eleventh main installment, announced August 6, 2024, developed by Steel Wool Studios."),

  // Films
  single({
    id: 'fnaf-film-2023', title: "Five Nights at Freddy's", type: 'film', wiki: "Five Nights at Freddy's (film)", continuity: 'fnaf-films',
    studio: 'blumhouse-productions', platform: 'theatrical', chars: [],
    notes: "Directed by Emma Tammi for Blumhouse and Universal Pictures, based on the video game series. Released in the UK on October 25, 2023, two days before the US theatrical and Peacock release (October 27).",
    unitLabel: 'Film', iu: UNDATED([W("Five_Nights_at_Freddy's_(film)", 1388753547)]),
    rel: rel('2023-10-25', null, W("Five_Nights_at_Freddy's_(film)", 1388753547), "Wikipedia Five Nights at Freddy's (film) infobox: released = Film date 2023-10-25 United Kingdom, 2023-10-27 United States; body: 'It was released two days earlier on October 25, 2023, in the United Kingdom.'"),
    links: [{ to: 'fnaf-1', kind: 'adapts', note: "Based on the video game series (cross-continuity: films and games stay separate)" }],
  }),
  single({
    id: 'fnaf-film-2025', title: "Five Nights at Freddy's 2", type: 'film', wiki: "Five Nights at Freddy's 2 (film)", continuity: 'fnaf-films',
    studio: 'blumhouse-productions', platform: 'theatrical', chars: [],
    notes: "Sequel directed by Emma Tammi, written by Scott Cawthon. Wikipedia: 'Set a year and a half after the previous film'. It premiered at the TCL Chinese Theatre on December 2, 2025 (a premiere, not used as the release date) and opened in the US and Canada on December 5, 2025.",
    unitLabel: 'Film', iu: UNDATED([W("Five_Nights_at_Freddy's_2_(film)", 1383741233)], "Set 'a year and a half after the previous film' (Wikipedia), a relation, not a year."),
    rel: rel('2025-12-05', null, W("Five_Nights_at_Freddy's_2_(film)", 1383741233), "Wikipedia Five Nights at Freddy's 2 (film) infobox: released = Film date 2025-12-02 TCL Chinese Theater (premiere), 2025-12-05 United States; box-office section: 'opened on December 5, 2025'"),
    links: [{ to: 'fnaf-film-2023', kind: 'sequel', note: "Set a year and a half after the first film" }],
  }),

  // Novels
  single({
    id: 'fnaf-silver-eyes', title: "Five Nights at Freddy's: The Silver Eyes", type: 'novel', wiki: null, continuity: 'fnaf-novels',
    studio: 'scholastic', platform: 'ebook', chars: [], extra_sources: [FR, LIST],
    notes: "First of the Cawthon and Kira Breed-Wisley novel trilogy, released on Amazon Kindle on December 17, 2015 (Scholastic re-release September 27, 2016). The list article gives the dates but the book has no separate Wikipedia article in the revisions read.",
    unitLabel: 'Novel', iu: UNDATED([LIST]),
    rel: rel('2015-12-17', null, LIST, "Wikipedia List of Five Nights at Freddy's media, novels table: 'December 17, 2015 (original release); September 27, 2016 (re-release)'"),
  }),
  single({
    id: 'fnaf-twisted-ones', title: "Five Nights at Freddy's: The Twisted Ones", type: 'novel', wiki: null, continuity: 'fnaf-novels',
    studio: 'scholastic', platform: 'print-paperback', chars: [], extra_sources: [FR, LIST],
    notes: "Second novel in the trilogy by Scott Cawthon and Kira Breed-Wisley.",
    unitLabel: 'Novel', iu: UNDATED([LIST]), rel: rel('2017-06-27', null, LIST, "Wikipedia List of Five Nights at Freddy's media, novels table: The Twisted Ones = June 27, 2017"),
    links: [{ to: 'fnaf-silver-eyes', kind: 'sequel', note: 'Second novel of the trilogy' }],
  }),
  single({
    id: 'fnaf-fourth-closet', title: "Five Nights at Freddy's: The Fourth Closet", type: 'novel', wiki: null, continuity: 'fnaf-novels',
    studio: 'scholastic', platform: 'print-paperback', chars: [], extra_sources: [FR, LIST],
    notes: "Third novel in the trilogy by Scott Cawthon and Kira Breed-Wisley.",
    unitLabel: 'Novel', iu: UNDATED([LIST]), rel: rel('2018-06-26', null, LIST, "Wikipedia List of Five Nights at Freddy's media, novels table: The Fourth Closet = June 26, 2018"),
    links: [{ to: 'fnaf-twisted-ones', kind: 'sequel', note: 'Third novel of the trilogy' }],
  }),
];

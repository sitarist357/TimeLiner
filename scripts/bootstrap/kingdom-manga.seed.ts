// Kingdom (Yasuhisa Hara) seed, hand-written 2026-12-05 (see data/DATA_NOTES.md and research-kingdom-manga.json).
// Years: the Kingdom Wiki's Story Timeline dates the manga's events by year (each with chapter citations); the
// arc pages map every arc to its chapters and anime episodes. Anime seasons and films are dated through the arcs
// they adapt, so they are `inferred`. BC years are negative.
import { Y, type SeedTitle } from './seed-kit.ts';

const W = (t: string, id: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${id}`;
const F = (t: string, id: number) => `https://kingdom.fandom.com/wiki/${t}?oldid=${id}`;
const MANGA = W('Kingdom_(manga)', 1388745216);
const EPS = W('List_of_Kingdom_(Japanese_TV_series)_episodes', 1388810710);
const TL = F('Story_Timeline', 146982);
const ARC = (name: string, rev: number) => F(`Template:Story_Arcs/${name.replace(/ /g, '_')}`, rev);
const A = {
  rebellion: ARC("Sei Kyou's Rebellion Arc", 144103), keiyou: ARC('Keiyou Campaign Arc', 131527), escape: ARC('Escape from Zhao Arc', 131526),
  bayou: ARC('Battle of Bayou Arc', 131525), alliance: ARC('Alliance Arc', 131515), sanyou: ARC('Sanyou Campaign Arc', 131528),
  aftermath: ARC('Sanyou Aftermath Arc', 131521), coalition: ARC('Coalition Invasion Arc', 131529), kyoukai: ARC("Kyou Kai's Revenge Arc", 131530),
  conspiracy: ARC('Conspiracy in the Court Arc', 131531), ai: ARC('State of Ai Arc', 131534), kokuyou: ARC('Koku You Campaign Arc', 131537),
  bureaucrats: ARC('Bureaucrats Job Arc', 138231), westzhao: ARC('Western Zhao Invasion Arc', 142873),
};
const BC = (y: number) => -y;
const season = (s: number, episodes: number, date: string, end: string, iu: ReturnType<typeof Y>, label: string) => ({
  key: `s${s}`, label, season: s, episodes, iu,
  rel: { date, end, src: 'List of Kingdom (Japanese TV series) episodes', note: `Wikipedia episode list, Series overview: episodes${s} = ${episodes}, start${s} ${date}, end${s} ${end}.` },
});
const film = (id: string, title: string, wiki: string, rev: number, date: string, iu: ReturnType<typeof Y>, notes: string): SeedTitle => ({
  id, title, type: 'film', wiki, continuity: 'kingdom-manga-films', studio: 'credeus', platform: 'theatrical', chars: [],
  notes, links: [{ to: 'kingdom-hara-manga', kind: 'adapts' }],
  units: [{ key: '', label: 'Film', iu: { ...iu, src: [...iu.src, W(wiki.replace(/ /g, '_'), rev)] },
    rel: { date, src: wiki, note: `Wikipedia infobox (oldid ${rev}): released ${date} (Japan).` } }],
});

export const SEED: SeedTitle[] = [
  {
    id: 'kingdom-hara-manga', title: 'Kingdom', type: 'comic', wiki: 'Kingdom (manga)', continuity: 'kingdom-manga-main',
    studio: 'yasuhisa-hara', platform: 'weekly-young-jump', chars: [],
    notes: 'Serialized in Weekly Young Jump since January 26, 2006 (Wikipedia: "has been serialized in Shueisha\'s seinen manga magazine Weekly Young Jump since January 26, 2006"); 81 volumes. Split into volumes from volumes-kingdom-manga.json (List of Kingdom chapters, oldid 1389570838).',
    units: [{
      key: '', label: 'Manga',
      iu: Y(BC(245), '245 BC to 229 BC', 'stated',
        '[Kingdom Wiki, Story Timeline] "245 B.C." … "Shin and Hyou meet Shou Bun Kun … [Kingdom Manga: Vol.1 Chapter 1]" … "The current year is 229 B.C." … 229 B.C.: "Qin King Ei Sei convenes with his Generals at the capital Kanyou. They make plans for a full scale assault on Zhao" (chapters 847–883). Both ends are stated by the fan wiki\'s timeline, which cites chapters for each event. Flashbacks reach back as far as 771 B.C. (chapter 20). Wikipedia: "a fictional adaptation of the Chinese history period known as the Warring States period, which ended in 221 BC".',
        [TL, MANGA], BC(229)),
      rel: { date: '2006-01-26', end: null, src: 'Kingdom (manga)', note: 'Wikipedia infobox: "first = January 26, 2006 | last = (blank) | volumes = 81" (ongoing).' },
    }],
  },
  {
    id: 'kingdom-hara-anime', title: 'Kingdom', type: 'animated-series', wiki: 'List of Kingdom (Japanese TV series) episodes',
    continuity: 'kingdom-manga-anime', studio: 'pierrot', platform: 'nhk', chars: [],
    notes: 'Studios (Wikipedia infobox): Pierrot throughout, with IKIF+ CG on seasons 1–2 and Studio Signpost and DandeLion Animation Studio on seasons 3–6. Network: NHK BS Premium, NHK General TV. 155 episodes. Season 6 ends December 27, 2025 in the episode list but December 28 in the manga article; the episode list is used. Seasons are dated through the arcs they adapt (Kingdom Wiki arc pages list each arc\'s episodes and chapters) and the years the Story Timeline gives those chapters.',
    links: [{ to: 'kingdom-hara-manga', kind: 'adapts', note: 'season 1: chapters 1–173 (reordered); 2: 174–256; 3: 257–365; 4: 366–437 and the start of chapter 438; 5: 438–484; 6: 485–642 (Kingdom Wiki arc pages)' }],
    units: [
      season(1, 38, '2012-06-04', '2013-02-25', Y(BC(245), '245–244 BC', 'inferred',
        '[Kingdom Wiki arc pages] Season 1 covers Sei Kyou\'s Rebellion, the Keiyou Campaign (chapters 48–73, episodes 16–22), Training (episodes 23–24) and the Battle of Bayou (chapters 108–173, episodes 25–38). [Story Timeline] 245 B.C.: "Sei Kyou\'s Rebellion takes place" and "Summer: The Keiyou Campaign begins"; 244 B.C.: "Great General Ou Ki is appointed the Commander-in-Chief of the emergency forces of Qin. Battle of Bayou takes place."',
        [A.rebellion, A.keiyou, A.bayou, TL, EPS], BC(244)), 'Season 1 (2012–13)'),
      season(2, 39, '2013-06-08', '2014-03-01', Y(BC(244), '244–242 BC', 'inferred',
        '[Kingdom Wiki arc pages] Season 2 covers the Alliance arc (chapters 174–182, episodes 39–43) through the Sanyou Campaign (chapters 189–243, episodes 49–72) and its aftermath (chapters 244–256, episodes 72–77); the Escape from Zhao flashback (episodes 44–47) is set in 251 B.C. ("A 9-year-old Ei Sei is smuggled out of the Zhao capital"). [Story Timeline] 242 B.C.: "The Sanyou Campaign begins." The start follows the Battle of Bayou (244 B.C.); no year is given for the Alliance arc itself.',
        [A.alliance, A.escape, A.sanyou, A.aftermath, TL, EPS], BC(242)), 'Season 2 (2013–14)'),
      season(3, 26, '2020-04-06', '2021-10-18', Y(BC(241), '241 BC', 'inferred',
        '[Kingdom Wiki arc pages] Season 3 covers the Coalition Invasion (chapters 257–375, episodes 78–102) and Kyou Kai\'s Revenge (episodes 102–103). [Story Timeline] 241 B.C.: "The Coalition Army invades the state of Qin." The Kyou Kai episodes are not separately dated.',
        [A.coalition, A.kyoukai, TL, EPS]), 'Season 3 (2020–21)'),
      season(4, 26, '2022-04-10', '2022-10-02', Y(BC(240), '240–237 BC', 'inferred',
        '[Kingdom Wiki arc pages] Season 4 covers Conspiracy in the Court (chapters 366–378, episodes 104–108), the Fire Dragons of Wei (episodes 109–116) and the State of Ai (chapters 402–437, episodes 116–128), and opens the Koku You Campaign in episode 129. [Story Timeline] 240 B.C.: "A comet is sighted" (chapters 365–366); 238 B.C.: "Ei Sei has his Coming of Age Ceremony" and "The State of Ai starts a rebellion"; 237 B.C.: "The Battle of Kokuyou Hill takes place."',
        [A.conspiracy, A.ai, A.kokuyou, TL, EPS], BC(237)), 'Season 4 (2022)'),
      season(5, 13, '2024-01-13', '2024-03-30', Y(BC(237), '237 BC', 'inferred',
        '[Kingdom Wiki arc pages] Season 5 covers the Koku You Campaign (chapters 438–484, episodes 129–142). [Story Timeline] 237 B.C.: "Qin High Command tasked the Kan Ki Army and Hi Shin Unit to conquer and take the Region of Kokuyou from the state of Zhao."',
        [A.kokuyou, TL, EPS]), 'Season 5 (2024)'),
      season(6, 13, '2025-10-05', '2025-12-27', Y(BC(237), '237–236 BC', 'inferred',
        '[Kingdom Wiki arc pages] Season 6 covers the Bureaucrats Job arc (episodes 142–144) and the Western Zhao Invasion (chapters 496–642, episodes 144–155). [Story Timeline] 236 B.C.: "The Gyou Campaign begins. Ou Sen is appointed the Commander-in-Chief of the Qin armies". The Bureaucrats arc follows the 237 B.C. Kokuyou campaign and is not separately dated.',
        [A.bureaucrats, A.westzhao, TL, EPS], BC(236)), 'Season 6 (2025)'),
    ],
  },
  film('kingdom-film-2019', 'Kingdom', 'Kingdom (2019 film)', 1386176271, '2019-04-19',
    Y(BC(245), '245 BC', 'inferred', 'Adapts Sei Kyou\'s Rebellion (Wikipedia plot: "Ying Zheng\'s brother, Cheng Jiao, has started" a coup). [Story Timeline] 245 B.C.: "Sei Kyou\'s Rebellion takes place."', [A.rebellion, TL]),
    'Directed by Shinsuke Sato; studio Credeus; distributed by Toho and Sony Pictures Entertainment (Columbia Pictures banner). 134 minutes.'),
  film('kingdom-2-far-and-away', 'Kingdom 2: Far and Away', 'Kingdom 2: Far and Away', 1386176099, '2022-07-15',
    Y(BC(245), '245 BC', 'inferred', 'Wikipedia plot: "The story begins six months after Qin recaptures its capital … Qin is soon attacked by Wei\'s army" (the Keiyou Campaign and the Battle at Dakan Plains). [Story Timeline] 245 B.C.: "Summer: The Keiyou Campaign begins." … "The Battle at Dakan Plains begins."', [A.keiyou, TL]),
    'Directed by Shinsuke Sato; distributed by Toho and Sony Pictures Entertainment. 134 minutes. Japanese title: Kingdom 2: Harukanaru Daichi e.'),
  film('kingdom-3-flame-of-destiny', 'Kingdom 3: The Flame of Destiny', 'Kingdom 3: The Flame of Destiny', 1386176140, '2023-07-28',
    Y(BC(244), '244 BC (flashback to 251 BC)', 'inferred', 'Wikipedia plot: "The film begins 6 months after the events of the previous movie"; it tells Ei Sei\'s escape from Zhao and opens Zhao\'s invasion. [Story Timeline] 251 B.C.: "A 9-year-old Ei Sei is smuggled out of the Zhao capital city of Kantan … by the black-market merchant, Shi Ka"; 244 B.C.: "The Zhao Army, under the command of Great General Hou Ken, invades Qin."', [A.escape, A.bayou, TL]),
    'Directed by Shinsuke Sato; Columbia Pictures, Sony Pictures Entertainment Japan and Credeus; distributed by Toho. 130 minutes.'),
  film('kingdom-4-return-of-the-great-general', 'Kingdom 4: Return of the Great General', 'Kingdom 4: Return of the Great General', 1386176182, '2024-07-12',
    Y(BC(244), '244 BC', 'inferred', 'Wikipedia plot: continues the Battle of Bayou from Kingdom 3 (Ouki against Zhao\'s secret commander, Hoken). [Story Timeline] 244 B.C.: "Battle of Bayou takes place." … "Ou Ki is mortally wounded by Hou Ken." … "Ou Ki dies from his wounds."', [A.bayou, TL]),
    'Directed by Shinsuke Sato; distributed by Toho and Sony Pictures Entertainment. 145 minutes.'),
  film('kingdom-5-clash-of-souls', 'Kingdom 5: The Clash of Souls', 'Kingdom 5: The Clash of Souls', 1386176213, '2026-07-17',
    Y(BC(241), '241 BC', 'inferred', 'Wikipedia plot: "news arrives that the six states other than Qin have formed a coalition army and launched an invasion". [Story Timeline] 241 B.C.: "The Coalition Army invades the state of Qin."', [A.coalition, TL]),
    'Directed by Shinsuke Sato; distributed by Toho and Sony Pictures Entertainment. 134 minutes. Skips the Sanyou Campaign (Wikipedia plot: Shin "has grown into the commander of a 1,000-man unit").'),
];

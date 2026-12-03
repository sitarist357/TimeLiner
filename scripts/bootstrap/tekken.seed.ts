// Tekken seed, hand-written 2026-12-03 from Wikipedia revisions cited in each unit (see research-tekken.json).
import type { SeedIU, SeedTitle } from './seed-kit.ts';
import { R, single } from './seed-kit.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const FR = W('Tekken', 1388637703);
const rel = (date: string, end: string | null, src: string, note: string) => ({ date, end, src, note });
const UNDATED = (src: string[], extra = ''): SeedIU => R('Undated', `No in-universe year is given in the cited sources, so year is null and precision is relative.${extra ? ' ' + extra : ''}`, src);

interface G {
  id: string; title: string; wiki: string; rev: number; studio: string; platform: string; date: string; relNote: string; notes: string; iuExtra?: string;
  tier?: 'adjacent' | 'non-placeable'; links?: { to: string; kind: string; note?: string }[];
}
const game = (g: G): SeedTitle => single({
  id: g.id, title: g.title, type: 'video-game', wiki: g.wiki, continuity: 'tekken-games', studio: g.studio, platform: g.platform, chars: [], ...(g.tier ? { tier: g.tier } : {}),
  notes: g.notes, extra_sources: [FR], unitLabel: 'Game', iu: UNDATED([W(g.wiki.replace(/ /g, '_'), g.rev)], g.iuExtra),
  rel: rel(g.date, null, W(g.wiki.replace(/ /g, '_'), g.rev), g.relNote), links: g.links,
});

export const SEED: SeedTitle[] = [
  game({ id: 'tekken-1', title: 'Tekken', wiki: 'Tekken (video game)', rev: 1385487198, studio: 'namco', platform: 'arcade', date: '1994-12-09',
    relNote: 'Wikipedia Tekken (video game) infobox: released = Arcade JP December 9, 1994; NA February 1995; WW May 12, 1995; PlayStation JP March 31, 1995 (earliest used)',
    notes: 'The original 1994 arcade game; Kazuya Mishima is its protagonist.' }),
  game({ id: 'tekken-2', title: 'Tekken 2', wiki: 'Tekken 2', rev: 1385487203, studio: 'namco', platform: 'arcade', date: '1995-08',
    relNote: 'Wikipedia Tekken 2 infobox: released = Arcade JP/NA August 1995 (footnote: the US Copyright Office source list gives June 21, 1995); month-level date used because of that conflict',
    notes: 'Heihachi is its protagonist.', iuExtra: "Its plot says Kazuya threw Heihachi off a cliff '2 years ago', a relation to the first game, not a year.",
    links: [{ to: 'tekken-1', kind: 'sequel', note: 'Sequel to the first game' }] }),
  game({ id: 'tekken-3', title: 'Tekken 3', wiki: 'Tekken 3', rev: 1389037997, studio: 'namco', platform: 'arcade', date: '1997-03',
    relNote: 'Wikipedia Tekken 3 infobox: released = Arcade JP/NA March 1997; PlayStation JP March 26, 1998',
    notes: "Introduces Jin Kazama. Wikipedia: 'the game takes place 19 years after Tekken 2', so most of the cast is new.", iuExtra: "Wikipedia: 'the game takes place 19 years after Tekken 2' (a relation, not a calendar year).",
    links: [{ to: 'tekken-2', kind: 'sequel', note: 'Takes place 19 years after Tekken 2' }] }),
  game({ id: 'tekken-tag-tournament', title: 'Tekken Tag Tournament', wiki: 'Tekken Tag Tournament', rev: 1385487261, studio: 'namco', platform: 'arcade', date: '1999-07', tier: 'non-placeable',
    relNote: 'Wikipedia Tekken Tag Tournament infobox: released = Arcade JP July 1999 (WW 1999); PlayStation 2 JP March 30, 2000',
    notes: "Two-on-two spin-off. Wikipedia: 'Not canon to the main storyline'.", iuExtra: 'Stated as not canon to the main storyline, so it has no story position.' }),
  game({ id: 'tekken-4', title: 'Tekken 4', wiki: 'Tekken 4', rev: 1387347905, studio: 'namco', platform: 'arcade', date: '2001-08-01',
    relNote: 'Wikipedia Tekken 4 infobox: released = Arcade JP August 1, 2001; NA August 21, 2001; PlayStation 2 JP March 28, 2002',
    notes: 'Fifth installment by game count (Tag Tournament counted); the home version added a Story mode.' }),
  game({ id: 'tekken-5', title: 'Tekken 5', wiki: 'Tekken 5', rev: 1387204026, studio: 'namco', platform: 'arcade', date: '2004-11-16',
    relNote: 'Wikipedia Tekken 5 infobox: released = Arcade JP November 16, 2004; WW December 2004; PlayStation 2 NA February 25, 2005',
    notes: 'Introduces Devil Jin and Asuka Kazama.' }),
  game({ id: 'tekken-6', title: 'Tekken 6', wiki: 'Tekken 6', rev: 1386321498, studio: 'namco-bandai-games', platform: 'arcade', date: '2007-11-26',
    relNote: 'Wikipedia Tekken 6 infobox: released = Arcade JP November 26, 2007; NA March 4, 2008; PS3 and Xbox 360 NA October 27, 2009',
    notes: 'Arcade release in 2007, home consoles in 2009.' }),
  game({ id: 'tekken-tag-tournament-2', title: 'Tekken Tag Tournament 2', wiki: 'Tekken Tag Tournament 2', rev: 1387417458, studio: 'namco-bandai-games', platform: 'arcade', date: '2011-09-14', tier: 'adjacent',
    relNote: 'Wikipedia Tekken Tag Tournament 2 infobox: released = Arcade JP September 14, 2011; PS3 and Xbox 360 NA September 11, 2012',
    notes: 'Tag spin-off; whether it is canon is not stated in the revision read, so it is kept as an adjacent title.', iuExtra: 'Canon status is not stated in the cited article.',
    links: [{ to: 'tekken-tag-tournament', kind: 'sequel', note: 'Sequel to Tekken Tag Tournament' }] }),
  game({ id: 'tekken-7', title: 'Tekken 7', wiki: 'Tekken 7', rev: 1385487255, studio: 'bandai-namco-studios', platform: 'arcade', date: '2015-03-18',
    relNote: 'Wikipedia Tekken 7 infobox: released = Arcade WW March 18, 2015; Fated Retribution July 5, 2016; PS4, Windows, Xbox One June 2, 2017',
    notes: 'First game powered by Unreal Engine; Kazuya is its protagonist.' }),
  game({ id: 'tekken-8', title: 'Tekken 8', wiki: 'Tekken 8', rev: 1386231172, studio: 'bandai-namco-studios', platform: 'multiple-game-platforms', date: '2024-01-26',
    relNote: 'Wikipedia Tekken 8 infobox: released = January 26, 2024',
    notes: 'Latest numbered entry; developed by Bandai Namco Studios and Arika.' }),

  // Screen adaptations
  single({
    id: 'tekken-motion-picture-1998', title: 'Tekken: The Motion Picture', type: 'animated-film', wiki: 'Tekken: The Motion Picture', continuity: 'tekken-ova-1998', studio: 'studio-deen', platform: 'ova', chars: [], tier: 'non-placeable',
    notes: "Two-episode OVA by Studio Deen (30 minutes each, 60 minutes in the ADV release), directed by Kunihisa Sugishima. Wikipedia: 'The film's story is not canon', loosely based on the first game and Tekken 2.",
    unitLabel: 'OVA (2 episodes)', iu: UNDATED([W('Tekken:_The_Motion_Picture', 1389292606)], 'Stated as not canon.'),
    rel: rel('1998-01-21', '1998-02-21', W('Tekken:_The_Motion_Picture', 1389292606), 'Wikipedia Tekken: The Motion Picture infobox: first = January 21, 1998; last = February 21, 1998; episodes = 2'),
    links: [{ to: 'tekken-1', kind: 'adapts', note: 'Loosely based on the first game and Tekken 2 (cross-continuity)' }],
  }),
  single({
    id: 'tekken-2014-kazuyas-revenge', title: "Tekken 2: Kazuya's Revenge", type: 'film', wiki: "Tekken 2: Kazuya's Revenge", continuity: 'tekken-film-2009', studio: 'crystal-sky-pictures', platform: 'theatrical', chars: [],
    notes: "Live-action prequel to the 2009 film, directed by Wych Kaos and starring Kane Kosugi; focuses on Kazuya Mishima's story years before the first film begins. Released August 6, 2014 in the Philippines and August 12 in the United States.",
    unitLabel: 'Film', iu: UNDATED([W("Tekken_2:_Kazuya's_Revenge", 1351877525), W('Tekken_(2009_film)', 1381668631)], "It is a prequel: it 'focuses on Kazuya Mishima's story years before the film's beginning'."),
    rel: rel('2014-08-06', null, W("Tekken_2:_Kazuya's_Revenge", 1351877525), "Wikipedia Tekken 2: Kazuya's Revenge infobox: released = Film date 2014-08-06 Philippines, 2014-08-12 United States"),
  }),
  single({
    id: 'tekken-2009-film', title: 'Tekken', type: 'film', wiki: 'Tekken (2009 film)', continuity: 'tekken-film-2009', studio: 'crystal-sky-pictures', platform: 'theatrical', chars: [],
    notes: "Live-action film by Crystal Sky Pictures, based on the game series. Wikipedia: screened at the American Film Market in Santa Monica on November 5, 2009 (a market screening, not used), released in Japan by Warner Bros. Pictures on March 20, 2010, and direct-to-video in the United States on July 19, 2011.",
    unitLabel: 'Film', iu: UNDATED([W('Tekken_(2009_film)', 1381668631)]),
    rel: rel('2010-03-20', null, W('Tekken_(2009_film)', 1381668631), "Wikipedia Tekken (2009 film), Release: 'It was released in Japan on March 20, 2010, by Warner Bros. Pictures'; infobox lists the 2009-11-05 American Film Market screening and the 2011-07-19 US release"),
    links: [{ to: 'tekken-2014-kazuyas-revenge', kind: 'continues', note: 'The 2014 prequel is set years before this film' }, { to: 'tekken-1', kind: 'adapts', note: 'Based on the game series (cross-continuity)' }],
  }),
  single({
    id: 'tekken-blood-vengeance', title: 'Tekken: Blood Vengeance', type: 'animated-film', wiki: 'Tekken: Blood Vengeance', continuity: 'tekken-blood-vengeance', studio: 'digital-frontier', platform: 'theatrical', chars: [],
    notes: "CGI film by Digital Frontier, directed by Yoichi Mori and written by Dai Sato; 'an alternative story that happens between the events of Tekken 5 and Tekken 6' and unrelated to the 2009 live-action film. Wikipedia: a one-off screening in the United States on July 26, 2011 and Australia on July 27 (not used), then released in Japan on September 3, 2011.",
    unitLabel: 'Film', iu: UNDATED([W('Tekken:_Blood_Vengeance', 1379864995)], "It is set between Tekken 5 and Tekken 6 in its own alternative story (a relation, not a year)."),
    rel: rel('2011-09-03', null, W('Tekken:_Blood_Vengeance', 1379864995), "Wikipedia Tekken: Blood Vengeance: 'in the United States ... on July 26, 2011, and in Australia on July 27, 2011, in a special exclusive one-off screening. It was released in Japan on September 3, 2011'; infobox lists 2011-07-26 US, 2011-09-03 Japan"),
    links: [{ to: 'tekken-5', kind: 'references', note: 'Alternative story between Tekken 5 and Tekken 6 (cross-continuity)' }],
  }),
  single({
    id: 'tekken-bloodline', title: 'Tekken: Bloodline', type: 'animated-series', wiki: 'Tekken: Bloodline', continuity: 'tekken-bloodline', studio: 'studio-hibari', platform: 'netflix', chars: [],
    notes: "Six-episode anime miniseries (22 to 27 minutes each) by Studio Hibari and Larx Entertainment for Netflix, a coming-of-age story of Jin Kazama; reviewers praised its faithfulness to Tekken 3.",
    unitLabel: 'Miniseries (6 episodes)', iu: UNDATED([W('Tekken:_Bloodline', 1379511821)]),
    rel: rel('2022-08-18', null, W('Tekken:_Bloodline', 1379511821), 'Wikipedia Tekken: Bloodline infobox: released = August 18, 2022; episodes = 6'),
    links: [{ to: 'tekken-3', kind: 'adapts', note: 'Adapts the story of Tekken 3 (cross-continuity)' }],
  }),
];

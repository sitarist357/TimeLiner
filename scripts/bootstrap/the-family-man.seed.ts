// The Family Man seed, hand-written 2026-12-03 from Wikipedia revisions cited in each unit (see research-the-family-man.json).
import type { SeedIU, SeedTitle } from './seed-kit.ts';
import { R } from './seed-kit.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const TFM = W('The_Family_Man_(Indian_TV_series)', 1388079548), FZ = W('Farzi', 1388887574);
const UNDATED = (src: string[], extra = ''): SeedIU => R('Undated', `No in-universe year is given in the cited sources, so year is null and precision is relative.${extra ? ' ' + extra : ''}`, src);
const rel = (date: string | null, end: string | null, src: string | null, note: string) => ({ date, end, src, note });

export const SEED: SeedTitle[] = [
  {
    id: 'the-family-man', title: 'The Family Man', type: 'series', wiki: 'The Family Man (Indian TV series)', continuity: 'family-man-main',
    studio: 'd2r-films', platform: 'prime-video', chars: [],
    notes: 'Hindi spy thriller created by Raj & DK, starring Manoj Bajpayee as Srikant Tiwari, an officer of the fictional Threat Analysis and Surveillance Cell (TASC) of the National Investigation Agency who hides his job from his family. Three seasons (26 episodes in total). Season 3 includes a cameo by Vijay Sethupathi as Michael Vedanayagam of Farzi. The cast table has a Season 4 column, but the article gives no season 4 announcement text, so no season 4 unit is listed.',
    links: [{ to: 'farzi', kind: 'crossover', note: 'Season 3 has a cameo by Vijay Sethupathi as Farzi\'s Michael Vedanayagam (Wikipedia cast list); the article infobox lists Farzi as related' }],
    units: [
      { key: 's1', label: 'Season 1 (2019)', season: 1, episodes: 10, iu: UNDATED([TFM]), rel: rel('2019-09-20', null, 'The Family Man (Indian TV series)', 'Wikipedia The Family Man, Episodes series overview: episodes1 = 10, start1 = 2019|9|20 (all episodes released that day on Amazon Prime Video)') },
      { key: 's2', label: 'Season 2 (2021)', season: 2, episodes: 9, iu: UNDATED([TFM]), rel: rel('2021-06-04', null, 'The Family Man (Indian TV series)', 'Wikipedia The Family Man, Episodes series overview: episodes2 = 9, start2 = 2021|6|4') },
      { key: 's3', label: 'Season 3 (2025)', season: 3, episodes: 7, iu: UNDATED([TFM], 'The season 3 plot involves COVID-19 and Northeast India (Wikipedia plot summary) but no calendar year is stated.'), rel: rel('2025-11-21', null, 'The Family Man (Indian TV series)', 'Wikipedia The Family Man, Episodes series overview: episodes3 = 7, start3 = 2025|11|21') },
    ],
  },
  {
    id: 'farzi', title: 'Farzi', type: 'series', wiki: 'Farzi', continuity: 'family-man-main',
    studio: 'd2r-films', platform: 'prime-video', chars: [],
    notes: 'Hindi black-comedy crime thriller created, produced and directed by Raj & DK, with Shahid Kapoor, Vijay Sethupathi, Kay Kay Menon and Raashii Khanna; a disillusioned artist makes counterfeit money. Wikipedia: "The series shares continuity with Raj & DK\'s spy series The Family Man" (Manoj Bajpayee appears as Srikant Tiwari, voice only, in a cameo). Season 2 was announced in 2026 (Prime Video India post); no release date or cast details are given in the article.',
    links: [{ to: 'the-family-man', kind: 'crossover', note: 'Wikipedia: shares continuity with The Family Man; cameo by Srikant Tiwari (voice only)' }],
    units: [
      { key: 's1', label: 'Season 1 (2023)', season: 1, episodes: 8, iu: UNDATED([FZ], 'Wikipedia says only that it shares continuity with The Family Man; no year relation to its seasons is given.'), rel: rel('2023-02-10', null, 'Farzi', 'Wikipedia Farzi infobox: first_aired = 2023|02|10; "The eight-episode series was released on Amazon Prime Video on 10 February 2023"') },
      { key: 's2', label: 'Season 2', season: 2, iu: R('Not yet placed (unreleased)', 'Announced, unreleased and no story information is cited.', [FZ], 'disputed'), rel: rel(null, null, null, 'Wikipedia Farzi: "In 2026, it was announced that the series was renewed for a second season"; no release date given'), notes: 'Renewed in 2026; no release date announced.' },
    ],
  },
];

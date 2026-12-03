// Don seed, hand-written 2026-12-03 from Wikipedia revisions cited in each unit (see research-don.json).
import type { SeedIU, SeedTitle } from './seed-kit.ts';
import { R, single } from './seed-kit.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const D78 = W('Don_(1978_film)', 1389125909), D06 = W('Don_(2006_Hindi_film)', 1388000350), D2 = W('Don_2', 1387284944), DF = W('Don_(franchise)', 1382295530);
const UNDATED = (src: string[], extra = ''): SeedIU => R('Undated', `No in-universe year is given in the cited sources, so year is null and precision is relative.${extra ? ' ' + extra : ''}`, src);
const rel = (date: string | null, end: string | null, src: string | null, note: string) => ({ date, end, src, note });

export const SEED: SeedTitle[] = [
  single({
    id: 'don-1978', title: 'Don', type: 'film', wiki: 'Don (1978 film)', continuity: 'don-1978',
    studio: 'nariman-films', platform: 'theatrical', chars: [],
    notes: 'Hindi action thriller directed by Chandra Barot, written by Salim-Javed, produced by Nariman Irani; Amitabh Bachchan in a dual role with Zeenat Aman, Pran, Iftekhar and Om Shivpuri. Release date is the Indian release (infobox); no earlier release in another country is given.',
    unitLabel: 'Film', iu: UNDATED([D78]),
    rel: rel('1978-05-12', null, 'Don (1978 film)', 'Wikipedia Don (1978 film) infobox: released = Film date 1978|05|12 (country = India)'),
    links: [],
  }),
  single({
    id: 'don-2006', title: 'Don: The Chase Begins Again', type: 'film', wiki: 'Don (2006 Hindi film)', continuity: 'don-remake-line',
    studio: 'excel-entertainment', platform: 'theatrical', chars: [],
    notes: "Farhan Akhtar's remake with Shah Rukh Khan as Don and Priyanka Chopra as Roma; distributed by UTV Motion Pictures. Wikipedia: \"A remake of the 1978 film of the same title\". Released as Don, subtitled The Chase Begins Again.",
    unitLabel: 'Film', iu: UNDATED([D06]),
    rel: rel('2006-10-20', null, 'Don (2006 Hindi film)', 'Wikipedia Don (2006 Hindi film) infobox: released = Film date 2006|10|20 (country = India)'),
    links: [{ to: 'don-1978', kind: 'remake', note: 'Wikipedia: "A remake of the 1978 film of the same title"; a separate continuity' }],
  }),
  single({
    id: 'don-2-the-king-is-back', title: 'Don 2: The King Is Back', type: 'film', wiki: 'Don 2', continuity: 'don-remake-line',
    studio: 'excel-entertainment', platform: 'theatrical', chars: [],
    notes: 'Second film of the remake line, written and directed by Farhan Akhtar; Shah Rukh Khan, Priyanka Chopra, Lara Dutta, Boman Irani. Wikipedia: "sequel to the 2006 film Don"; distributed by Reliance Entertainment. Berlin heist plot.',
    unitLabel: 'Film', iu: UNDATED([D2], 'The article says it is "Set five years after the events of the first film", which is a relation to Don (2006), not a year.'),
    rel: rel('2011-12-23', null, 'Don 2', 'Wikipedia Don 2 infobox: released = film date 2011|12|23 (country = India)'),
    links: [{ to: 'don-2006', kind: 'sequel', note: 'Wikipedia: "Set five years after the events of the first film"' }],
  }),
  single({
    id: 'don-3', title: 'Don 3', type: 'film', wiki: null, continuity: 'don-remake-line',
    studio: 'excel-entertainment', platform: 'theatrical', chars: [],
    notes: 'Announced by Excel Entertainment in 2023 with Ranveer Singh as Don (teaser, August 2023); Kriti Sanon replaced Kiara Advani as the lead actress and Vikrant Massey was confirmed as the villain in January 2025 (Wikipedia Don franchise). The same article reports that by 2026 Singh had reportedly walked out citing creative disagreements, so the lead actor is currently unconfirmed. No release date has been announced; the Don 3 section calls it a "reboot", the lead calls it "a second sequel". Farhan Akhtar and Pushkar-Gayathri are listed as writers and Akhtar and Ritesh Sidhwani as producers.',
    unitLabel: 'Film', iu: R('Not yet placed (unreleased)', 'Unreleased and no story information is cited, so it is not placed in the story order.', [DF], 'disputed'),
    rel: rel(null, null, null, 'No release date announced (Wikipedia Don (franchise): "Don 3 (TBA)")'),
    extra_sources: ['Don (franchise)'],
    links: [{ to: 'don-2-the-king-is-back', kind: 'sequel', note: 'Wikipedia lead: "A second sequel, Don 3, has been announced" (the Don 3 section instead calls it "A reboot")' }],
  }),
];

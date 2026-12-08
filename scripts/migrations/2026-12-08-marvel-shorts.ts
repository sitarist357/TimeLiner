// Usage: tsx scripts/migrations/2026-12-08-marvel-shorts.ts
// Marvel shorts missing from the dataset (also listed in data/sources/research/missing-titles-2026-12-02.json):
//  - MCU: the Team Thor series (Team Thor, Team Thor: Part 2, Team Darryl), Marvel One-Shots six to eight per Wikipedia
//    ("are the sixth through eighth Marvel One-Shot short films"; Marvel classed them as One-Shots on Disney+ in 2022).
//  - Fox X-Men films: No Good Deed (2017), the Deadpool short shown before Logan.
// Placements are inferred from each article's plot/production text (the MCU timeline article does not list them).
// Idempotent.
import { readFile, writeFile } from 'node:fs/promises';

/* eslint-disable @typescript-eslint/no-explicit-any */
const load = async (p: string) => JSON.parse(await readFile(p, 'utf8'));
const save = (p: string, v: unknown) => writeFile(p, JSON.stringify(v, null, 2) + '\n', 'utf8');

const TT = 'https://en.wikipedia.org/w/index.php?title=Team_Thor&oldid=1389457582';
const NGD = 'https://en.wikipedia.org/w/index.php?title=No_Good_Deed_(2017_film)&oldid=1388622785';

interface Short {
  id: string; title: string; type: string; continuity: string; studio: string; platform: string; franchises: string[];
  ids: { enwiki: string; wikidata: string; tmdb: string; imdb: string }; urls: string[]; notes: string;
  runtime: number | null; branch: string; in_universe: any; release: { date: string; note: string };
  link: { to: string; kind: string; note: string };
}
const SHORTS: Short[] = [
  {
    id: 'team-thor', title: 'Team Thor', type: 'one-shot', continuity: 'mcu', studio: 'marvel-studios', platform: 'home-media', franchises: ['avengers'],
    ids: { enwiki: 'Team Thor', wikidata: 'Q50649511', tmdb: '413279', imdb: 'tt6016776' }, urls: [TT],
    notes: 'Mockumentary written and directed by Taika Waititi. Also known as While You Were Fighting: A Thor Mockumentary; called Team Thor: Part 1 on Disney+. First screened at San Diego Comic-Con 2016.',
    runtime: null, branch: 'sacred-timeline',
    in_universe: { start: { y: 2016 }, end: { y: 2016 }, label: '2016', precision: 'year', confidence: 'inferred',
      note: 'Wikipedia (Team Thor): Thor "moves in with a new roommate, Darryl Jacobson … during the events of Captain America: Civil War (2016)"; Thor emails Stark and Rogers "concerning their conflict". Year from Civil War (2016 in this dataset).',
      order_index: 381, relative_to: null },
    release: { date: '2016-08-28', note: 'Wikipedia: "released online on August 28, 2016"; digital home media of Captain America: Civil War 2016-09-13 (release table).' },
    link: { to: 'captain-america-civil-war', kind: 'feeds-into', note: 'Released as a bonus feature on this film\'s home media' },
  },
  {
    id: 'team-thor-part-2', title: 'Team Thor: Part 2', type: 'one-shot', continuity: 'mcu', studio: 'marvel-studios', platform: 'home-media', franchises: ['avengers'],
    ids: { enwiki: 'Team Thor', wikidata: 'Q60737518', tmdb: '441829', imdb: 'tt6599818' }, urls: [TT],
    notes: 'Mockumentary written and directed by Taika Waititi. Also known as Team Thor: Part 2, Where Are They Now?',
    runtime: null, branch: 'sacred-timeline',
    in_universe: { start: { y: 2016 }, end: { y: 2016 }, label: '2016', precision: 'year', confidence: 'inferred',
      note: 'Wikipedia (Team Thor): "Continuing from the first mockumentary, Thor and his roommate Darryl …"; Thor is still living in Australia, so it follows Team Thor in 2016. No year is stated.',
      order_index: 382, relative_to: null },
    release: { date: '2017-02-14', note: 'Wikipedia release table: digital 2017-02-14, physical 2017-02-28, on the home media of Doctor Strange.' },
    link: { to: 'doctor-strange', kind: 'feeds-into', note: 'Released as a bonus feature on this film\'s home media' },
  },
  {
    id: 'team-darryl', title: 'Team Darryl', type: 'one-shot', continuity: 'mcu', studio: 'marvel-studios', platform: 'home-media', franchises: ['avengers'],
    ids: { enwiki: 'Team Thor', wikidata: 'Q104771053', tmdb: '505945', imdb: 'tt8023090' }, urls: [TT],
    notes: 'Mockumentary written and directed by Taika Waititi; Darryl lives with the Grandmaster in Los Angeles.',
    runtime: 6, branch: 'sacred-timeline',
    in_universe: { start: null, end: null, label: 'After Thor: Ragnarok', precision: 'relative', confidence: 'inferred',
      note: 'Wikipedia (Team Thor): "It is set after the events of Thor: Ragnarok and is a continuation from the film\'s post-credits scene." No year is stated.',
      order_index: 501, relative_to: { after: 'thor-ragnarok', before: null } },
    release: { date: '2018-02-20', note: 'Wikipedia: released on digital download for Thor: Ragnarok on February 20, 2018, and on Blu-ray on March 6.' },
    link: { to: 'thor-ragnarok', kind: 'feeds-into', note: 'Released as a bonus feature on this film\'s home media' },
  },
  {
    id: 'no-good-deed', title: 'No Good Deed', type: 'film', continuity: 'fox-x-men', studio: '20th-century-fox', platform: 'theatrical', franchises: ['x-men'],
    ids: { enwiki: 'No Good Deed (2017 film)', wikidata: 'Q30544658', tmdb: '558144', imdb: 'tt6612630' }, urls: [NGD],
    notes: 'Directed by David Leitch, written by Rhett Reese and Paul Wernick; Ryan Reynolds as Deadpool. Studio Maximum Effort, distributed by 20th Century Fox. Shown before Logan; an alternate version (with a Stan Lee cameo) was released online the next day. Wikipedia: "serves as a tease for the feature film Deadpool 2, but is not a trailer for that film".',
    runtime: 4, branch: 'revised',
    in_universe: { start: null, end: null, label: 'Between Deadpool and Deadpool 2 (not stated)', precision: 'relative', confidence: 'disputed',
      note: 'No source places it. Wikipedia calls it a standalone "tonal tease" for Deadpool 2 "based on an absurd premise that would not work in a feature film", with fourth-wall jokes about Logan. Placed between the two Deadpool films only because it was made between them.',
      order_index: 105, relative_to: { after: 'deadpool', before: 'deadpool-2' } },
    release: { date: '2017-03-03', note: 'Wikipedia: "shown in front of Logan in North American theaters beginning March 3, 2017".' },
    link: { to: 'deadpool-2', kind: 'feeds-into', note: 'A tease for Deadpool 2 (not a trailer; none of its footage is in the film).' },
  },
];

const tfile = 'data/marvel/titles.json';
const titles: any[] = await load(tfile);
let added = 0;
for (const s of SHORTS) {
  if (titles.some((t) => t.id === s.id)) continue;
  titles.push({
    id: s.id, title: s.title, sort_title: null, type: s.type, universe: 'marvel', continuity: s.continuity, studio_brand: s.studio,
    label: null, also_labels: [], platform_or_network: s.platform, canon_tier: 'core', characters: [], franchises: s.franchises,
    status: 'released', external_ids: s.ids, source_urls: s.urls, notes: s.notes,
    units: [{
      id: s.id, label: 'Short film', season: null, episode_range: null, episode_count: null, runtime_min: s.runtime, pages: null,
      word_count: null, word_count_source: null, timeline_branch: s.branch, canon_tier: null, in_universe: s.in_universe,
      release: { date: s.release.date, end_date: null, year: Number(s.release.date.slice(0, 4)), note: s.release.note },
      status: 'released', groupings: s.continuity === 'mcu' ? { phase: null, saga: null } : {}, platform_or_network: null,
      source_keys: {}, source_urls: s.urls, notes: '',
    }],
    links: [s.link], credits: [], constituents: [],
  });
  added++;
}
if (added) await save(tfile, titles);
console.log(`shorts added: ${added}`);

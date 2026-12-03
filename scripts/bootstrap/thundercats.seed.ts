// ThunderCats seed, hand-written 2026-12-02 (see data/DATA_NOTES.md and research-thundercats.json).
import { R, type SeedTitle, type SeedIU } from './seed-kit.ts';

const W = (t: string, id: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${id}`;
const T85 = W('ThunderCats_(1985_TV_series)', 1387256656);
const T85L = W('List_of_ThunderCats_(1985_TV_series)_episodes', 1364482578);
const T11 = W('ThunderCats_(2011_TV_series)', 1387256661);
const TR = W('ThunderCats_Roar', 1387256667);
const TC = W('ThunderCats', 1388427795);
const TCC = W('ThunderCats_(comics)', 1359984245);

const undated = (src: string[], extra = ''): SeedIU =>
  R('Undated', `No in-universe year is given in the cited sources, so year is null and precision is relative.${extra ? ' ' + extra : ''}`, src);
const L85 = 'List of ThunderCats (1985 TV series) episodes';
const COMICS = 'ThunderCats (comics)';
const wild = (id: string, title: string, date: string, end: string | null, quote: string, extra: string): SeedTitle => ({
  id, title, type: 'comic', wiki: null, continuity: 'tc-wildstorm-comics', studio: 'wildstorm', platform: 'print-comic', chars: [],
  notes: `WildStorm miniseries; Wikipedia calls the five WildStorm miniseries "non-canon" (ThunderCats article). ${extra} Only the years are given for publication, so the release is year precision.`,
  units: [{ key: '', label: 'Miniseries', iu: undated([TCC, TC]), rel: { date, end, src: COMICS, note: `Wikipedia ThunderCats (comics): ${quote}` } }],
});

export const SEED: SeedTitle[] = [
  {
    id: 'tc-series-1985', title: 'ThunderCats', type: 'animated-series', wiki: 'ThunderCats (1985 TV series)',
    continuity: 'tc-1985', studio: 'rankin-bass-animated-entertainment', platform: 'first-run-syndication', chars: [],
    notes: 'Infobox: num_episodes 130, 4 seasons, network syndication, first_aired 1985-01-23, last_aired 1989-09-29. The episode list overview adds the five-episode "ThunderCats - Ho!" run (1986) between seasons 1 and 2, giving 65+5+20+20+20 = 130.',
    units: [
      { key: 's1', label: 'Season 1 (1985)', season: 1, episodes: 65, iu: undated([T85, T85L]),
        rel: { date: '1985-01-23', end: '1985-12-20', src: L85, note: 'Wikipedia episode list overview: episodes1 = 65, start1 = {{Start date|1985|1|23}}, end1 = {{End date|1985|12|20}}.' } },
      { key: 'ho', label: 'ThunderCats Ho! (1986)', episodes: 5, iu: undated([T85, T85L]),
        rel: { date: '1986-10-01', end: '1986-10-01', src: L85, note: 'Wikipedia episode list overview: episodes2 = 5, start2 = end2 = {{Start date|1986|10|1}}, linked as "ThunderCats - Ho!" (1986). Not a numbered season in the infobox count.' } },
      { key: 's2', label: 'Season 2 (1987)', season: 2, episodes: 20, iu: undated([T85, T85L]),
        rel: { date: '1987-09-17', end: '1987-10-09', src: L85, note: 'Wikipedia episode list overview: episodes3 = 20, start3 = {{Start date|1987|9|17}}, end3 = {{Start date|1987|10|9}}.' } },
      { key: 's3', label: 'Season 3 (1988)', season: 3, episodes: 20, iu: undated([T85, T85L]),
        rel: { date: '1988-09-05', end: '1988-09-30', src: L85, note: 'Wikipedia episode list overview: episodes4 = 20, start4 = {{Start date|1988|9|5}}, end4 = {{Start date|1988|9|30}}.' } },
      { key: 's4', label: 'Season 4 (1989)', season: 4, episodes: 20, iu: undated([T85, T85L]),
        rel: { date: '1989-09-04', end: '1989-09-29', src: L85, note: 'Wikipedia episode list overview: episodes5 = 20, start5 = {{Start date|1989|9|4}}, end5 = {{Start date|1989|9|29}}; the infobox last_aired is 1989-09-29.' } },
    ],
  },
  {
    id: 'tc-series-2011', title: 'ThunderCats (2011)', type: 'animated-series', wiki: 'ThunderCats (2011 TV series)',
    continuity: 'tc-2011', studio: 'warner-bros-animation', platform: 'cartoon-network', chars: [],
    links: [{ to: 'tc-series-1985', kind: 'reboot-of', note: 'Wikipedia category "American animated television series reboots"; the article says it "differs greatly from" the 1980s show although a cited headline calls it "more sequel than reboot".' }],
    notes: 'Infobox: 1 season, 26 episodes; first_aired 2011-07-29, last_aired 2012-06-16. The only season is one unit.',
    units: [{ key: '', label: 'Season 1 (2011–12)', season: 1, episodes: 26, iu: undated([T11]),
      rel: { date: '2011-07-29', end: '2012-06-16', src: 'ThunderCats (2011 TV series)', note: 'Wikipedia infobox: first_aired = {{start date|2011|7|29}}, last_aired = {{end date|2012|6|16}}, num_episodes = 26.' } }],
  },
  {
    id: 'tc-roar', title: 'ThunderCats Roar', type: 'animated-series', wiki: 'ThunderCats Roar',
    continuity: 'tc-roar', studio: 'warner-bros-animation', platform: 'cartoon-network', chars: [],
    links: [{ to: 'tc-series-1985', kind: 'reboot-of', note: 'Wikipedia category "American animated television series reboots"; the page says its "premise is similar to the original".' }],
    notes: 'Infobox: 1 season, 52 episodes, first_aired 2020-02-22 (television), last_aired 2020-12-05. The infobox footnote says the first episode "was released online on the CN app on January 10, 2020", so the first public release is used.',
    units: [{ key: '', label: 'Season 1 (2020)', season: 1, episodes: 52, iu: undated([TR]),
      rel: { date: '2020-01-10', end: '2020-12-05', src: 'ThunderCats Roar', note: 'Wikipedia infobox: first_aired = {{start date|2020|2|22}} with a note that the first episode "was released online on the CN app on January 10, 2020"; last_aired = {{end date|2020|12|5}}. The earlier online date is used as the first public release.' } }],
  },
  {
    id: 'tc-comic-star-1985', title: 'ThunderCats (Star Comics)', type: 'comic', wiki: null,
    continuity: 'tc-star-marvel-uk-comics', studio: 'star-comics', platform: 'print-comic', chars: [],
    links: [{ to: 'tc-series-1985', kind: 'adapts', note: 'Wikipedia: "a comic book series based on the original television series".' }],
    notes: 'Wikipedia: Star Comics published the first issue in December 1985, bimonthly for 8 issues then monthly, ending in June 1988; 24 issues in total.',
    units: [{ key: '', label: 'Series (24 issues, 1985–88)', iu: undated([TCC, TC]),
      rel: { date: '1985-12', end: '1988-06', src: COMICS, note: 'Wikipedia ThunderCats (comics): "In December of 1985, Star Comics published the first issue of ThunderCats ... ending in June of 1988."' } }],
  },
  {
    id: 'tc-comic-marvel-uk', title: 'ThunderCats (Marvel UK)', type: 'comic', wiki: null,
    continuity: 'tc-star-marvel-uk-comics', studio: 'marvel-uk', platform: 'print-comic', chars: [],
    links: [{ to: 'tc-series-1985', kind: 'adapts', note: 'Wikipedia: "based on the original television series".' }],
    notes: 'Wikipedia: Marvel UK published issue 1 in March 1987 and the final issue (#129) in January 1991.',
    units: [{ key: '', label: 'Series (129 issues, 1987–91)', iu: undated([TCC, TC]),
      rel: { date: '1987-03', end: '1991-01', src: COMICS, note: 'Wikipedia ThunderCats (comics): Marvel UK "published the first issue of their line of ThunderCats comics in March of 1987" and #129 "the final issue, in January of 1991".' } }],
  },
  wild('tc-comic-reclaiming-thundera', 'ThunderCats: Reclaiming Thundera', '2002', '2003', 'the first miniseries, Reclaiming Thundera, "published between 2002 and 2003".', 'Loosely connected episodes in which Lion-O continues his struggle against Mumm-Ra and the Mutants.'),
  wild('tc-comic-the-return', 'ThunderCats: The Return', '2003', null, 'The Return was "published in 2003".', 'Follow-up to Reclaiming Thundera.'),
  wild('tc-comic-dogs-of-war', 'ThunderCats: Dogs of War', '2003', null, 'The Dogs of War was "also published in 2003".', 'Set many years after earlier events ("many years have passed"); no year is given.'),
  wild('tc-comic-hammerhands-revenge', "ThunderCats: Hammerhand's Revenge", '2003', '2004', 'Hammerhand\'s Revenge was "published between 2003 and 2004".', 'Set during the events of the animated series (Wikipedia).'),
  wild('tc-comic-enemys-pride', "ThunderCats: Enemy's Pride", '2004', null, 'Enemy\'s Pride "was published in 2004".', 'Set during the events of the animated series (Wikipedia).'),
  {
    id: 'tc-comic-dynamite-2024', title: 'ThunderCats (Dynamite)', type: 'comic', wiki: null,
    continuity: 'tc-dynamite-comics', studio: 'dynamite-entertainment', platform: 'print-comic', chars: [],
    notes: 'Written by Declan Shalvey, drawn by Drew Moss (ThunderCats article). Wikipedia says Dynamite obtained the license on October 12, 2023 and the line "will debut in February 2024"; actual publication was not checked, so the month is the announced one. A Cheetara spinoff was announced in April 2024.',
    units: [{ key: '', label: 'Series (announced for 2024)', iu: undated([TCC, TC]),
      rel: { date: '2024-02', end: null, src: COMICS, note: 'Wikipedia ThunderCats (comics): "On October 12, 2023, Dynamite announced that they had obtained the license to make a new line of ThunderCats comics, which will debut in February 2024." Announced date, not independently checked.' } }],
  },
];

// Masters of the Universe (He-Man and She-Ra), hand-written 2026-12-02 from Wikipedia revisions (see data/sources/research/research-masters-of-the-universe.json).
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, id: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${id}`;
const main = { id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true };
const cont = (o: { id: string; name: string; short: string; order: number; description: string; sources: string[]; branches?: Continuity['branches']; notes?: string }): Continuity => ({
  id: o.id, universe: 'masters-of-the-universe', name: o.name, short_name: o.short, order: o.order, kind: 'shared',
  calendar: { kind: 'ordered-only' }, branches: o.branches ?? [main], grouping_schemes: [], alt_orders: [],
  description: o.description, source_urls: o.sources, notes: o.notes ?? '',
});

export const UNIVERSE: Universe = {
  id: 'masters-of-the-universe', name: 'Masters of the Universe', short_name: 'Masters of the Universe', order: 315, enabled: true,
  accent: { primary: '#2E5FA8', secondary: '#D9A21B' }, default_continuity: 'motu-original', data_dir: 'masters-of-the-universe', last_verified: null,
  description: "Mattel's He-Man and She-Ra franchise on screen: the Filmation series, film and specials (with the Revelation sequel on its own branch), the 1987 live-action film, and the 2002, 2018, 2021 and 2026 reboots. Each reboot is its own continuity.", grouping_schemes: [],
};

export const CONTINUITIES: Continuity[] = [
  cont({
    id: 'motu-original', name: 'Original Filmation continuity (1983–1990, Revelation branch)', short: 'Filmation', order: 1,
    description: 'Wikipedia (He-Man and the Masters of the Universe list of episodes): the theatrical movie and Christmas special are "directly in the same continuity as the regular episodes of the show"; The New Adventures of He-Man "existing in the same continuity" and "the final entry in the original Masters of the Universe continuity". Masters of the Universe: Revelation/Revolution is "a sequel to the 1983–1985 series ... while ignoring the events of She-Ra: Princess of Power" and "follows continuity of the original series but branches off into its own continuity from before the events of" The New Adventures, so it sits on its own branch.',
    sources: [W('He-Man_and_the_Masters_of_the_Universe', 1389156926), W('The_New_Adventures_of_He-Man', 1387239969), W('Masters_of_the_Universe_(TV_series)', 1387235237), W('List_of_He-Man_and_the_Masters_of_the_Universe_episodes', 1386644535)],
    branches: [main, { id: 'revelation', label: 'Revelation branch', marker: 'diamond', description: 'Masters of the Universe: Revelation and Revolution: a sequel to the 1983–85 series that ignores She-Ra: Princess of Power and branches off before The New Adventures of He-Man (Wikipedia).', placeable: true, parent: 'main', diverges_at: null, merges_into: null, is_main: false }],
    notes: 'Wikipedia gives no in-universe dates, so every unit is undated and ordered by release; where the Revelation branch attaches is stated only as "before the events of" The New Adventures.',
  }),
  cont({ id: 'motu-1987-film', name: 'Masters of the Universe (1987 live-action film)', short: '1987 film', order: 2, description: 'The Cannon Group live-action film. No source ties it to the animated continuities, so it stands alone.', sources: [W('Masters_of_the_Universe_(1987_film)', 1388001835)] }),
  cont({ id: 'motu-2002', name: 'He-Man and the Masters of the Universe (2002 series)', short: '2002 series', order: 3, description: 'Mike Young Productions reboot (Wikipedia category: American animated television series reboots).', sources: [W('He-Man_and_the_Masters_of_the_Universe_(2002_TV_series)', 1387218622), W('List_of_He-Man_and_the_Masters_of_the_Universe_(2002_TV_series)_episodes', 1363871077)] }),
  cont({ id: 'motu-she-ra-2018', name: 'She-Ra and the Princesses of Power (2018 reboot)', short: 'She-Ra 2018', order: 4, description: 'Wikipedia: "It is a reboot of the 1985 Filmation series She-Ra: Princess of Power".', sources: [W('She-Ra_and_the_Princesses_of_Power', 1387249707), W('List_of_She-Ra_and_the_Princesses_of_Power_episodes', 1388929639)] }),
  cont({ id: 'motu-2021-cgi', name: 'He-Man and the Masters of the Universe (2021 CGI series)', short: '2021 CGI series', order: 5, description: 'Netflix reboot of the original series; distinct from the July 2021 Revelation sequel (Wikipedia hatnote: "the September 2021 reboot of the original series").', sources: [W('He-Man_and_the_Masters_of_the_Universe_(2021_TV_series)', 1387218637)] }),
  cont({ id: 'motu-2026-film', name: 'Masters of the Universe (2026 film)', short: '2026 film', order: 6, description: 'Amazon MGM Studios film directed by Travis Knight. Wikipedia: it is "a reboot of the 1987 Cannon version" (1987 film article) while the director said it should work as a standalone film.', sources: [W('Masters_of_the_Universe_(2026_film)', 1388937634), W('Masters_of_the_Universe_(1987_film)', 1388001835)] }),
];

export const STUDIOS: Studio[] = ([
  ['mattel-television', 'Mattel Television'],
  ['powerhouse-animation-studios', 'Powerhouse Animation Studios'],
  ['parafrance-communications', 'Parafrance Communications'],
  ['mike-young-productions', 'Mike Young Productions'],
  ['the-cannon-group', 'The Cannon Group, Inc.'],
] as [string, string][]).map(([id, label]) => ({ id, label, kind: 'studio' as const, short_label: null, parent: null, group: null, active: null, note: '' }));
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR: string[] = [];

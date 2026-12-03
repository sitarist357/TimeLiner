// Hercule Poirot: Christie's books, Sophie Hannah's authorised continuations, and each screen line (ITV, Branagh, Ustinov, Finney, Trevor, Tony Randall).
// Hand-written 2026-12-03 from Wikipedia (see data/sources/research/research-poirot.json).
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const branch = [{ id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }];
const cont = (id: string, order: number, name: string, short_name: string, description: string, source_urls: string[], notes = ''): Continuity => ({
  id, universe: 'poirot', name, short_name, order, kind: 'shared', calendar: { kind: 'gregorian' }, branches: branch,
  grouping_schemes: [], alt_orders: [], description, source_urls, notes,
});

export const UNIVERSE: Universe = {
  id: 'poirot', name: 'Hercule Poirot', short_name: 'Poirot', order: 338, enabled: true,
  accent: { primary: '#8B6B2E', secondary: '#1C2B4A' }, default_continuity: 'poirot-christie-books', data_dir: 'poirot', last_verified: null,
  description: "Agatha Christie's Belgian detective Hercule Poirot: the 33 novels and the Poirot short-story collections, Sophie Hannah's authorised continuation novels, and every screen line as its own continuity (ITV's Agatha Christie's Poirot with David Suchet, Kenneth Branagh's films, Peter Ustinov's films, Albert Finney's 1974 film, Austin Trevor's 1930s films and the 1965 Alphabet Murders). Screen adaptations link back to their source books.",
  grouping_schemes: [],
};
export const CONTINUITIES: Continuity[] = [
  cont('poirot-christie-books', 1, "Agatha Christie's Poirot books", 'Christie books',
    "Christie's 33 Poirot novels (The Mysterious Affair at Styles, 1920, to Curtain, 1975) and the five collections made up wholly of Poirot stories (Poirot Investigates, Murder in the Mews, The Labours of Hercules, The Under Dog and Other Stories, Poirot's Early Cases). Wikipedia: Poirot \"first appeared in The Mysterious Affair at Styles, published in 1920, and exited in Curtain, published in 1975\". Order is by first book publication; Curtain was written in the 1940s but published last.",
    [W('Hercule_Poirot', 1388607940), W('Agatha_Christie%27s_Poirot', 1387272715)],
    "Christie's novels are set contemporaneously with the time of writing (Wikipedia, Agatha Christie's Poirot), so story years are mostly not stated and are left relative except Styles (1916, Hercule Poirot article) and Murder in Mesopotamia (three years before its 1936 publication). Release dates are the first BOOK publication anywhere (US or UK edition, the source says which); earlier magazine serialisations are mentioned in each title's notes but not used as the release date."),
  cont('poirot-hannah-books', 2, "Sophie Hannah's Poirot continuation novels", 'Hannah continuations',
    "Hannah's \"continuation novels sanctioned by the estate of Agatha Christie\" (The Monogram Murders, 2014, onward), narrated by her own character Inspector Edward Catchpool. Kept apart from Christie's books because they are authorised continuations by a different author (judgement call); each links to the Christie novel it is set after where the source says so.",
    [W('Sophie_Hannah', 1372991051), W('The_Monogram_Murders', 1384427660)],
    'Order is by release, which matches the set-in order the articles give (Monogram Murders in 1929, Closed Casket months later).'),
  cont('poirot-itv-suchet', 3, "Agatha Christie's Poirot (ITV, 1989-2013)", 'ITV (Suchet)',
    "ITV's Agatha Christie's Poirot with David Suchet: 13 series and 70 episodes, 8 January 1989 to 13 November 2013. Wikipedia: Suchet played Poirot for 25 years and the series \"adapted every single novel and short story Christie had written about Poirot\". Set mostly in the 1930s.",
    [W('Agatha_Christie%27s_Poirot', 1387272715), W('Hercule_Poirot', 1388607940)],
    'Units are the 13 series in release order. Wikipedia: set \"roughly in chronological order between 1935 and 1939\", with exceptions (Styles narrates a 1917 case in series 3).'),
  cont('poirot-branagh-films', 4, "Kenneth Branagh's Hercule Poirot films", 'Branagh films',
    "Branagh directs and stars as Poirot: Murder on the Orient Express (2017), Death on the Nile (2022) and A Haunting in Venice (2023), each a sequel to the one before (Wikipedia), written by Michael Green. No further film is announced.",
    [W('Hercule_Poirot_(film_series)', 1373368614), W('A_Haunting_in_Venice', 1381195893)]),
  cont('poirot-ustinov-films', 5, "Peter Ustinov's Hercule Poirot films (1978-1988)", 'Ustinov films',
    "Peter Ustinov played Poirot six times between 1978 and 1988: the cinema films Death on the Nile (1978), Evil Under the Sun (1982) and Appointment with Death (1988), and the CBS television films Thirteen at Dinner (1985), Dead Man's Folly (1986) and Murder in Three Acts (1986). The TV films were set in the contemporary era, unlike the earlier period adaptations (Wikipedia).",
    [W('Hercule_Poirot', 1388607940)],
    'Order is by release. The three TV films moved the stories to the 1980s (Wikipedia, Hercule Poirot, Peter Ustinov).'),
  cont('poirot-finney-1974', 6, 'Murder on the Orient Express (1974 film)', 'Finney (1974)',
    "Sidney Lumet's 1974 film with Albert Finney as Poirot, a standalone adaptation (Finney played Poirot only in this film).",
    [W('Murder_on_the_Orient_Express_(1974_film)', 1388390908)]),
  cont('poirot-trevor-films', 7, "Austin Trevor's Poirot films (1931-34)", 'Trevor films',
    "The first screen Poirot, Austin Trevor, in three British Twickenham films: Alibi (1931), Black Coffee (1931) and Lord Edgware Dies (1934).",
    [W('Hercule_Poirot', 1388607940), W('Alibi_(1931_film)', 1347583961), W('Black_Coffee_(1931_film)', 1356628903), W('Lord_Edgware_Dies_(film)', 1372984418)]),
  cont('poirot-alphabet-murders-1965', 8, 'The Alphabet Murders (1965 film)', 'Alphabet Murders (1965)',
    "Tony Randall's 1965 comedy, \"more a satire of Poirot than a straightforward adaptation\" and \"set in modern times\" (Wikipedia, Hercule Poirot); a standalone.",
    [W('The_Alphabet_Murders', 1375556117), W('Hercule_Poirot', 1388607940)]),
];
const studio = (id: string, label: string, kind: Studio['kind'] = 'studio'): Studio => ({ id, label, kind, short_label: null, parent: null, group: null, active: null, note: '' });
export const STUDIOS: Studio[] = [
  studio('john-lane', 'John Lane (publisher)', 'publisher'),
  studio('william-collins-sons', 'William Collins & Sons', 'publisher'),
  studio('collins-crime-club', 'Collins Crime Club', 'imprint'),
  studio('dodd-mead-and-company', 'Dodd, Mead and Company', 'publisher'),
  studio('london-weekend-television', 'London Weekend Television'),
  studio('emi-films', 'EMI Films'),
  studio('twickenham-film-studios', 'Twickenham Film Studios'),
  studio('mgm-british-studios', 'MGM-British Studios'),
];
export const PLATFORMS: Platform[] = [];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR: string[] = [];

// G.I. Joe (the 1982+ A Real American Hero era and its reboots). Wikipedia (G.I. Joe (comic books), oldid 1377298939): IDW's series "is a complete reboot of the property, ignoring the continuity from the Marvel and Devil's Due incarnations".
// Hand-written 2026-12-02 from research (data/sources/research/research-gi-joe.json). Judgement calls are listed in the seed and in DATA_NOTES.
import type { Continuity, Platform, Studio, Tag, Universe } from '../../src/domain/schema.ts';

export const UNIVERSE: Universe = {
  id: 'gi-joe', name: 'G.I. Joe', short_name: 'G.I. Joe', order: 314, enabled: true,
  accent: { primary: '#4B5320', secondary: '#C8102E' }, default_continuity: 'gij-animated-1983', data_dir: 'gi-joe', last_verified: null,
  description: "Hasbro's G.I. Joe: A Real American Hero era: the Sunbow, movie and DiC animated continuity, each later animated series and film series as its own continuity, and the Marvel, Devil's Due, IDW and Skybound comic lines.",
  grouping_schemes: [],
};

const mainBranch = [{ id: 'main', label: 'Main', marker: 'dot' as const, description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }];
const cont = (id: string, order: number, name: string, short_name: string, description: string, source_urls: string[], notes = ''): Continuity => ({
  id, universe: 'gi-joe', name, short_name, order, kind: 'shared', calendar: { kind: 'ordered-only' }, branches: mainBranch,
  grouping_schemes: [], alt_orders: [], description, source_urls, notes,
});
const W = (t: string, o: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${o}`;
const GIJ = W('G.I._Joe', 1384093932);
const COMICS = W('G.I._Joe_(comic_books)', 1377298939);

export const CONTINUITIES: Continuity[] = [
  cont('gij-animated-1983', 1, 'A Real American Hero animated continuity (Sunbow 1983-86, The Movie 1987, DiC 1989-92)', 'Animated (1983-92)',
    'Sunbow/Marvel series, G.I. Joe: The Movie and the DiC series. Wikipedia (1989 TV series): "The DiC series is a continuation of the Sunbow show, though it chose to focus primarily on new characters of the period." The Movie followed the Sunbow series. Calendar: none; order is release order, not an in-universe date.',
    [W('G.I._Joe:_A_Real_American_Hero_(1989_TV_series)', 1387213325), W('G.I._Joe:_A_Real_American_Hero_(1983_TV_series)', 1387213319), GIJ]),
  cont('gij-extreme', 2, 'G.I. Joe Extreme (1995-97)', 'Extreme',
    'Sunbow\'s 1995 series based on a separate toy line (Wikipedia: "an animated series based upon the namesake toy line"). No cited source ties it to the 1980s continuity; its own continuity (judgement).',
    [W('G.I._Joe_Extreme', 1387213308), GIJ]),
  cont('gij-sigma-6', 3, 'G.I. Joe: Sigma 6 (2005-06)', 'Sigma 6',
    'Series for the Sigma 6 toy line, a departure from the 3.75-inch Real American Hero format (Wikipedia). Its own continuity (judgement; no cited source ties it to another).',
    [W('G.I._Joe:_Sigma_6', 1387213348), GIJ]),
  cont('gij-resolute', 4, 'G.I. Joe: Resolute (2009)', 'Resolute',
    'Adult animated web series; Wikipedia (G.I. Joe): "This new series was more realistic and contained graphic violence and dark themes ... a sharp contrast to the relatively lighter-toned animated series that preceded it." Its own continuity (judgement).',
    [W('G.I._Joe:_Resolute', 1387213341), GIJ]),
  cont('gij-renegades', 5, 'G.I. Joe: Renegades (2010-11)', 'Renegades',
    'The Hub series in which "the Joes became fugitives seeking to clear their names while Cobra worked towards world domination under the guise of a pharmaceutical company" (Wikipedia, G.I. Joe). Its own continuity (judgement).',
    [W('G.I._Joe:_Renegades', 1387213338), GIJ]),
  cont('gij-live-action', 6, 'Live-action films: Rise of Cobra and Retaliation (2009, 2013)', 'Live-action films',
    'The 2009 film and its 2013 sequel. Wikipedia (G.I. Joe): of the 2009 film, "the storyline gave a different foundation for the battle between G.I. Joe and Cobra" than the cartoons.',
    [W('G.I._Joe:_The_Rise_of_Cobra', 1388424106), W('G.I._Joe:_Retaliation', 1381929706), GIJ]),
  cont('gij-snake-eyes', 7, 'Snake Eyes (2021 reboot)', 'Snake Eyes (2021)',
    'Wikipedia (G.I. Joe): "A reboot, Snake Eyes ... The film tells an origin story of the title character."',
    [W('Snake_Eyes_(2021_film)', 1384388662), GIJ]),
  cont('gij-comics-arah', 8, 'A Real American Hero comics: Marvel 1982-94, IDW revival, Skybound', 'ARAH comics (Marvel to Skybound)',
    'The main A Real American Hero comic. Wikipedia: IDW\'s 2010 revival "directly picks up from the end of the Marvel Comics series and ignores the Devil\'s Due continuity completely"; Skybound\'s issue #301 (November 2023) resumes "where the IDW revival had left off".',
    [COMICS, W('G.I._Joe:_A_Real_American_Hero_(Marvel_Comics)', 1385503125), W('G.I._Joe:_A_Real_American_Hero_(Skybound_Entertainment)', 1387415032)]),
  cont('gij-comics-ddp', 9, "Devil's Due comics (2001-07)", "Devil's Due",
    'Wikipedia: Devil\'s Due\'s series "picked up seven years after the end of the Marvel Comics series"; America\'s Elite "picked up the story one year after" it. Hasbro: "It can be viewed as a continuation of the 80\'s continuity, or as an alternate universe that was inspired by the 80\'s continuity." Kept as its own continuity, linked to the Marvel run, not merged.',
    [COMICS, W('G.I._Joe:_A_Real_American_Hero_(Devil\'s_Due_Publishing)', 1386964473), W('G.I._Joe:_America\'s_Elite', 1370692909)]),
  cont('gij-comics-idw', 10, 'IDW reboot comics (2008-2018)', 'IDW reboot',
    'Wikipedia: IDW\'s G.I. Joe series "is a complete reboot of the property, ignoring the continuity from the Marvel and Devil\'s Due incarnations of the comic".',
    [COMICS, W('G.I._Joe_(IDW_Publishing)', 1382867714)]),
  cont('gij-comics-energon', 11, 'Skybound Energon Universe comics (2023-)', 'Energon Universe',
    'Wikipedia: Skybound "would be launching a new shared universe, the Energon Universe, that would include G.I. Joe, Transformers, and a new original property, Void Rivals". A shared universe with other franchises; only the G.I. Joe titles are here.',
    [COMICS, W('G.I._Joe_(Skybound_Entertainment)', 1384335674)]),
];

const st = (id: string, label: string, kind: Studio['kind'], short_label: string | null = null): Studio => ({ id, label, kind, short_label, parent: null, group: null, active: null, note: '' });
// Already in the registry: sunbow-productions, dic-enterprises, titmouse, paramount-pictures, marvel-comics, idw-publishing, skybound-entertainment.
export const STUDIOS: Studio[] = [
  st('hasbro', 'Hasbro', 'studio'),
  st('4kids-productions', '4Kids Productions', 'studio'),
  st('darby-pop-productions', 'Darby Pop Productions', 'studio'),
  st('devils-due-publishing', "Devil's Due Publishing", 'publisher', "Devil's Due"),
];
export const PLATFORMS: Platform[] = [
  { id: 'adult-swim-video', label: 'Adult Swim Video', kind: 'streaming', note: 'Adult Swim\'s web video site; Resolute\'s original release.' },
];
export const TAGS: Tag[] = [];
export const FANDOM_PREFIXES = {};
export const SORT_BY_YEAR = CONTINUITIES.map((c) => c.id);

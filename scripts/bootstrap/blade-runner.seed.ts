// Blade Runner seed, hand-written 2026-12-10. Quotes verified verbatim against raw Wikipedia wikitext at the pinned revisions.
// Units are in story order per continuity (no SORT_BY_YEAR). Release dates are given explicitly (rel) with the pinned revision.
import { R, Y, single, type SeedTitle } from './seed-kit.ts';

const W = (t: string, id: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${id}`;
const BR = W('Blade_Runner', 1390557483);
const BR_BO = W('Blade_Runner_Black_Out_2022', 1386409676);
const BR_BL = W('Blade_Runner:_Black_Lotus', 1386409204);
const BR_36 = W('2036:_Nexus_Dawn', 1386409610);
const BR_48 = W('2048:_Nowhere_to_Run', 1386409697);
const BR_49 = W('Blade_Runner_2049', 1389253332);
const BR_99 = W('Blade_Runner_2099', 1390345520);
const DADES = W('Do_Androids_Dream_of_Electric_Sheep%3F', 1389305299);
const EDGE = W('Blade_Runner_2:_The_Edge_of_Human', 1386409105);
const REPL = W('Blade_Runner_3:_Replicant_Night', 1389702639);
const EYE = W('Blade_Runner_4:_Eye_and_Talon', 1386409094);
const G85 = W('Blade_Runner_(1985_video_game)', 1387353672);
const G97 = W('Blade_Runner_(1997_video_game)', 1386409288);
const FR = W('Blade_Runner_(franchise)', 1390091163);

const SHORT_NOTE = 'Article names no platform; its external links list the YouTube video, so YouTube is used.';

export const SEED: SeedTitle[] = [
  // ---------- br-film (films, shorts, series and Titan comics in story order; comics R-113) ----------
  single({
    id: 'blade-runner-origins-comic', title: 'Blade Runner Origins', type: 'comic', wiki: null, continuity: 'br-film', studio: 'titan-comics', platform: 'print-comic',
    notes: 'Titan Comics, written by Mike Johnson, K. Perkins and Mellow Brown. Franchise article only.',
    unitLabel: 'Series',
    iu: Y(2009, '2009', 'stated', 'Franchise article: "it is set in 2009, ten years before Blade Runner".', [FR]),
    rel: { date: '2021-03-10', src: FR, note: 'Franchise article: "On March 10, 2021, Blade Runner Origins was released by Titan Comics."' },
  }),
  single({
    id: 'blade-runner-tokyo-nexus-comic', title: 'Blade Runner: Tokyo Nexus', type: 'comic', wiki: null, continuity: 'br-film', studio: 'titan-comics', platform: 'print-comic',
    notes: 'Titan Comics, written by Kianna Shore and Mellow Brown. First arc Die in Peace from 2024-07-31; second arc To Lose is to Win ran 2026-05-06 to 2026-08-12 (still counted as one series).',
    unitLabel: 'Series',
    iu: Y(2015, '2015', 'stated', 'Franchise article: "it is set in 2015, four years before Blade Runner and six years after Blade Runner Origins".', [FR]),
    rel: { date: '2024-07-31', src: FR, note: 'Franchise article: "On July 31, 2024, Blade Runner: Tokyo Nexus was released by Titan Comics."' },
  }),
  single({
    id: 'blade-runner', title: 'Blade Runner', type: 'film', wiki: 'Blade Runner', continuity: 'br-film', studio: 'the-ladd-company', platform: 'theatrical',
    chars: ['rick-deckard', 'rachael', 'roy-batty', 'gaff'],
    notes: 'Distributed by Warner Bros. (Shaw Brothers in Hong Kong). Hong Kong release 1982-12-22; the US date is used. This is the 1982 theatrical release; later cuts are not separate units.',
    links: [
      { to: 'do-androids-dream-of-electric-sheep', kind: 'adapts', note: 'Wikipedia: "a loose adaptation" of Philip K. Dick\'s novel; separate continuity.' },
      { to: 'blade-runner-2049', kind: 'sequel', note: '' },
    ],
    unitLabel: 'Film',
    iu: Y(2019, 'November 2019', 'stated',
      'Article: "The film is set in a dystopian future Los Angeles of 2019" and "In 2019 L.A., former police officer Rick Deckard is detained by Officer Gaff". The month is from the Cybertruck section: "to coincide with the film\'s setting of November 2019". Year only is modelled.', [BR]),
    rel: { date: '1982-06-25', src: BR, note: 'Wikipedia infobox: 1982-06-25 (United States), 1982-12-22 (Hong Kong)' },
  }),
  single({
    id: 'blade-runner-2019-comic', title: 'Blade Runner 2019', type: 'comic', wiki: null, continuity: 'br-film', studio: 'titan-comics', platform: 'print-comic',
    notes: 'Aahna Ashina series, 12 issues, by Michael Green and Mike Johnson. Franchise article: announced as a comic "that would be set in the film universe", so it is in the films’ timeline (decision R-113).',
    links: [{ to: 'blade-runner', kind: 'shares-characters', note: 'Announced as set in the film universe (Hollywood Reporter, 2018-10-04, per Wikipedia); canon status not stated.' }],
    unitLabel: 'Series',
    iu: Y(2019, '2019', 'inferred', 'Year in the title (as for Black Out 2022). Franchise article: announced as set in the film universe; no set year in the text.', [FR]),
    rel: { date: '2019-07-17', end: '2020-11-18', src: FR, note: 'Franchise article: "The first issue was released on July 17, 2019, with the twelfth and final issue released on November 18, 2020."' },
  }),
  single({
    id: 'blade-runner-black-out-2022', title: 'Blade Runner Black Out 2022', type: 'one-shot', wiki: 'Blade Runner Black Out 2022', continuity: 'br-film', studio: 'cygamespictures', platform: 'crunchyroll',
    notes: 'Japanese anime short directed by Shinichiro Watanabe, 15 minutes per the infobox. Also aired on Adult Swim Toonami on 2021-11-26.',
    links: [{ to: 'blade-runner-2049', kind: 'feeds-into', note: 'Wikipedia: one of three short films that "serve as prequels to the live-action film Blade Runner 2049".' }],
    unitLabel: 'Short film',
    iu: R('2022', 'The year is in the title. The article prose gives no year; the Black Lotus article places Black Lotus "ten years into the aftermath of Blade Runner: Black Out 2022", which is consistent with 2022 given its stated 2032. Treated as 2022, inferred.', [BR_BO, BR_BL]),
    rel: { date: '2017-09-27', src: BR_BO, note: 'Wikipedia: "It debuted on September 27, 2017 on Crunchyroll."; infobox 2017-09-27' },
  }),
  single({
    id: 'blade-runner-2029-comic', title: 'Blade Runner 2029', type: 'comic', wiki: null, continuity: 'br-film', studio: 'titan-comics', platform: 'print-comic',
    notes: 'Titan Comics, continues the Blade Runner 2019 series.',
    unitLabel: 'Series',
    iu: Y(2029, '2029', 'inferred', 'Year in the title. Franchise article: "a sequel to Blade Runner 2019, continuing the 2019 series of comics".', [FR]),
    rel: { date: '2020-12-16', src: FR, note: 'Franchise article: "On December 16, 2020, a sequel to Blade Runner 2019 was released."' },
  }),
  {
    id: 'blade-runner-black-lotus', title: 'Blade Runner: Black Lotus', type: 'animated-series', wiki: 'Blade Runner: Black Lotus', continuity: 'br-film', studio: 'alcon-television-group', platform: 'adult-swim',
    chars: [],
    notes: '13 episodes (infobox num_episodes). Aired on Adult Swim Toonami; Crunchyroll streamed it in Japanese with English subtitles. A behind-the-scenes special on 2021-11-07 is not an episode and is not included.',
    links: [{ to: 'blade-runner-black-out-2022', kind: 'continues', note: 'Set "ten years into the aftermath of Blade Runner: Black Out 2022, but before 2036: Nexus Dawn".' }],
    units: [{
      key: 's1', label: 'Season 1', season: 1, episodes: 13,
      iu: Y(2032, '2032', 'stated', 'Article: "Black Lotus takes place in Los Angeles in 2032, ten years into the aftermath of Blade Runner: Black Out 2022, but before 2036: Nexus Dawn".', [BR_BL]),
      rel: { date: '2021-11-14', end: '2022-02-06', src: BR_BL, note: 'Wikipedia infobox: 2021-11-14, 2022-02-06; "The series aired from November 14, 2021, to February 6, 2022."' },
    }],
  },
  single({
    id: 'blade-runner-black-lotus-comic', title: 'Blade Runner: Black Lotus (comic)', type: 'comic', wiki: null, continuity: 'br-film', studio: 'titan-comics', platform: 'print-comic',
    notes: 'Titan Comics, written by Nancy Collins; arcs Leaving L.A. (2022) and Las Vegas (2025-26).',
        unitLabel: 'Series',
    iu: R('After the Black Lotus anime', 'Franchise article: "it is set after the events of the Blade Runner: Black Lotus animated series". No year is given.', [FR]),
    rel: { date: '2022-04-28', src: FR, note: 'Franchise article: "On April 28, 2022, Blade Runner: Black Lotus was released by Titan Comics."' },
  }),
  single({
    id: 'blade-runner-2036-nexus-dawn', title: '2036: Nexus Dawn', type: 'one-shot', wiki: '2036: Nexus Dawn', continuity: 'br-film', studio: 'alcon-entertainment', platform: 'youtube',
    chars: ['niander-wallace'],
    notes: `Six-minute short, directed by Luke Scott, featuring Jared Leto as Niander Wallace. ${SHORT_NOTE}`,
    links: [{ to: 'blade-runner-2049', kind: 'feeds-into', note: 'Wikipedia: one of three prequel shorts to Blade Runner 2049.' }],
    unitLabel: 'Short film',
    iu: Y(2036, '2036', 'stated', 'Article: "The film takes place in Los Angeles in 2036, 13 years before the events of Blade Runner 2049."', [BR_36]),
    rel: { date: '2017-08-30', src: BR_36, note: 'Wikipedia: "The short was released on August 30, 2017"; infobox 2017-08-30' },
  }),
  single({
    id: 'blade-runner-2039-comic', title: 'Blade Runner 2039', type: 'comic', wiki: null, continuity: 'br-film', studio: 'titan-comics', platform: 'print-comic',
    notes: 'Titan Comics, written by Mike Johnson; completes the Aahna Ashina series.',
    unitLabel: 'Series',
    iu: Y(2039, '2039', 'inferred', 'Year in the title; franchise article: "set ten years after Blade Runner 2029".', [FR]),
    rel: { date: '2022-12-07', src: FR, note: 'Franchise article: "On December 7, 2022, Blade Runner 2039 was released by Titan Comics."' },
  }),
  single({
    id: 'blade-runner-2048-nowhere-to-run', title: '2048: Nowhere to Run', type: 'one-shot', wiki: '2048: Nowhere to Run', continuity: 'br-film', studio: 'alcon-entertainment', platform: 'youtube',
    notes: `Six-minute short. ${SHORT_NOTE}`,
    links: [{ to: 'blade-runner-2049', kind: 'feeds-into', note: 'Wikipedia: one of three prequel shorts to Blade Runner 2049.' }],
    unitLabel: 'Short film',
    iu: Y(2048, '2048', 'stated', 'Article: "The film takes place in Los Angeles in 2048, one year before the events of Blade Runner 2049".', [BR_48]),
    rel: { date: '2017-09-16', src: BR_48, note: 'Wikipedia infobox: 2017-09-16 (United States)' },
  }),
  single({
    id: 'blade-runner-2049', title: 'Blade Runner 2049', type: 'film', wiki: 'Blade Runner 2049', continuity: 'br-film', studio: 'alcon-entertainment', platform: 'theatrical',
    chars: ['officer-k', 'rick-deckard', 'niander-wallace', 'joi', 'rachael'],
    notes: 'Distributed by Warner Bros. (US/Canada) and Sony Pictures Releasing International. The Dolby Theatre premiere was 2017-10-03; the US release date is used.',
    links: [{ to: 'blade-runner-2099', kind: 'sequel', note: '' }],
    unitLabel: 'Film',
    iu: Y(2049, '2049', 'stated', 'Article: "In 2049 Los Angeles, bioengineered humans known as replicants are still used for slave labor."', [BR_49]),
    rel: { date: '2017-10-06', src: BR_49, note: 'Wikipedia: "The film was released by Warner Bros. in North America on October 6, 2017."' },
  }),
  {
    id: 'blade-runner-2099', title: 'Blade Runner 2099', type: 'series', wiki: 'Blade Runner 2099', continuity: 'br-film', studio: 'amazon-mgm-studios', platform: 'prime-video',
    chars: [],
    notes: 'Miniseries, 8 episodes (infobox num_episodes), created by Silka Luisa. Released in full on 2026-11-25, so it is a released title as of 2026-12-10. Revision is recent; re-verify on the next audit.',
    links: [{ to: 'blade-runner-2049', kind: 'continues', note: 'Wikipedia: "a sequel to the films Blade Runner (1982) and Blade Runner 2049".' }],
    units: [{
      key: 's1', label: 'Season 1', season: 1, episodes: 8,
      iu: Y(2099, '2099', 'stated', 'Article: "In 2099 Los Angeles, the balance of power has shifted as Replicants, formerly oppressed and exploited by humanity, have become the dominant social class".', [BR_99]),
      rel: { date: '2026-11-25', src: BR_99, note: 'Wikipedia: "premiered on Amazon Prime Video with all eight episodes released on November 25, 2026."; infobox 2026-11-25' },
    }],
  },

  // ---------- br-novel ----------
  single({
    id: 'do-androids-dream-of-electric-sheep', title: 'Do Androids Dream of Electric Sheep?', type: 'novel', wiki: 'Do Androids Dream of Electric Sheep?', continuity: 'br-novel', studio: 'doubleday', platform: 'print-hardcover',
    chars: ['rick-deckard', 'rachael'],
    notes: 'Philip K. Dick, 1968, 210 pages per the infobox. Later printings are retitled Blade Runner: Do Androids Dream of Electric Sheep?. Publication month is not in the article, so the release is year-only.',
    unitLabel: 'Novel', pages: 210,
    iu: Y(1992, '1992 (2021 in later editions)', 'disputed', 'Plot section: "In 1992" with the footnote "2021 in later editions". The editions disagree on the year, so this is disputed; the first-edition year 1992 is used.', [DADES]),
    rel: { date: '1968', src: DADES, note: 'Wikipedia infobox: publication_date = 1968 (year only).' },
  }),

  // ---------- br-jeter ----------
  single({
    id: 'blade-runner-2-the-edge-of-human', title: 'Blade Runner 2: The Edge of Human', type: 'novel', wiki: 'Blade Runner 2: The Edge of Human', continuity: 'br-jeter', studio: 'bantam-books', platform: 'print-hardcover',
    chars: ['rick-deckard', 'rachael'],
    notes: 'K. W. Jeter. Bantam (first US trade edition), Orion (UK). Wikipedia: "a continuation of both the film Blade Runner and the novel".',
    links: [{ to: 'blade-runner', kind: 'continues', note: 'Continues the 1982 film (and the novel); not shown to agree with Blade Runner 2049.' }],
    unitLabel: 'Novel', pages: 340,
    iu: R('Several months after Blade Runner', 'Plot: "Several months after the events depicted in Blade Runner". No calendar year is given.', [EDGE]),
    rel: { date: '1995-10-01', src: EDGE, note: 'Wikipedia infobox: publication_date = October 1, 1995.' },
  }),
  single({
    id: 'blade-runner-3-replicant-night', title: 'Blade Runner 3: Replicant Night', type: 'novel', wiki: 'Blade Runner 3: Replicant Night', continuity: 'br-jeter', studio: 'bantam-spectra', platform: 'print-paperback',
    chars: ['rick-deckard', 'rachael'],
    notes: 'K. W. Jeter, 1996 (year only). Follows the events of The Edge of Human.',
    unitLabel: 'Novel', pages: 277,
    iu: R('After The Edge of Human', 'Article: "Following the events of The Edge of Human, Rick Deckard travels off-world with Sarah Tyrell". No calendar year is given.', [REPL]),
    rel: { date: '1996', src: REPL, note: 'Wikipedia infobox: publication_date = 1996 (year only).' },
  }),
  single({
    id: 'blade-runner-4-eye-and-talon', title: 'Blade Runner 4: Eye and Talon', type: 'novel', wiki: 'Blade Runner 4: Eye and Talon', continuity: 'br-jeter', studio: 'bantam-spectra', platform: 'print-paperback',
    chars: [],
    notes: 'K. W. Jeter, 2000 (year only), "published in 2000 as a paperback original"; third and final instalment of the continuation series.',
    unitLabel: 'Novel', pages: 288,
    iu: R('After Replicant Night', 'Article: "the third and final installment in the authorized Blade Runner continuation series, following Blade Runner 3: Replicant Night (1996)". No calendar year is given.', [EYE]),
    rel: { date: '2000', src: EYE, note: 'Wikipedia infobox: publication_date = 2000 (year only).' },
  }),

  // ---------- br-games ----------
  single({
    id: 'blade-runner-1985-game', title: 'Blade Runner (1985 game)', type: 'video-game', wiki: 'Blade Runner (1985 video game)', continuity: 'br-games', studio: 'crl-group', platform: 'commodore-64',
    notes: 'Shoot-em-up by Andy Stodart and Ian Foster, published by CRL Group PLC for Commodore 64, ZX Spectrum and Amstrad CPC. Wikipedia: "loosely inspired by the 1982 film"; music inspired by Vangelis\' soundtrack. Year-only release.',
    links: [{ to: 'blade-runner', kind: 'adapts', note: 'Wikipedia: "a 1985 shoot \'em up game loosely inspired by the 1982 film".' }],
    unitLabel: 'Game',
    iu: R('Film premise (no year given)', 'Plot: "similar to the associated movie" (replicants banned from Earth, bounty hunters). No in-universe year is stated.', [G85]),
    rel: { date: '1985', src: G85, note: 'Wikipedia infobox: released = 1985 (year only).' },
  }),
  single({
    id: 'blade-runner-1997-game', title: 'Blade Runner (1997 game)', type: 'video-game', wiki: 'Blade Runner (1997 video game)', continuity: 'br-games', studio: 'westwood-studios', platform: 'windows',
    notes: 'Point-and-click adventure by Westwood Studios, published by Virgin Interactive. Original character Ray McCoy; some film characters appear. Wikipedia: not a direct adaptation of the film. The 2022 Enhanced Edition (Nightdive) is a re-release and not a separate title here.',
    links: [{ to: 'blade-runner', kind: 'shares-characters', note: 'Set in 2019 Los Angeles with new and film characters; "not a direct adaptation" of the film.' }],
    unitLabel: 'Game',
    iu: Y(2019, '2019', 'stated', 'Article: "Set in 2019 Los Angeles, the game tells the story of Ray McCoy". Kept in its own continuity, not merged with the film order.', [G97]),
    rel: { date: '1997-11-13', src: G97, note: 'Wikipedia infobox: NA: November 13, 1997 (North America).' },
  }),
  single({
    id: 'blade-runner-revelations', title: 'Blade Runner: Revelations', type: 'video-game', wiki: null, continuity: 'br-games', studio: 'seismic-games', platform: 'google-daydream',
    notes: 'VR game by Seismic Games, published by Alcon Entertainment (franchise article game table). No article of its own, so only the year 2018 is sourced. Wikipedia: the 1997 and 2018 games "feature new characters and branching storylines based on the Blade Runner world".',
    unitLabel: 'Game',
    iu: R('Unstated', 'The franchise article gives no in-universe year or placement.', [FR]),
    rel: { date: '2018', src: FR, note: 'Wikipedia franchise article game table: 2018, Seismic Games, Alcon Entertainment, Google Daydream (year only).' },
  }),

];

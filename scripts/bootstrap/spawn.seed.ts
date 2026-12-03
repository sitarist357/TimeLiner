// Spawn seed, hand-written 2026-12-03 from Wikipedia revisions cited in each unit (see research-spawn.json).
import type { SeedIU, SeedTitle } from './seed-kit.ts';
import { R, single } from './seed-kit.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const SC = W('Spawn_(character)', 1388823375), CS = W('Curse_of_the_Spawn', 1379945349), HS = W('Hellspawn', 1357982452), SB = W('Spawn/Batman', 1375894895), ST = W('Sam_and_Twitch', 1388004058);
const FILM = W('Spawn_(1997_film)', 1388750260), TV = W("Todd_McFarlane's_Spawn", 1388372012);
const rel = (date: string | null, end: string | null, src: string | null, note: string) => ({ date, end, src, note });
const UNDATED = (src: string[], extra = ''): SeedIU => R('Undated', `No in-universe year is given in the cited sources, so year is null and precision is relative.${extra ? ' ' + extra : ''}`, src);
const LIST = 'Wikipedia Spawn (character), list of comics, spin-offs and crossovers';

export const SEED: SeedTitle[] = [
  single({
    id: 'spawn-comic-series', title: 'Spawn', type: 'comic', wiki: 'Spawn (character)', continuity: 'spawn-comics', studio: 'image-comics', platform: 'print-comic', chars: [],
    notes: "Todd McFarlane's monthly Image Comics series about Al Simmons, a government assassin who becomes the Hellspawn Spawn. The first issue sold 1.7 million copies; the 300th issue made it the longest-running independent comic book series. Still publishing (issue 350 is referenced in the article).",
    unitLabel: 'Ongoing series', iu: UNDATED([SC]),
    rel: rel('1992-05', null, SC, 'Wikipedia Spawn (character) infobox: debut = Spawn #1 (May 1992); series is ongoing'),
  }),
  single({
    id: 'spawn-batman', title: 'Spawn/Batman', type: 'comic', wiki: 'Spawn/Batman', continuity: 'spawn-comics', studio: 'image-comics', platform: 'print-comic', tier: 'adjacent', chars: [],
    notes: 'Intercompany one-shot crossover with DC Comics, written by Frank Miller with art by Todd McFarlane. The list article calls it "part of Spawn and Miller\'s Dark Knight universe canon"; it is marked adjacent here because it is a crossover with a character from another publisher.',
    unitLabel: 'One-shot', iu: UNDATED([SB, SC]),
    rel: rel('1994', null, SB, 'Wikipedia Spawn/Batman infobox: date = 1994 (year only)'),
  }),
  single({
    id: 'spawn-curse-of-the-spawn', title: 'Curse of the Spawn', type: 'comic', wiki: 'Curse of the Spawn', continuity: 'spawn-comics', studio: 'image-comics', platform: 'print-comic', chars: [],
    notes: "Spin-off monthly series (29 issues) that introduced other Hellspawn and characters into the Image Universe; the first four issues follow Daniel Llanso some 400 years in the future.",
    unitLabel: 'Series (29 issues)', iu: UNDATED([CS], 'The first four issues are set about 400 years in the future (Wikipedia), but no year is given; the series is placed by release.'),
    rel: rel('1996-09', '1999-03', CS, 'Wikipedia Curse of the Spawn infobox: date = September 1996 - March 1999, issues = 29'),
  }),
  single({
    id: 'spawn-sam-and-twitch', title: 'Sam & Twitch', type: 'comic', wiki: 'Sam and Twitch', continuity: 'spawn-comics', studio: 'image-comics', platform: 'print-comic', chars: [],
    notes: "Spin-off series (26 issues) about the NYPD homicide detectives Sam Burke and Twitch Williams, who first appeared in Spawn #1. Case Files: Sam & Twitch continued it (2003-06) and a new ongoing Sam and Twitch: Case Files started in 2024 (list article; not separate units here).",
    unitLabel: 'Series (26 issues)', iu: UNDATED([SC, ST]),
    rel: rel('1999', '2004', SC, LIST + ': "Sam & Twitch (1999-2004) ... 26 issues" (years only)'),
  }),
  single({
    id: 'spawn-hellspawn', title: 'Hellspawn', type: 'comic', wiki: 'Hellspawn', continuity: 'spawn-comics', studio: 'image-comics', platform: 'print-comic', chars: [],
    notes: 'Avant-garde spin-off inspired by Spawn, originally by writer Brian Michael Bendis and artist Ashley Wood; 16 issues.',
    unitLabel: 'Series (16 issues)', iu: UNDATED([HS]),
    rel: rel('2000', '2003', HS, 'Wikipedia Hellspawn infobox: date = 2000-2003, issues = 16 (years only)'),
  }),
  single({
    id: 'spawn-spawns-universe', title: "Spawn's Universe", type: 'one-shot', wiki: null, continuity: 'spawn-comics', studio: 'image-comics', platform: 'print-comic', chars: [],
    notes: "Oversized one-shot special by Todd McFarlane that set up the three new monthly titles King Spawn, Gunslinger Spawn and The Scorched. It has no article of its own; the date and description come from the Spawn character article's list.",
    unitLabel: 'One-shot', iu: UNDATED([SC]),
    rel: rel('2021-06', null, SC, LIST + ': "Starting in June 2021, a one-shot titled Spawn\'s Universe #1 was released"'),
  }),
  single({
    id: 'spawn-king-spawn', title: 'King Spawn', type: 'comic', wiki: 'Spawn (character)', continuity: 'spawn-comics', studio: 'image-comics', platform: 'print-comic', chars: [],
    notes: "First ongoing spin-off of the 2021 Spawn's Universe line (first 24 issues by Sean Lewis and Javier Fernandez, then McFarlane). Ongoing. It has no article of its own, only a list entry in the Spawn character article. Not to be confused with the announced King Spawn film.",
    links: [{ to: 'spawn-spawns-universe', kind: 'spinoff', note: 'Set up by Spawn\'s Universe #1' }],
    unitLabel: 'Ongoing series', iu: UNDATED([SC]),
    rel: rel('2021-08', null, SC, LIST + ': "King Spawn (2021 - present) ... Starting in August 2021"'),
  }),
  single({
    id: 'spawn-gunslinger-spawn', title: 'Gunslinger Spawn', type: 'comic', wiki: 'Spawn (character)', continuity: 'spawn-comics', studio: 'image-comics', platform: 'print-comic', chars: [],
    notes: "Second ongoing series of the 2021 Spawn's Universe line, written by Todd McFarlane and illustrated by Brett Booth, about the Gunslinger Spawn trapped in modern times. Ongoing. No article of its own (list entry).",
    links: [{ to: 'spawn-spawns-universe', kind: 'spinoff', note: 'Set up by Spawn\'s Universe #1' }],
    unitLabel: 'Ongoing series', iu: UNDATED([SC]),
    rel: rel('2021-10', null, SC, LIST + ': "Gunslinger Spawn (2021 - present) ... released in October 2021"'),
  }),
  single({
    id: 'spawn-the-scorched', title: 'The Scorched', type: 'comic', wiki: 'Spawn (character)', continuity: 'spawn-comics', studio: 'image-comics', platform: 'print-comic', chars: [],
    notes: "Third ongoing series of the 2021 Spawn's Universe line, a rotating team of heroes; written by Sean Lewis (from #23 John Layman), art by Stephen Segovia. Ongoing. No article of its own (list entry).",
    links: [{ to: 'spawn-spawns-universe', kind: 'spinoff', note: 'Set up by Spawn\'s Universe #1' }],
    unitLabel: 'Ongoing series', iu: UNDATED([SC]),
    rel: rel('2022-01', null, SC, LIST + ': "The Scorched (2022 - present) ... released in January 2022"'),
  }),
  single({
    id: 'spawn-1997-film', title: 'Spawn', type: 'film', wiki: 'Spawn (1997 film)', continuity: 'spawn-film-1997', studio: 'new-line-cinema', platform: 'theatrical', chars: [],
    notes: 'Live-action adaptation with Michael Jai White as Spawn; reviews were generally negative and it did not start a film series.',
    unitLabel: 'Film', iu: UNDATED([FILM]),
    rel: rel('1997-08-01', null, FILM, 'Wikipedia Spawn (1997 film) infobox: released = 1997-08-01'),
  }),
  {
    id: 'spawn-hbo-animated-series', title: "Todd McFarlane's Spawn", type: 'animated-series', wiki: "Todd McFarlane's Spawn", continuity: 'spawn-hbo-animated', studio: 'hbo-entertainment', platform: 'hbo', chars: [],
    notes: "Adult animated series on HBO (1997-99), 3 seasons of 6 episodes (18 in total); Spawn is voiced by Keith David. It won two Emmys.",
    units: [
      { key: 's1', label: 'Season 1', season: 1, episodes: 6, iu: UNDATED([TV]), rel: rel('1997-05-16', '1997-06-30', TV, "Wikipedia Todd McFarlane's Spawn episode table: first episode 1997-05-16, sixth 1997-06-30") },
      { key: 's2', label: 'Season 2', season: 2, episodes: 6, iu: UNDATED([TV]), rel: rel('1998-05-15', '1998-06-19', TV, 'Wikipedia episode table: first episode 1998-05-15, sixth 1998-06-19') },
      { key: 's3', label: 'Season 3', season: 3, episodes: 6, iu: UNDATED([TV]), rel: rel('1999-05-23', '1999-05-28', TV, 'Wikipedia episode table: first episode 1999-05-23, sixth 1999-05-28 (infobox last_aired = 1999-05-28)') },
    ],
  },
  single({
    id: 'spawn-king-spawn-film', title: 'King Spawn', type: 'film', wiki: 'Spawn (character)', continuity: 'spawn-film-reboot', studio: 'blumhouse-productions', platform: 'theatrical', chars: [],
    notes: 'Announced live-action reboot, to be directed by Todd McFarlane and produced by Blumhouse; Jamie Foxx was reported for the lead in 2018 and Jeremy Renner is named in the article intro. Retitled King Spawn in July 2024. Status is uncertain: Wikipedia says that in September 2026 McFarlane confirmed the film was still in development with Blumhouse but that he had not approved the screenplay. No release date is announced.',
    links: [{ to: 'spawn-1997-film', kind: 'reboot-of', note: 'Wikipedia calls it an upcoming reboot film' }],
    unitLabel: 'Film (in development)', iu: R('Not yet placed (unreleased)', 'The film is unreleased and no source places it in the story.', [SC], 'disputed'),
    rel: { date: null, src: null, note: 'No release date announced; in development per Wikipedia Spawn (character), as of September 2026.' },
  }),
];

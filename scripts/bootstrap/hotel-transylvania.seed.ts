// Hotel Transylvania seed, hand-written 2026-12-03 from Wikipedia revisions cited in each unit (see research-hotel-transylvania.json).
import type { SeedIU, SeedTitle } from './seed-kit.ts';
import { R, single } from './seed-kit.ts';

const W = (t: string, rev: number) => `https://en.wikipedia.org/w/index.php?title=${t}&oldid=${rev}`;
const FR = W('Hotel_Transylvania', 1386625833), H1 = W('Hotel_Transylvania_(film)', 1387842959), H2 = W('Hotel_Transylvania_2', 1388702137);
const H3 = W('Hotel_Transylvania_3:_Summer_Vacation', 1389365251), H4 = W('Hotel_Transylvania:_Transformania', 1388943659), SER = W('Hotel_Transylvania:_The_Series', 1387221317);
const rel = (date: string | null, end: string | null, src: string | null, note: string) => ({ date, end, src, note });
const UNDATED = (src: string[], extra = ''): SeedIU => R('Undated', `No in-universe year is given in the cited sources, so year is null and precision is relative.${extra ? ' ' + extra : ''}`, src);

export const SEED: SeedTitle[] = [
  single({
    id: 'hotel-transylvania-film', title: 'Hotel Transylvania', type: 'animated-film', wiki: 'Hotel Transylvania (film)', continuity: 'hotel-transylvania-films', studio: 'sony-pictures-animation', platform: 'theatrical', chars: [],
    notes: "Count Dracula's hotel for monsters is disrupted when a human, Johnny, falls for his daughter Mavis. Directed by Genndy Tartakovsky.",
    unitLabel: 'Film', iu: UNDATED([H1, FR]),
    rel: rel('2012-09-28', null, H1, 'Wikipedia Hotel Transylvania (film) infobox: released = 2012-09-08 (TIFF, festival, not counted), 2012-09-28 United States'),
  }),
  single({
    id: 'hotel-transylvania-2', title: 'Hotel Transylvania 2', type: 'animated-film', wiki: 'Hotel Transylvania 2', continuity: 'hotel-transylvania-films', studio: 'sony-pictures-animation', platform: 'theatrical', chars: [],
    notes: "Mavis and Johnny's half-human, half-vampire son Dennis, and Dracula's father Vlad.",
    links: [{ to: 'hotel-transylvania-film', kind: 'sequel', note: 'Second film' }],
    unitLabel: 'Film', iu: UNDATED([H2, FR]),
    rel: rel('2015-09-25', null, H2, 'Wikipedia Hotel Transylvania 2 infobox: released = 2015-09-25'),
  }),
  single({
    id: 'hotel-transylvania-puppy', title: 'Puppy!', type: 'animated-film', wiki: null, continuity: 'hotel-transylvania-films', studio: 'sony-pictures-animation', platform: 'theatrical', chars: [],
    notes: 'CG-animated short in which Dennis convinces Dracula to give him a monster-sized puppy, Tinkles. Written and directed by Genndy Tartakovsky, shown with The Emoji Movie. It has no article of its own; the franchise article describes it as a sneak preview of the third film.',
    links: [{ to: 'hotel-transylvania-3', kind: 'feeds-into', note: 'Sneak preview of the third film' }],
    unitLabel: 'Short film', iu: UNDATED([FR], 'Placed between the second and third films because it previews the third.'),
    rel: rel('2017-07-28', null, FR, 'Wikipedia Hotel Transylvania (franchise): the short "was shown in theaters alongside The Emoji Movie, which was released in the United States on July 28, 2017"'),
  }),
  single({
    id: 'hotel-transylvania-3', title: 'Hotel Transylvania 3: Summer Vacation', type: 'animated-film', wiki: 'Hotel Transylvania 3: Summer Vacation', continuity: 'hotel-transylvania-films', studio: 'sony-pictures-animation', platform: 'theatrical', chars: [],
    notes: "Dracula falls for Ericka, a great-granddaughter of Van Helsing, on a monster cruise.",
    links: [{ to: 'hotel-transylvania-2', kind: 'sequel', note: 'Third film' }],
    unitLabel: 'Film', iu: UNDATED([H3, FR]),
    rel: rel('2018-07-13', null, H3, 'Wikipedia Hotel Transylvania 3 infobox: released = 2018-06-13 (Annecy festival, not counted), 2018-07-13 United States'),
  }),
  single({
    id: 'hotel-transylvania-monster-pets', title: 'Monster Pets', type: 'animated-film', wiki: null, continuity: 'hotel-transylvania-films', studio: 'sony-pictures-animation', platform: 'youtube', chars: [],
    notes: "Short in which Dracula tries to find a pet companion for the puppy Tinkles; the first time Brian Hull voices Dracula (Adam Sandler did not return). It has no article of its own; no source places it in the story, so it is placed by release between the third and fourth films.",
    unitLabel: 'Short film', iu: UNDATED([FR]),
    rel: rel('2021-04-09', null, FR, 'Wikipedia Hotel Transylvania (franchise): "played exclusively at Cinemark Theatres the weekend following April 1, 2021 ... and was released online on April 9, 2021" (the chain-exclusive screenings are not counted as a general release)'),
  }),
  single({
    id: 'hotel-transylvania-transformania', title: 'Hotel Transylvania: Transformania', type: 'animated-film', wiki: 'Hotel Transylvania: Transformania', continuity: 'hotel-transylvania-films', studio: 'sony-pictures-animation', platform: 'amazon-prime-video', chars: [],
    notes: "Dracula (now voiced by Brian Hull) is turned into a human and Johnny into a monster. Released on Amazon Prime Video; billed as the final film at the time of release.",
    links: [{ to: 'hotel-transylvania-3', kind: 'sequel', note: 'Fourth film' }],
    unitLabel: 'Film', iu: UNDATED([H4, FR]),
    rel: rel('2022-01-14', null, H4, 'Wikipedia Hotel Transylvania: Transformania infobox: released = 2022-01-14 (Amazon Prime Video)'),
  }),
  single({
    id: 'hotel-transylvania-haunting', title: 'The Haunting of Hotel Transylvania', type: 'animated-film', wiki: null, continuity: 'hotel-transylvania-films', studio: 'sony-pictures-animation', platform: 'theatrical', chars: [],
    notes: 'Announced fifth film, in development (confirmed July 2026): directors Jennifer Kluska and Alan Hawkins, producer Lawrence Jonas. Sony handles North America; Amazon MGM Studios distributes in selected territories. It has no article of its own yet.',
    links: [{ to: 'hotel-transylvania-transformania', kind: 'sequel', note: 'Fifth film' }],
    unitLabel: 'Film (in development)', iu: R('Not yet placed (unreleased)', 'The film is unreleased and no source places it in the story.', [FR], 'disputed'),
    rel: rel('2027-10-08', null, FR, 'Wikipedia Hotel Transylvania (franchise) film table: The Haunting of Hotel Transylvania release date = 2027-10-08 (announced)'),
  }),
  single({
    id: 'hotel-transylvania-motel', title: 'Motel Transylvania', type: 'animated-series', wiki: null, continuity: 'hotel-transylvania-films', studio: 'sony-pictures-animation', platform: 'netflix', chars: [],
    notes: 'Announced Netflix series (June 2024) about Dracula and Mavis opening a motel for humans and monsters in the California desert; Genndy Tartakovsky is involved (August 2025). The release was pushed back to sometime in 2027 (October 2025). No article of its own yet; how it connects to the films is not stated.',
    unitLabel: 'Series (announced)', iu: R('Not yet placed (unreleased)', 'The series is unreleased and no source places it in the story.', [FR], 'disputed'),
    rel: rel('2027', null, FR, 'Wikipedia Hotel Transylvania (franchise): "the release date of the series would be pushed back to sometime in 2027" (year only)'),
  }),
  {
    id: 'hotel-transylvania-the-series', title: 'Hotel Transylvania: The Series', type: 'animated-series', wiki: 'Hotel Transylvania: The Series', continuity: 'hotel-transylvania-series', studio: 'nelvana', platform: 'disney-channel', chars: [],
    notes: 'Animated series by Sony Pictures Animation and Nelvana (Disney Channel in the US); 2 seasons, 52 episodes (97 segments) per the infobox. A prequel following 114-year-old Mavis and her friends while Dracula is at the Vampire Council.',
    links: [{ to: 'hotel-transylvania-film', kind: 'sequel', note: 'Wikipedia: the series serves as a prequel to the 2012 film (set before it)' }],
    units: [
      { key: 's1', label: 'Season 1', season: 1, episodes: 26, iu: UNDATED([SER], 'A prequel to the first film (Wikipedia); no year is stated.'), rel: rel('2017-06-20', null, SER, 'Wikipedia Hotel Transylvania: The Series: "26-episode first season premiered on June 25, 2017, on Disney Channel ..., with the first episode released earlier on June 20, 2017" on the app, YouTube and VOD; end date of the season not given') },
      { key: 's2', label: 'Season 2', season: 2, iu: UNDATED([SER]), rel: rel('2019-10-08', '2020-10-29', SER, 'Wikipedia Hotel Transylvania: The Series: "The second and final season premiered on October 8, 2019 and ran through October 29, 2020"') },
    ],
  },
];

// Comics story-order timelines (R-86). Comics have no in-universe calendar: they run on a sliding timescale, so story
// order follows publication. Instead of one flat "Publication order" block, this:
// - heads Marvel and DC comics timelines by era (Marvel: the publication ages from Wikipedia; DC: its existing
//   "Comics era" grouping, which follows its reboots), via calendar.headings;
// - explains the sliding timescale above each timeline (calendar.note), with sources;
// - adds the few in-universe placements that sources give (data/sources/research/comics-chronology-2026-12-02.json):
//   the Marvel Chronology Project's "Year N" of Marvel Time for 2000s events, DC's missing year (52), Zero Year, etc.
//   All are fan-sourced, so confidence stays "inferred"; nothing gets a calendar date.
// Idempotent. Usage: tsx scripts/migrations/2026-12-02-comics-timeline.ts
import { readFileSync, writeFileSync } from 'node:fs';

const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const write = (f: string, v: unknown) => writeFileSync(f, JSON.stringify(v, null, 2) + '\n');
const W = (p: string) => `https://en.wikipedia.org/wiki/${p.replace(/ /g, '_')}`;

const BREVOORT = 'https://tombrevoort.substack.com/p/145-superman-is-my-religion';
const MDB_SLIDING = 'https://marvel.fandom.com/wiki/Glossary:Sliding_Timescale';
const MCP = 'https://www.chronologyproject.com/calendar.php';
const DCDB_NEW_EARTH = 'https://dc.fandom.com/wiki/New_Earth';
const DCDB_PRIME = 'https://dc.fandom.com/wiki/Prime_Earth';

// Marvel: publication ages (Wikipedia: Golden 1938–1956, Silver 1956–1970, Bronze 1970–1985, Modern 1985–present).
const AGES = [
  { id: 'golden-age', label: 'Golden Age', from: 1938 },
  { id: 'silver-age', label: 'Silver Age', from: 1956 },
  { id: 'bronze-age', label: 'Bronze Age', from: 1970 },
  { id: 'modern-age', label: 'Modern Age', from: 1985 },
];
const AGE_SOURCES = ['Golden Age of Comic Books', 'Silver Age of Comic Books', 'Bronze Age of Comic Books', 'Modern Age of Comic Books'].map(W);
const ageOf = (y: number) => [...AGES].reverse().find((a) => y >= a.from)!.id;

const GENERIC_NOTE = 'No in-universe year: comics run on a sliding timescale, so story order follows publication.';
const AGES_NOTE = 'Headings are the publication ages of American comics (Wikipedia: Golden Age 1938–1956, Silver Age 1956–1970, Bronze Age 1970–1985, Modern Age 1985 to now).';

const MARVEL_NOTES: Record<string, { note: string; headings?: string; src: string[] }> = {
  'marvel-616-comics': {
    headings: 'comics-age',
    note: 'Marvel comics have no in-universe calendar. They run on a sliding timescale: the Fantastic Four\'s origin always lies about 15 years before the present, and everything since is squeezed into that window (Marvel editor Tom Brevoort, 2025; the window was about 13 years in the 2008 Official Handbook and 7 years in the 1980s, per the Marvel Database). Story order therefore follows publication. '
      + AGES_NOTE + ' Some 2000s events also show their year of "Marvel Time" from the fan-run Marvel Chronology Project, which counts the year of Fantastic Four #1 as Year 1.',
    src: [BREVOORT, MDB_SLIDING, W('Floating timeline'), MCP, ...AGE_SOURCES],
  },
  'ultimate-marvel-1610': { headings: 'comics-age', note: `${GENERIC_NOTE} ${AGES_NOTE}`, src: AGE_SOURCES },
  'ultimate-universe-6160': { headings: 'comics-age', note: `${GENERIC_NOTE} ${AGES_NOTE}`, src: AGE_SOURCES },
  'marvel-comics-standalone': { headings: 'comics-age', note: `Separate stories, each in its own reality, listed in publication order. ${AGES_NOTE}`, src: AGE_SOURCES },
  'guardians-earth-691': { note: 'Set in the 31st century of Earth-691 (Marvel Database); no finer in-universe dates, so entries follow publication order.', src: ['https://marvel.fandom.com/wiki/Earth-691'] },
  'marvel-2099-earth-2099': { note: 'Set in a future 2099 that replaced the original 2099 world (Marvel Database, Earth-2099). No finer in-universe dates; publication order.', src: ['https://marvel.fandom.com/wiki/Earth-2099'] },
  'spider-gwen-earth-65': { note: GENERIC_NOTE, src: [] },
  'marvel-zombies-earth-2149': { note: 'No in-universe calendar. Entries follow publication order, except where a source places a prequel before the original series.', src: [] },
  'age-of-apocalypse-earth-295': { note: GENERIC_NOTE, src: [] },
  'old-man-logan': { note: 'A possible future of the Marvel Universe; no in-universe years are given, so entries follow publication order.', src: [W('Old Man Logan')] },
  'squadron-supreme-earth-712': { note: GENERIC_NOTE, src: [] },
  'marvel-knights-2099': { note: 'Set in a future 2099 on a different world from the Marvel 2099 line (Wikipedia, Marvel Knights). No finer in-universe dates; publication order.', src: [W('Marvel Knights')] },
  'new-universe': { headings: 'comics-age', note: `${GENERIC_NOTE} ${AGES_NOTE}`, src: AGE_SOURCES },
  'newuniversal': { note: GENERIC_NOTE, src: [] },
  'marvel-1602': { note: 'Set in the year 1602 (Wikipedia, Marvel 1602). No finer in-universe dates are given, so entries follow publication order.', src: [W('Marvel 1602')] },
  'earth-x': { note: 'A future reality; the sources give no in-universe years, so the trilogy follows publication order.', src: [W('Earth X')] },
  'marvel-adventures': { note: 'Separate all-ages stories, listed in publication order.', src: [] },
  'marvel-2099-comics': {
    note: 'The original Marvel 2099 line (1992–1998, Earth-928; its 2019 relaunch is a separate reality) is set in the future year 2099 (Wikipedia: first planned as "Marvel 2093", one hundred years after the titles launched, then published as Marvel 2099). No finer in-universe dates are given, so entries follow publication order.',
    src: [W('Marvel 2099')],
  },
  'mc2-comics': {
    headings: 'comics-age',
    note: `${GENERIC_NOTE} On Earth-982 the age of heroes began about 15 years earlier than on Earth-616, with the same present day (Marvel Database). ${AGES_NOTE}`,
    src: ['https://marvel.fandom.com/wiki/Earth-982', ...AGE_SOURCES],
  },
};
const DC_NOTES: Record<string, { note: string; headings?: string; src: string[] }> = {
  'dc-comics-main': {
    headings: 'comics-era',
    note: 'DC comics have no in-universe calendar: a sliding timescale applies, so events can only be dated as some years before the current present (DC Database). Story order therefore follows publication, headed by DC\'s eras, which follow its line-wide reboots. The few fixed intervals: after Infinite Crisis the line skipped one year (One Year Later), and the weekly series 52 tells that missing year; the New 52 began "five years" after its heroes first appeared (Justice League #1, 2011); Rebirth (2016) revealed that ten years had been taken from the timeline.',
    src: [DCDB_NEW_EARTH, DCDB_PRIME, 'https://dc.fandom.com/wiki/Infinite_Crisis', 'https://dc.fandom.com/wiki/Justice_League_Vol_2_1', W('Floating timeline')],
  },
  'dc-comics-standalone': { note: 'Separate stories, each standing alone, listed in publication order.', src: [] },
  'dark-knight-earth-31': { note: 'A future Batman reality (Earth-31). No in-universe years; the books follow each other as sequels.', src: ['https://dc.fandom.com/wiki/Earth-31'] },
  'joker-damned': { note: 'Two connected books outside the main line; Damned "begins shortly after the events of Joker" (Wikipedia).', src: [W('Batman: Damned')] },
  'milestone-dakotaverse': { note: GENERIC_NOTE, src: [] },
  'watchmen-comics': { note: 'Watchmen is its own world. The DC main line meets this world in The Button and Doomsday Clock, which stay in the main line.', src: [W('Watchmen')] },
  ...Object.fromEntries(['injustice-comics', 'dceased-comics', 'dc-comics-bombshells', 'tangent-comics', 'kingdom-come', 'wildstorm-universe', 'wildstorm-2017', 'vertigo', 'batman-66-comics', 'batman-white-knight', 'dc-animated-universe-comics']
    .map((id) => [id, { note: GENERIC_NOTE, src: [] as string[] }])),
  'absolute-universe': { note: GENERIC_NOTE, src: [] },
  'dc-earth-one': { note: GENERIC_NOTE, src: [] },
};

// In-universe placements from the research (all fan sources, so "inferred").
const P: Record<string, { label: string; note: string; url: string }> = {
  'maximum-security-event': { label: 'Marvel Time, Year 20', note: 'Marvel Chronology Project calendar: "Year 20: July-December [Highlight: Maximum Security]".', url: 'https://www.chronologyproject.com/calendar1.php' },
  'kang-dynasty-event': { label: 'Marvel Time, Year 21', note: 'Marvel Chronology Project calendar: "Year 21: January-June [Highlight: Kang War]".', url: 'https://www.chronologyproject.com/calendar2.php' },
  'avengers-disassembled-event': { label: 'Marvel Time, Year 22', note: 'Marvel Chronology Project calendar: "Year 22: July-December [Highlights: Reload, Disassembled]".', url: 'https://www.chronologyproject.com/calendar5.php' },
  'secret-war-2004-event': { label: 'Marvel Time, Year 23', note: 'Marvel Chronology Project calendar: "Year 23: January-June [Highlights: Enemy of the State, Secret War, New Avengers, House of M]".', url: 'https://www.chronologyproject.com/calendar6.php' },
  'house-of-m-event': { label: 'Marvel Time, Year 23', note: 'Marvel Chronology Project calendar: "Year 23: January-June [Highlights: Enemy of the State, Secret War, New Avengers, House of M]".', url: 'https://www.chronologyproject.com/calendar6.php' },
  'decimation-event': { label: 'Marvel Time, Year 23', note: 'Marvel Chronology Project calendar places House of M: The Day After (the lead-in to Decimation) in Year 23, the day after House of M ends.', url: 'https://www.chronologyproject.com/calendar7.php' },
  'planet-hulk-event': { label: 'Marvel Time, Years 23–24', note: 'Marvel Chronology Project calendar: the Hulk is exiled into space in Year 23 (July-December, from September 12); the story runs into Year 24.', url: 'https://www.chronologyproject.com/calendar7.php' },
  'civil-war-event': { label: 'Marvel Time, Years 23–24', note: 'Marvel Chronology Project calendar: "Year 23: July-December [Highlights: The Other, Civil War begins]; Year 24: January-June [Highlights: Civil War ends, ...]".', url: MCP },
  'death-of-captain-america-event': { label: 'Marvel Time, Year 24', note: 'Marvel Chronology Project calendar: Fallen Son: The Death of Captain America #1 in Year 24 (January-June, March 18).', url: 'https://www.chronologyproject.com/calendar8.php' },
  'annihilation-event': { label: 'Marvel Time, Year 24', note: 'Marvel Chronology Project calendar: Annihilation #2 in Year 24 (January-June, from January 23).', url: 'https://www.chronologyproject.com/calendar8.php' },
  'world-war-hulk-event': { label: 'Marvel Time, Year 24', note: 'Marvel Chronology Project calendar: World War Hulk #1 in Year 24 (January-June, April 29 to May 3).', url: 'https://www.chronologyproject.com/calendar8.php' },
  'messiah-complex-event': { label: 'Marvel Time, Year 24', note: 'Marvel Chronology Project calendar: "Year 24: July-December [Highlights: Messiah Complex, One More Day, Secret Invasion]".', url: 'https://www.chronologyproject.com/calendar9.php' },
  'secret-invasion-event': { label: 'Marvel Time, Year 24', note: 'Marvel Chronology Project calendar: "Year 24: July-December [Highlights: Messiah Complex, One More Day, Secret Invasion]" (the calendar ends as Secret Invasion begins).', url: 'https://www.chronologyproject.com/calendar9.php' },
  'infinite-crisis-event': { label: 'Just before the missing year', note: 'DC Database: Infinite Crisis "was followed by the crossover event One Year Later, which skipped ahead one full year in the timeline, while said missing year was explored in the crossover event 52."', url: 'https://dc.fandom.com/wiki/Infinite_Crisis' },
  '52-event': { label: 'The missing year after Infinite Crisis', note: 'DC Database: "52 is a 52-issue weekly series chronicling the events that took place between Infinite Crisis and One Year Later."', url: 'https://dc.fandom.com/wiki/52_Vol_1' },
  'batman-zero-year-event': { label: 'About five years before the New 52 present', note: 'DC Database (Zero Year): "By the time of Batman Vol 2 1, Batman would have been active for an estimated five years."', url: 'https://dc.fandom.com/wiki/Zero_Year' },
  'batman-the-long-halloween-event': { label: 'Early in Batman\'s career', note: 'DC Database: "Set early in Batman\'s career a few months after the events of Year One".', url: 'https://dc.fandom.com/wiki/Batman:_The_Long_Halloween' },
  'dc-one-million-event': { label: 'The 853rd century', note: 'DC Database: "The event is set a million issues in the future - in the 853rd Century", with a present-day framing story.', url: 'https://dc.fandom.com/wiki/DC_One_Million' },
};

let changed = 0;
const touch = (o: Record<string, unknown>, k: string, v: unknown) => { if (JSON.stringify(o[k]) !== JSON.stringify(v)) { o[k] = v; changed++; } };

for (const [uni, notes] of [['marvel', MARVEL_NOTES], ['dc', DC_NOTES]] as const) {
  // Marvel gets a "Comics age" grouping scheme (DC already has "Comics era").
  const U = read('data/universes.json');
  const us = Array.isArray(U) ? U : U.universes;
  const u = us.find((x: { id: string }) => x.id === uni);
  if (uni === 'marvel' && !u.grouping_schemes.some((g: { id: string }) => g.id === 'comics-age')) {
    u.grouping_schemes.push({ id: 'comics-age', label: 'Comics age', parent_scheme: null, values: AGES.map((a, i) => ({ id: a.id, label: a.label, order: i + 1, parent: null })) });
    write('data/universes.json', U); changed++;
  }
  const C = read(`data/${uni}/continuities.json`);
  const cs = Array.isArray(C) ? C : C.continuities;
  for (const [cid, n] of Object.entries(notes)) {
    const c = cs.find((x: { id: string }) => x.id === cid);
    if (!c) throw new Error(`missing continuity ${cid}`);
    touch(c, 'calendar', { kind: 'ordered-only', ...(n.headings ? { headings: n.headings } : {}), note: n.note });
    if (n.headings && !c.grouping_schemes.includes(n.headings)) { c.grouping_schemes.push(n.headings); changed++; }
    for (const s of n.src) if (!c.source_urls.includes(s)) { c.source_urls.push(s); changed++; }
  }
  write(`data/${uni}/continuities.json`, C);

  const T = read(`data/${uni}/titles.json`);
  const ts = Array.isArray(T) ? T : T.titles;
  // DC main-line era by the date a volume / event started, so era headings follow the publication-order timeline
  // (the research's per-volume era labels disagreed with the dates around each relaunch). Boundaries (Wikipedia):
  // Crisis on Infinite Earths ran April 1985 – March 1986; the New 52 debuted September 2011; Rebirth followed the
  // New 52's end in May 2016; Infinite Frontier is a "2021 relaunch" (its event's own date here); Dawn of DC began
  // January 2023; DC All In debuted October 2024. Ages before Crisis as for Marvel. Year-only dates count as late in the year.
  const ifStart = ts.find((t: { id: string }) => t.id === 'infinite-frontier-event')?.units[0].release.date ?? '2021-03';
  const DC_ERAS: [string, string][] = [['0000', 'golden-age'], ['1956', 'silver-age'], ['1970', 'bronze-age'], ['1986-04', 'post-crisis'], ['2011-09', 'new-52'], ['2016-06', 'rebirth'], [ifStart, 'infinite-frontier'], ['2023-01', 'dawn-of-dc'], ['2024-10', 'all-in']];
  const ekey = (d: string) => (d.length === 4 ? `${d}-13` : d);
  const dcEra = (d: string) => [...DC_ERAS].reverse().find(([from]) => ekey(d) >= from)![1];
  for (const t of ts) {
    const n = notes[t.continuity];
    if (!n) continue;
    for (const unit of t.units) {
      const iu = unit.in_universe;
      if (n.headings === 'comics-era' && unit.release.date && unit.groupings['comics-era'] !== dcEra(unit.release.date)) { unit.groupings['comics-era'] = dcEra(unit.release.date); changed++; }
      // Marvel ages by the year the volume / event started.
      if (n.headings === 'comics-age') {
        const y = unit.release.year ?? (unit.release.date ? Number(unit.release.date.slice(0, 4)) : null);
        if (y !== null && unit.groupings['comics-age'] !== ageOf(y)) { unit.groupings['comics-age'] = ageOf(y); changed++; }
      }
      const p = P[t.id];
      if (p) {
        touch(iu, 'label', p.label);
        touch(iu, 'note', `${p.note} This is a fan chronology, not an official date. ${GENERIC_NOTE}`);
        if (!unit.source_urls.includes(p.url)) { unit.source_urls.push(p.url); changed++; }
      } else {
        touch(iu, 'label', 'Sliding timescale');
        touch(iu, 'note', GENERIC_NOTE);
      }
    }
  }
  write(`data/${uni}/titles.json`, T);
}
const missing = Object.keys(P).filter((id) => !['marvel', 'dc'].some((u) => { const T = read(`data/${u}/titles.json`); return (Array.isArray(T) ? T : T.titles).some((t: { id: string }) => t.id === id); }));
if (missing.length) throw new Error(`placements for unknown titles: ${missing.join(', ')}`);
console.log(`comics timeline: ${changed} changes`);

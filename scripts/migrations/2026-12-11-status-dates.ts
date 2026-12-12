// Usage: tsx scripts/migrations/2026-12-11-status-dates.ts
// Status and date fixes from the 2026-12-11 check (sources quoted in each note; Wikipedia oldids pinned):
//  - upcoming units whose date has passed → released (where a source says so), or moved (the Wizard tie-in comic);
//  - LEGO film shorts: year-only → the home-media release that carried them (the first digital release where the
//    sources give one). Idempotent.
import { readFileSync, writeFileSync } from 'node:fs';

type Fix = { unit: string; status?: string; date?: string; note: string };
const FIXES: Record<string, Fix[]> = {
  frieren: [
    { unit: 'frieren-betsutan', status: 'released', date: '2026-12-02', note: 'Wikipedia (Frieren, oldid 1389339542): the mini-series "started in Weekly Shōnen Sunday on December 2, 2026".' },
  ],
  'one-piece': [
    { unit: 'one-piece-manga-v116', status: 'released', date: '2026-12-04', note: 'Japanese release (Shueisha), 2026-12-04 per Wikipedia (List of One Piece chapters, oldid 1390115509). Chapters 1180–1190.' },
  ],
  marvel: [
    { unit: 'your-friendly-neighborhood-spider-man-season-2-prequel-comic-tie-in-comic', status: 'released', date: '2026-12-09', note: 'Wikipedia: four issues; the first scheduled for 2026-12-09 (MCU tie-in comics, oldid 1390141784). Retailer listings show it on sale that day, with no delay reported.' },
    { unit: 'fantastic-four-first-foes-the-wizard-tie-in-comic', status: 'upcoming', date: '2027-01-13', note: 'Wikipedia (MCU tie-in comics, oldid 1390141784, citing the Marvel.com issue page): delayed to January 13, 2027. Earlier listed for December 9, 2026; some retailer listings still show that date.' },
  ],
  dc: [
    { unit: 'batman-bad-seeds-event', status: 'released', note: 'Wikipedia (Batman: Bad Seeds, oldid 1390866817): published August to November 2026. Also listed in "Publication history of DC Comics crossover events" under 2026.' },
  ],
  'wheel-of-time': [
    { unit: 'winter-dragon', date: '2015-02-09', note: 'Aired once on FXX at 1:30 a.m. ET on 9 February 2015. Grantland: "In the small hours of February 9 — 1:30 a.m. ET to be exact — something very strange occurred." The Wheel of Time fan wiki gives February 8, the evening of that broadcast night.' },
  ],
  'doom-breaker': [
    { unit: 'doom-breaker-s3', status: 'released', date: '2026-12-11', note: 'WEBTOON (English) lists "(S3) Episode 102 (Season 3 Premiere)" on Dec 11, 2026; MangaUpdates now shows season 3 ongoing from chapter 102. Earlier announced as returning December 12, 2026 (Korean time).' },
  ],
  lego: [
    ...['batmans-a-true-artist', 'history-cops', 'enter-the-ninjago'].map((s) => ({ unit: `the-lego-movie-shorts-${s}`, date: '2014-06-17', note: 'Included on the home media release of The Lego Movie (franchise article, oldid 1384701014), released for digital download, DVD and Blu-ray on 17 June 2014 (The Lego Movie, oldid 1388603991).' + (s === 'enter-the-ninjago' ? ' The franchise article also cites a YouTube upload dated 21 May 2014.' : '') })),
    ...['dark-hoser', 'batman-is-just-not-that-into-you', 'cooking-with-alfred', 'movie-sound-effects'].map((s) => ({ unit: `the-lego-movie-shorts-${s}`, date: '2017-05-19', note: 'Included on the home media release of The Lego Batman Movie: Digital HD on May 19, 2017, DVD and Blu-ray on June 13, 2017 (The Lego Batman Movie, oldid 1387552515). The franchise article also cites a YouTube upload dated 21 May 2017.' })),
    ...['shark-e-shark', 'zanes-stand-up-promo'].map((s) => ({ unit: `the-lego-movie-shorts-${s}`, date: '2017-12-12', note: 'Included on the home media release of The Lego Ninjago Movie: Digital HD on 12 December 2017, DVD and Blu-ray on 19 December 2017 (The Lego Ninjago Movie, oldid 1390564149). The franchise article cites a YouTube upload dated 19 July 2017, before the film; not used.' })),
  ],
};

const dirOf = new Map<string, string>((JSON.parse(readFileSync('data/universes.json', 'utf8')) as any[]).map((u) => [u.id, u.data_dir]));
let n = 0;
for (const [uni, fixes] of Object.entries(FIXES)) {
  const file = `data/${dirOf.get(uni) ?? uni}/titles.json`;
  const titles: any[] = JSON.parse(readFileSync(file, 'utf8'));
  const units = new Map<string, any>(titles.flatMap((t) => t.units.map((u: any) => [u.id, u])));
  let changed = false;
  for (const f of fixes) {
    const u = units.get(f.unit);
    if (!u) throw new Error(`${uni}: unknown unit ${f.unit}`);
    if (f.status && u.status !== f.status) { u.status = f.status; changed = true; }
    if (f.date && u.release.date !== f.date) { u.release.date = f.date; u.release.year = Number(f.date.slice(0, 4)); changed = true; }
    if (u.release.note !== f.note) { u.release.note = f.note; changed = true; }
  }
  // a title's status follows its units when all agree
  for (const t of titles) {
    const st = [...new Set(t.units.map((u: any) => u.status))];
    if (st.length === 1 && t.status !== st[0] && t.units.some((u: any) => fixes.some((f) => f.unit === u.id))) { t.status = st[0]; changed = true; }
  }
  if (changed) { writeFileSync(file, JSON.stringify(titles, null, 2) + '\n'); n++; }
}
console.log(`files changed: ${n}`);

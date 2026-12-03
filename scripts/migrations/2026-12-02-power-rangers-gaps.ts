// Power Rangers gaps in the super-sentai universe (research: data/sources/research/research-power-rangers.json, Wikipedia
// oldids quoted per unit). All 25 TV/film titles already in pr-main were compared with the research: every season's dates
// and episode counts match, so none are changed except the studio fixes below.
// Adds: the 2010 MMPR re-version (pr-main, after RPM), and the BOOM! Studios comics in three new continuities
// (pr-boom-original, pr-boom-prime, pr-boom-second-reboot), incl. Power Rangers Unlimited: Hyperforce.
// Fixes (existing entries): studio_brand follows the Power Rangers article's "Broadcast and production" section
// (Saban Entertainment to 2001, BVS Entertainment from 2002, Saban Brands from Samurai, Allspark for Beast Morphers,
// Entertainment One from Dino Fury; Once & Always lists Hasbro first in its infobox). The dataset had saban-entertainment for all.
// Idempotent: titles written here carry MARK in notes and are rebuilt each run. Usage: tsx scripts/migrations/2026-12-02-power-rangers-gaps.ts
import { readFileSync, writeFileSync } from 'node:fs';

const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const write = (f: string, v: unknown) => writeFileSync(f, JSON.stringify(v, null, 2) + '\n');
const MARK = 'Added by the 2026-12-02 Power Rangers gaps migration.';
const PR_MAIN = 'https://en.wikipedia.org/w/index.php?title=Power_Rangers&oldid=1387516761';
const BOOM = 'https://en.wikipedia.org/w/index.php?title=Power_Rangers_(Boom!_Studios)&oldid=1387486711';
const BOOM_LIST = 'https://en.wikipedia.org/w/index.php?title=List_of_Power_Rangers_(Boom!_Studios)_comics&oldid=1387415449';
const LIST = 'https://en.wikipedia.org/w/index.php?title=List_of_Power_Rangers_television_series&oldid=1384743664';

// ---- registry ----
const sf = 'data/registry/studios.json'; const studios = read(sf);
const st = (id: string, label: string, kind: string, short_label: string | null = null) => ({ id, label, short_label, kind, parent: null, group: null, active: null, note: '' });
for (const s of [st('bvs-entertainment', 'BVS Entertainment', 'studio'), st('saban-brands', 'Saban Brands', 'studio'), st('allspark', 'Allspark (Hasbro studio)', 'studio'), st('hasbro', 'Hasbro', 'studio'), st('boom-studios', 'BOOM! Studios', 'publisher', 'BOOM!')])
  if (!studios.some((x: { id: string }) => x.id === s.id)) studios.push(s);
write(sf, studios);
const plats = new Set(read('data/registry/platforms.json').map((p: { id: string }) => p.id));
for (const p of ['abc', 'print-comic']) if (!plats.has(p)) throw new Error(`platform ${p} missing`);

// ---- ids taken elsewhere (not by this script's own titles) ----
const universes = read('data/universes.json');
const taken = new Set<string>();
for (const u of universes) {
  let t: any[]; try { t = read(`data/${u.data_dir}/titles.json`); } catch { continue; }
  for (const x of t) if (!(x.notes ?? '').includes(MARK)) { taken.add(x.id); for (const un of x.units) taken.add(un.id); }
}
const cf = 'data/super-sentai/continuities.json'; const conts = read(cf);
for (const u of universes) { let c: any[]; try { c = read(`data/${u.data_dir}/continuities.json`); } catch { continue; } if (u.id !== 'super-sentai') for (const x of c) taken.add(x.id); }

// ---- continuities ----
const mainBranch = [{ id: 'main', label: 'Main', marker: 'dot', description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }];
const newConts = [
  { id: 'pr-boom-original', name: 'Power Rangers: BOOM! Studios comics, original continuity (2016–2024)', short_name: 'Power Rangers: BOOM! original', description: 'Wikipedia (Power Rangers (Boom! Studios)): "The whole event marked the conclusion of the original Power Rangers comic book continuity." The comics are their own continuity, separate from the TV series. Calendar: none; order is release order, not an in-universe date.', urls: [BOOM, BOOM_LIST] },
  { id: 'pr-boom-prime', name: 'Power Rangers: BOOM! Studios comics, Prime reboot (2024–2026)', short_name: 'Power Rangers: BOOM! Prime', description: 'Wikipedia (Power Rangers (Boom! Studios)): Power Rangers Prime "serves as a reboot to Boom!\'s comic continuity".', urls: [BOOM, BOOM_LIST] },
  { id: 'pr-boom-second-reboot', name: 'Power Rangers: BOOM! Studios comics, second reboot (2026–)', short_name: 'Power Rangers: BOOM! 2026', description: 'Wikipedia (Power Rangers (Boom! Studios)) lists a "Second reboot (2026–present)" after Prime.', urls: [BOOM, BOOM_LIST] },
];
newConts.forEach((c, i) => {
  if (taken.has(c.id)) throw new Error(`continuity id clash ${c.id}`);
  const obj = { id: c.id, universe: 'super-sentai', name: c.name, short_name: c.short_name, order: 52 + i, kind: 'shared', calendar: { kind: 'ordered-only' }, branches: mainBranch, grouping_schemes: [], alt_orders: [], description: c.description, source_urls: c.urls, notes: '' };
  const k = conts.findIndex((x: { id: string }) => x.id === c.id); if (k >= 0) conts[k] = obj; else conts.push(obj);
});
write(cf, conts);

// ---- titles ----
const tf = 'data/super-sentai/titles.json';
let titles: any[] = read(tf).filter((t: { notes: string }) => !(t.notes ?? '').includes(MARK));
const log: string[] = [];

// studio fixes
const FIX: Record<string, string> = {
  'pr-wild-force': 'bvs-entertainment', 'pr-ninja-storm': 'bvs-entertainment', 'pr-dino-thunder': 'bvs-entertainment', 'pr-spd': 'bvs-entertainment', 'pr-mystic-force': 'bvs-entertainment',
  'pr-operation-overdrive': 'bvs-entertainment', 'pr-jungle-fury': 'bvs-entertainment', 'pr-rpm': 'bvs-entertainment',
  'pr-samurai': 'saban-brands', 'pr-megaforce': 'saban-brands', 'pr-dino-charge': 'saban-brands', 'pr-ninja-steel': 'saban-brands',
  'pr-beast-morphers': 'allspark', 'pr-dino-fury': 'entertainment-one', 'pr-cosmic-fury': 'entertainment-one', 'mmpr-once-and-always': 'hasbro',
};
const STUDIO_NOTE = 'Studio set from the Power Rangers article\'s production history (2026-12-02): Saban Entertainment to 2001, BVS Entertainment from 2002, Saban Brands from Samurai, Allspark for Beast Morphers, Entertainment One from Dino Fury.';
for (const t of titles) if (FIX[t.id]) {
  if (t.studio_brand !== FIX[t.id]) log.push(`studio ${t.id}: ${t.studio_brand} -> ${FIX[t.id]}`);
  t.studio_brand = FIX[t.id];
  if (!(t.notes ?? '').includes(STUDIO_NOTE)) t.notes = [t.notes, STUDIO_NOTE].filter(Boolean).join(' ');
}

const unit = (id: string, label: string, eps: number | null, start: string, end: string | null, rel_note: string, iu_note: string, src: string[], groupings: Record<string, string>) => ({
  id, label, season: null, episode_range: null, episode_count: eps, runtime_min: null, pages: null, word_count: null, word_count_source: null,
  timeline_branch: 'main', canon_tier: null,
  in_universe: { start: null, end: null, label: 'release order', precision: 'relative', confidence: 'inferred', note: iu_note, order_index: 0, relative_to: null },
  release: { date: start, end_date: end, year: Number(start.slice(0, 4)), note: rel_note },
  status: 'released', groupings, platform_or_network: null, source_keys: {}, source_urls: src, notes: '',
});
const NOIU = 'No cited source gives an in-universe date, so the year is null. Placed by release order within its continuity (an inference).';
const title = (o: { id: string; title: string; type: string; cont: string; studio: string; platform: string; wiki: string | null; notes: string; links: any[]; unit: any; src: string[] }) => ({
  id: o.id, title: o.title, sort_title: null, type: o.type, universe: 'super-sentai', continuity: o.cont, studio_brand: o.studio, label: null, platform_or_network: o.platform, canon_tier: 'core',
  characters: [], franchises: [], status: 'released', external_ids: { enwiki: o.wiki, wikidata: null, tmdb: null, imdb: null }, source_urls: o.src,
  notes: `${o.notes} ${MARK}`.trim(), units: [o.unit], links: o.links, credits: [], constituents: [], also_labels: [],
});

const added: any[] = [];
// 2010 re-version
added.push(title({ id: 'mmpr-re-version', title: 'Mighty Morphin Power Rangers (re-version)', type: 're-edit', cont: 'pr-main', studio: 'bvs-entertainment', platform: 'abc', wiki: 'Mighty Morphin Power Rangers (re-version)',
  notes: 'Listed as a re-version (RV) in the list of Power Rangers television series: a 2010 re-airing of the original series (32 episodes, Haim Saban and Shuki Levy credited) when Disney chose not to produce a new season (Power Rangers article). Network ABC (ABC Kids) per the list row shared with RPM.',
  links: [{ to: 'mighty-morphin-pr', kind: 're-edit-of', note: 'Re-airing of the original series in 2010' }], src: [PR_MAIN, LIST],
  unit: unit('mmpr-re-version', 'Re-version', 32, '2010-01-02', '2010-08-28', 'Wikipedia list of Power Rangers television series: episodes1 = 32 | start1 = January 2, 2010 | end1 = August 28, 2010', NOIU + ' Placed after RPM by release date.', [PR_MAIN, LIST], { era: 'disney' }) }));

const boom = (id: string, name: string, cont: string, start: string, end: string | null, note: string, notes = '', links: any[] = [], wiki: string | null = null) =>
  added.push(title({ id, title: name, type: 'comic', cont, studio: 'boom-studios', platform: 'print-comic', wiki, notes, links, src: [BOOM_LIST],
    unit: unit(id, 'Series', null, start, end, note, cont === 'pr-boom-original' ? NOIU + ' BOOM!\'s comic continuity is separate from the TV series.' : NOIU, [BOOM_LIST], {}) }));
boom('pr-boom-mmpr-v1', 'Mighty Morphin Power Rangers (BOOM! Studios, vol. 1)', 'pr-boom-original', '2016-01-13', '2020-10-21', 'List of Power Rangers (Boom! Studios) comics, ongoing series: #0–55, premiere January 13, 2016, finale October 21, 2020.');
boom('pr-boom-go-go', 'Go Go Power Rangers', 'pr-boom-original', '2017-07-26', '2020-06-10', 'Ongoing series: #1–32, premiere July 26, 2017, finale June 10, 2020.', 'Wikipedia: it "would work as a prequel to Mighty Morphin Power Rangers". Placed by release date, not story time.');
boom('pr-boom-mighty-morphin', 'Mighty Morphin (BOOM! Studios)', 'pr-boom-original', '2020-11-04', '2022-08-03', 'Ongoing series: #1–22, November 4, 2020 to August 3, 2022.');
boom('pr-boom-power-rangers-2020', 'Power Rangers (BOOM! Studios, 2020)', 'pr-boom-original', '2020-11-11', '2022-08-10', 'Ongoing series: #1–22, November 11, 2020 to August 10, 2022.');
boom('pr-boom-mmpr-v2', 'Mighty Morphin Power Rangers (BOOM! Studios, vol. 2)', 'pr-boom-original', '2022-09-28', '2024-07-24', 'Ongoing series: #100–122, September 28, 2022 to July 24, 2024.');
boom('pr-boom-unlimited-coinless', 'Power Rangers Unlimited: The Coinless', 'pr-boom-original', '2023-06-28', null, 'Limited series table: June 28, 2023.', 'Wikipedia: "Lord Drakkon must reunite a group of unlikely allies in order to save his dimension from Dark Specter." End date and issue count not read.');
boom('pr-boom-unlimited-hyperforce', 'Power Rangers Unlimited: Hyperforce', 'pr-boom-original', '2023-07-19', null, 'Limited series table: July 19, 2023.', 'Wikipedia (Power Rangers (Boom! Studios)): "The Hyperforce Rangers must protect the Morphin Grid from the armies of Mistress Vile." End date and issue count not read.');
boom('pr-boom-prime', 'Power Rangers Prime', 'pr-boom-prime', '2024-11-13', '2026-04-08', 'Ongoing series: #1–16, premiere November 13, 2024, finale April 8, 2026. The main Boom! article text says November 14; the list table is used.', 'Wikipedia: "serves as a reboot to Boom!\'s comic continuity"; features Lauren Shiba from Power Rangers Samurai.',
  [{ to: 'pr-boom-mmpr-v2', kind: 'reboot-of', note: 'Reboot of BOOM!\'s comic continuity' }], 'Power Rangers Prime');
boom('pr-boom-once-a-ranger', 'Mighty Morphin Power Rangers: Once a Ranger', 'pr-boom-second-reboot', '2026-06-03', null, 'Ongoing series: #1–, premiere June 3, 2026, ongoing.', 'First series of the "Second reboot (2026–present)". The list also names Always a Ranger and Power Rangers Green for this reboot; their dates were not read, so they are not added.',
  [{ to: 'pr-boom-prime', kind: 'reboot-of', note: 'Second reboot after Prime' }]);

for (const a of added) if (taken.has(a.id) || a.units.some((u: any) => taken.has(u.id))) throw new Error(`id clash ${a.id}`);

// insert the re-version after RPM in pr-main, then renumber pr-main
const rv = added.find((a) => a.id === 'mmpr-re-version');
const prMain = titles.filter((t) => t.continuity === 'pr-main');
const seq = prMain.flatMap((t) => t.units).sort((a: any, b: any) => a.in_universe.order_index - b.in_universe.order_index);
const rpmIdx = seq.findIndex((u: any) => u.id === 'pr-rpm');
const ordered = [...seq.slice(0, rpmIdx + 1), rv.units[0], ...seq.slice(rpmIdx + 1)];
ordered.forEach((u: any, i: number) => {
  u.in_universe.order_index = (i + 1) * 10;
  u.in_universe.relative_to = u.in_universe.relative_to || u === rv.units[0] ? { after: ordered[i - 1]?.id ?? null, before: ordered[i + 1]?.id ?? null } : null;
});
// boom continuities: order by release date
for (const c of ['pr-boom-original', 'pr-boom-prime', 'pr-boom-second-reboot']) {
  added.filter((a) => a.continuity === c).flatMap((a) => a.units).sort((a: any, b: any) => a.release.date.localeCompare(b.release.date)).forEach((u: any, i: number) => { u.in_universe.order_index = (i + 1) * 10; });
}
titles = [...titles, ...added];
// keep pr-main title list in the same array order as before; units of re-version live in its own title
write(tf, titles);
console.log(log.join('\n') || 'no studio changes'); console.log(`added ${added.length} titles`);

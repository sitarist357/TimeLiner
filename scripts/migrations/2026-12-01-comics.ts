// Marvel and DC comics (R-85): line-wide events and flagship series, from the research files
// data/sources/research/comics-{marvel,dc}-{events,flagship}.json (Wikipedia infobox lines quoted per volume).
// - Comics continuities inside the Marvel and DC universes, never merged with the screen ones.
// - Comics use a sliding timescale: no in-universe years; story order = publication order (`inferred`, noted).
// - One title per series (one unit per volume) or per event. Imprints are labels (registry kind "imprint").
// - DC's main line gets a "Comics era" grouping (era in which each volume started).
// Re-runnable: the comics continuities are rebuilt from the research each run (unit ids are stable: <title>-<vol key>).
// Usage: tsx scripts/migrations/2026-12-01-comics.ts
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
// Sort key for partial dates: a year-only or month-only date sorts at the end of its period (as the app does), never
// before the dated items of that year (a raw string sort put "2011" before "2011-01").
const sk = (d: string | null | undefined) => (!d ? "9999" : d.length === 4 ? `${d}-13` : d.length === 7 ? `${d}-99` : d);
const write = (f: string, v: unknown) => writeFileSync(f, JSON.stringify(v, null, 2) + '\n');
const W = (p: string) => `https://en.wikipedia.org/wiki/${encodeURIComponent(p.replace(/ /g, '_')).replace(/%2F/g, '/').replace(/%3A/g, ':').replace(/%2C/g, ',').replace(/%27/g, "'").replace(/%28/g, '(').replace(/%29/g, ')')}`;

interface Vol { uid?: string; imprint?: string | null; key: string; label: string; issues?: string | null; issue_count?: number | null; start: string | null; end: string | null; status?: string; era?: string; date_quote?: string; source_url?: string }
interface RTitle { id: string; title: string; type: string; continuity: string; enwiki: string | null; imprint?: string | null; characters?: string[]; adapted_by?: string[]; tie_in_titles?: string[]; notes?: string; volumes: Vol[] }
interface RImprint { id: string; name: string; parent: string; from?: number | null; to?: number | null; source_url?: string; quote?: string }
interface Research { _meta: { publisher: string; part: string }; imprints?: RImprint[]; titles: RTitle[] }

/** Wikitext → plain text for quotes in notes (links keep their label; templates, refs, bold/italic and HTML dropped). */
const plain = (s: string) => s
  .replace(/<ref[^>]*\/>/g, '').replace(/<ref[^>]*>[\s\S]*?<\/ref>/g, '').replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ')
  .replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1').replace(/\{\{[^{}]*\}\}/g, '').replace(/\{\{|\}\}|\[\[|\]\]/g, '')
  .replace(/'{2,}/g, '').replace(/\s+/g, ' ').trim();

const MAIN_BRANCH = [{ id: 'main', label: 'Main', marker: 'dot', description: '', placeable: true, parent: null, diverges_at: null, merges_into: null, is_main: true }];
const ORDER_NOTE = 'Comics use a sliding timescale, so there is no in-universe year; placed by publication date.';

const CONTS: Record<string, { id: string; name: string; short: string; kind: 'shared' | 'standalone-collection'; desc: string; src: string[]; schemes?: string[] }[]> = {
  marvel: [
    { id: 'marvel-616-comics', name: 'Marvel Comics (Earth-616)', short: '616 comics', kind: 'shared', desc: 'The main Marvel Comics line: line-wide events and the flagship series, in publication order (comics run on a sliding timescale).', src: [W('Earth-616')] },
    { id: 'ultimate-marvel-1610', name: 'Ultimate Marvel (Earth-1610), 2000–2015', short: 'Ultimate (1610)', kind: 'shared', desc: 'The Ultimate Marvel imprint\'s universe, 2000–2015.', src: [W('Ultimate Marvel')] },
    { id: 'ultimate-universe-6160', name: 'Ultimate Universe (Earth-6160), 2023–', short: 'Ultimate (6160)', kind: 'shared', desc: 'The Ultimate Universe line begun in 2023, separate from Earth-1610.', src: [W('Ultimate Universe (2023)')] },
    { id: 'marvel-2099-comics', name: 'Marvel 2099 (Earth-928)', short: '2099', kind: 'shared', desc: 'The Marvel 2099 future line.', src: [W('Marvel 2099')] },
    { id: 'mc2-comics', name: 'MC2 (Earth-982)', short: 'MC2', kind: 'shared', desc: 'The MC2 imprint (Spider-Girl and others).', src: [W('MC2 (comics)')] },
    { id: 'marvel-comics-standalone', name: 'Marvel Comics: standalone and other realities', short: 'Standalone comics', kind: 'standalone-collection', desc: 'Comics outside the main Marvel continuities (Marvel Noir, Marvel Zombies, Mangaverse…). Each stands alone.', src: [W('Multiverse (Marvel Comics)')] },
    // Added 2026-12-02 from comics-marvel-gaps.json (each its own reality, per Wikipedia).
    { id: 'marvel-knights-2099', name: 'Marvel Knights 2099 (Earth-2992)', short: 'MK 2099', kind: 'shared', desc: 'The 2004 Marvel Knights 2099 one-shots, set on a world separate from the Marvel 2099 line.', src: [W('Marvel Knights')] },
    { id: 'new-universe', name: 'New Universe (Earth-148611), 1986–1989', short: 'New Universe', kind: 'shared', desc: 'Marvel\'s 1986 New Universe imprint: one shared reality, later revisited by Untold Tales of the New Universe (2006).', src: [W('New Universe')] },
    { id: 'newuniversal', name: 'newuniversal (2007–2008)', short: 'newuniversal', kind: 'shared', desc: 'Warren Ellis\'s reimagining of the New Universe, separate from the 1986 reality.', src: [W('Newuniversal')] },
    { id: 'marvel-1602', name: 'Marvel 1602', short: '1602', kind: 'shared', desc: 'Neil Gaiman\'s Marvel 1602 and its sequels, set in the year 1602.', src: [W('Marvel 1602')] },
    { id: 'earth-x', name: 'Earth X trilogy', short: 'Earth X', kind: 'shared', desc: 'Earth X, Universe X and Paradise X, one future reality.', src: [W('Earth X')] },
    { id: 'marvel-adventures', name: 'Marvel Adventures (2005–2012, all ages)', short: 'Marvel Adventures', kind: 'standalone-collection', desc: 'Marvel\'s all-ages line; its titles are outside the main Marvel Universe.', src: [W('Marvel Adventures')] },
  ],
  dc: [
    { id: 'dc-comics-main', name: 'DC Comics main line', short: 'DC comics', kind: 'shared', desc: 'The main DC Universe line across its reboots (Golden Age to All In; see the Comics era filter): line-wide events and the flagship series, in publication order (comics run on a sliding timescale).', src: [W('DC Universe')], schemes: ['comics-era'] },
    { id: 'absolute-universe', name: 'DC Absolute Universe', short: 'Absolute', kind: 'shared', desc: 'DC\'s Absolute Universe line (2024–), separate from the main line.', src: [W('DC All In')] },
    { id: 'dc-earth-one', name: 'DC Earth One', short: 'Earth One', kind: 'shared', desc: 'The Earth One graphic novels, a separate continuity.', src: [W('DC Earth One')] },
    { id: 'dc-comics-standalone', name: 'DC Comics: Elseworlds, Black Label and other standalone books', short: 'Standalone comics', kind: 'standalone-collection', desc: 'DC comics outside the main line (Elseworlds, Black Label…). Each stands alone.', src: [W('Elseworlds')] },
    // Added 2026-12-02 from comics-dc-gaps.json (each its own reality per Wikipedia; never merged with the main line).
    { id: 'injustice-comics', name: 'Injustice (comics)', short: 'Injustice', kind: 'shared', desc: 'The Injustice tie-in comics (Gods Among Us, Ground Zero, Injustice 2, Year Zero): one alternate reality.', src: [W('Injustice: Gods Among Us (comics)')] },
    { id: 'dceased-comics', name: 'DCeased', short: 'DCeased', kind: 'shared', desc: 'The DCeased books: one zombie-apocalypse reality.', src: [W('DCeased')] },
    { id: 'dc-comics-bombshells', name: 'DC Comics Bombshells', short: 'Bombshells', kind: 'shared', desc: 'A Second World War reimagining of DC\'s heroines.', src: [W('DC Comics Bombshells')] },
    { id: 'tangent-comics', name: 'Tangent Comics (Earth-9)', short: 'Tangent', kind: 'shared', desc: 'The 1997–98 Tangent one-shots and later Tangent books: new characters under DC names, on their own world.', src: [W('Tangent Comics')] },
    { id: 'kingdom-come', name: 'Kingdom Come (Earth-22)', short: 'Kingdom Come', kind: 'shared', desc: 'Kingdom Come and its sequel The Kingdom.', src: [W('Kingdom Come (comics)')] },
    { id: 'wildstorm-universe', name: 'WildStorm Universe (1992–2010)', short: 'WildStorm', kind: 'shared', desc: 'The original WildStorm books (Image, then DC), editorially separate from the DC Universe.', src: [W('WildStorm')] },
    { id: 'wildstorm-2017', name: 'The Wild Storm (2017 reboot)', short: 'Wild Storm 2017', kind: 'shared', desc: 'Warren Ellis\'s 2017 reimagining of WildStorm, a standalone universe.', src: [W('The Wild Storm')] },
    { id: 'vertigo', name: 'Vertigo: The Sandman and Hellblazer', short: 'Vertigo', kind: 'shared', desc: 'The Sandman, Hellblazer and the Sandman Universe line, published under Vertigo and Black Label apart from the main line.', src: [W('The Sandman (comic book)'), W('The Sandman Universe')] },
    { id: 'batman-66-comics', name: 'Batman \'66 (comics)', short: 'Batman \'66', kind: 'shared', desc: 'Comics continuing the 1966 Batman TV series, with its crossovers.', src: [W('Batman \'66')] },
    { id: 'batman-white-knight', name: 'Batman: White Knight (Murphyverse)', short: 'White Knight', kind: 'shared', desc: 'Sean Murphy\'s White Knight books and spin-offs: one reality.', src: [W('Batman: White Knight')] },
    { id: 'dc-animated-universe-comics', name: 'DC Animated Universe comics', short: 'DCAU comics', kind: 'shared', desc: 'Comics continuing the DC animated series (Batman Beyond, Justice League Unlimited). Kept apart from the shows until tie-ins are decided.', src: [W('Batman Beyond (comics)')] },
    // Added 2026-12-02 after the continuity check (data/sources/research/comics-continuity-check-2026-12-02.json).
    { id: 'dark-knight-earth-31', name: 'The Dark Knight (Earth-31, Frank Miller)', short: 'Dark Knight', kind: 'shared', desc: 'The Dark Knight Returns and its sequels, one future reality (Earth-31 in the DC Database).', src: ['https://dc.fandom.com/wiki/Earth-31'] },
    { id: 'joker-damned', name: 'Joker and Batman: Damned (Azzarello and Bermejo)', short: 'Joker / Damned', kind: 'shared', desc: 'Joker (2008) and Batman: Damned, which "begins shortly after the events of Joker" (Wikipedia), outside the main line.', src: [W('Batman: Damned')] },
    { id: 'milestone-dakotaverse', name: 'Milestone (Dakotaverse)', short: 'Milestone', kind: 'shared', desc: 'The Milestone books, which took place in a different continuity from the DC Universe (Wikipedia); Milestone Returns (2020) is grouped with them, as no source says it is a separate reality.', src: [W('Milestone Media')] },
    { id: 'watchmen-comics', name: 'Watchmen (comics)', short: 'Watchmen', kind: 'shared', desc: 'Watchmen, its own world; the DC main line meets it in The Button and Doomsday Clock (linked, never merged).', src: [W('Watchmen'), W('Doomsday Clock')] },
  ],
};
// Marvel continuities added 2026-12-02 after the continuity check.
CONTS.marvel!.push(
  { id: 'guardians-earth-691', name: 'Guardians of the Galaxy (Earth-691, 31st century)', short: 'Guardians 3000', kind: 'shared', desc: 'The original 31st-century Guardians of the Galaxy (Vance Astro, Yondu, Charlie-27) of Earth-691, not Earth-616.', src: ['https://marvel.fandom.com/wiki/Earth-691'] },
  { id: 'marvel-2099-earth-2099', name: 'Marvel 2099 (Earth-2099, 2019–)', short: '2099 (2019–)', kind: 'shared', desc: 'The 2019 relaunch of the 2099 line: a new future reality (Earth-2099) that overwrote the original Earth-928 one.', src: ['https://marvel.fandom.com/wiki/Earth-2099'] },
  { id: 'spider-gwen-earth-65', name: 'Spider-Gwen (Earth-65)', short: 'Spider-Gwen', kind: 'shared', desc: 'Gwen Stacy\'s world, Earth-65. Later volumes move her to Earth-616 (not checked volume by volume).', src: [W('Spider-Gwen')] },
  { id: 'marvel-zombies-earth-2149', name: 'Marvel Zombies (Earth-2149)', short: 'Marvel Zombies', kind: 'shared', desc: 'The Marvel Zombies reality and its direct sequels and prequels. Some later volumes (2015 Secret Wars tie-in, Resurrection, Black White & Blood, Dawn of Decay, 2025) are not checked against Earth-2149.', src: ['https://marvel.fandom.com/wiki/Earth-2149'] },
  { id: 'old-man-logan', name: 'Old Man Logan (alternate future, Earth-807128)', short: 'Old Man Logan', kind: 'shared', desc: 'The future of Old Man Logan, introduced in Wolverine vol. 3 #66 (2008). His later series set after he reaches Earth-616 are in the Earth-616 line.', src: [W('Old Man Logan')] },
  { id: 'squadron-supreme-earth-712', name: 'Squadron Supreme (Earth-712)', short: 'Squadron Supreme', kind: 'shared', desc: 'The Squadron Supreme on their own world (Earth-712), not Earth-616.', src: [W('Squadron Supreme')] },
  { id: 'age-of-apocalypse-earth-295', name: 'Age of Apocalypse (Earth-295)', short: 'Age of Apocalypse', kind: 'shared', desc: 'The Age of Apocalypse reality, Earth-295.', src: [W('Age of Apocalypse')] },
);
// Volumes that belong to another reality than the rest of their series: moved to a title of their own, keeping their
// unit ids (watched state stays). `since` picks volumes starting in or after that year.
const SPLIT: { from: string; keys?: string[]; since?: string; id: string; title: string; continuity: string }[] = [
  { from: 'old-man-logan-comic', keys: ['vol-2'], id: 'old-man-logan-616-comic', title: 'Old Man Logan (2016–2018)', continuity: 'marvel-616-comics' },
  { from: 'guardians-of-the-galaxy-comic', keys: ['vol-1'], id: 'guardians-of-the-galaxy-1990-comic', title: 'Guardians of the Galaxy (1990, 31st century)', continuity: 'guardians-earth-691' },
  ...([['spider-man-2099-extras-comic', 'Spider-Man 2099 (2019–)'], ['doom-2099-comic', 'Doom 2099 (2019–)'], ['punisher-2099-comic', 'Punisher 2099 (2019–)'], ['ghost-rider-2099-comic', 'Ghost Rider 2099 (2019–)'], ['fantastic-four-2099-comic', 'Fantastic Four 2099 (2019–)']] as const)
    .map(([from, title]) => ({ from, since: '2019', id: `${from.replace(/-comic$/, '')}-earth-2099-comic`, title, continuity: 'marvel-2099-earth-2099' })),
];
// Existing titles that research later placed in a new continuity (title id → continuity).
// Research continuity ids that clash with an existing (screen) continuity: renamed here.
const CONT_RENAME: Record<string, string> = { 'batman-66': 'batman-66-comics' };
const REASSIGN: Record<string, string> = {
  'sandman-comic': 'vertigo', 'hellblazer-comic': 'vertigo', 'kingdom-come-event': 'kingdom-come',
  'batman-white-knight-event': 'batman-white-knight', 'batman-curse-of-the-white-knight-event': 'batman-white-knight', 'batman-beyond-the-white-knight-event': 'batman-white-knight',
  // continuity check 2026-12-02 (each with a source quote in the check file)
  'batman-the-killing-joke-event': 'dc-comics-main', 'watchmen-event': 'watchmen-comics',
  'the-dark-knight-returns-event': 'dark-knight-earth-31', 'the-dark-knight-strikes-again-event': 'dark-knight-earth-31', 'the-dark-knight-iii-the-master-race-event': 'dark-knight-earth-31',
  'joker-event': 'joker-damned', 'batman-damned-event': 'joker-damned',
  'spider-gwen-comic': 'spider-gwen-earth-65', 'marvel-zombies-event': 'marvel-zombies-earth-2149', 'marvel-zombies-series-comic': 'marvel-zombies-earth-2149',
  'age-of-apocalypse-event': 'age-of-apocalypse-earth-295', 'secret-wars-2099-comic': 'marvel-comics-standalone',
  '2099-alpha-omega-event': 'marvel-2099-earth-2099', 'conan-2099-comic': 'marvel-2099-earth-2099', 'venom-2099-comic': 'marvel-2099-earth-2099', '2099-revival-2024-2026-comic': 'marvel-2099-earth-2099',
};
const ERAS = ['Golden Age', 'Silver Age', 'Bronze Age', 'Post-Crisis', 'New 52', 'Rebirth', 'Infinite Frontier', 'Dawn of DC', 'All In'];
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// --- every id in the dataset, to keep new ids unique across universes (R-81)
const universes = read('data/universes.json');
const takenTitles = new Set<string>(); const takenUnits = new Set<string>();
for (const u of universes) {
  const f = `data/${u.data_dir}/titles.json`; if (!existsSync(f)) continue;
  // Titles in the comics continuities are owned by this script (rebuilt each run), so they don't count as taken.
  const own = new Set(Object.values(CONTS).flat().map((c) => c.id));
  const t = read(f); for (const x of (Array.isArray(t) ? t : t.titles)) { if (!own.has(x.continuity)) { takenTitles.add(x.id); for (const un of x.units) takenUnits.add(un.id); } }
}

// --- registry: DC Comics publisher, imprints
const reg = read('data/registry/studios.json'); const studios = Array.isArray(reg) ? reg : reg.studios;
const hasStudio = (id: string) => studios.some((x: { id: string }) => x.id === id);
if (!hasStudio('dc-comics')) studios.push({ id: 'dc-comics', label: 'DC Comics', short_label: 'DC Comics', kind: 'publisher', parent: null, group: null, active: null, note: '' });
// WildStorm was entered earlier as a plain studio; it is DC's imprint (Wikipedia: parent Image Comics 1992–1998, DC Comics 1998–).
{ const ws = studios.find((x: { id: string }) => x.id === 'wildstorm'); if (ws && ws.kind === 'studio') Object.assign(ws, { label: 'WildStorm', kind: 'imprint', parent: 'dc-comics', note: 'Wikipedia: "DC shut down the Wildstorm imprint in December 2010." Revived in 2017 as a standalone universe (The Wild Storm).' }); }

const log: string[] = [];
for (const pub of ['marvel', 'dc'] as const) {
  const files = ['events', 'flagship', 'gaps', 'missing'].map((p) => `data/sources/research/comics-${pub}-${p}.json`).filter(existsSync);
  if (!files.length) { log.push(`${pub}: no research yet`); continue; }
  const research: Research[] = files.map(read);
  const publisher = pub === 'marvel' ? 'marvel-comics' : 'dc-comics';

  for (const r of research) for (const im of r.imprints ?? []) {
    const id = im.id === 'elseworlds' ? 'elseworlds-imprint' : im.id;
    if (!hasStudio(id)) studios.push({ id, label: im.name, short_label: im.name, kind: 'imprint', parent: hasStudio(im.parent) ? im.parent : publisher, group: null, active: im.from ? { from: im.from, to: im.to ?? null } : null, note: im.quote ? `Wikipedia: "${plain(im.quote).slice(0, 300)}"` : '' });
  }
  const imprintId = (id: string | null | undefined) => (!id ? null : id === 'elseworlds' ? 'elseworlds-imprint' : hasStudio(id) ? id : null);

  // continuities
  const cf = `data/${pub}/continuities.json`; const cRaw = read(cf); const conts = Array.isArray(cRaw) ? cRaw : cRaw.continuities;
  let order = Math.max(...conts.map((c: { order: number }) => c.order));
  for (const c of CONTS[pub]!) if (!conts.some((x: { id: string }) => x.id === c.id)) conts.push({
    id: c.id, universe: pub, name: c.name, short_name: c.short, order: ++order, kind: c.kind, calendar: { kind: 'ordered-only' },
    branches: MAIN_BRANCH, grouping_schemes: c.schemes ?? [], alt_orders: [], description: c.desc, source_urls: c.src, notes: '',
  });
  write(cf, cRaw);

  // DC era grouping scheme (universe level)
  if (pub === 'dc') {
    const u = universes.find((x: { id: string }) => x.id === 'dc');
    u.grouping_schemes ??= [];
    if (!u.grouping_schemes.some((g: { id: string }) => g.id === 'comics-era')) u.grouping_schemes.push({ id: 'comics-era', label: 'Comics era', parent_scheme: null, values: ERAS.map((e, i) => ({ id: slug(e), label: e, order: i + 1, parent: null })) });
  }

  // titles
  const tf = `data/${pub}/titles.json`; const tRaw = read(tf); let titles = Array.isArray(tRaw) ? tRaw : tRaw.titles;
  const contIds = new Set(CONTS[pub]!.map((c) => c.id));
  // Later files may patch an earlier title (same id): volumes are merged, a dated copy of a volume replacing an undated one.
  const all: RTitle[] = [];
  for (const rt of research.flatMap((r) => r.titles)) {
    if (CONT_RENAME[rt.continuity]) rt.continuity = CONT_RENAME[rt.continuity]!;
    if (REASSIGN[rt.id]) rt.continuity = REASSIGN[rt.id]!;
    const prev = all.find((x) => x.id === rt.id);
    if (!prev) { all.push(rt); continue; }
    for (const v of rt.volumes ?? []) {
      const i = prev.volumes.findIndex((p) => p.key === v.key);
      if (i < 0) prev.volumes.push(v); else if (!prev.volumes[i]!.start && v.start) prev.volumes[i] = v;
    }
    prev.volumes.sort((a, b) => sk(a.start).localeCompare(sk(b.start)));
    log.push(`${pub}: ${rt.id} patched from a later research file`);
  }
  // Split volumes into their own title (other reality); their unit ids are kept.
  for (const s of SPLIT) {
    const src = all.find((x) => x.id === s.from);
    if (!src) continue;
    const vols = src.volumes.filter((v) => (s.keys ? s.keys.includes(v.key) : !!v.start && v.start.slice(0, 4) >= s.since!));
    if (!vols.length || vols.length === src.volumes.length) continue;
    for (const v of vols) v.uid = `${src.id}-${slug(v.key)}`;
    for (const v of src.volumes) if (!vols.includes(v)) v.uid ??= `${src.id}-${slug(v.key)}`;
    src.volumes = src.volumes.filter((v) => !vols.includes(v));
    all.push({ ...src, id: s.id, title: s.title || `${src.title} (2019–)`, continuity: s.continuity, volumes: vols, imprint: src.imprint });
    log.push(`${pub}: ${vols.length} volume(s) of ${s.from} moved to ${s.id}`);
  }
  const seen = new Set<string>();
  const built: any[] = [];
  for (const rt of all) {
    if (!contIds.has(rt.continuity)) { log.push(`${pub}: skip ${rt.id}: unknown continuity ${rt.continuity}`); continue; }
    // R-79: a released volume needs a cited date; undated ones are left out until a source gives one.
    const undated = (rt.volumes ?? []).filter((v) => !v.start && v.status !== 'upcoming');
    for (const v of undated) log.push(`${pub}: left out ${rt.id} ${v.key} (no date in the source)`);
    rt.volumes = (rt.volumes ?? []).filter((v) => !undated.includes(v));
    if (!rt.volumes?.length) { log.push(`${pub}: skip ${rt.id}: no volumes`); continue; }
    let id = slug(rt.id);
    if (seen.has(id)) { log.push(`${pub}: duplicate ${id} (second copy skipped)`); continue; }
    if (takenTitles.has(id)) { id = `${id}-${pub}-comics`; log.push(`${pub}: id ${rt.id} taken, using ${id}`); }
    seen.add(id);
    const page = rt.enwiki ? W(rt.enwiki) : null;
    const units = rt.volumes.map((v, i) => {
      const uid = v.uid ?? (rt.volumes.length === 1 ? id : `${id}-${slug(v.key || `vol-${i + 1}`)}`);
      const year = v.start ? Number(v.start.slice(0, 4)) : null;
      // An end given only as the start's year ("2011" after "2011-05") adds nothing and would sort before the start.
      const end = v.end && v.start && v.end.length < v.start.length && v.start.startsWith(v.end) ? null : v.end;
      const era = pub === 'dc' && rt.continuity === 'dc-comics-main' && v.era && ERAS.includes(v.era) ? { 'comics-era': slug(v.era) } : {};
      const status = v.status === 'upcoming' || (!v.start && !v.status) ? 'upcoming' : 'released'; // "ongoing" volumes have started
      return {
        id: uid, label: rt.volumes.length === 1 && rt.type === 'crossover-event' ? 'Event' : v.label, season: null, episode_range: null, episode_count: v.issue_count ?? null, runtime_min: null, pages: null, word_count: null, word_count_source: null,
        timeline_branch: 'main', canon_tier: null,
        in_universe: { start: null, end: null, label: 'Publication order', precision: 'relative', confidence: 'inferred', note: ORDER_NOTE, order_index: 0, relative_to: null },
        release: { date: v.start, end_date: end, year, note: [v.issues ? `Issues ${v.issues}.` : '', v.date_quote ? `Wikipedia: ${plain(v.date_quote).slice(0, 400)}` : ''].filter(Boolean).join(' ') },
        status, groupings: era, platform_or_network: null, source_keys: {}, source_urls: [v.source_url ?? page].filter(Boolean), notes: v.imprint && imprintId(v.imprint) ? `Imprint: ${studios.find((x: { id: string }) => x.id === imprintId(v.imprint))!.label}.` : '',
      };
    });
    if (units.some((u) => takenUnits.has(u.id))) { log.push(`${pub}: unit id collision in ${id}, skipped`); continue; }
    // Imprint for the whole title, or per volume (a title is labelled only when every volume shares it).
    const volImprints = [...new Set(rt.volumes.map((v) => imprintId(v.imprint)))];
    const lbl = imprintId(rt.imprint) ?? (volImprints.length === 1 ? volImprints[0]! : null);
    const notes = [rt.type === 'crossover-event' ? 'Crossover event.' : '', plain(rt.notes ?? ''), rt.characters?.length ? `Main characters: ${rt.characters.join(', ')}.` : '', rt.adapted_by?.length ? `Adapted by: ${rt.adapted_by.join(', ')}.` : '', rt.tie_in_titles?.length ? `Tie-ins: ${rt.tie_in_titles.slice(0, 20).join(', ')}.` : ''].filter(Boolean).join(' ').slice(0, 1500);
    built.push({
      id, title: rt.title, sort_title: /^(The|A|An)\s/.test(rt.title) ? rt.title.replace(/^(The|A|An)\s+/, '') : null,
      // Comics events are limited series in their own right (no constituent titles), so they are stored as comics.
      type: rt.type === 'graphic-novel' ? 'graphic-novel' : 'comic', universe: pub, continuity: rt.continuity,
      studio_brand: publisher, label: lbl, platform_or_network: 'print-comic', canon_tier: 'core', characters: [], franchises: [],
      status: units.some((u) => u.status === 'released') ? 'released' : 'upcoming',
      external_ids: { enwiki: rt.enwiki ?? null, wikidata: null, tmdb: null, imdb: null },
      source_urls: [...new Set([page, ...units.flatMap((u) => u.source_urls)].filter(Boolean))], notes, units, links: [], constituents: [], credits: [], also_labels: [],
    });
  }
  // Same name twice in one continuity (Secret Wars 1984 / 2015): add the start year, shown as "[2015]".
  const byName = new Map<string, any[]>();
  for (const b of built) { const k = `${b.continuity}::${b.title.toLowerCase()}`; byName.set(k, [...(byName.get(k) ?? []), b]); }
  for (const group of byName.values()) if (group.length > 1) for (const b of group) { const y = b.units[0].release.year; if (y) b.title = `${b.title} (${y})`; }
  // Replace earlier copies of these titles, then order each comics continuity by publication date.
  titles = titles.filter((t: { continuity: string; type: string }) => !(contIds.has(t.continuity) && ['comic', 'graphic-novel'].includes(t.type)));
  titles.push(...built);
  for (const cid of contIds) {
    const us = titles.filter((t: any) => t.continuity === cid).flatMap((t: any) => t.units.map((u: any) => ({ u, t })));
    us.sort((a: any, b: any) => sk(a.u.release.date).localeCompare(sk(b.u.release.date)) || a.t.title.localeCompare(b.t.title) || a.u.id.localeCompare(b.u.id));
    us.forEach((x: any, i: number) => { x.u.in_universe.order_index = (i + 1) * 10; });
  }
  if (Array.isArray(tRaw)) write(tf, titles); else write(tf, { ...tRaw, titles });
  log.push(`${pub}: ${built.length} comics titles, ${built.reduce((n, b) => n + b.units.length, 0)} units`);
}
write('data/registry/studios.json', reg);
write('data/universes.json', universes);
console.log(log.join('\n'));

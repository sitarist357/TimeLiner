// Usage: tsx scripts/build/creator-works.ts [--actors]
// Builds data/registry/creators/ (Directors & producers view, R-115) or, with --actors, data/registry/actors/ (Actors
// view, R-118) from the Wikidata cache written by scripts/fetch/creator-works.ts:
//   index.json        everyone, with how many titles and other works they have, most first
//   works-NN.json     32 (actors: 64) shards (by Wikidata id) of each person's works that are not already credited in TimeLiner
// TV episodes and seasons are folded into their series ("Breaking Bad: 3 episodes"). Franchise / series items,
// albums, award ceremonies and the like are dropped. Years only.
import { existsSync } from 'node:fs';
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { Cache, RawWork } from '../fetch/creator-works.ts';
import { CreatorIndexFile, CreatorWorksFile, type CreatorIndexEntry, type CreatorRole, type CreatorWork } from '../../src/domain/schema.ts';

import { ACTOR_SHARDS, CREATOR_SHARDS, creatorShard } from '../../src/domain/creators.ts';
const ACTORS = process.argv.includes('--actors');
const SHARDS = ACTORS ? ACTOR_SHARDS : CREATOR_SHARDS;
const OUT = ACTORS ? 'data/registry/actors' : 'data/registry/creators';
const CACHE = ACTORS ? 'data/sources/wikidata/actor-works.json' : 'data/sources/wikidata/creator-works.json';
const ROLE_ORDER: CreatorRole[] = ACTORS ? ['actor'] : ['director', 'producer', 'executive-producer'];
/** TimeLiner credit role → role in these files (cast credits are the actor's). */
const roleOf = (r: string): CreatorRole | null => (ACTORS ? (r === 'cast' ? 'actor' : null) : ROLE_ORDER.includes(r as CreatorRole) ? (r as CreatorRole) : null);

type Kind = CreatorWork['kind'] | 'drop' | 'episode';
/** Work kind from its Wikidata "instance of" labels (first decisive label wins). */
export function classify(labels: string[]): Kind {
  const ls = labels.map((l) => l.toLowerCase());
  const has = (re: RegExp) => ls.some((l) => re.test(l));
  if (has(/episode|segment of|season/)) return 'episode'; // folded into its series
  // collections and non-screen things: franchises, film series, unreleased projects, ceremonies, records, books…
  if (has(/^fictional |hoax|internet meme|fictional universe/)) return 'drop'; // e.g. Goncharov, a meme "film"
  if (has(/franchise|film series|trilogy|tetralogy|duology|series of|project|ceremony|award|album|song|single|book|novel|tour|festival|exhibition|organi[sz]ation|company/)) return 'drop';
  if (has(/video game/)) return 'game';
  if (has(/music video/)) return 'music-video';
  if (has(/series|sitcom|serial|program|show|soap opera|anime/)) return 'series';
  if (has(/film|movie|documentary|remake/)) return 'film';
  if (has(/special|pilot|broadcast/)) return 'special';
  return 'other';
}

/** "Part of the series" values that are lists or rankings, not series (e.g. "BBC's 100 Greatest Films of the 21st Century",
 *  "list of Pixar films"): ignored, so the work is not grouped by them. */
export const NOT_A_SERIES = /^list of |greatest|\bbest films\b|\btop \d+\b/i;

/** Year of a Wikidata date; null for "unknown value" placeholders and anything else that isn't a date. */
const yearOf = (d: string | null) => { const m = d ? /^(-?\d{1,4})-\d\d-\d\d/.exec(d) : null; return m ? Number(m[1]) : null; };
const sortRoles = (r: string[]) => ROLE_ORDER.filter((x) => r.includes(x));

async function main() {
  const cache = JSON.parse(await readFile(CACHE, 'utf8')) as Cache;
  // TimeLiner titles by Wikidata id, and each person's credited titles
  const titleByQid = new Map<string, string>();
  const credited = new Map<string, Set<string>>(); // person → title ids
  const dataRoles = new Map<string, Map<string, Set<CreatorRole>>>(); // person → title → roles
  for (const dir of await readdir('data', { withFileTypes: true })) {
    const f = path.join('data', dir.name, 'titles.json');
    if (!dir.isDirectory() || !existsSync(f)) continue;
    for (const t of JSON.parse(await readFile(f, 'utf8')) as { id: string; external_ids?: { wikidata?: string | null }; credits?: { role: string; qid: string | null }[] }[]) {
      if (t.external_ids?.wikidata) titleByQid.set(t.external_ids.wikidata, t.id);
      for (const c of t.credits ?? []) {
        const role = roleOf(c.role);
        if (!c.qid || !role) continue;
        (credited.get(c.qid) ?? credited.set(c.qid, new Set()).get(c.qid)!).add(t.id);
        const m = dataRoles.get(c.qid) ?? dataRoles.set(c.qid, new Map()).get(c.qid)!;
        (m.get(t.id) ?? m.set(t.id, new Set()).get(t.id)!).add(role);
      }
    }
  }
  const shards: Record<string, CreatorWork[]>[] = Array.from({ length: SHARDS }, () => ({}));
  const index: CreatorIndexEntry[] = [];
  const dropped = new Map<string, number>();
  for (const p of Object.values(cache)) {
    const mine = credited.get(p.qid) ?? new Set<string>();
    const works: CreatorWork[] = [];
    const episodes = new Map<string, { label: string; roles: Set<string>; n: number; year: number | null; enwiki: string | null }>();
    const seen = new Set<string>();
    for (const w0 of p.works as RawWork[]) {
      // "unknown value" placeholders are not ids
      const w = { ...w0, series: w0.series.filter((x) => /^Q\d+$/.test(x.qid) && !NOT_A_SERIES.test(x.label)) };
      if (!/^Q\d+$/.test(w.qid)) continue;
      const kind = classify(w.typeLabels);
      if (kind === 'drop') { for (const l of w.typeLabels) dropped.set(l, (dropped.get(l) ?? 0) + 1); continue; }
      const tid = titleByQid.get(w.qid) ?? null;
      if (tid && mine.has(tid)) continue; // already listed from TimeLiner's own data
      if (kind === 'episode') {
        const s = w.series[0];
        const key = s?.qid ?? w.qid;
        const e = episodes.get(key) ?? { label: s?.label ?? w.label, roles: new Set(), n: 0, year: null, enwiki: s ? null : w.enwiki };
        e.n++; w.roles.forEach((r) => e.roles.add(r));
        const y = yearOf(w.date); if (y !== null && (e.year === null || y < e.year)) e.year = y;
        episodes.set(key, e);
        continue;
      }
      if (seen.has(w.qid)) continue;
      seen.add(w.qid);
      if (/^Q\d+$/.test(w.label)) continue; // no English label: nothing to show
      works.push({
        qid: w.qid, title: w.label, year: yearOf(w.date), kind, roles: sortRoles(w.roles) as CreatorRole[],
        series: w.series[0] && !/^Q\d+$/.test(w.series[0].label) ? { qid: w.series[0].qid, label: w.series[0].label } : null,
        episodes: null, enwiki: w.enwiki, title_id: tid,
      });
    }
    for (const [qid, e] of episodes) {
      if (/^Q\d+$/.test(e.label)) continue;
      const tid = titleByQid.get(qid) ?? null;
      // the whole series is a work of theirs already (credited in TimeLiner, or listed above): skip the episode count
      if ((tid && mine.has(tid)) || seen.has(qid)) continue;
      works.push({ qid, title: e.label, year: e.year, kind: 'episodes', roles: sortRoles([...e.roles]) as CreatorRole[], series: null, episodes: e.n, enwiki: e.enwiki, title_id: tid });
    }
    works.sort((a, b) => (a.year ?? 9999) - (b.year ?? 9999) || a.title.localeCompare(b.title));
    if (works.length) shards[Number(creatorShard(p.qid, SHARDS))]![p.qid] = works;
    const roles: Partial<Record<CreatorRole, number>> = {};
    for (const rs of dataRoles.get(p.qid)?.values() ?? []) for (const r of rs) roles[r] = (roles[r] ?? 0) + 1;
    for (const w of works) for (const r of w.roles) roles[r] = (roles[r] ?? 0) + 1;
    const count = mine.size + works.length;
    if (count) index.push({ qid: p.qid, name: p.name, count, roles });
  }
  index.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  CreatorIndexFile.parse(index);
  await rm(OUT, { recursive: true, force: true });
  await mkdir(OUT, { recursive: true });
  await writeFile(path.join(OUT, 'index.json'), JSON.stringify(index) + '\n');
  let total = 0;
  for (let i = 0; i < SHARDS; i++) {
    CreatorWorksFile.parse(shards[i]);
    total += Object.values(shards[i]!).reduce((n, w) => n + w.length, 0);
    await writeFile(path.join(OUT, `works-${String(i).padStart(2, '0')}.json`), JSON.stringify(shards[i]) + '\n');
  }
  console.log(`people: ${index.length}; other works: ${total}`);
  console.log('dropped types:', [...dropped].sort((a, b) => b[1] - a[1]).slice(0, 25).map(([l, n]) => `${l} ${n}`).join(', '));
}
if (process.argv[1]?.replace(/\\/g, '/').endsWith('scripts/build/creator-works.ts')) main().catch((e) => { console.error(e); process.exit(1); });

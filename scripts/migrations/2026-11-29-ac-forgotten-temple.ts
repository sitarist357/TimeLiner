// Assassin's Creed: Forgotten Temple (the Korean webtoon that continues Edward Kenway's story after Black Flag) added to
// the existing assassins-creed universe from cited research (data/sources/research/addition-assassins-creed.json).
// It joins ac-main right after Black Flag Resynced in story order (set in 1725, after Black Flag's 1715–1722 and
// before Rogue's 1752). Registry entries it needs are added when missing. Idempotent.
// Usage: tsx scripts/migrations/2026-11-29-ac-forgotten-temple.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { plainWikitext } from '../../src/domain/wikitext.ts';

const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const write = (f: string, v: unknown) => writeFileSync(f, JSON.stringify(v, null, 2) + '\n');
const R = read('data/sources/research/addition-assassins-creed.json');
const r = R.titles[0];
const tf = 'data/assassins-creed/titles.json';
const titles: any[] = read(tf);

const studios: any[] = read('data/registry/studios.json');
if (!studios.some((s) => s.id === 'redice-studio')) studios.push({ id: 'redice-studio', label: 'Redice Studio', short_label: null, kind: 'studio', parent: null, group: null, active: null, note: '' });
write('data/registry/studios.json', studios);
const platforms: any[] = read('data/registry/platforms.json');
for (const [id, label] of [['webtoon', 'WEBTOON'], ['naver-webtoon', 'Naver Webtoon']]) if (!platforms.some((p) => p.id === id)) platforms.push({ id, label, kind: 'serialized', note: '' });
write('data/registry/platforms.json', platforms);

const anchor = titles.flatMap((t) => t.units).find((u: any) => u.id === (R.after_unit ?? 'ac-black-flag-resynced'));
const after: number = anchor.in_universe.order_index;
// make room after the anchor (order_index stays unique per continuity)
const inCont = titles.filter((t) => t.continuity === r.continuity && t.id !== r.id).flatMap((t) => t.units);
if (inCont.some((u: any) => u.in_universe.order_index > after && u.in_universe.order_index <= after + r.units.length)) {
  for (const u of inCont) if (u.in_universe.order_index > after) u.in_universe.order_index += 10;
}
const src = (x: any) => [].concat(x ?? []).filter(Boolean) as string[];
const title = {
  id: r.id, title: r.title, sort_title: null, type: 'comic', universe: 'assassins-creed', continuity: r.continuity,
  studio_brand: 'redice-studio', label: null, platform_or_network: 'webtoon', canon_tier: 'core', characters: [], franchises: [],
  status: 'released', external_ids: { enwiki: r.wiki_article, wikidata: null, tmdb: null, imdb: null },
  source_urls: [...new Set(r.units.flatMap((u: any) => src(u.release_source)))],
  notes: plainWikitext(r.notes ?? ''),
  units: r.units.map((u: any, i: number) => ({
    id: `${r.id}-${u.key}`, label: u.label, season: u.season, episode_range: null, episode_count: u.episodes, runtime_min: null, pages: null,
    word_count: null, word_count_source: null, timeline_branch: 'main', canon_tier: null,
    in_universe: {
      start: { y: u.in_universe.year }, end: { y: u.in_universe.year_end ?? u.in_universe.year }, label: u.in_universe.label,
      precision: u.in_universe.precision, confidence: u.in_universe.confidence,
      note: plainWikitext(`${u.in_universe.quote} ${u.in_universe.note ?? ''}`.trim()), order_index: after + 1 + i, relative_to: null,
    },
    release: { date: u.release_date, end_date: u.release_end ?? null, year: Number(u.release_date.slice(0, 4)), note: plainWikitext(u.note ?? '') },
    status: 'released', groupings: {}, platform_or_network: null, source_keys: {}, source_urls: src(u.release_source), notes: '',
  })),
  links: (r.links ?? []).map((l: any) => ({ to: l.to, kind: l.kind, note: plainWikitext(l.note ?? '') })),
  credits: [],
  constituents: [],
};
const i = titles.findIndex((t) => t.id === r.id);
if (i < 0) titles.push(title); else titles[i] = title;
write(tf, titles);
console.log(`ac-forgotten-temple: ${title.units.length} units after ${anchor.id} (order ${after})`);

// Fixes after the wave-10 bootstraps. Idempotent.
// 1. God of War: the 2005 and 2018 games share the name "God of War" in one continuity (integrity forbids that);
//    the 2018 game is titled as Wikipedia disambiguates it, by year.
// 2. Registry: platforms the generator created with their raw id as label get display names.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const write = (f: string, v: unknown) => writeFileSync(f, JSON.stringify(v, null, 2) + '\n');
let n = 0;

if (existsSync('data/god-of-war/titles.json')) {
  const T: any[] = read('data/god-of-war/titles.json');
  const t = T.find((x) => x.id === 'god-of-war-2018');
  if (t && t.title !== 'God of War (2018)') { t.title = 'God of War (2018)'; n++; }
  write('data/god-of-war/titles.json', T);
}

// 3. The World After the Fall: the original (pre-2022) novel edition has no sourced release date (the fan wiki only
//    guesses "2016-2017"), so it is left out rather than dated by guess; the 2022 revised edition stays.
if (existsSync('data/the-world-after-the-fall/titles.json')) {
  const T: any[] = read('data/the-world-after-the-fall/titles.json');
  const keep = T.filter((t) => !t.units.some((u: any) => u.id === 'twaf-novel' && !u.release.date));
  if (keep.length !== T.length) {
    n++;
    const gone = new Set(T.filter((t) => !keep.includes(t)).map((t) => t.id));
    for (const t of keep) t.links = t.links.filter((l: any) => !gone.has(l.to));
    write('data/the-world-after-the-fall/titles.json', keep);
  }
}

// 4. One Punch Man: season 3's two cours came in as two units with the same id; the second becomes s3b.
if (existsSync('data/one-punch-man/titles.json')) {
  const T: any[] = read('data/one-punch-man/titles.json');
  const a = T.find((x) => x.id === 'opm-anime');
  const dup = a?.units.filter((u: any) => u.id === 'opm-anime-s3') ?? [];
  if (dup.length === 2) { dup[1].id = 'opm-anime-s3b'; n++; write('data/one-punch-man/titles.json', T); }
}

// 5. Volume splits that ran before the split kept the continuity's order: renumber each affected manga continuity by
//    the researched story order (_ranks: titles in first-appearance order, each title's units in their own order).
for (const u of ['my-hero-academia', 'the-fable', 'jujutsu-kaisen', 'jojo']) {
  const tf = `data/${u}/titles.json`, rf = `data/sources/research/research-${u}.json`;
  if (!existsSync(tf) || !existsSync(rf)) continue;
  const T: any[] = read(tf);
  const ranks: string[] = Object.values<any>(read(rf)._ranks ?? {}).flat();
  const firstAt = (id: string) => { const i = ranks.findIndex((r) => r.split(':')[0] === id); return i < 0 ? 1e9 : i; };
  for (const c of new Set(T.map((x) => x.continuity))) {
    const ts = T.filter((x) => x.continuity === c);
    const orders = ts.flatMap((x) => x.units.map((v: any) => v.in_universe.order_index));
    if (new Set(orders).size === orders.length) continue; // no clash
    const seq = [...ts].sort((a, b) => firstAt(a.id) - firstAt(b.id))
      .flatMap((x) => [...x.units].sort((a: any, b: any) => a.in_universe.order_index - b.in_universe.order_index));
    seq.forEach((v: any, i: number) => { v.in_universe.order_index = (i + 1) * 10; });
    n++;
  }
  // the whole-run id is an alias now: point relative placements at the volumes
  const al = existsSync(`data/${u}/aliases.json`) ? read(`data/${u}/aliases.json`) : {};
  for (const v of T.flatMap((x) => x.units)) {
    const r = v.in_universe.relative_to;
    if (r?.after && al[r.after]) { r.after = al[r.after].at(-1); n++; }
    if (r?.before && al[r.before]) { r.before = al[r.before][0]; n++; }
  }
  write(tf, T);
}

// 6. Years whose only source is a Wikipedia "set in <year>" category are inferred (R-79).
if (existsSync('data/hitman/titles.json')) {
  const T: any[] = read('data/hitman/titles.json');
  for (const x of T.flatMap((t) => t.units)) if (['hitman-codename-47', 'hitman-3'].includes(x.id) && x.in_universe.confidence === 'stated') {
    x.in_universe.confidence = 'inferred';
    x.in_universe.note += ' Inferred: the only source for the year is a Wikipedia category ("Video games set in <year>").';
    n++;
  }
  write('data/hitman/titles.json', T);
}

const LABELS: Record<string, string> = {
  syndication: 'Syndication', web: 'Web', 'direct-to-video': 'Direct-to-video', 'facebook-messenger': 'Facebook Messenger',
  'tv-japan': 'Japanese TV', dtv: 'dTV', 'comic-days': 'Comic Days', 'naver-webtoon': 'Naver Webtoon', crunchyroll: 'Crunchyroll',
  'naver-series': 'Naver Series', webtoon: 'WEBTOON', ebs1: 'EBS1', kakaopage: 'KakaoPage', 'kakao-webtoon': 'Kakao Webtoon',
  munpia: 'Munpia', tapas: 'Tapas', 'royal-road': 'Royal Road', wuxiaworld: 'Wuxiaworld', tappytoon: 'Tappytoon', 'at-x': 'AT-X',
  bs11: 'BS11', ios: 'iOS', 'tokyo-mx': 'Tokyo MX', 'nhk-general-tv': 'NHK General TV', jtbc: 'JTBC', tvn: 'tvN', sbs: 'SBS',
  kbs2: 'KBS2', mbc: 'MBC', ocn: 'OCN', 'disney-plus': 'Disney+', 'apple-tv-plus': 'Apple TV+', 'prime-video': 'Prime Video',
  hulu: 'Hulu', 'paramount-plus': 'Paramount+', peacock: 'Peacock', 'sky-atlantic': 'Sky Atlantic', 'platform-not-stated': 'Platform not stated',
};
const P: any[] = read('data/registry/platforms.json');
for (const p of P) if (p.label === p.id) {
  const l = LABELS[p.id] ?? p.id.split('-').map((w: string) => (w.length <= 3 ? w.toUpperCase() : w[0]!.toUpperCase() + w.slice(1))).join(' ');
  p.label = l; n++;
  if (!LABELS[p.id]) console.log(`  guessed label for ${p.id}: ${l} (check)`);
}
write('data/registry/platforms.json', P);
console.log(`wave10 fixes: ${n} change(s)`);

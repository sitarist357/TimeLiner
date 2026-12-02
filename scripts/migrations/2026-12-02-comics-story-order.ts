// Comics story order, parallel Earths and settings (R-91), from data/sources/research/comics-continuity-check-2026-12-02.json
// (each relation and Earth with a source quote). Run after 2026-12-01-comics.ts and 2026-12-02-comics-timeline.ts.
// - Sourced prequel / sequel relations move a unit just before / after its anchor in story order (same continuity only).
// - DC main line before Crisis: Earth-Two, Earth-One and Earth-S are parallel branches that merge into the main line at
//   Crisis on Infinite Earths. Volumes the sources tie to one Earth go on that branch; long volumes running from the
//   Golden Age through Crisis stay on the main line, with a note.
// - Settings the sources state (31st-century Legion, future Batman Beyond, Old West Ghost Rider) become the label.
// Idempotent. Usage: tsx scripts/migrations/2026-12-02-comics-story-order.ts
import { readFileSync, writeFileSync } from 'node:fs';

const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const write = (f: string, v: unknown) => writeFileSync(f, JSON.stringify(v, null, 2) + '\n');
const W = (p: string) => `https://en.wikipedia.org/wiki/${p.replace(/ /g, '_')}`;
const check = read('data/sources/research/comics-continuity-check-2026-12-02.json');
const clip = (s: string) => s.replace(/\s+/g, ' ').trim().slice(0, 220);

for (const uni of ['marvel', 'dc']) {
  const tf = `data/${uni}/titles.json`; const T = read(tf); const ts: any[] = Array.isArray(T) ? T : T.titles;
  const cf = `data/${uni}/continuities.json`; const C = read(cf); const cs: any[] = Array.isArray(C) ? C : C.continuities;
  const unitsOf = (id: string) => { const t = ts.find((x) => x.id === id); if (t) return { t, us: t.units as any[] }; const t2 = ts.find((x) => x.units.some((u: any) => u.id === id)); return t2 ? { t: t2, us: t2.units.filter((u: any) => u.id === id) } : null; };

  // 1. story order
  const rels = (check.story_order as any[]).filter((s) => s.anchor_id && (s.relation === 'before' || s.relation === 'after') && s.confidence !== 'unverified');
  const touched = new Set<string>();
  for (let pass = 0; pass < 3; pass++) for (const r of rels) {
    const m = unitsOf(r.id); const a = unitsOf(r.anchor_id);
    if (!m || !a || m.t.continuity !== a.t.continuity || m.t.id === a.t.id && m.us === a.us) continue;
    const cid = m.t.continuity; touched.add(cid);
    const seq = ts.filter((x) => x.continuity === cid).flatMap((x) => x.units).sort((x: any, y: any) => x.in_universe.order_index - y.in_universe.order_index);
    const moving = seq.filter((u: any) => m.us.includes(u));
    // Move only when the relation does not hold yet, so later relations never undo earlier ones.
    const at = (u: any) => seq.indexOf(u);
    const holds = r.relation === 'before' ? at(moving.at(-1)) < at(a.us[0]) : at(moving[0]) > at(a.us.at(-1));
    if (pass === 0) for (const u of m.us) {
      u.in_universe.label = `${r.relation === 'before' ? 'Before' : 'After'} ${a.t.title}`;
      u.in_universe.note = `${r.url.includes('wikipedia') ? 'Wikipedia' : 'Source'}: "${clip(r.quote)}". Placed by this relation; no in-universe year.`;
      if (!u.source_urls.includes(r.url)) u.source_urls.push(r.url);
    }
    if (holds) continue;
    const rest = seq.filter((u: any) => !m.us.includes(u));
    const anchorIdx = r.relation === 'before' ? rest.indexOf(a.us[0]) : rest.indexOf(a.us.at(-1)) + 1;
    rest.splice(anchorIdx, 0, ...moving);
    rest.forEach((u: any, i: number) => { u.in_universe.order_index = (i + 1) * 10; });
  }

  // 2. DC parallel Earths before Crisis
  if (uni === 'dc') {
    const main = cs.find((c) => c.id === 'dc-comics-main');
    const crisis = { branch: 'main', at: null, note: 'Merged into one universe at Crisis on Infinite Earths (1985–86)' };
    const B = [
      { id: 'earth-two', label: 'Earth-Two', marker: 'hollow-dot', description: 'The Golden Age heroes (Justice Society, Alan Scott, Jay Garrick), retroactively placed on Earth-Two, parallel to Earth-One until Crisis.' },
      { id: 'earth-one', label: 'Earth-One', marker: 'diamond', description: 'The Silver and Bronze Age heroes (Justice League, Barry Allen, Hal Jordan), parallel to Earth-Two until Crisis.' },
      { id: 'earth-s', label: 'Earth-S', marker: 'square', description: 'The Fawcett heroes (Shazam!), on their own Earth until Crisis.' },
    ];
    main.branches = [{ ...main.branches.find((b: any) => b.id === 'main'), label: 'Main line', description: 'One universe from Crisis on Infinite Earths on; before it, long-running series that span the Earths.' },
      ...B.map((b) => ({ ...b, placeable: true, parent: null, diverges_at: null, merges_into: crisis, is_main: false }))];
    for (const p of check.pre_crisis as any[]) {
      const m = unitsOf(p.unit_id); if (!m || m.t.continuity !== 'dc-comics-main') continue;
      for (const u of m.us) {
        u.timeline_branch = ['earth-two', 'earth-one', 'earth-s'].includes(p.earth) ? p.earth : 'main';
        if (p.split) u.notes = [u.notes.replace(/ ?Runs across the Earths:.*$/, ''), 'Runs across the Earths: Golden Age stories are Earth-Two, later ones Earth-One, then the single post-Crisis universe.'].filter(Boolean).join(' ');
      }
    }
    if (!main.source_urls.includes('https://dc.fandom.com/wiki/Earth-Two')) main.source_urls.push('https://dc.fandom.com/wiki/Earth-Two', 'https://dc.fandom.com/wiki/Earth-One', 'https://dc.fandom.com/wiki/Earth-S');
    // Watchmen ↔ Doomsday Clock (linked, never merged)
    const w = ts.find((x) => x.id === 'watchmen-event');
    if (w && !w.links.some((l: any) => l.to === 'doomsday-clock-event')) w.links.push({ to: 'doomsday-clock-event', kind: 'sequel', note: 'Wikipedia: Doomsday Clock is a sequel to Watchmen, set in the DC main line.' });
  }

  // 3. settings the sources state
  const SET: Record<string, [string, string]> = {
    'ghost-rider-comic-vol-1': ['The Old West', 'The 1967 Ghost Rider is Carter Slade, a Western hero (later renamed the Phantom Rider), not Johnny Blaze.'],
    'superboy-comic-1977-legion': ['Present day and the 30th century', 'Superboy with the 30th-century Legion of Super-Heroes.'],
  };
  for (const s of check.settings as any[]) {
    if (/^legion-of-super-heroes-comic/.test(s.title_id)) SET[s.title_id] = ['The 30th and 31st centuries', clip(s.quote)];
    if (/^batman-beyond-comic/.test(s.title_id)) SET[s.title_id] = ['The future (Terry McGinnis)', clip(s.quote)];
  }
  for (const [id, [label, note]] of Object.entries(SET)) {
    const m = unitsOf(id); if (!m) continue;
    for (const u of m.us) { u.in_universe.label = label; u.in_universe.note = `${note} No in-universe year; story order follows publication.`; }
  }
  // Legion volumes added later share the setting (Wikipedia: the team is from the 30th/31st century).
  for (const t of ts.filter((x) => x.id === 'legion-of-super-heroes-comic')) for (const u of t.units) if (!/century/.test(u.in_universe.label)) { u.in_universe.label = 'The 30th and 31st centuries'; u.in_universe.note = 'Wikipedia: the Legion is a team of the 30th and 31st centuries. No in-universe year; story order follows publication.'; if (!u.source_urls.includes(W('Legion of Super-Heroes'))) u.source_urls.push(W('Legion of Super-Heroes')); }

  write(tf, T); write(cf, C);
  console.log(`${uni}: story order applied in ${touched.size} continuities`);
}

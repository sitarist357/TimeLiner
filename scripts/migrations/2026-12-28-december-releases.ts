// Usage: tsx scripts/migrations/2026-12-28-december-releases.ts
// Units released in December 2026 that were still "upcoming" (verify's status-stale warnings on 2026-12-28), with
// what the sources now say about them. Wikipedia oldids pinned in each note. Idempotent.
import { readFileSync, writeFileSync } from 'node:fs';

/* eslint-disable @typescript-eslint/no-explicit-any */
type Fix = { unit: string; apply: (u: any, t: any) => void };
const MCU_TL = 'Wikipedia (Marvel Cinematic Universe timeline, oldid 1393606881)';
const FIXES: Record<string, Fix[]> = {
  marvel: [{
    unit: 'avengers-doomsday',
    apply: (u, t) => {
      u.status = 'released';
      t.status = 'released';
      u.runtime_min = 150;
      u.in_universe = {
        ...u.in_universe,
        start: { y: 2028 }, end: { y: 2028 }, label: '2028', precision: 'year', confidence: 'stated',
        note: `${MCU_TL}: "Avengers: Doomsday will also be set in 2028, 14 months after the end of Thunderbolts*, and after Brand New Day." The timeline diagram lists it in the 2028 row after Brand New Day and VisionQuest.`,
      };
      u.source_keys = { ...u.source_keys, 'mcu-timeline-diagram': 'Doomsday' };
      u.release.note = 'Wikipedia (Avengers: Doomsday, oldid 1393668979): "premiered at the Intuit Dome in Los Angeles on December 14, 2026, and was released in the United States on December 18". Runtime 150 minutes (infobox, citing Total Film).';
    },
  }, {
    // the diagram now labels it "One Last Kill" (same 2027 row); only the drift key changes
    unit: 'the-punisher-one-last-kill',
    apply: (u) => { u.source_keys = { ...u.source_keys, 'mcu-timeline-diagram': 'One Last Kill' }; },
  }],
  dc: [{
    unit: 'batman-knightfall-animated-part-2',
    apply: (u) => {
      u.status = 'released';
      u.release.note = 'Wikipedia (Batman: Knightfall (film), oldid 1393153855): "Part 2: Knightquest was released on December 15, 2026".';
    },
  }],
  'wizarding-world': [{
    unit: 'harry-potter-hbo-series-s1',
    apply: (u, t) => {
      u.status = 'released';
      t.status = 'released';
      u.release.note = 'Wikipedia (Harry Potter (TV series), oldid 1393674351): the first series "consists of eight episodes, which premiered in the United States on HBO and globally on HBO Max on 25 December 2026." Still airing on 2026-12-28 (two episodes out), so no end date yet.';
    },
  }],
  dune: [{
    unit: 'dune-part-three',
    apply: (u, t) => {
      u.status = 'released';
      t.status = 'released';
      u.in_universe = {
        ...u.in_universe,
        label: '17–19 years after Part Two', confidence: 'disputed',
        note: 'Sources differ. Before release: "a story taking place 17 years after Dune: Part Two" (Wikipedia, earlier revision); the released film\'s plot summary: "Nineteen years after seizing power, Padishah Emperor Paul Atreides has conquered most of the Known Universe" (Wikipedia, Dune: Part Three, oldid 1393670863). Order within the continuity is unaffected.',
      };
      u.release.note = 'First release (rule: earliest country): 2026-12-18, United States. Wikipedia (Dune: Part Three, oldid 1393670863): "premiered at the TCL Chinese Theatre in Los Angeles on December 2, 2026, and was released in the United States by Warner Bros. Pictures on December 18."';
    },
  }],
};

const dirOf = new Map<string, string>((JSON.parse(readFileSync('data/universes.json', 'utf8')) as any[]).map((u) => [u.id, u.data_dir]));
let n = 0;
for (const [uni, fixes] of Object.entries(FIXES)) {
  const file = `data/${dirOf.get(uni) ?? uni}/titles.json`;
  const raw = readFileSync(file, 'utf8');
  const titles: any[] = JSON.parse(raw);
  for (const f of fixes) {
    const t = titles.find((x) => x.units.some((u: any) => u.id === f.unit));
    if (!t) throw new Error(`${uni}: unknown unit ${f.unit}`);
    f.apply(t.units.find((u: any) => u.id === f.unit), t);
    n++;
  }
  const out = JSON.stringify(titles, null, 2) + '\n';
  if (out !== raw) writeFileSync(file, out);
}
console.log(`applied ${n} fixes`);

// Labels: Marvel's Special Presentations (Marvel Studios, 2022–) and DC Elseworlds (DC Studios, 2023–).
// Sources: https://en.wikipedia.org/wiki/Marvel%27s_Special_Presentations ("would be released as 'Marvel Studios Special
// Presentations'"); https://en.wikipedia.org/wiki/DC_Universe_(franchise)#DC_Elseworlds ("Concurrent DC adaptations that do
// not fit this continuity are labeled 'DC Elseworlds'"; titles "confirmed as part of the 'DC Elseworlds' label").
// A title has one label: The Punisher: One Last Kill keeps the Marvel Television banner (see DATA_NOTES). Idempotent.
// Usage: tsx scripts/migrations/2026-11-30-labels-specials-elseworlds.ts
import { readFileSync, writeFileSync } from 'node:fs';

const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const write = (f: string, v: unknown) => writeFileSync(f, JSON.stringify(v, null, 2) + '\n');

const NEW = [
  {
    id: 'marvel-special-presentations', label: "Marvel's Special Presentations", short_label: 'Special Presentation', kind: 'label',
    parent: 'marvel-studios', group: null, active: { from: 2022, to: null },
    note: 'Banner for Marvel Studios television specials on Disney+, revealed at D23 in September 2022 with Werewolf by Night.',
  },
  {
    id: 'dc-elseworlds', label: 'DC Elseworlds', short_label: 'DC Elseworlds', kind: 'label',
    parent: 'dc-studios', group: null, active: { from: 2023, to: null },
    note: 'Label announced by DC Studios in January 2023 for DC adaptations outside the DCU; applied to earlier titles too.',
  },
];
const ASSIGN: Record<string, Record<string, string>> = {
  marvel: { 'werewolf-by-night': 'marvel-special-presentations', 'the-guardians-of-the-galaxy-holiday-special': 'marvel-special-presentations' },
  dc: Object.fromEntries([
    'joker-2019', 'joker-folie-a-deux', 'the-batman', 'the-batman-part-ii', 'the-penguin', 'superman-and-lois',
    'teen-titans-go', 'teen-titans-go-to-the-movies', 'teen-titans-go-vs-teen-titans', 'teen-titans-go-see-space-jam',
    'teen-titans-go-dc-super-hero-girls-mayhem-in-the-multiverse', 'harley-quinn-2019', 'harley-quinn-a-very-problematic-valentines-day-special',
  ].map((id) => [id, 'dc-elseworlds'])),
};
const SRC: Record<string, string> = {
  'marvel-special-presentations': 'https://en.wikipedia.org/wiki/Marvel%27s_Special_Presentations',
  'dc-elseworlds': 'https://en.wikipedia.org/wiki/DC_Universe_(franchise)',
};

const reg = read('data/registry/studios.json');
const list = Array.isArray(reg) ? reg : reg.studios;
for (const s of NEW) if (!list.some((x: { id: string }) => x.id === s.id)) list.push(s);
write('data/registry/studios.json', reg);

let n = 0;
for (const [u, ids] of Object.entries(ASSIGN)) {
  const f = `data/${u}/titles.json`;
  const t = read(f);
  const titles = Array.isArray(t) ? t : t.titles;
  for (const [id, label] of Object.entries(ids)) {
    const x = titles.find((y: { id: string }) => y.id === id);
    if (!x) throw new Error(`missing ${u}:${id}`);
    if (x.label !== label) { x.label = label; n++; }
    if (!x.source_urls.includes(SRC[label])) x.source_urls.push(SRC[label]);
  }
  write(f, t);
}
console.log(`labels set: ${n}`);

// Date fixes from the stage D event research (R-112). Idempotent: sets values, never shifts them.
// - JoJo manga volumes: each volume gets its own part's setting instead of the whole 1880–2011 saga range.
//   Volume → part from Wikipedia "List of JoJo's Bizarre Adventure volumes" (the part articles' volume tables;
//   Stone Ocean is numbered "1 (64)" … "17 (80)"); setting years quoted from each part's article.
// - JoJo anime season 2 (Stardust Crusaders): 1987 per the season article, but the arc was later retconned to 1988,
//   so the placement is disputed rather than stated.
// - The Lost World (novel): Wikipedia's 1993 is the opening lecture; the Jurassic Park wiki puts the incident in
//   March 1995. Disputed, both cited.
import { readFileSync, writeFileSync } from 'node:fs';

const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const save = (f: string, x: unknown) => writeFileSync(f, JSON.stringify(x, null, 2) + '\n');
const wp = (title: string, oldid: number) => `https://en.wikipedia.org/w/index.php?title=${title}&oldid=${oldid}`;

const PARTS = [
  { from: 1, to: 5, start: 1880, end: 1889, label: '1880s (Part 1)', confidence: 'stated', src: wp('Phantom_Blood', 1390397432),
    note: 'Phantom Blood (volumes 1–5): "The story is set in England in the middle-to-late 1880s" (Dario Brando dies in 1880; Jonathan defeats Dio on February 7, 1889).' },
  { from: 6, to: 12, start: 1938, end: 1939, label: '1938–39 (Part 2)', confidence: 'stated', src: wp('Battle_Tendency', 1390514622),
    note: 'Battle Tendency (volumes 6–12): "Set in North America and Europe in 1938–39".' },
  { from: 13, to: 28, start: 1987, end: 1988, label: '1987–88 (Part 3)', confidence: 'disputed', src: wp('Stardust_Crusaders', 1390398873),
    note: 'Stardust Crusaders (volumes 13–28): "In Japan, 1987", with the note that the arc\'s setting "was later changed to 1988". The JoJo Wiki dates it 1988–89.' },
  { from: 29, to: 46, start: 1999, end: 1999, label: '1999 (Part 4)', confidence: 'stated', src: wp('Diamond_Is_Unbreakable', 1390399748),
    note: 'Diamond Is Unbreakable (volumes 29–46): set in Morioh in 1999 (article category "Works set in 1999").' },
  { from: 47, to: 63, start: 2001, end: 2001, label: '2001 (Part 5)', confidence: 'stated', src: wp('Golden_Wind_(manga)', 1390505322),
    note: 'Golden Wind (volumes 47–63): "Taking place in Italy in the year 2001".' },
  { from: 64, to: 80, start: 2011, end: 2012, label: '2011–12 (Part 6)', confidence: 'stated', src: wp('Stone_Ocean', 1390505627),
    note: 'Stone Ocean (volumes 64–80, numbered "1 (64)" to "17 (80)"): set in Port St. Lucie, Florida in 2011 (article categories "Works set in 2011" and "2012").' },
];
const VOLUMES = wp("List_of_JoJo's_Bizarre_Adventure_volumes", 1373483297);

let n = 0;
const jojo = read('data/jojo/titles.json');
for (const t of jojo) for (const u of t.units) {
  const m = /^jojo-manga-v(\d{3})$/.exec(u.id);
  if (m) {
    const vol = Number(m[1]);
    const p = PARTS.find((x) => vol >= x.from && vol <= x.to)!;
    Object.assign(u.in_universe, { start: { y: p.start }, end: { y: p.end }, label: p.label, precision: p.start === p.end ? 'year' : 'range', confidence: p.confidence, note: `${p.note} Volume ranges: ${VOLUMES}` });
    for (const s of [p.src, VOLUMES]) if (!u.source_urls.includes(s)) u.source_urls.push(s);
    n++;
  }
  if (u.id === 'jojo-anime-s2' && u.in_universe.confidence !== 'disputed') { u.in_universe.confidence = 'disputed'; n++; }
}
save('data/jojo/titles.json', jojo);

const jp = read('data/jurassic-park/titles.json');
const JPW = 'https://jurassicpark.fandom.com/wiki/Timeline/Novels?oldid=435240';
for (const t of jp) for (const u of t.units) if (u.id === 'lost-world-novel' && u.in_universe.confidence !== 'disputed') {
  u.in_universe.confidence = 'disputed';
  u.in_universe.note += ` The Jurassic Park Wiki's novel timeline instead puts the Lost World incident in "Mid-March" 1995 (${JPW}); 1993 is the year of the opening lecture.`;
  n++;
}
save('data/jurassic-park/titles.json', jp);
console.log(`date fixes: ${n} units`);

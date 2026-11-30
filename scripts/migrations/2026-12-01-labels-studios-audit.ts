// Labels and studios from the 2026-12-01 audit. Every value below was checked against the Wikipedia article's current
// wikitext (infobox studio/company/publisher line, or the label article's film list). Titles whose infobox only names a
// distributor were left as "studio not stated". Idempotent.
// Usage: tsx scripts/migrations/2026-12-01-labels-studios-audit.ts
import { readFileSync, writeFileSync } from 'node:fs';

const read = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const write = (f: string, v: unknown) => writeFileSync(f, JSON.stringify(v, null, 2) + '\n');
const W = (p: string) => `https://en.wikipedia.org/wiki/${p}`;

type Kind = 'studio' | 'label' | 'publisher' | 'imprint';
const S = (id: string, label: string, kind: Kind, parent: string | null, from: number | null, note = '') =>
  ({ id, label, short_label: label, kind, parent, group: null, active: from === null ? null : { from, to: null }, note });
const NEW = [
  S('dc-universe-animated-original-movies', 'DC Universe Animated Original Movies', 'label', 'warner-bros-animation', 2007,
    'Line of direct-to-video animated films: Warner Bros. Animation from 2007 to 2022, then DC Studios.'),
  S('universal-1440-entertainment', 'Universal 1440 Entertainment', 'label', 'universal-pictures', 2005, 'Direct-to-video label of Universal Pictures Home Entertainment.'),
  S('dimension-extreme', 'Dimension Extreme', 'label', 'dimension-films', 2008, 'Dimension Films label, mainly for international indie horror.'),
  S('paramount-players', 'Paramount Players', 'label', 'paramount-pictures', 2017, 'Film production label of Paramount Pictures.'),
  S('katherine-tegen-books', 'Katherine Tegen Books', 'imprint', 'harpercollins', null, 'HarperCollins imprint.'),
  S('greenlawn-productions', 'Greenlawn Productions', 'studio', null, null),
  S('swampfilms', 'Swampfilms', 'studio', null, null),
  S('warner-bros-japan', 'Warner Bros. Japan', 'studio', null, null),
  S('the-zanuck-company', 'The Zanuck Company', 'studio', null, null),
  S('di-bonaventura-pictures', 'Di Bonaventura Pictures', 'studio', null, null),
  S('moonage-pictures', 'Moonage Pictures', 'studio', null, null),
  S('morgan-creek-productions', 'Morgan Creek Productions', 'studio', null, null),
  S('lakeshore-entertainment', 'Lakeshore Entertainment', 'studio', null, null),
  S('dorchester-productions', 'Dorchester Productions', 'studio', null, null),
  S('a24', 'A24', 'studio', null, null),
];

// universe → title → [studio_brand ('' keeps it), label (null keeps it), source]
const SET: Record<string, Record<string, [string, string | null, string]>> = {
  dc: {
    'batman-1966-film': ['greenlawn-productions', null, W('Batman_(1966_film)')],
    'swamp-thing-1982': ['swampfilms', null, W('Swamp_Thing_(1982_film)')],
    'wonder-woman-1974-tv-film': ['warner-bros-television', null, W('Wonder_Woman_(1974_film)')],
    'shazam-1974-tv': ['filmation', null, W('Shazam!_(TV_series)')],
    'the-secrets-of-isis': ['filmation', null, W('The_Secrets_of_Isis')],
    'aquaman-1968': ['filmation', null, W('Aquaman_(TV_series)')],
    'kid-super-power-hour-with-shazam': ['filmation', null, W('The_Kid_Super_Power_Hour_with_Shazam!')],
    'super-friends-1973': ['hanna-barbera-productions', null, W('Super_Friends_(1973_TV_series)')],
    'challenge-of-the-superfriends': ['hanna-barbera-productions', null, W('Challenge_of_the_Superfriends')],
    'worlds-greatest-super-friends': ['hanna-barbera-productions', null, W("The_World's_Greatest_SuperFriends")],
    'super-friends-1980': ['hanna-barbera-productions', null, W('Super_Friends_(1980_TV_series)')],
    'legends-of-the-superheroes': ['hanna-barbera-productions', null, W('Legends_of_the_Superheroes')],
    'plastic-man-comedy-adventure-show': ['ruby-spears', null, W('The_Plastic_Man_Comedy/Adventure_Show')],
    'suicide-squad-isekai': ['warner-bros-japan', null, W('Suicide_Squad_Isekai')],
    'mad-tv-2010': ['warner-bros-animation', null, W('Mad_(TV_series)')],
    'road-to-perdition': ['the-zanuck-company', null, W('Road_to_Perdition')],
    'red-2010': ['di-bonaventura-pictures', null, W('Red_(2010_film)')],
    'bodies': ['moonage-pictures', null, W('Bodies_(2023_TV_series)')],
  },
  'childs-play': {
    'childs-play-3': ['universal-pictures', null, W("Child's_Play_3")],
    'curse-of-chucky': ['universal-pictures', 'universal-1440-entertainment', W('Curse_of_Chucky')],
    'cult-of-chucky': ['universal-pictures', 'universal-1440-entertainment', W('Cult_of_Chucky')],
  },
  'the-exorcist': {
    'exorcist-beginning': ['morgan-creek-productions', null, W('Exorcist:_The_Beginning')],
    'exorcist-dominion': ['morgan-creek-productions', null, W('Dominion:_Prequel_to_the_Exorcist')],
  },
  cars: { 'planes-fire-and-rescue': ['disneytoon-studios', null, W('Planes:_Fire_%26_Rescue')] },
  hellraiser: {
    'hellraiser-inferno': ['dimension-films', null, W('Hellraiser:_Inferno')],
    'hellraiser-hellseeker': ['dimension-films', null, W('Hellraiser:_Hellseeker')],
    'hellraiser-judgment': ['dimension-films', null, W('Hellraiser:_Judgment')],
    'hellraiser-revelations': ['dimension-films', 'dimension-extreme', W('Hellraiser:_Revelations')],
  },
  'assassins-creed': { 'ac-netflix': ['ubisoft-film-television', null, W("Assassin's_Creed_(TV_series)")] },
  underworld: { 'underworld-endless-war': ['lakeshore-entertainment', null, W('Underworld:_Endless_War')] },
  oceans: { 'oceans-eleven-1960': ['dorchester-productions', null, W("Ocean's_11_(1960_film)")] },
  'friday-the-13th': { 'crystal-lake': ['a24', null, W('Crystal_Lake_(TV_series)')] },
  divergent: {
    'divergent-novel': ['katherine-tegen-books', null, W('Divergent_(novel)')],
    'insurgent-novel': ['katherine-tegen-books', null, W('Insurgent_(novel)')],
    'we-can-be-mended': ['katherine-tegen-books', null, W('Divergent_(novel_series)')],
    'the-sixth-faction': ['katherine-tegen-books', null, W('Divergent_(novel_series)')],
  },
  'paranormal-activity': { 'paranormal-activity-next-of-kin': ['paramount-pictures', 'paramount-players', W('Paramount_Players')] },
};
// DC Universe Animated Original Movies: the 54 titles named in that article's film list (all unlabelled before).
const DCUAOM_IDS: string[] = JSON.parse(readFileSync('scripts/migrations/2026-12-01-dcuaom-ids.json', 'utf8'));
for (const id of DCUAOM_IDS) SET.dc![id] ??= ['', 'dc-universe-animated-original-movies', W('DC_Universe_Animated_Original_Movies')];

const reg = read('data/registry/studios.json');
const list = Array.isArray(reg) ? reg : reg.studios;
for (const s of NEW) if (!list.some((x: { id: string }) => x.id === s.id)) list.push(s);
write('data/registry/studios.json', reg);

let n = 0;
for (const [u, ids] of Object.entries(SET)) {
  const f = `data/${u}/titles.json`;
  const t = read(f);
  const titles = Array.isArray(t) ? t : t.titles;
  for (const [id, [studio, label, src]] of Object.entries(ids)) {
    const x = titles.find((y: { id: string }) => y.id === id);
    if (!x) throw new Error(`missing ${u}:${id}`);
    if (studio && x.studio_brand !== studio) {
      if (x.studio_brand !== 'studio-not-stated') throw new Error(`${u}:${id} already has studio ${x.studio_brand}`);
      x.studio_brand = studio; n++;
    }
    if (label && x.label !== label) {
      if (x.label) throw new Error(`${u}:${id} already has label ${x.label}`);
      x.label = label; n++;
    }
    if (!x.source_urls.includes(src)) x.source_urls.push(src);
  }
  write(f, t);
}
console.log(`changes: ${n}`);

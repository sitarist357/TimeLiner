// Pure rules for advert-free running times from the English Wikipedia infobox `runtime` field, which the template
// documentation says "should not include commercials". See data/DATA_NOTES.md, "Advert-free TV running times".
import { cleanText, findTemplates, stripNoise } from '../build/wikitext.ts';

export interface RuntimeBox { box: 'television' | 'animanga'; raw: string }
export type Parsed = { low: number; high: number; text: string } | { skip: string };

/** Runtime fields of the article's TV series infoboxes: {{Infobox television}}, and anime "tv series" blocks. */
export function infoboxRuntimes(wikitext: string): RuntimeBox[] {
  const out: RuntimeBox[] = [];
  for (const t of findTemplates(stripNoise(wikitext), /^Infobox[ _]+(television|animanga\/video)$/i)) {
    const box = /animanga/i.test(t.name) ? 'animanga' : 'television';
    if (box === 'animanga' && !/^tv\b/i.test(cleanText(t.params.type ?? ''))) continue;
    const raw = (t.params.runtime ?? '').trim();
    if (raw) out.push({ box, raw });
  }
  return out;
}

const LIST = /^(plainlist|plain list|ubl|ubil|ublist|unbulleted list|flatlist)$/i;

/** The field's separate lines (bullets, list template entries, <br>), as plain text. */
export function runtimeItems(raw: string): string[] {
  let s = stripNoise(raw)
    .replace(/\{\{\s*(?:efn|sfn|refn|citation needed|cn)\b(?:[^{}]|\{\{[^{}]*\}\})*\}\}/gi, '')
    .replace(/\{\{\s*(?:ndash|snd|spaced ndash|en dash)\s*\}\}|&ndash;/gi, '–')
    .replace(/\{\{\s*nbsp\s*\}\}|&nbsp;/gi, ' ')
    .replace(/\{\{\s*(?:small|nowrap)\s*\|([^{}]*)\}\}/gi, '$1');
  for (const t of findTemplates(s, LIST)) {
    const entries = Object.entries(t.params).filter(([k]) => /^\d+$/.test(k)).map(([, v]) => v);
    s = s.replace(t.raw, () => `\n${entries.join('\n')}\n`);
  }
  return s.split(/<br\s*\/?>|\n/i).map((l) => cleanText(l.replace(/^\s*\*+/, '')).replace(/\s+/g, ' ').trim()).filter(Boolean);
}

const FIGURE = /^(?:(?:approx\.?|approximately|about|circa|ca?\.)\s*)?(\d+)(?:\s*(?:-|–|—|to)\s*(\d+))?\s*(?:minutes|mins?\.?)(.*)$/i;
/** Wording after a figure that still describes a regular episode. */
const REGULAR = /^(?:[\s.,]|\(\s*(?:per episode|each|approx\.?|approximately|regular(?: episodes)?|series|without (?:adverts|commercials|ads)(?: per episode)?|\d+ minutes per segment)\s*\)|per episode|each|without (?:adverts|commercials|ads))*$/i;
/** Wording that marks a line as an exception to the regular episodes (pilot, special, DVD cut …). */
const EXCEPTION = /pilot|special|finale|premiere|extended|dvd|director|select|shorts?\b|#\s*\d|["“]/i;
const SEASONAL = /\bseasons?\b|\bseries \d|\bS\d/i;

/** One figure or range for a regular episode. Anything that varies by season or format is skipped, never averaged. */
export function parseRuntime(raw: string): Parsed {
  const regular: { low: number; high: number; text: string }[] = [];
  for (const item of runtimeItems(raw)) {
    const m = FIGURE.exec(item);
    if (m && REGULAR.test(m[3]!)) {
      regular.push({ low: Number(m[1]), high: Number(m[2] ?? m[1]), text: item });
    } else if (!EXCEPTION.test(item) || SEASONAL.test(item)) {
      return { skip: 'runtime varies or is worded in a way not read' };
    }
  }
  if (regular.length !== 1) return { skip: 'no single figure for a regular episode' };
  const r = regular[0]!;
  return r.low > 0 && r.high >= r.low ? r : { skip: 'implausible figure' };
}

/** Every TV infobox of the article must read, and give the same figure. */
export function articleRuntime(boxes: RuntimeBox[]): Parsed {
  if (!boxes.length) return { skip: 'no runtime in a TV series infobox' };
  const parsed = boxes.map((b) => parseRuntime(b.raw));
  const first = parsed[0]!;
  for (const p of parsed) {
    if ('skip' in p) return p;
    if ('skip' in first || p.low !== first.low || p.high !== first.high) return { skip: 'infoboxes disagree' };
  }
  return first;
}

export function median(values: number[]): number {
  const s = [...values].sort((a, b) => a - b);
  return (s[Math.floor((s.length - 1) / 2)]! + s[Math.ceil((s.length - 1) / 2)]!) / 2;
}

/** Why a figure cannot be used for a season whose usual TVmaze time slot is `slot` minutes, or null if it can. */
export function slotProblem(r: { low: number; high: number }, slot: number): string | null {
  if (r.low >= slot || (r.high > slot && (r.low + r.high) / 2 >= slot)) return 'not shorter than the time slot';
  if (r.low < slot / 2) return 'under half the time slot (segments, shorts or another format)';
  return null;
}

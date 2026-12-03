// Reference-list comparison: pure logic (no I/O), shared by scripts/check-references.ts and tests.
// A reference is an outside ordered list (a Wikipedia list page, for now) that the dataset is compared against:
// titles it lists that we lack, release years that differ, titles we file in another continuity, story-order
// disagreements, and (for complete lists) titles we have that it does not list. Nothing franchise-specific here:
// what to read and what to compare is data, in data/references.json.

export type Check = 'missing' | 'date' | 'placement' | 'order' | 'extra';
export const CHECKS: Check[] = ['missing', 'date', 'placement', 'order', 'extra'];

export interface RefSpec {
  id: string;
  universe: string;
  /** Continuities the list covers (story order and placement are checked against these); omit for the whole universe. */
  continuities?: string[];
  /** Title types the list covers (for "extra"); omit for all. */
  types?: string[];
  page: string;
  extract:
    | { kind: 'table'; title: string; date?: string; order?: string; section?: string; tables?: number[] }
    | { kind: 'list'; section: string; date_required?: boolean };
  checks: Check[];
  /** Rows whose title matches this regex are skipped (e.g. "TBA", totals rows). */
  skip?: string;
  note: string;
}

export interface Cell { text: string; link: string | null; html: string }
export interface Table { section: string; headers: string[]; rows: Cell[][] }
export interface RefRow { title: string; link: string | null; date: string | null; order: number | null; section: string; index: number }

// ---------------------------------------------------------------- HTML reading

const ENT: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—' };
export function decode(s: string): string {
  return s.replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e: string) => {
    if (e[0] === '#') { const n = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10); return Number.isFinite(n) ? String.fromCodePoint(n) : m; }
    return ENT[e.toLowerCase()] ?? m;
  });
}

/** Visible text of an HTML fragment: footnote markers, styles and hidden sort keys removed. */
export function textOf(html: string): string {
  return decode(html
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<sup[^>]*class="[^"]*reference[^"]*"[\s\S]*?<\/sup>/gi, '')
    .replace(/<span[^>]*(?:display:\s*none|class="[^"]*sortkey[^"]*")[^>]*>[\s\S]*?<\/span>/gi, '')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, ''))
    .replace(/\[\d+\]|\[[a-z]\]|\[note \d+\]/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Target article of the first ordinary wiki link in a fragment (not files, help pages or citations). */
export function linkOf(html: string): string | null {
  for (const m of html.matchAll(/<a\s[^>]*href="\/wiki\/([^"#?]+)[^"]*"/g)) {
    const t = decodeURIComponent(m[1]!).replace(/_/g, ' ');
    if (!/^(File|Help|Wikipedia|Template|Category|Special|Portal):/.test(t)) return t;
  }
  return null;
}

const attr = (a: string, name: string) => Number(new RegExp(`${name}="?(\\d+)`).exec(a)?.[1] ?? 1) || 1;

/** Every table with class "wikitable", with the section heading it sits under; rowspan/colspan are expanded. */
export function parseTables(html: string): Table[] {
  const out: Table[] = [];
  const tok = /<(\/?)(table|tr|td|th|h2|h3|h4)\b([^>]*)>/gi;
  let section = '';
  let headingStart = -1;
  // One frame per open table; only frames that are wikitables directly (not nested inside a cell) are collected.
  type Frame = { keep: boolean; table: Table | null; grid: (Cell | undefined)[][]; spans: { col: number; left: number; cell: Cell }[]; row: (Cell | undefined)[] | null; rowIsHeader: boolean; col: number; cell: { start: number; header: boolean; rs: number; cs: number } | null };
  const stack: Frame[] = [];
  const top = () => stack.at(-1);
  const closeCell = (f: Frame, end: number) => {
    if (!f.cell || !f.row) return;
    const h = html.slice(f.cell.start, end);
    const cell: Cell = { text: textOf(h), link: linkOf(h), html: h };
    while (f.row[f.col]) f.col++;
    for (let k = 0; k < f.cell.cs; k++) {
      f.row[f.col + k] = cell;
      if (f.cell.rs > 1) f.spans.push({ col: f.col + k, left: f.cell.rs - 1, cell });
    }
    if (!f.cell.header) f.rowIsHeader = false;
    f.col += f.cell.cs;
    f.cell = null;
  };
  const closeRow = (f: Frame, end: number) => {
    closeCell(f, end);
    if (!f.row) return;
    const row = f.row;
    if (f.table) {
      const filled = row.filter(Boolean) as Cell[];
      if (filled.length) {
        if (f.rowIsHeader && !f.grid.length) {
          if (!f.table.headers.length) f.table.headers = row.map((c) => c?.text ?? '');
          else f.table.headers = f.table.headers.map((h, i) => (row[i] && row[i]!.text !== h ? `${h} ${row[i]!.text}`.trim() : h));
        } else { f.grid.push(row); }
      }
    }
    f.row = null;
  };
  for (const m of html.matchAll(tok)) {
    const [whole, slash, tagRaw, attrs] = m; const tag = tagRaw!.toLowerCase(); const at = m.index!;
    const f = top();
    if (/^h[234]$/.test(tag)) {
      if (stack.length) continue;
      if (!slash) headingStart = at + whole.length;
      else if (headingStart >= 0) { section = textOf(html.slice(headingStart, at)); headingStart = -1; }
      continue;
    }
    if (tag === 'table') {
      if (!slash) {
        // a wikitable inside a collected table's cell is part of that cell; one inside a layout table is collected
        const nestedInCell = !!f && f.keep;
        const isWiki = /class="[^"]*\bwikitable\b/.test(attrs!);
        stack.push({ keep: isWiki && !nestedInCell, table: isWiki && !nestedInCell ? { section, headers: [], rows: [] } : null, grid: [], spans: [], row: null, rowIsHeader: true, col: 0, cell: null });
      } else if (f) {
        closeRow(f, at);
        stack.pop();
        if (f.table) { f.table.rows = f.grid.map((r) => r.map((c) => c ?? { text: '', link: null, html: '' })); out.push(f.table); }
      }
      continue;
    }
    // outside any table, or inside one that is not collected (its rows and cells belong to the outer cell's HTML)
    if (!f || !f.keep) continue;
    if (tag === 'tr') {
      if (!slash) {
        closeRow(f, at);
        f.row = []; f.col = 0; f.rowIsHeader = true;
        // cells carried down from rowspans above
        for (const s of f.spans) if (s.left > 0) { f.row[s.col] = s.cell; s.left--; }
        f.spans = f.spans.filter((s) => s.left > 0);
      } else closeRow(f, at);
      continue;
    }
    // td / th
    if (!slash) {
      closeCell(f, at);
      if (!f.row) { f.row = []; f.col = 0; f.rowIsHeader = true; }
      f.cell = { start: at + whole.length, header: tag === 'th', rs: attr(attrs!, 'rowspan'), cs: attr(attrs!, 'colspan') };
    } else closeCell(f, at);
  }
  return out;
}

/** List items (<li>) under sections whose heading matches `section`: title = first italic text, else first link text. */
export function parseList(html: string, section: RegExp): { section: string; title: string; link: string | null; text: string }[] {
  const out: { section: string; title: string; link: string | null; text: string }[] = [];
  const parts = html.split(/(<h[234]\b[\s\S]*?<\/h[234]>)/i);
  let current = '';
  for (const p of parts) {
    if (/^<h[234]/i.test(p)) { current = textOf(p); continue; }
    if (!section.test(current)) continue;
    for (const m of p.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)) {
      const li = m[1]!.replace(/<ul[\s\S]*$/i, ''); // own text only, not a nested list
      const it = /<i\b[^>]*>([\s\S]*?)<\/i>/i.exec(li);
      const a = /<a\s[^>]*>([\s\S]*?)<\/a>/i.exec(li);
      const title = textOf(it?.[1] ?? a?.[1] ?? '');
      if (title) out.push({ section: current, title, link: linkOf(it?.[1] ?? li), text: textOf(li) });
    }
  }
  return out;
}

// ---------------------------------------------------------------- dates and names

const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
/** The first date in free text, as "YYYY", "YYYY-MM" or "YYYY-MM-DD" (ISO, "March 5, 1963", "5 March 1963", "March 1963"). */
export function firstDate(s: string): string | null {
  const iso = /\b(1[89]\d\d|20\d\d)-(\d\d)(?:-(\d\d))?\b/.exec(s);
  const mdy = /\b(January|February|March|April|May|June|July|August|September|October|November|December)\s+(?:(\d{1,2}),\s*)?(1[89]\d\d|20\d\d)\b/i.exec(s);
  const dmy = /\b(\d{1,2})\s+(January|February|March|April|May|June|July|August|September|October|November|December),?\s+(1[89]\d\d|20\d\d)\b/i.exec(s);
  const year = /\b(1[89]\d\d|20\d\d)\b/.exec(s);
  const M = 'January|February|March|April|May|June|July|August|September|October|November|December';
  const range = new RegExp(`\\b(${M})\\s*[–—-]\\s*(?:${M})\\s+(1[89]\\d\\d|20\\d\\d)\\b`, 'i').exec(s); // "January–May 2010"
  const ym = new RegExp(`\\b(1[89]\\d\\d|20\\d\\d),\\s*(${M})\\b`, 'i').exec(s); // "1995, May"
  const cands: { at: number; v: string }[] = [];
  const p2 = (n: number | string) => String(n).padStart(2, '0');
  if (range) cands.push({ at: range.index - 0.5, v: `${range[2]}-${p2(MONTHS.indexOf(range[1]!.toLowerCase()) + 1)}` });
  if (ym) cands.push({ at: ym.index, v: `${ym[1]}-${p2(MONTHS.indexOf(ym[2]!.toLowerCase()) + 1)}` });
  if (iso) cands.push({ at: iso.index, v: iso[3] ? `${iso[1]}-${iso[2]}-${iso[3]}` : `${iso[1]}-${iso[2]}` });
  if (mdy) cands.push({ at: mdy.index, v: `${mdy[3]}-${p2(MONTHS.indexOf(mdy[1]!.toLowerCase()) + 1)}${mdy[2] ? `-${p2(mdy[2])}` : ''}` });
  if (dmy) cands.push({ at: dmy.index, v: `${dmy[3]}-${p2(MONTHS.indexOf(dmy[2]!.toLowerCase()) + 1)}-${p2(dmy[1]!)}` });
  if (!cands.length && year) cands.push({ at: year.index, v: year[1]! });
  if (!cands.length) return null;
  // the earliest-starting match wins; a year-only match earlier in the text wins over a later full date
  if (year && year.index < Math.min(...cands.map((c) => c.at)) - 15) return year[1]!;
  return cands.sort((a, b) => a.at - b.at)[0]!.v;
}

/** Name key for matching: case, accents, articles, punctuation, "&"/"and" and bracketed parts are ignored. */
export function nameKey(s: string): string {
  return s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/\[.*?\]|\(.*?\)/g, ' ').replace(/&/g, ' and ').replace(/^\s*(the|a|an)\s+/, '')
    .replace(/[^a-z0-9]+/g, '');
}

// ---------------------------------------------------------------- rows from a spec

/** Listed title without quotes, issue numbers ("#1–5") or a format suffix ("one-shot", "limited series"). */
export function cleanTitle(s: string): string {
  return s.replace(/["“”]/g, '').replace(/^['‘]+|['’]+$/g, '').replace(/\s*#\s*-?\d[\s\S]*$/, '')
    .replace(/\s+(one-shots?|limited series|miniseries|mini-series)\s*$/i, '').trim();
}

export function rowsFor(spec: RefSpec, html: string): RefRow[] {
  // totals rows are never titles
  const TOTALS = /^totals?(\s|$)/i;
  const own = spec.skip ? new RegExp(spec.skip, 'i') : null;
  const skip = { test: (s: string) => TOTALS.test(s) || !!own?.test(s) };
  const rows: RefRow[] = [];
  if (spec.extract.kind === 'list') {
    for (const [i, x] of parseList(html, new RegExp(spec.extract.section, 'i')).entries()) {
      const date = firstDate(x.text);
      if (spec.extract.date_required && !date) continue;
      if (skip.test(x.title)) continue;
      rows.push({ title: cleanTitle(x.title), link: x.link, date, order: null, section: x.section, index: i });
    }
    return rows;
  }
  const ex = spec.extract;
  const sec = ex.section ? new RegExp(ex.section, 'i') : null;
  const tRe = new RegExp(ex.title, 'i'); const dRe = ex.date ? new RegExp(ex.date, 'i') : null; const oRe = ex.order ? new RegExp(ex.order, 'i') : null;
  let i = 0;
  for (const [n, t] of parseTables(html).entries()) {
    if (ex.tables && !ex.tables.includes(n)) continue;
    if (sec && !sec.test(t.section)) continue;
    const ti = t.headers.findIndex((h) => tRe.test(h));
    if (ti < 0) continue;
    const di = dRe ? t.headers.findIndex((h) => dRe.test(h)) : -1;
    const oi = oRe ? t.headers.findIndex((h) => oRe.test(h)) : -1;
    if (oRe && oi < 0) continue;
    let last = '';
    for (const r of t.rows) {
      const c = r[ti];
      if (!c?.text) continue;
      // a rowspanned title repeats on each row of its span: keep the first
      const k = `${c.text}|${c.link}`; if (k === last) continue; last = k;
      if (skip.test(c.text)) continue;
      const order = oi >= 0 ? Number(/-?\d+(?:\.\d+)?/.exec(r[oi]?.text ?? '')?.[0] ?? NaN) : NaN;
      rows.push({ title: cleanTitle(c.text), link: c.link, date: di >= 0 ? firstDate(r[di]?.text ?? '') : null, order: Number.isFinite(order) ? order : null, section: t.section, index: i++ });
    }
  }
  return rows;
}

// ---------------------------------------------------------------- comparison

export interface DTitle { id: string; title: string; sort_title?: string | null; type: string; continuity: string; external_ids: { enwiki?: string | null }; units: { id: string; label?: string | null; release: { date: string | null }; in_universe: { order_index: number } }[] }
export interface Finding { kind: Check; reference: string; universe: string; title: string | null; message: string }

/** Longest increasing subsequence (indices into xs); used to name the fewest entries that are out of order. */
export function lis(xs: number[]): Set<number> {
  const tails: number[] = []; const prev = new Array<number>(xs.length).fill(-1);
  for (let i = 0; i < xs.length; i++) {
    let lo = 0, hi = tails.length;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (xs[tails[mid]!]! < xs[i]!) lo = mid + 1; else hi = mid; }
    if (lo > 0) prev[i] = tails[lo - 1]!;
    tails[lo] = i;
  }
  const keep = new Set<number>();
  for (let k = tails.at(-1) ?? -1; k >= 0; k = prev[k]!) keep.add(k);
  return keep;
}

/** Months since year 0 of a date's first and last possible month ("1963" -> Jan..Dec 1963). */
const monthSpan = (d: string): [number, number] => { const y = Number(d.slice(0, 4)) * 12; const m = d.length >= 7 ? Number(d.slice(5, 7)) - 1 : null; return m === null ? [y, y + 11] : [y + m, y + m]; };
/** A release date agrees with a listed date when they are within 3 months: listed dates are often cover dates or
 *  first-country releases, which sit a little apart from the on-sale or wide-release date the dataset may use. */
export function dateFits(ours: string | null | undefined, listed: string | null): boolean {
  return withinMonths(ours, listed, 3);
}
export function withinMonths(ours: string | null | undefined, listed: string | null, months: number): boolean {
  if (!ours || !listed) return !listed;
  const [a0, a1] = monthSpan(ours); const [b0, b1] = monthSpan(listed);
  return Math.max(a0, b0) - Math.min(a1, b1) <= months;
}
/** "Star Wars: Mace Windu" -> "Mace Windu"; empty when there is no subtitle or it is very short. */
const subtitle = (s: string) => { const i = s.indexOf(': '); return i > 0 && s.length - i > 6 ? s.slice(i + 2) : ''; };
/** Unit labels that are only a volume/season/part number say nothing about the name. */
const UNIT_GENERIC = /^(vol|volume|season|series|issues?|book|part|annual|no|chapter|episodes?|specials?)\d*$/;

export function compare(spec: RefSpec, rows: RefRow[], titles: DTitle[], continuityName: (id: string) => string): { findings: Finding[]; matched: number } {
  // The list's media only: a comics list must not match a film of the same name.
  const inUni = spec.types ? titles.filter((t) => spec.types!.includes(t.type)) : titles;
  const scope = (t: DTitle) => (!spec.continuities || spec.continuities.includes(t.continuity)) && (!spec.types || spec.types.includes(t.type));
  const byWiki = new Map<string, DTitle[]>(); const byName = new Map<string, DTitle[]>();
  const unitsByKey = new Map<string, Set<string>>(); // name key -> ids of units whose own label is that name
  const push = (m: Map<string, DTitle[]>, k: string, t: DTitle) => { if (!k) return; const a = m.get(k) ?? []; if (!a.includes(t)) a.push(t); m.set(k, a); };
  for (const t of inUni) {
    if (t.external_ids.enwiki) push(byWiki, nameKey(t.external_ids.enwiki), t);
    for (const n of [t.title, t.sort_title ?? '']) { push(byName, nameKey(n), t); push(byName, nameKey(subtitle(n)), t); }
    // Grouped titles ("2099 A.D. one-shots and specials") name each series on its units.
    for (const u of t.units) {
      const k = nameKey(u.label ?? '');
      if (k.length < 5 || UNIT_GENERIC.test(k)) continue;
      push(byName, k, t); unitsByKey.set(k, (unitsByKey.get(k) ?? new Set()).add(u.id));
    }
  }
  const findings: Finding[] = [];
  const seen = new Set<string>();
  const add = (kind: Check, title: DTitle | null, message: string) => { if (spec.checks.includes(kind) && !seen.has(kind + message) && seen.add(kind + message)) findings.push({ kind, reference: spec.id, universe: spec.universe, title: title?.id ?? null, message }); };
  const src = `"${spec.page}"`;
  const matchedTitles = new Set<string>();
  const ordered: { row: RefRow; t: DTitle; pos: number }[] = [];
  // story order comes from an order column when the spec names one, otherwise from the row order of the list
  const rowOrder = spec.extract.kind === 'list' || !spec.extract.order;
  let matched = 0;
  for (const r of rows) {
    // a link names the article exactly; names are the fallback (many dataset titles share one franchise article)
    const full = nameKey(r.title); const sub = nameKey(subtitle(r.title));
    const viaLink = r.link ? byWiki.get(nameKey(r.link)) ?? [] : [];
    let key = full;
    let cands = [...(byName.get(full) ?? [])];
    // A subtitle alone ("Mace Windu" for "Star Wars: Mace Windu") is weak evidence: only accepted in scope.
    if (!cands.length && sub && byName.has(sub)) { key = sub; cands = byName.get(sub)!.filter(scope); }
    if (!cands.length) cands = viaLink;
    else if (viaLink.length) { const both = cands.filter((c) => viaLink.includes(c)); if (both.length) cands = both; }
    if (!cands.length) { add('missing', null, `"${r.title}"${r.date ? ` (${r.date.slice(0, 4)})` : ''} is listed on ${src}${r.section ? ` under "${r.section}"` : ''} but is not in the dataset`); continue; }
    // A same-name work more than two years away from the listed date is another work (a relaunch, a remake).
    const near = (c: DTitle) => !r.date || !c.units.some((u) => u.release.date) || c.units.some((u) => withinMonths(u.release.date, r.date, 24));
    if (!cands.some(near)) { add('missing', null, `"${r.title}" (${r.date!.slice(0, 4)}) is listed on ${src}${r.section ? ` under "${r.section}"` : ''} but is not in the dataset (only a same-name work from another year is)`); continue; }
    cands = cands.filter(near);
    matched++;
    const inScope = cands.filter(scope);
    // Several candidates (volumes, remakes, reboots): prefer one released when the list says, then one in scope.
    const fits = (c: DTitle) => c.units.some((u) => dateFits(u.release.date, r.date));
    const t = inScope.find(fits) ?? cands.find(fits) ?? inScope[0] ?? cands[0]!;
    matchedTitles.add(t.id);
    if (spec.continuities && !scope(t)) add('placement', t, `"${t.title}" is filed under "${continuityName(t.continuity)}"; ${src} lists it with ${spec.continuities.map(continuityName).join(' / ')}`);
    const named = unitsByKey.get(key);
    const unit = t.units.find((u) => named?.has(u.id)) ?? t.units.find((u) => dateFits(u.release.date, r.date)) ?? t.units[0];
    if (r.date && t.units.some((u) => u.release.date) && !fits(t))
      add('date', t, `"${t.title}": ${src} gives ${r.date}; the dataset has ${t.units.map((u) => u.release.date).filter(Boolean).join(', ')}`);
    if (unit && scope(t) && (r.order !== null || rowOrder)) ordered.push({ row: r, t, pos: unit.in_universe.order_index });
  }
  // story order: within each continuity, entries outside the longest run that agrees with the reference
  if (spec.checks.includes('order')) {
    const byCont = new Map<string, typeof ordered>();
    for (const o of ordered) byCont.set(o.t.continuity, [...(byCont.get(o.t.continuity) ?? []), o]);
    for (const list of byCont.values()) {
      // Entries with the same order key (same year in a year-only chronology) are ties: no order between them.
      const k = (x: (typeof list)[number]) => x.row.order ?? x.row.index;
      const seq = [...list].sort((a, b) => k(a) - k(b) || a.pos - b.pos);
      const keep = lis(seq.map((x) => x.pos));
      seq.forEach((x, i) => {
        if (keep.has(i)) return;
        const prev = seq.slice(0, i).reverse().find((y) => k(y) < k(x));
        const next = seq.slice(i + 1).find((y) => k(y) > k(x));
        const where = [prev && `after "${prev.t.title}"`, next && `before "${next.t.title}"`].filter(Boolean).join(' and ');
        add('order', x.t, `"${x.t.title}": ${src} puts it ${where || 'elsewhere'}; the dataset's story order does not`);
      });
    }
  }
  if (spec.checks.includes('extra')) for (const t of inUni) if (scope(t) && !matchedTitles.has(t.id)) add('extra', t, `"${t.title}" is in the dataset but not listed on ${src}`);
  return { findings, matched };
}

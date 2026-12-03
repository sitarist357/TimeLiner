// Which title a Wikipedia article's Wikidata credits belong to (used by credits.ts and apply-credits.ts).
// An article used by one title belongs to it. An article shared by several titles is usually a list or franchise
// page and belongs to none of them, except when exactly one sharer is clearly the article's subject: a non-re-edit
// title whose name is the article's name without its "(…)" disambiguator, screen titles first. That covers tie-in
// comics, re-edits and films that point at their series' article (e.g. Smallville and its Season Eleven comics), and
// a comic series sharing its article with its specials (The Walking Dead).
import { PRINT_TYPES } from '../../src/domain/model.ts';
import type { TitleType } from '../../src/domain/schema.ts';

interface T { id: string; title: string; type: TitleType; external_ids: { enwiki: string | null } }
const norm = (s: string) => s.replace(/\s*\([^)]*\)\s*$/, '').trim().toLowerCase();

/** enwiki article → id of the title that owns its credits. Articles with no owner are absent. */
export function creditOwners(titles: T[]): Map<string, string> {
  const by = new Map<string, T[]>();
  for (const t of titles) if (t.external_ids.enwiki) by.set(t.external_ids.enwiki, [...(by.get(t.external_ids.enwiki) ?? []), t]);
  const out = new Map<string, string>();
  for (const [w, ts] of by) {
    if (ts.length === 1) { out.set(w, ts[0]!.id); continue; }
    const named = ts.filter((t) => t.type !== 're-edit' && norm(t.title) === norm(w));
    const screen = named.filter((t) => !PRINT_TYPES.includes(t.type));
    // A screen title named like the article wins; failing that, a lone print title (a comic series and its one-shots).
    const owners = screen.length ? screen : named;
    if (owners.length === 1) out.set(w, owners[0]!.id);
  }
  return out;
}

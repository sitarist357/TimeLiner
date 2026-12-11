// Events & scenes view (R-112, stage C): one continuity's story events and mid-/post-credits scenes on its
// in-universe axis. Scenes sit with the entry they follow (its place in story order); events sit at their year.
// Nothing here orders units: the sections come from the story-order spine. Pure and unit-tested.
import type { Row } from './model.ts';
import type { Continuity, CreditScene, StoryEvent } from './schema.ts';
import { spine, withEvents } from './views.ts';

export type StoryKind = 'event' | CreditScene['kind'];
export type StoryItem =
  | { kind: 'event'; event: StoryEvent }
  | { kind: CreditScene['kind']; row: Row; scene: CreditScene; /** 1-based among this unit's scenes of the same kind */ n: number; of: number };
export interface StorySection { id: string; label: string; items: StoryItem[] }

const scenesOf = (r: Row): StoryItem[] => {
  const s = r.unit.credit_scenes?.scenes ?? [];
  const seen: Record<string, number> = {};
  return s.map((scene) => {
    seen[scene.kind] = (seen[scene.kind] ?? 0) + 1;
    return { kind: scene.kind, row: r, scene, n: seen[scene.kind]!, of: s.filter((x) => x.kind === scene.kind).length };
  });
};

/** Sections in story order holding the continuity's events and its entries' credit scenes; empty sections dropped.
 *  Entries with scenes but no story position go in a last "No fixed point" section. */
export function storyTimeline(rows: Row[], events: StoryEvent[], cont: Continuity, branches: string[] = []): StorySection[] {
  const mine = rows.filter((r) => r.continuity.id === cont.id);
  const base = spine(mine, 'in-universe');
  const sections = withEvents(base.sections, events, cont, branches);
  const out: StorySection[] = sections.map((s) => ({
    id: s.id, label: s.label,
    items: [...(s.events ?? []).map((event): StoryItem => ({ kind: 'event', event })), ...s.rows.flatMap(scenesOf)],
  }));
  const loose = base.unplaced.flatMap((l) => l.rows).flatMap(scenesOf);
  if (loose.length) out.push({ id: 'no-fixed-point', label: 'No fixed point', items: loose });
  return out.filter((s) => s.items.length);
}

export interface StoryFilter { kinds: Set<StoryKind>; character: string | null; q: string }

/** Keep items of the chosen kinds; a character filter keeps scenes with that character (events carry no characters);
 *  the text query matches event labels and places, scene summaries and the entry's name. */
export function filterStory(sections: StorySection[], f: StoryFilter): StorySection[] {
  const q = f.q.trim().toLowerCase();
  const keep = (it: StoryItem) => {
    if (!f.kinds.has(it.kind)) return false;
    if (it.kind === 'event') {
      if (f.character) return false;
      return !q || it.event.label.toLowerCase().includes(q) || (it.event.place ?? '').toLowerCase().includes(q);
    }
    if (f.character && !it.scene.characters.includes(f.character)) return false;
    return !q || it.scene.summary.toLowerCase().includes(q) || it.row.name.toLowerCase().includes(q);
  };
  return sections.map((s) => ({ ...s, items: s.items.filter(keep) })).filter((s) => s.items.length);
}

/** Counts per kind, for the filter chips. */
export function storyCounts(sections: StorySection[]): Record<StoryKind, number> {
  const c: Record<StoryKind, number> = { event: 0, 'mid-credits': 0, 'post-credits': 0 };
  for (const s of sections) for (const it of s.items) c[it.kind]++;
  return c;
}

/** Characters seen in the scenes, most frequent first. */
export function storyCharacters(sections: StorySection[]): { id: string; n: number }[] {
  const m = new Map<string, number>();
  for (const s of sections) for (const it of s.items) if (it.kind !== 'event') for (const c of it.scene.characters) m.set(c, (m.get(c) ?? 0) + 1);
  return [...m].map(([id, n]) => ({ id, n })).sort((a, b) => b.n - a.n || a.id.localeCompare(b.id));
}

/** Credit scenes elsewhere that say they are followed up in this title (the reverse of `pays_off`). */
export function setUpBy(titleId: string, rows: Row[]): { row: Row; scene: CreditScene }[] {
  return rows.flatMap((r) => (r.unit.credit_scenes?.scenes ?? []).filter((s) => s.pays_off.includes(titleId)).map((scene) => ({ row: r, scene })));
}

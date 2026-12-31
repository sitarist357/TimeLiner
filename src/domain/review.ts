// Year in review: what you marked done each year, from the done dates stored with each entry. Pure.
export interface KeyInfo { universe: string; name: string; accent: string; minutes: number | null; medium: string }
export interface YearReview {
  year: number; total: number; minutes: number; timed: number;
  months: number[]; // 12 counts
  universes: { name: string; accent: string; count: number }[];
  unknown: number; // done entries no longer in the data
}

export function yearReviews(watched: Record<string, string>, info: Map<string, KeyInfo>): YearReview[] {
  const byYear = new Map<number, YearReview>();
  const perUni = new Map<number, Map<string, { name: string; accent: string; count: number }>>();
  for (const [key, at] of Object.entries(watched)) {
    const d = new Date(at);
    if (Number.isNaN(d.getTime())) continue;
    const y = d.getFullYear();
    const r = byYear.get(y) ?? { year: y, total: 0, minutes: 0, timed: 0, months: Array(12).fill(0), universes: [], unknown: 0 };
    r.total++; r.months[d.getMonth()]++;
    const i = info.get(key);
    if (!i) r.unknown++;
    else {
      if (i.minutes) { r.minutes += i.minutes; r.timed++; }
      const m = perUni.get(y) ?? new Map();
      const u = m.get(i.universe) ?? { name: i.name, accent: i.accent, count: 0 };
      u.count++; m.set(i.universe, u); perUni.set(y, m);
    }
    byYear.set(y, r);
  }
  for (const [y, r] of byYear) r.universes = [...(perUni.get(y)?.values() ?? [])].sort((a, b) => b.count - a.count);
  return [...byYear.values()].sort((a, b) => b.year - a.year);
}

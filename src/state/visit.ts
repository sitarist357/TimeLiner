// "New since your last visit": the date of the previous visit is read once at start-up, then today is stored.
// A visit on the same day keeps the earlier date, so reloading doesn't clear the "New" badges.
export const VISIT_KEY = 'timeliner.visit.v1';
interface Visit { last: string; previous: string | null }

function readVisit(today: string): string | null {
  try {
    const v = JSON.parse(localStorage.getItem(VISIT_KEY) ?? 'null') as Visit | null;
    const previous = !v ? null : v.last === today ? v.previous : v.last;
    localStorage.setItem(VISIT_KEY, JSON.stringify({ last: today, previous } satisfies Visit));
    return previous;
  } catch { return null; }
}

export const TODAY = new Date().toISOString().slice(0, 10);
/** Day of the previous visit (null on a first visit or without storage). */
export const PREVIOUS_VISIT = typeof window === 'undefined' ? null : readVisit(TODAY);

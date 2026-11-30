// Visitor feedback: kinds, their fields, and the two ways to send it (R-83).
// A: a pre-filled GitHub issue form (.github/ISSUE_TEMPLATE/<kind>.yml; field ids match FIELDS below).
// B: a JSON POST to a form service (Formspree), for visitors without a GitHub account. Pure; unit-tested.

export const REPO = 'sitarist357/TimeLiner';
/** Formspree form id (public by design). null: the "Send" path is hidden and only GitHub is offered. */
export const FORM_ID: string | null = null;
export const formEndpoint = (id: string) => `https://formspree.io/f/${id}`;

export type FeedbackKind = 'feature' | 'universe' | 'data' | 'bug' | 'other';
export interface FieldDef { id: string; label: string; hint?: string; long?: boolean; required?: boolean }
export interface KindDef { id: FeedbackKind; label: string; blurb: string; titleHint: string; fields: FieldDef[] }

export const KINDS: KindDef[] = [
  {
    id: 'feature', label: 'Suggest a feature', blurb: 'Something TimeLiner could do, or do better.', titleHint: 'e.g. A watch-time total per phase',
    fields: [{ id: 'details', label: 'What would you like, and why?', long: true, required: true }],
  },
  {
    id: 'universe', label: 'Request a franchise or universe', blurb: 'A franchise, series or universe to add.', titleHint: 'e.g. The Witcher',
    fields: [
      { id: 'media', label: 'What does it include?', hint: 'Films, TV, books, games, anime, comics…' },
      { id: 'sources', label: 'Where is its timeline documented?', hint: 'Links to Wikipedia, a fan wiki or an official timeline, if you know one', long: true },
      { id: 'details', label: 'Anything else?', long: true },
    ],
  },
  {
    id: 'data', label: 'Report a data problem', blurb: 'A wrong date, order, title or missing entry.', titleHint: 'e.g. Wrong in-universe year for Iron Man',
    fields: [
      { id: 'problem', label: 'What is wrong?', long: true, required: true },
      { id: 'correction', label: 'What should it be?', long: true },
      { id: 'source', label: 'Source link', hint: 'Needed for any date or order change: every date on TimeLiner comes from a cited source' },
    ],
  },
  {
    id: 'bug', label: 'Report a bug', blurb: 'Something broken, slow or hard to use.', titleHint: 'e.g. The Atlas map is blank on my phone',
    fields: [
      { id: 'problem', label: 'What happened?', long: true, required: true },
      { id: 'expected', label: 'What did you expect?', long: true },
    ],
  },
  {
    id: 'other', label: 'Something else', blurb: 'Questions, praise, anything.', titleHint: 'A short summary',
    fields: [{ id: 'details', label: 'Your message', long: true, required: true }],
  },
];
export const kindDef = (k: FeedbackKind) => KINDS.find((x) => x.id === k)!;

/** Where the visitor was. Names for people; ids only go into the payload for the maintainer. */
export interface FeedbackContext {
  page: string; // full URL of the current page
  universe?: string; // universe name
  continuity?: string; // continuity name
  entry?: string; // entry (unit) display name
  entryId?: string;
  device?: string; // e.g. "1440×900, Chrome on Windows"
}

export interface Feedback { kind: FeedbackKind; title: string; fields: Record<string, string>; contact?: string; context: FeedbackContext }

export function contextLines(c: FeedbackContext): string[] {
  return [
    `Page: ${c.page}`,
    ...(c.universe ? [`Universe: ${c.universe}${c.continuity ? ` · ${c.continuity}` : ''}`] : []),
    ...(c.entry ? [`Entry: ${c.entry}${c.entryId ? ` (${c.entryId})` : ''}`] : []),
    ...(c.device ? [`Device: ${c.device}`] : []),
  ];
}

const GITHUB_URL_MAX = 7000; // stay well under browser/GitHub URL limits

/** Pre-filled GitHub issue form. Long text is trimmed so the link always opens; the visitor can add more there. */
export function githubIssueUrl(f: Feedback, repo = REPO): string {
  const p = new URLSearchParams();
  p.set('template', `${f.kind}.yml`);
  p.set('title', f.title.trim() || kindDef(f.kind).label);
  for (const [k, v] of Object.entries(f.fields)) if (v.trim()) p.set(k, v.trim());
  p.set('context', contextLines(f.context).join('\n'));
  let url = `https://github.com/${repo}/issues/new?${p.toString()}`;
  if (url.length > GITHUB_URL_MAX) {
    // Trim the longest field until it fits.
    const fields = { ...f.fields };
    while (url.length > GITHUB_URL_MAX) {
      const [k, v] = Object.entries(fields).sort((a, b) => b[1].length - a[1].length)[0]!;
      fields[k] = v.slice(0, Math.max(0, v.length - (url.length - GITHUB_URL_MAX) - 20)) + '…';
      p.set(k, fields[k]!);
      url = `https://github.com/${repo}/issues/new?${p.toString()}`;
    }
  }
  return url;
}

/** Body for the form service: one readable message plus the raw fields. */
export function formPayload(f: Feedback): Record<string, string> {
  const def = kindDef(f.kind);
  const lines = [
    ...def.fields.filter((x) => f.fields[x.id]?.trim()).flatMap((x) => [`## ${x.label}`, f.fields[x.id]!.trim(), '']),
    '## Context', ...contextLines(f.context),
  ];
  return {
    _subject: `[${def.label}] ${f.title.trim() || def.label}`,
    kind: f.kind,
    title: f.title.trim(),
    message: lines.join('\n'),
    ...(f.contact?.trim() ? { email: f.contact.trim() } : {}),
    page: f.context.page,
  };
}

/** Required fields are filled (title is optional: a default is used). */
export function isComplete(f: Feedback): boolean {
  return kindDef(f.kind).fields.every((x) => !x.required || Boolean(f.fields[x.id]?.trim()));
}

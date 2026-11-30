import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { KINDS, contextLines, formPayload, githubIssueUrl, isComplete, type Feedback } from '../src/domain/feedback.ts';

const ctx = { page: 'https://example.org/TimeLiner/?u=marvel&unit=iron-man', universe: 'Marvel', continuity: 'MCU', entry: 'Iron Man', entryId: 'iron-man', device: '1440×900, Windows' };
const fb = (over: Partial<Feedback> = {}): Feedback => ({ kind: 'data', title: 'Wrong year', fields: { problem: 'Year is off', source: 'https://en.wikipedia.org/wiki/Iron_Man_(2008_film)' }, context: ctx, ...over });

describe('feedback', () => {
  it('pre-fills the matching GitHub issue form', () => {
    const u = new URL(githubIssueUrl(fb(), 'o/r'));
    expect(u.pathname).toBe('/o/r/issues/new');
    expect(u.searchParams.get('template')).toBe('data.yml');
    expect(u.searchParams.get('title')).toBe('Wrong year');
    expect(u.searchParams.get('problem')).toBe('Year is off');
    expect(u.searchParams.get('context')).toContain('Entry: Iron Man (iron-man)');
  });
  it('never puts the email address in the public GitHub link', () => {
    expect(githubIssueUrl(fb({ contact: 'me@example.org' }))).not.toContain('example.org%2F%40');
    expect(decodeURIComponent(githubIssueUrl(fb({ contact: 'me@example.org' })))).not.toContain('me@example.org');
  });
  it('keeps very long messages under the URL limit', () => {
    const url = githubIssueUrl(fb({ fields: { problem: 'x'.repeat(20000) } }));
    expect(url.length).toBeLessThanOrEqual(7000);
    expect(new URL(url).searchParams.get('problem')!.endsWith('…')).toBe(true);
  });
  it('builds one readable message for the form service', () => {
    const p = formPayload(fb({ contact: 'me@example.org' }));
    expect(p._subject).toBe('[Report a data problem] Wrong year');
    expect(p.message).toContain('## What is wrong?\nYear is off');
    expect(p.message).toContain('Universe: Marvel · MCU');
    expect(p.email).toBe('me@example.org');
    expect(formPayload(fb()).email).toBeUndefined();
  });
  it('requires the required fields only', () => {
    expect(isComplete(fb())).toBe(true);
    expect(isComplete(fb({ fields: {} }))).toBe(false);
    expect(isComplete({ kind: 'universe', title: '', fields: {}, context: ctx })).toBe(true);
  });
  it('context lines skip what is unknown', () => {
    expect(contextLines({ page: 'p' })).toEqual(['Page: p']);
  });
  it('every kind has an issue form whose field ids match', () => {
    for (const k of KINDS) {
      const yml = readFileSync(`.github/ISSUE_TEMPLATE/${k.id}.yml`, 'utf8');
      for (const f of [...k.fields.map((x) => x.id), 'context']) expect(yml, `${k.id}.yml: ${f}`).toContain(`id: ${f}\n`);
      for (const f of k.fields.filter((x) => x.required)) expect(yml.split(`id: ${f.id}\n`)[1]!.split('- type:')[0], `${k.id}.yml: ${f.id} required`).toContain('required: true');
    }
  });
});

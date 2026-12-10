// Mid- and post-credits scenes (R-112): the spoiler-free "stay for the credits" answer and its wording. Pure.
import type { Unit } from './schema.ts';

export type StayFor = 'none' | 'mid' | 'post' | 'both';

/** Which kinds of credit scene a unit has; null when nobody has checked yet. */
export function stayFor(u: Pick<Unit, 'credit_scenes'>): StayFor | null {
  const s = u.credit_scenes?.scenes;
  if (!s) return null;
  const mid = s.some((x) => x.kind === 'mid-credits');
  const post = s.some((x) => x.kind === 'post-credits');
  return mid && post ? 'both' : mid ? 'mid' : post ? 'post' : 'none';
}

const count = (n: number, one: string) => `${n} ${one}${n === 1 ? '' : 's'}`;

/** Spoiler-free sentence, e.g. "2 mid-credits scenes and 1 post-credits scene." */
export function stayForText(u: Pick<Unit, 'credit_scenes'>): string | null {
  const s = u.credit_scenes?.scenes;
  if (!s) return null;
  if (!s.length) return 'No mid- or post-credits scenes.';
  const mid = s.filter((x) => x.kind === 'mid-credits').length;
  const post = s.length - mid;
  const parts = [mid ? count(mid, 'mid-credits scene') : '', post ? count(post, 'post-credits scene') : ''].filter(Boolean);
  return `${parts.join(' and ')}.`;
}

/** Short marker text for list entries. */
export const STAY_SHORT: Record<Exclude<StayFor, 'none'>, string> = { mid: 'Mid-credits', post: 'Post-credits', both: 'Mid + post-credits' };

export const SCENE_KIND_LABEL = { 'mid-credits': 'Mid-credits', 'post-credits': 'Post-credits' } as const;

/** Sources the credit scenes cite, for the drawer's numbered source list. */
export function creditSceneSources(u: Pick<Unit, 'credit_scenes'>): string[] {
  const cs = u.credit_scenes;
  if (!cs) return [];
  return [cs.source_url, ...cs.scenes.map((x) => x.source_url).filter((x): x is string => Boolean(x))];
}

import { describe, expect, it } from 'vitest';
import { articleRuntime, infoboxRuntimes, median, parseRuntime, slotProblem } from '../scripts/fetch/tv-adfree-runtimes-parse';

const range = (raw: string) => {
  const r = parseRuntime(raw);
  return 'skip' in r ? 'skip' : [r.low, r.high];
};

describe('advert-free TV running times', () => {
  it('reads one figure or range', () => {
    expect(range('22 minutes')).toEqual([22, 22]);
    expect(range('20{{ndash}}22 minutes')).toEqual([20, 22]);
    expect(range('45–48 mins (without adverts)')).toEqual([45, 48]);
    expect(range('22 minutes (11 minutes per segment)')).toEqual([22, 22]);
  });
  it('takes the regular line when the others are pilots or extended cuts', () => {
    expect(range('20–22 minutes (per episode)<br />22–65 minutes (extended international TV & DVD episodes)')).toEqual([20, 22]);
    expect(range('{{plainlist|\n* 40–60 minutes\n* 84 minutes ("[[Absolute Justice]]")\n}}')).toEqual([40, 60]);
    expect(range('{{UBL|32 minutes (#1)|23 minutes}}')).toEqual([23, 23]);
  });
  it('skips figures that vary by season or are not understood', () => {
    expect(range('21 minutes (seasons 1–2)<br />44 minutes (season 3)')).toBe('skip');
    expect(range("{{Plainlist|\n* '''Season 1–2:''' 3–5 minutes\n* '''Season 3:''' 12 minutes\n}}")).toBe('skip');
    expect(range('9 × 30 minutes')).toBe('skip');
    expect(range('30 minutes (with commercials)')).toBe('skip');
  });
  it('reads only TV series infoboxes, which must agree', () => {
    const box = (r: string) => `{{Infobox television\n| runtime = ${r}\n}}`;
    const film = '{{Infobox animanga/Video\n| type = film\n| runtime = 95 minutes\n}}';
    expect(infoboxRuntimes(box('22 minutes<ref>x</ref>') + film)).toEqual([{ box: 'television', raw: '22 minutes' }]);
    expect(articleRuntime(infoboxRuntimes(box('22 minutes') + box('44 minutes')))).toEqual({ skip: 'infoboxes disagree' });
  });
  it('rejects figures that do not fit the time slot', () => {
    expect(slotProblem({ low: 20, high: 22 }, 30)).toBeNull();
    expect(slotProblem({ low: 30, high: 30 }, 30)).not.toBeNull();
    expect(slotProblem({ low: 7, high: 7 }, 30)).not.toBeNull();
    expect(median([30, 30, 60])).toBe(30);
  });
});

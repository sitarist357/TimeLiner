import { describe, expect, it } from 'vitest';
import { defaultState, excluded, fromQuery, included, matchList, onlyOption, optionState, setOption, toQuery } from '../src/domain/filters.ts';

describe('include / exclude lists', () => {
  it('splits included and excluded values', () => {
    expect(included(['film', '!special'])).toEqual(['film']);
    expect(excluded(['film', '!special'])).toEqual(['special']);
    expect(optionState(['film', '!special'], 'film')).toBe('in');
    expect(optionState(['film', '!special'], 'special')).toBe('out');
    expect(optionState(['film', '!special'], 'series')).toBe('off');
  });

  it('a value is never both included and excluded: the last choice wins', () => {
    expect(setOption(['film'], 'film', 'out')).toEqual(['!film']);
    expect(setOption(['!film', 'series'], 'film', 'in')).toEqual(['series', 'film']);
    expect(setOption(['film', '!special'], 'special', 'off')).toEqual(['film']);
    expect(setOption(['film'], 'film', 'in')).toEqual(['film']);
  });

  it('"only" replaces the choices of one box and keeps other boxes sharing the list', () => {
    expect(onlyOption(['phase-1', '!phase-2', 'saga-x'], 'phase-3', ['phase-1', 'phase-2', 'phase-3'])).toEqual(['saga-x', 'phase-3']);
  });

  it('matches: include = any of, exclude = none of', () => {
    expect(matchList([], ['film'])).toBe(true);
    expect(matchList(['film', 'series'], ['series'])).toBe(true);
    expect(matchList(['film'], ['series'])).toBe(false);
    expect(matchList(['!film'], ['film'])).toBe(false);
    expect(matchList(['!film'], ['series'])).toBe(true); // exclusions only: everything else passes
    expect(matchList(['movies', '!animated'], ['movies', 'animated'])).toBe(false);
    expect(matchList(['movies', '!animated'], ['movies'])).toBe(true);
    // studio exclusion also applies when the studio is only one of the row's labels
    expect(matchList(['!sony'], ['marvel-studios', 'sony'])).toBe(false);
    expect(matchList(['!sony'], [null, undefined, 'marvel-studios'])).toBe(true);
  });
});

describe('URL', () => {
  it('round-trips exclusions and several quick types', () => {
    const s = { ...defaultState('marvel', 'mcu'), quick: ['movies', 'series', '!animated'], types: ['film', '!special'], studios: ['!sony'] };
    const q = toQuery(s);
    expect(decodeURIComponent(q)).toContain('quick=movies,series,!animated');
    expect(fromQuery(q, 'marvel', 'mcu')).toEqual(s);
  });

  it('old links with one quick value still open the same', () => {
    expect(fromQuery('u=marvel&c=mcu&quick=movies', 'marvel', 'mcu').quick).toEqual(['movies']);
    expect(fromQuery('u=marvel&c=mcu&quick=all', 'marvel', 'mcu').quick).toEqual([]);
    expect(fromQuery('u=marvel&c=mcu&quick=bogus,books,books', 'marvel', 'mcu').quick).toEqual(['books']);
  });
});

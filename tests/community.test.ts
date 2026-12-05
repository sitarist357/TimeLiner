// Name rules that decide which community links are kept (scripts/fetch/community-lib.ts). Cases are real ones found
// while building the lists (data/DATA_NOTES.md, "Community links").
import { describe, expect, it } from 'vitest';
import { CONTEXT, MOVED, NOISE, nameFits, related, wikiNameFits } from '../scripts/fetch/community-lib.ts';

describe('community name rules', () => {
  it('related: a significant word anywhere, an acronym only as a whole word', () => {
    expect(related('MCU Wiki', 'Marvel Cinematic Universe Wiki')).toBe(true);
    expect(related('Wookieepedia', 'Star Wars')).toBe(false);
    expect(related('Star Wars Rebels Discord', 'Star Wars')).toBe(true);
    expect(related('Transformation Wiki', 'Rick and Morty')).toBe(false); // "rm" inside "transfoRMation"
  });

  it('subreddit names: the universe name alone or with an ending, no game ones', () => {
    expect(nameFits('JamesBond', 'jamesbond')).toBe(true);
    expect(nameFits('Invincible_TV', 'invincible')).toBe(true);
    expect(nameFits('CarsIndia', 'cars')).toBe(false);
    expect(nameFits('MadMaxGame', 'madmax')).toBe(false);
    expect(NOISE.test('pokemontrades')).toBe(true);
    expect(NOISE.test('dunememes')).toBe(true);
  });

  it('subreddit text must speak of a work, and not point elsewhere', () => {
    expect(CONTEXT.test('r/Cars - For Car Enthusiasts | the largest automotive enthusiast community')).toBe(false);
    expect(CONTEXT.test('Yellowstone National Park | photos, videos and articles')).toBe(false);
    expect(CONTEXT.test('A community dedicated to the Halloween franchise including the movies')).toBe(true);
    expect(MOVED.test('Moved to /r/TheLastofUs')).toBe(true);
    expect(MOVED.test("Don't post here. Go to r/KimetsuNoYaiba")).toBe(true);
  });

  it('wikis found by search: exactly the universe name, in an entertainment hub', () => {
    expect(wikiNameFits('The Wheel of Time Wiki', 'books', ['wheeloftime'])).toBe(true);
    expect(wikiNameFits('Pixar Cars Wiki', 'movies', ['cars'])).toBe(false);
    expect(wikiNameFits('Fairy Tail Fanon Wiki', 'anime', ['fairytail'])).toBe(false);
    expect(wikiNameFits('Despicable Me: Minion Rush Wiki', 'games', ['despicableme'])).toBe(false);
    expect(wikiNameFits('All Cars Brands Wiki', 'lifestyle', ['cars'])).toBe(false);
    expect(wikiNameFits('Madagascar FANDOM Wiki', 'movies', ['madagascar'])).toBe(true);
  });
});

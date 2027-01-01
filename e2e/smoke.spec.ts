import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const VIEW_NAMES: Record<string, string> = { release: 'Release order', platform: 'Platform', studio: 'Studio', groupings: 'Phase / Saga', tags: 'Characters', continuities: 'Continuities', dual: 'Dual axis', connections: 'Connections' };

test.describe('TimeLiner smoke', () => {
  test('in-universe spine renders the MCU in order', async ({ page }) => {
    await page.goto('/?u=marvel&c=mcu');
    await expect(page.getByRole('heading', { name: '1260 BC' })).toBeVisible({ timeout: 20_000 }); // first test: cold server
    const first = page.locator('[data-unit]').first();
    await expect(first).toHaveAttribute('data-unit', 'eyes-of-wakanda-ep1');
    await expect(page.locator('[data-unit="iron-man"]')).toBeVisible();
  });

  test('upcoming entries are cards under the view, not on the timeline', async ({ page }) => {
    await page.goto('/?u=star-wars&c=sw-canon');
    const card = page.getByTestId('upcoming-card').filter({ hasText: 'Star Wars: Starfighter' });
    await expect(card).toBeVisible({ timeout: 20_000 });
    await expect(card).toContainText('Not known yet');
    await expect(page.locator('ol [data-unit="star-wars-starfighter"]')).toHaveCount(0);
    await page.getByRole('button', { name: 'Show only upcoming' }).click();
    await expect(page).toHaveURL(/status=/);
    await expect(page.locator('ol [data-unit]')).toHaveCount(0);
    await expect(card).toBeVisible();
  });

  test('view switching updates the URL and supports back/forward', async ({ page }) => {
    await page.goto('/?u=marvel&c=mcu');
    for (const [view, check] of [
      ['release', /view=release/], ['platform', /view=platform/], ['studio', /view=studio/], ['groupings', /view=groupings/],
      ['tags', /view=tags/], ['continuities', /view=continuities/], ['dual', /view=dual/], ['connections', /view=connections/],
    ] as const) {
      await page.getByTestId('result-count').waitFor({ state: 'attached' });
      const tab = page.locator(`[data-view="${view}"]`);
      if (await tab.isVisible()) await tab.click();
      else { // phones: the tab strip is replaced by a View picker
        await page.getByRole('combobox', { name: 'View', exact: true }).click();
        await page.getByRole('option', { name: VIEW_NAMES[view], exact: true }).click();
      }
      await expect(page).toHaveURL(check);
    }
    await page.goBack();
    await expect(page).toHaveURL(/view=dual/);
    await expect(page.getByRole('group', { name: /Scatter plot/ })).toBeVisible();
  });

  test('quick toggle and filters change results and persist in the URL', async ({ page, isMobile }) => {
    await page.goto('/?u=marvel&c=mcu&view=release');
    const count = page.getByTestId('result-count');
    const before = await count.textContent();
    await page.getByRole('group', { name: 'Quick type filter' }).getByRole('button', { name: 'Movies', exact: true }).click();
    await expect(page).toHaveURL(/quick=movies/);
    await expect(count).not.toHaveText(before!);
    await expect(page.locator('[data-unit="daredevil-s1"]')).toHaveCount(0);
    if (isMobile) await page.getByRole('button', { name: 'Filters' }).click();
    const scope = isMobile ? page.getByRole('dialog') : page.getByRole('complementary', { name: 'Filters sidebar' });
    await scope.getByLabel(/^Adjacent/).click();
    await expect(page).toHaveURL(/tier=adjacent/);
    // reload: state restored from URL
    await page.reload();
    await expect(page.getByRole('group', { name: 'Quick type filter' }).getByRole('button', { name: 'Movies', exact: true })).toHaveAttribute('aria-pressed', 'true');
  });

  test('shared link opens the detail drawer', async ({ page }) => {
    await page.goto('/?u=marvel&c=mcu&unit=iron-man');
    const drawer = page.getByRole('dialog');
    await expect(drawer.getByRole('heading', { name: 'Iron Man', exact: true })).toBeVisible();
    await expect(drawer.getByText('Disputed')).toBeVisible();
    await expect(drawer.getByText(/Official Timeline/)).toBeVisible();
  });

  test('credit scenes: marker on the entry, scenes hidden in the details until revealed (R-112)', async ({ page }) => {
    await page.goto('/?u=marvel&c=mcu');
    await expect(page.locator('[data-unit="thor-ragnarok"] [data-credit-scenes="both"]')).toBeVisible();
    await page.goto('/?u=marvel&c=mcu&unit=iron-man');
    const drawer = page.getByRole('dialog');
    await expect(drawer.getByRole('heading', { name: 'Credit scenes (1)' })).toBeVisible();
    await expect(drawer.getByText('1 post-credits scene.')).toBeVisible();
    await expect(drawer.getByText(/Avenger Initiative/)).toHaveCount(0);
    await drawer.getByRole('button', { name: /Hidden until you mark this done/ }).click();
    await expect(drawer.getByText(/Avenger Initiative/)).toBeVisible();
  });

  test('Events & scenes: credit scenes in story order, filters, hidden summaries, set-up links (R-112)', async ({ page }) => {
    await page.goto('/?u=marvel&c=mcu&view=events');
    const fury = page.locator('[data-scene="iron-man-post-credits-1"]');
    await expect(fury).toBeVisible();
    await expect(fury.getByText(/Avenger Initiative/)).toHaveCount(0);
    await fury.getByRole('button', { name: /Hidden until you mark this done/ }).click();
    await expect(fury.getByText(/Avenger Initiative/)).toBeVisible();
    // Story order: The First Avenger's scene (1940s film) comes before Iron Man's.
    const keys = await page.locator('[data-scene]').evaluateAll((els) => els.map((e) => e.getAttribute('data-scene')));
    expect(keys.indexOf('captain-america-the-first-avenger-post-credits-1')).toBeLessThan(keys.indexOf('iron-man-post-credits-1'));
    await page.getByRole('button', { name: /^Post-credits scenes/ }).click();
    await expect(page.locator('[data-scene="iron-man-post-credits-1"]')).toHaveCount(0);
    await expect(page.locator('[data-scene^="thor-ragnarok-mid-credits"]')).toBeVisible();
    // The payoff title lists the scene that set it up.
    await page.goto('/?u=marvel&c=mcu&unit=thor');
    await expect(page.getByRole('dialog').getByRole('heading', { name: 'Set up by credit scenes' })).toBeVisible();
  });

  test('details expand to the full window and back; shortcuts work and are listed', async ({ page, isMobile }) => {
    test.skip(isMobile, 'phones have no keyboard shortcuts and the panel is already full width');
    await page.goto('/?u=marvel&c=mcu&unit=iron-man');
    const drawer = page.locator('[data-detail-panel]');
    await expect(drawer.getByRole('heading', { name: 'Iron Man', exact: true })).toBeVisible();
    const narrow = (await drawer.boundingBox())!.width;
    await page.getByTestId('detail-expand').click();
    await expect(page).toHaveURL(/full=1/);
    await expect.poll(async () => (await drawer.boundingBox())!.width).toBeGreaterThan(narrow + 200);
    await page.keyboard.press('f'); // back to the side panel
    await expect(page).toHaveURL(/full=0/);
    await page.keyboard.press('j'); // next entry
    await expect(drawer.getByRole('heading', { name: 'Iron Man', exact: true })).toHaveCount(0);
    await page.keyboard.press('k');
    await expect(drawer.getByRole('heading', { name: 'Iron Man', exact: true })).toBeVisible();
    await page.keyboard.press('d');
    await expect(drawer.getByRole('button', { name: 'Watched' })).toHaveAttribute('aria-pressed', 'true');
    await page.keyboard.press('Escape');
    await expect(drawer).toHaveCount(0);
    await expect(page).not.toHaveURL(/unit=|full=/);
    await page.keyboard.press('n'); // what's next; the side panel was the last choice, so it opens as a side panel
    await expect(drawer).toBeVisible();
    await expect(drawer).not.toHaveAttribute('data-full', /.*/);
    await page.keyboard.press('Escape');
    await page.keyboard.press('2'); // second view: release order
    await expect(page).toHaveURL(/view=release/);
    await page.keyboard.press('/');
    await expect(page.locator('#filter-box')).toBeFocused();
    await page.keyboard.press('Escape');
    await page.locator('body').click({ position: { x: 5, y: 300 } });
    await page.keyboard.press('?');
    const dlg = page.getByTestId('shortcuts-dialog');
    await expect(dlg.getByRole('heading', { name: 'Keyboard shortcuts' })).toBeVisible();
    const box = (await dlg.boundingBox())!;
    const vp = page.viewportSize()!;
    expect(Math.abs(box.x - vp.width * 0.1)).toBeLessThan(2);
    expect(Math.abs(box.width - vp.width * 0.8)).toBeLessThan(2);
    expect(Math.abs(box.height - vp.height * 0.8)).toBeLessThan(2);
    await page.keyboard.press('Escape');
    await page.getByTestId('shortcuts-button').click();
    await expect(dlg).toBeVisible();
  });

  test('feedback: from an entry, pre-filled data report opens a GitHub issue form', async ({ page }) => {
    await page.goto('/?u=marvel&c=mcu&unit=iron-man');
    const drawer = page.locator('[data-detail-panel]');
    await drawer.getByTestId('report-entry').click();
    const dlg = page.getByTestId('feedback-dialog');
    await expect(dlg.getByRole('radio', { name: /Report a data problem/ })).toHaveAttribute('aria-checked', 'true');
    await expect(dlg.getByText(/the entry “Iron Man”/)).toBeVisible();
    const gh = dlg.getByTestId('feedback-github');
    await expect(gh).toHaveAttribute('aria-disabled', 'true'); // "What is wrong?" is required
    await dlg.getByLabel('What is wrong?').fill('The year looks off');
    await expect(gh).toHaveAttribute('href', /issues\/new\?template=data\.yml/);
    const href = decodeURIComponent((await gh.getAttribute('href'))!.replace(/\+/g, ' '));
    expect(href).toContain('problem=The year looks off');
    expect(href).toContain('Entry: Iron Man');
    await page.keyboard.press('Escape');
    await expect(dlg).toHaveCount(0);
    await expect(drawer).toBeVisible(); // closing feedback returns to the entry
  });

  test('feedback: header button opens the dialog with every kind', async ({ page }) => {
    test.setTimeout(120_000); // axe on a full universe page
    await page.goto('/?u=marvel&c=mcu');
    await page.getByTestId('feedback-button').click();
    const dlg = page.getByTestId('feedback-dialog');
    await expect(dlg.getByRole('radio')).toHaveCount(5);
    await dlg.getByRole('radio', { name: /Request a franchise/ }).click();
    await expect(dlg.getByLabel('Franchise or universe')).toBeVisible();
    await expect(dlg.getByTestId('feedback-github')).not.toHaveAttribute('aria-disabled', 'true'); // nothing required
    const a11y = await new AxeBuilder({ page }).include('[data-testid="feedback-dialog"]').withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(a11y.violations.map((v) => v.id)).toEqual([]);
  });

  test('watched state persists across reloads and drives "what\'s next"', async ({ page }) => {
    await page.goto('/?u=marvel&c=mcu');
    await expect(page.getByTestId('next-up')).toHaveText(/Eyes of Wakanda — Ep\. 1/);
    await page.getByRole('checkbox', { name: 'Mark "Eyes of Wakanda — Ep. 1" as watched' }).click();
    await expect(page.getByTestId('next-up')).toHaveText(/Eyes of Wakanda — Ep\. 2/);
    await page.reload();
    await expect(page.getByRole('checkbox', { name: 'Mark "Eyes of Wakanda — Ep. 1" as watched' })).toBeChecked();
    const stored = await page.evaluate(() => localStorage.getItem('timeliner.watched.v1'));
    expect(JSON.parse(stored!).watched).toHaveProperty('eyes-of-wakanda-ep1');
  });

  test('search palette opens, finds a title and opens its details (regression: blank screen)', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(String(err)));
    await page.goto('/?u=marvel&c=mcu');
    await page.getByRole('button', { name: /^Search/ }).click();
    await page.keyboard.type('Thunderbolts');
    await expect(page.getByRole('option').first()).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('dialog').getByRole('heading', { name: 'Thunderbolts*' })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test('header stays visible when scrolling and nothing overflows horizontally', async ({ page }) => {
    await page.goto('/?u=marvel&c=mcu');
    await page.mouse.wheel(0, 3000);
    await expect(page.getByRole('banner')).toBeInViewport();
    for (const q of ['/?u=marvel&c=mcu', '/?u=marvel&c=mcu&view=dual', '/?u=marvel&view=release']) {
      await page.goto(q);
      await page.getByTestId('result-count').waitFor({ state: 'attached' });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, q).toBeLessThanOrEqual(1);
    }
  });

  test('DC universe: switch, Arrowverse timeline, crossover episodes, combined release lanes', async ({ page }) => {
    test.setTimeout(150_000); // the all-universes lanes load every universe's data
    await page.goto('/?u=dc&c=arrowverse');
    await expect(page.locator('[data-unit="arrow-s1"]')).toBeVisible();
    const accent = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--u-primary').trim().toLowerCase());
    expect(accent).toBe('#5da9ff');
    await page.goto('/?u=dc&c=arrowverse&unit=crisis-on-infinite-earths');
    await expect(page.getByRole('dialog').getByText(/Episodes in this crossover/)).toBeVisible();
    await page.goto('/?u=all&view=release&lanes=1');
    await expect(page.getByRole('region', { name: 'Marvel', exact: true })).toBeVisible({ timeout: 60_000 }); // every universe loads and renders
    await expect(page.getByRole('region', { name: 'DC', exact: true })).toBeVisible();
  });

  test('books universe: Books toggle, read wording, adapts links', async ({ page }) => {
    await page.goto('/?u=asoiaf&c=asoiaf-books');
    await expect(page.locator('[data-unit="a-game-of-thrones"]')).toBeVisible();
    await page.getByRole('group', { name: 'Quick type filter' }).getByRole('button', { name: 'Books', exact: true }).click();
    await expect(page).toHaveURL(/quick=books/);
    await expect(page.getByRole('checkbox', { name: 'Mark "A Game of Thrones" as read' })).toBeVisible();
    await page.goto('/?u=asoiaf&c=asoiaf-books&unit=a-game-of-thrones');
    await expect(page.getByRole('dialog').getByText('adapted as')).toBeVisible();
  });

  test('a type filter with nothing in the open continuity opens one that has it (James Bond: Books → Fleming)', async ({ page }) => {
    await page.goto('/?u=james-bond&c=bond-eon-classic');
    await page.getByTestId('result-count').waitFor({ state: 'attached' });
    await page.getByRole('group', { name: 'Quick type filter' }).getByRole('button', { name: 'Books', exact: true }).click();
    await expect(page).toHaveURL(/c=bond-fleming/);
    await expect(page).toHaveURL(/quick=books/);
  });

  test('type buttons only offer what the universe has (James Bond: no series or animation)', async ({ page }) => {
    await page.goto('/?u=james-bond&c=bond-eon-classic');
    await page.getByTestId('result-count').waitFor({ state: 'attached' });
    const types = page.getByRole('group', { name: 'Quick type filter' });
    await expect(types.getByRole('button', { name: 'Movies', exact: true })).toBeVisible();
    await expect(types.getByRole('button', { name: 'Books', exact: true })).toBeVisible();
    await expect(types.getByRole('button', { name: 'Series', exact: true })).toHaveCount(0);
    await expect(types.getByRole('button', { name: 'Animated', exact: true })).toHaveCount(0);
    // A type picked from a link stays visible so it can be switched off, even when it matches nothing.
    await page.goto('/?u=james-bond&c=bond-eon-classic&quick=series');
    await expect(types.getByRole('button', { name: 'Series', exact: true })).toHaveAttribute('aria-pressed', 'true');
  });

  test('community links: button opens the universe\'s subreddits, Discord servers and wikis; none for all universes', async ({ page }) => {
    await page.goto('/?u=star-wars&c=sw-canon');
    await page.getByTestId('result-count').waitFor({ state: 'attached' });
    await page.getByTestId('community-button').click();
    const dialog = page.getByRole('dialog', { name: 'Star Wars communities' });
    await expect(dialog.getByRole('region', { name: 'Reddit' }).getByRole('link', { name: /r\/StarWars/ })).toBeVisible();
    await expect(dialog.getByRole('region', { name: 'Fan wikis' }).getByRole('link', { name: /Wookieepedia/ })).toBeVisible();
    await expect(dialog.getByRole('region', { name: 'Reddit' })).toContainText('members'); // sizes from the Reddit archive check
    await expect(dialog.getByRole('region', { name: 'Forums and Q&A' }).getByRole('link', { name: /discussions/ }).first()).toBeVisible();
    await page.keyboard.press('Escape');
    await page.goto('/?u=all&view=release');
    await page.getByTestId('result-count').waitFor({ state: 'attached', timeout: 60_000 });
    await expect(page.getByTestId('community-button')).toHaveCount(0);
  });

  test('dropdown arrow keys wrap around (Sort order picker)', async ({ page }) => {
    await page.goto('/?u=marvel&c=mcu');
    await page.getByTestId('result-count').waitFor({ state: 'attached' });
    // Sort order is a dropdown at every screen size (the View dropdown exists on phones only)
    await page.getByRole('combobox', { name: 'Sort order' }).first().click();
    const options = page.getByRole('option');
    await options.first().focus();
    await page.keyboard.press('ArrowUp');
    await expect(options.last()).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect(options.first()).toBeFocused();
    await page.keyboard.press('Escape');
  });

  test('no WCAG A/AA violations on main views', async ({ page }) => {
    test.setTimeout(180_000);
    for (const q of ['/?u=marvel&c=mcu', '/?u=marvel&view=release', '/?u=marvel&c=mcu&view=dual', '/?u=dc&c=arrowverse']) {
      await page.goto(q);
      await page.getByTestId('result-count').waitFor({ state: 'attached' });
      await page.waitForTimeout(300);
      const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      expect(res.violations.map((v) => `${v.id}: ${v.nodes.length} (${v.nodes[0]?.target})`)).toEqual([]);
    }
  });

});

test.describe('URL defaults and pickers (regressions)', () => {
  test('era calendars explain the missing year 0 in the Key', async ({ page }) => {
    await page.goto('/?u=asoiaf');
    await expect(page.getByTestId('calendar-note')).toContainText('no year 0');
  });
  test('an opened picker shows its whole list, even after choosing a lower option', async ({ page }) => {
    await page.goto('/?u=asoiaf');
    await page.getByRole('combobox', { name: 'Universe', exact: true }).click();
    await expect(page.getByRole('option', { name: /^Marvel Marvel Cinematic/ })).toBeInViewport();
    // With many universes the list scrolls; it must show several rows at once, not one.
    const visible = await page.getByRole('option').evaluateAll((els) => els.filter((e) => {
      const r = e.getBoundingClientRect();
      return r.height > 0 && r.top >= 0 && r.bottom <= window.innerHeight;
    }).length);
    expect(visible).toBeGreaterThanOrEqual(6);
    await expect(page.getByRole('option', { name: 'All universes' })).toBeInViewport();
    // The last universe is reachable by scrolling the list.
    const last = page.getByRole('option').last();
    await page.getByRole('option', { name: /^Marvel Marvel Cinematic/ }).hover();
    const list = page.locator('[cmdk-list]');
    for (let i = 0; i < 400 && !(await list.evaluate((e) => e.scrollTop + e.clientHeight >= e.scrollHeight - 2)); i++) { await page.mouse.wheel(0, 400); await page.waitForTimeout(50); }
    await expect(last).toBeInViewport();
  });
  test('a universe link without a continuity opens its default continuity', async ({ page }) => {
    await page.goto('/?u=star-wars&view=dual');
    await expect(page.getByRole('combobox', { name: 'Continuity' })).toContainText('Star Wars canon');
    await expect(page.getByText('Nothing matches the current filters.')).toHaveCount(0);
  });
  test('non-timeline views never show a blank sort', async ({ page }) => {
    await page.goto('/?u=star-wars&view=connections&sort=in-universe');
    await expect(page.getByRole('combobox', { name: 'Sort order' }).first()).toHaveText(/\S/);
  });
});

test('detail panel shows cast & crew, and a name filters by that person', async ({ page }) => {
  await page.goto('/?u=marvel&c=mcu&unit=iron-man');
  const drawer = page.getByRole('dialog');
  await expect(drawer.getByText('Cast & crew')).toBeVisible();
  await drawer.getByRole('button', { name: 'Jon Favreau' }).first().click();
  await expect(page).toHaveURL(/ppl=Q\d+/);
  await expect(page.getByText(/Person: Jon Favreau/)).toBeVisible();
});

test('header picker tooltips: not on a quick pass, not after choosing, yes on a deliberate hover', async ({ page, isMobile }) => {
  test.skip(isMobile, 'hover only');
  const tips = () => page.locator('[data-slot="tooltip-content"]');
  await page.goto('/?u=marvel');
  const uni = page.getByRole('combobox', { name: 'Universe', exact: true });
  const box = (await uni.boundingBox())!;
  await page.mouse.move(10, 400);
  await page.mouse.move(box.x + box.width + 80, box.y + 10, { steps: 6 });
  await expect(tips()).toHaveCount(0);
  await uni.click();
  await page.getByRole('option', { name: 'A Song of Ice and Fire' }).click();
  await page.mouse.move(700, 500);
  await page.waitForTimeout(600);
  await expect(tips()).toHaveCount(0);
  await page.mouse.move(box.x + 10, box.y + 10);
  await expect(tips().first()).toContainText('Franchise universe');
});

test('a person across universes shows an Appearances list, not a timeline', async ({ page }) => {
  await page.goto('/?u=all&ppl=Q172678'); // Samuel L. Jackson
  const section = page.getByRole('region', { name: 'Samuel L. Jackson' });
  await expect(section).toBeVisible({ timeout: 20_000 });
  await expect(section.getByText('Kong: Skull Island')).toBeVisible();
  await expect(section.getByText('as Nick Fury').first()).toBeVisible();
  await expect(page.getByRole('group', { name: 'Universes shown' })).toBeVisible();
});

test('continuity picker: grouped and searchable (DC has ~40 continuities)', async ({ page }) => {
  await page.goto('/?u=dc&c=dcu');
  await page.getByRole('combobox', { name: 'Continuity' }).click();
  await expect(page.getByText(/^Shared universes \(\d+\)$/)).toBeVisible();
  await page.getByPlaceholder(/Search \d+ continuities/).fill('smallv');
  await page.getByRole('option', { name: /Smallville/ }).click();
  await expect(page).toHaveURL(/c=smallville/);
});

test('switching universe away from a watch order falls back to story order (regression)', async ({ page }) => {
  await page.goto('/?u=marvel&c=mcu&sort=alt&alt=recommended');
  await expect(page.locator('[aria-label^="Position 1."]').first()).toBeVisible({ timeout: 20_000 });
  await page.getByRole('combobox', { name: 'Universe', exact: true }).click();
  // Halloween has no watch order, so the view must fall back to story order.
  await page.getByRole('option', { name: 'Halloween' }).click();
  await expect(page).not.toHaveURL(/sort=alt/);
  await expect(page.getByRole('radio', { name: 'Story (in-universe)' })).toBeChecked();
  await expect(page.locator('[aria-label^="Position 1."]')).toHaveCount(0);
});

test('Wheel of Time story order shows both the in-universe and the release year (regression)', async ({ page }) => {
  await page.goto('/?u=wheel-of-time');
  await expect(page.getByRole('heading', { name: '998 NE' })).toBeVisible({ timeout: 20_000 });
  await expect(page.locator('[data-unit="the-eye-of-the-world"]')).toContainText('998 NE');
  await expect(page.locator('[data-unit="the-eye-of-the-world"]')).toContainText('1990');
});

test('a watch order kept across universes still shows both dates', async ({ page }) => {
  await page.goto('/?u=wheel-of-time&sort=alt&alt=recommended');
  await expect(page.locator('[data-unit="the-eye-of-the-world"]')).toContainText('998 NE', { timeout: 20_000 });
  await expect(page.locator('[data-unit="the-eye-of-the-world"]')).toContainText('1990');
  await expect(page.getByText(/selective:|supported_by|sources? \d/)).toHaveCount(0);
});

test('no browser-native hover text anywhere (title attributes or SVG <title>)', async ({ page }) => {
  const nativeTips = () => page.evaluate(() => [...document.querySelectorAll('[title], svg title')]
    .filter((e) => !(e instanceof HTMLTitleElement)).map((e) => e.outerHTML.slice(0, 120)));
  for (const url of ['/?u=marvel&c=mcu', '/?u=marvel&c=mcu&view=lanes', '/?u=dc&view=dual', '/?u=all', '/?u=star-wars&sort=alt&alt=recommended']) {
    await page.goto(url);
    await page.locator('main').waitFor();
    await page.waitForTimeout(500);
    expect(await nativeTips(), url).toEqual([]);
  }
  await page.goto('/?u=marvel&c=mcu');
  await page.locator('[data-unit]').first().click();
  await expect(page.getByRole('dialog')).toBeVisible();
  expect(await nativeTips(), 'detail drawer').toEqual([]);
});

test('game drawer: releases by platform, no tooltip popping up on open, no overflow (regression)', async ({ page }) => {
  await page.goto('/?u=grand-theft-auto&unit=gta-v');
  const d = page.getByRole('dialog');
  await expect(d).toBeVisible({ timeout: 20000 });
  await expect(d.getByText('Releases by platform')).toBeVisible();
  await expect(d).toContainText('PlayStation 3');
  await expect(page.getByRole('tooltip')).toHaveCount(0);
  await d.getByText('Releases by platform').scrollIntoViewIfNeeded();
  const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(over).toBeLessThanOrEqual(0);

});

test('film drawer: runtime, budget and box office, cited, no overflow', async ({ page }) => {
  await page.goto('/?u=marvel&c=mcu&unit=avengers-endgame');
  const d = page.getByRole('dialog');
  await expect(d).toBeVisible({ timeout: 20000 });
  await expect(d).toContainText('Box office');
  await expect(page.getByRole('tooltip')).toHaveCount(0);
  await d.getByText('Box office').scrollIntoViewIfNeeded();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);

});

test('tv drawer: viewers per episode and season, no overflow', async ({ page }) => {
  await page.goto('/?u=dc&c=arrowverse&unit=arrow-s1');
  const d = page.getByRole('dialog');
  await expect(d).toBeVisible({ timeout: 20000 });
  const h = d.getByRole('heading', { name: 'Viewers' });
  await expect(h).toBeVisible();
  await expect(page.getByRole('tooltip')).toHaveCount(0);
  await h.scrollIntoViewIfNeeded();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
});

test('long release lists render in batches with "Show more" (all universes)', async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto('/?u=all&view=release');
  const list = page.getByRole('list', { name: /release order/ }).first();
  await expect(list).toBeVisible({ timeout: 60_000 });
  const before = await page.locator('main [data-unit]').count();
  expect(before).toBeLessThanOrEqual(260);
  await page.getByRole('button', { name: /^Show \d+ more/ }).first().click();
  await expect.poll(() => page.locator('main [data-unit]').count()).toBeGreaterThan(before);
});

test('cross-universe connection: badge and switch (regression)', async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto('/?u=law-and-order&unit=law-and-order-svu-s1');
  const d = page.getByRole('dialog');
  const link = d.getByRole('button', { name: 'Chicago P.D.' });
  await expect(link).toBeVisible({ timeout: 40_000 });
  await expect(link.locator('xpath=following-sibling::*[1]')).toHaveText('One Chicago');
  await link.click();
  await expect(page).toHaveURL(/u=one-chicago/);
  await expect(page).toHaveURL(/unit=chicago-pd-s1/);
});

test('Universe picker: type to search, All universes pinned on top', async ({ page }) => {
  await page.goto('/?u=marvel&c=mcu');
  await page.getByRole('combobox', { name: 'Universe', exact: true }).click();
  await expect(page.getByRole('option').first()).toHaveText(/All universes/);
  await page.getByPlaceholder(/Search \d+ universes/).fill('dune');
  await expect(page.getByRole('option', { name: /^Dune Frank/ })).toBeVisible();
  await expect(page.getByRole('option', { name: /^Marvel Marvel Cinematic/ })).toHaveCount(0);
  await page.getByRole('option', { name: /^Dune Frank/ }).click();
  await expect(page).toHaveURL(/u=dune/);
});

test('Universe picker: grouped by category, descriptions are searchable', async ({ page }) => {
  await page.goto('/?u=marvel&c=mcu');
  await page.getByRole('combobox', { name: 'Universe', exact: true }).click();
  await expect(page.getByRole('group', { name: /^Fantasy \(\d+\)$/ })).toBeVisible();
  await page.getByPlaceholder(/Search \d+ universes/).fill('percy jackson');
  await expect(page.getByRole('option', { name: /Rick Riordan/ })).toBeVisible();
});

test('filters: long checkbox lists get a search box', async ({ page, isMobile }) => {
  await page.goto('/?u=marvel&c=all&view=release');
  if (isMobile) await page.getByRole('button', { name: 'Filters' }).click();
  const scope = isMobile ? page.getByRole('dialog') : page.getByRole('complementary', { name: 'Filters sidebar' });
  const box = scope.getByRole('searchbox', { name: 'Search studio / label' });
  await box.fill('sony');
  const studios = scope.getByRole('group', { name: 'Studio / label' });
  await expect(studios.getByRole('checkbox').first()).toBeVisible();
  await expect(studios.getByText(/Sony Pictures/).first()).toBeVisible();
  await expect(studios.getByText(/Marvel Studios/)).toHaveCount(0);
});

test('include several types and exclude one; exclude a studio with one click', async ({ page, isMobile }) => {
  await page.goto('/?u=marvel&c=all&view=release');
  await page.getByTestId('result-count').waitFor({ state: 'attached' });
  const types = page.getByRole('group', { name: 'Quick type filter' });
  await types.getByRole('button', { name: 'Movies', exact: true }).click();
  await types.getByRole('button', { name: 'Series', exact: true }).click();
  await types.getByRole('button', { name: 'Exclude Animated' }).click();
  await expect(page).toHaveURL(/quick=movies(%2C|,)series(%2C|,)(%21|!)animated/);
  await expect(types.getByRole('button', { name: 'Exclude Animated' })).toHaveAttribute('aria-pressed', 'true');
  const chips = page.getByLabel('Active filters');
  await expect(chips.getByText('Kind: not Animated')).toBeVisible();
  if (isMobile) await page.getByRole('button', { name: 'Filters' }).click();
  const scope = isMobile ? page.getByRole('dialog') : page.getByRole('complementary', { name: 'Filters sidebar' });
  const studios = scope.getByRole('group', { name: 'Studio / label' });
  await scope.getByRole('searchbox', { name: 'Search studio / label' }).fill('sony');
  await studios.getByRole('button', { name: /^Exclude Sony Pictures/ }).first().click();
  await expect(page).toHaveURL(/st=(%21|!)/);
  await expect(studios.getByRole('button', { name: /^Exclude Sony Pictures/ }).first()).toHaveAttribute('aria-pressed', 'true');
  // "Clear" empties just that list
  await studios.getByRole('button', { name: 'Clear studio / label' }).click();
  await expect(page).not.toHaveURL(/st=/);
});

test.describe('maps', () => {
  const nativeTitles = (page: import('@playwright/test').Page) => page.evaluate(() => [...document.querySelectorAll('[title], svg title')].filter((e) => !(e instanceof HTMLTitleElement)).map((e) => e.outerHTML.slice(0, 120)));
  const overflowX = (page: import('@playwright/test').Page) => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

  test('map: image map shows credits, places open a popup that opens the drawer', async ({ page }) => {
    await page.goto('/?u=narnia&view=maps');
    const credit = page.getByTestId('map-credit');
    await expect(credit).toBeVisible({ timeout: 30_000 });
    await expect(credit).toContainText('AnonMoos');
    await expect(credit).toContainText('Public domain');
    await expect(credit.getByText('Fan-made')).toBeVisible();
    await expect(page.locator('.tl-map img.leaflet-image-layer')).toHaveCount(1);
    await expect(page.locator('.tl-map [data-place]')).toHaveCount(4);
    await page.getByTestId('place-list').getByRole('button', { name: /Tashbaan/ }).click();
    const card = page.getByTestId('place-card');
    await expect(card).toBeVisible();
    await expect(card).toContainText('Inferred');
    await card.getByRole('button', { name: 'The Horse and His Boy' }).click();
    await expect(page).toHaveURL(/unit=/);
    await expect(page.getByRole('dialog')).toBeVisible();
    expect(await overflowX(page)).toBeLessThanOrEqual(1);
    expect(await nativeTitles(page)).toEqual([]);
  });

  test('map: OSM story locations render markers and credits without tiles', async ({ page }) => {
    await page.route('https://tile.openstreetmap.org/**', (r) => r.abort()); // never depend on (or load) real tiles in tests
    await page.goto('/?u=sherlock-holmes&view=maps');
    const credit = page.getByTestId('map-credit');
    await expect(credit).toBeVisible({ timeout: 30_000 });
    await expect(credit).toContainText('CC0');
    await expect(credit.getByRole('link', { name: 'OpenStreetMap' })).toHaveAttribute('href', 'https://www.openstreetmap.org/copyright');
    await expect.poll(() => page.locator('.tl-map [data-place]').count()).toBeGreaterThan(3);
    await page.locator('.tl-map [data-place]').first().focus();
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('place-card')).toBeVisible();
    expect(await overflowX(page)).toBeLessThanOrEqual(1);
    expect(await nativeTitles(page)).toEqual([]);
  });

  test('map: the Maps view is offered only where maps exist', async ({ page, isMobile }) => {
    await page.goto('/?u=dune');
    await page.getByTestId('result-count').waitFor({ state: 'attached', timeout: 30_000 });
    if (isMobile) {
      await page.getByRole('combobox', { name: 'View', exact: true }).click();
      await expect(page.getByRole('option', { name: 'Atlas', exact: true })).toHaveCount(0);
    } else await expect(page.locator('[data-view="maps"]')).toHaveCount(0);
    await page.goto('/?u=narnia');
    await page.getByTestId('result-count').waitFor({ state: 'attached', timeout: 30_000 });
    if (isMobile) {
      await page.getByRole('combobox', { name: 'View', exact: true }).click();
      await expect(page.getByRole('option', { name: 'Atlas', exact: true })).toHaveCount(1);
    } else await expect(page.locator('[data-view="maps"]')).toHaveCount(1);
  });
  test('atlas: button next to the logo opens tiled, grouped maps with credits', async ({ page }) => {
    await page.goto('/?u=asoiaf');
    await page.getByTestId('atlas-button').click();
    await expect(page).toHaveURL(/view=maps/);
    await expect(page.getByTestId('map-credit')).toContainText('Adam Whitehead', { timeout: 30_000 });
    await expect(page.getByTestId('map-removal')).toBeVisible();
    await expect(page.locator('.tl-map img.leaflet-tile').first()).toBeVisible({ timeout: 30_000 });
    await page.getByRole('combobox', { name: 'Map', exact: true }).click();
    await expect(page.getByRole('group', { name: /^Houses \(\d+\)$/ })).toBeVisible();
    await page.getByPlaceholder(/Search \d+ maps/).fill('dorne');
    await page.getByRole('option', { name: /^Houses of Dorne/ }).click();
    await expect(page.getByRole('heading', { name: 'Houses of Dorne' })).toBeVisible();
    expect(await nativeTitles(page)).toEqual([]);
    expect(await overflowX(page)).toBeLessThanOrEqual(1);
  });

  test('atlas: tiled map opens fitted to width, has pinned places, fit controls and full screen', async ({ page }) => {
    await page.goto('/?u=asoiaf&view=maps');
    const map = page.locator('.tl-map');
    await expect(map.locator('img.leaflet-tile').first()).toBeVisible({ timeout: 30_000 });
    // fit to width: the tile layer spans the panel's width (within a few pixels)
    const span = async () => map.evaluate((el) => {
      const r = el.getBoundingClientRect();
      const tiles = [...el.querySelectorAll('img.leaflet-tile')].map((t) => t.getBoundingClientRect());
      return { w: r.width, left: Math.min(...tiles.map((t) => t.left)) - r.left, right: r.right - Math.max(...tiles.map((t) => t.right)) };
    });
    const s = await span();
    expect(s.left).toBeLessThanOrEqual(4);
    expect(s.right).toBeLessThanOrEqual(4);
    // places are pinned and open a card listing the titles they appear in
    await expect(page.getByTestId('place-list')).toBeVisible();
    await page.getByTestId('place-list').getByRole('button', { name: /^Winterfell/ }).click();
    await expect(page.getByTestId('place-card')).toContainText('A Game of Thrones');
    await page.getByRole('button', { name: 'Whole map' }).click();
    await page.getByRole('button', { name: 'Fit height' }).click();
    await page.getByTestId('map-fullscreen').click();
    await expect(page.getByTestId('map-frame')).toHaveAttribute('data-full', 'true');
    const box = await map.boundingBox();
    expect(box!.height).toBeGreaterThan((page.viewportSize()!.height) * 0.7);
    await page.getByTestId('map-fullscreen').click();
    await expect(page.getByTestId('map-frame')).not.toHaveAttribute('data-full', 'true');
    expect(await nativeTitles(page)).toEqual([]);
    expect(await overflowX(page)).toBeLessThanOrEqual(1);
  });

  test('atlas: hovering a place previews its card; a click pins it until a click outside', async ({ page, isMobile }) => {
    test.skip(isMobile, 'hover only');
    await page.goto('/?u=asoiaf&view=maps');
    const marker = page.locator('.tl-map [data-place="winterfell"]');
    await expect(marker).toBeVisible({ timeout: 30_000 });
    const card = page.getByTestId('place-card');
    await marker.hover();
    await expect(card).toContainText('Winterfell');
    await expect(card).toContainText('Click the marker to keep this open');
    await page.mouse.move(5, 5);
    await expect(card).toHaveCount(0);
    await marker.click();
    await expect(card).toBeVisible();
    await expect(card).not.toContainText('Click the marker to keep this open');
    await page.mouse.move(5, 5);
    await page.waitForTimeout(400);
    await expect(card).toBeVisible(); // pinned: leaving does not close it
    await page.getByRole('heading', { name: 'Places' }).click();
    await expect(card).toHaveCount(0);
  });

  test('atlas: galaxy maps are drawn from data with worlds in their grid squares or regions', async ({ page }) => {
    await page.goto('/?u=star-wars&view=maps');
    await expect(page.getByTestId('galaxy-note')).toContainText('grid square', { timeout: 30_000 });
    await expect.poll(() => page.locator('.tl-map [data-place]').count()).toBeGreaterThan(50);
    await page.getByTestId('place-list').getByRole('button', { name: /^Tatooine/ }).click();
    const card = page.getByTestId('place-card');
    await expect(card).toContainText('Grid R-16');
    await expect(card).toContainText('A New Hope');
    await page.goto('/?u=foundation&view=maps');
    await expect(page.getByTestId('galaxy-note')).toContainText('regions', { timeout: 30_000 });
    await page.getByTestId('place-list').getByRole('button', { name: /^Terminus/ }).click();
    await expect(page.getByTestId('place-card')).toContainText('The Periphery');
    expect(await nativeTitles(page)).toEqual([]);
    expect(await overflowX(page)).toBeLessThanOrEqual(1);
  });

  test('atlas: place explorer opens a place card, its own map and back again; other atlases are linked', async ({ page }) => {
    await page.goto('/?u=one-piece&view=maps');
    await expect(page.getByTestId('atlas-links')).toContainText('Library of Ohara', { timeout: 90_000 });
    // One Piece opens on the embedded Library of Ohara map, credited; "Maps here" switches to our own maps
    await expect(page.getByTestId('embedded-atlas').locator('iframe')).toHaveAttribute('aria-label', /Library of Ohara/);
    await page.getByRole('button', { name: 'Maps here' }).click();
    await page.getByRole('searchbox', { name: 'Find a place' }).fill('Arabasta');
    await page.locator('[data-gazetteer-place="arabasta-kingdom"]').click();
    const card = page.getByTestId('place-detail');
    await expect(card).toContainText('Arabasta Arc');
    await expect(card).toContainText('Chapter 113');
    await card.getByRole('button', { name: /Map of Arabasta/ }).click();
    await expect(page.locator('#map-heading')).toHaveText('Arabasta');
    await page.getByRole('button', { name: /^Back to / }).click();
    await expect(page.locator('#map-heading')).toHaveText('The four Blues and the Grand Line');
    // and back to their map, then to ours again
    await expect(page.getByTestId('embedded-atlas')).toHaveCount(0);
    await page.getByRole('button', { name: /interactive world map \(by Library of Ohara\)/ }).click();
    const embed = page.getByTestId('embedded-atlas');
    await expect(embed.locator('iframe')).toHaveAttribute('aria-label', /Library of Ohara/);
    await expect(embed).toContainText('made by Library of Ohara');
    await page.getByRole('button', { name: 'Maps here' }).click();
    await expect(page.locator('#map-heading')).toBeVisible();
    expect(await nativeTitles(page)).toEqual([]);
    expect(await overflowX(page)).toBeLessThanOrEqual(1);
  });

  test('atlas: button is disabled where a universe has no maps', async ({ page }) => {
    await page.goto('/?u=dune');
    await expect(page.getByTestId('atlas-button')).toBeDisabled();
  });
});

const titlesIn = (page: import('@playwright/test').Page) => page.evaluate(() => [...document.querySelectorAll('[title], svg title')].filter((e) => !(e instanceof HTMLTitleElement)).map((e) => e.outerHTML.slice(0, 120)));
const overflowOf = (page: import('@playwright/test').Page) => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('reading map: hover and click cards are fully visible inside the window (never clipped)', async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto('/?u=one-piece&c=one-piece-manga');
  const map = page.getByRole('group', { name: /Reading map of/ });
  await map.waitFor({ timeout: 90_000 });
  const marks = map.locator('[role="button"]');
  for (const i of [0, 5]) {
    await marks.nth(i).click();
    const tip = page.locator('[data-chart-tip]');
    await expect(tip).toBeVisible();
    const box = (await tip.boundingBox())!;
    const vp = page.viewportSize()!;
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.y).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(vp.width);
    expect(box.y + box.height).toBeLessThanOrEqual(vp.height);
    // nothing above the card at its centre: it is on top, not hidden behind the chart's scroll box
    const top = await page.evaluate(([x, y]) => document.elementFromPoint(x!, y!)?.closest('[data-chart-tip]') !== null, [box.x + box.width / 2, box.y + box.height / 2]);
    expect(top).toBe(true);
  }
});

test('branch graph: marks show a summary on hover and a pinned card on click', async ({ page, isMobile }) => {
  await page.goto('/?u=marvel&view=continuities');
  const graph = page.getByTestId('branch-graph').filter({ hasText: 'Revised timeline' }).first();
  await expect(graph).toBeVisible({ timeout: 20_000 });
  const mark = graph.getByRole('button', { name: /^X-Men: Days of Future Past/ }).first();
  if (!isMobile) {
    await mark.hover();
    await expect(page.getByRole('tooltip')).toContainText('Days of Future Past');
  }
  await mark.click();
  const card = page.getByRole('dialog', { name: 'Details' });
  await expect(card).toContainText('Days of Future Past');
  await card.getByRole('button', { name: 'Open details' }).click();
  await expect(page).toHaveURL(/unit=/);
  expect(await titlesIn(page)).toEqual([]);
});

test('all continuities: every continuity in its own card, for the timeline and dual-axis views', async ({ page }) => {
  await page.goto('/?u=marvel&c=mcu');
  await page.getByRole('combobox', { name: 'Continuity' }).click();
  await page.getByRole('option', { name: /^All continuities/ }).click();
  await expect(page).toHaveURL(/c=all/);
  const cards = page.getByTestId('continuity-card');
  await expect.poll(() => cards.count(), { timeout: 20_000 }).toBeGreaterThan(3);
  await expect(page.getByRole('heading', { name: 'X-Men film series (20th Century Fox)' })).toBeVisible();
  await page.goto('/?u=marvel&c=all&view=dual');
  await expect.poll(() => cards.count(), { timeout: 20_000 }).toBeGreaterThan(3);
  await expect(page.getByRole('group', { name: /Scatter plot .* Fox/ }).first()).toBeVisible();
  await cards.filter({ hasText: 'X-Men film series' }).getByRole('button', { name: 'Open on its own' }).click();
  await expect(page).toHaveURL(/c=fox-x-men/);
  expect(await overflowOf(page)).toBeLessThanOrEqual(1);
  expect(await titlesIn(page)).toEqual([]);
});

test('header: one row on a laptop-width screen; pickers as wide as the current choice', async ({ page, isMobile }) => {
  test.skip(isMobile, 'phones wrap the header by design');
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/?u=marvel&c=mcu');
  await page.getByTestId('result-count').waitFor({ state: 'attached' });
  const top = async (loc: ReturnType<typeof page.locator>) => (await loc.boundingBox())!.y;
  const brand = await top(page.getByLabel('TimeLiner home'));
  expect(Math.abs((await top(page.getByTestId('feedback-button'))) - brand)).toBeLessThan(16);
  // icon-only tools
  for (const id of ['atlas-button', 'creators-button', 'actors-button', 'community-button', 'feedback-button']) {
    await expect(page.getByTestId(id)).toHaveText('');
  }
  // the continuity picker is not as wide as its longest option
  const before = (await page.getByRole('combobox', { name: 'Continuity' }).boundingBox())!.width;
  expect(before).toBeLessThan(320);
});

test('search dialog fills the window with a 10% margin', async ({ page }) => {
  await page.goto('/?u=marvel&c=mcu');
  await page.getByTestId('result-count').waitFor({ state: 'attached' });
  await page.keyboard.press('Control+k');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  const vp = page.viewportSize()!;
  await expect.poll(async () => (await dialog.boundingBox())!.width).toBeGreaterThan(vp.width * 0.78);
  const box = (await dialog.boundingBox())!;
  expect(box.width).toBeLessThan(vp.width * 0.82);
  expect(box.height).toBeGreaterThan(vp.height * 0.78);
  expect(box.x).toBeGreaterThan(vp.width * 0.08);
  expect(box.y).toBeGreaterThan(vp.height * 0.08);
});

test('in-universe timeline graphic: X-Men branch graph and the comics story strip', async ({ page }) => {
  await page.goto('/?u=marvel&c=fox-x-men');
  const graph = page.getByTestId('timeline-graphic');
  await expect(graph).toContainText('How the branches connect', { timeout: 20_000 });
  await expect(graph).toContainText('Revised timeline');
  await page.goto('/?u=marvel&c=marvel-616-comics');
  await expect(page.getByTestId('timeline-graphic')).toContainText('Story order at a glance', { timeout: 20_000 });
  // a title mark (the lane line itself has no height, so it is not a visible target)
  await expect(page.getByTestId('timeline-graphic').locator('g[role="button"]:has(circle)').first()).toBeVisible();
});

test('directors & producers: pick a person, then one of their series', async ({ page }) => {
  await page.goto('/?u=marvel&c=mcu');
  await page.getByTestId('creators-button').click();
  await expect(page).toHaveURL(/view=creators/);
  await expect(page.getByTestId('creators-view')).toBeVisible();
  await page.getByRole('combobox', { name: 'Director or producer' }).click();
  await page.getByPlaceholder(/Search \d+ people/).fill('Sam Raimi');
  await page.getByRole('option', { name: /^Sam Raimi/ }).first().click();
  await expect(page).toHaveURL(/who=Q275402/);
  await expect(page.getByTestId('creators-view').getByRole('heading', { name: 'Sam Raimi' })).toBeVisible();
  const sections = page.getByTestId('creator-section');
  expect(await sections.count()).toBeGreaterThan(1);
  await page.getByRole('combobox', { name: 'Series' }).click();
  await page.getByRole('option', { name: /^Spider-Man trilogy \(Raimi\)/ }).click();
  await expect(page).toHaveURL(/set=raimi-spider-man/);
  await expect(sections).toHaveCount(1);
  await expect(sections.first()).toContainText('director');
  expect(await titlesIn(page)).toEqual([]);
});

test('directors & producers: someone with no franchise titles, with a series outside TimeLiner', async ({ page }) => {
  await page.goto('/?u=marvel&view=creators&who=Q3772');
  const view = page.getByTestId('creators-view');
  await expect(view.getByRole('heading', { name: 'Quentin Tarantino' })).toBeVisible({ timeout: 20_000 });
  await expect(view.getByRole('link', { name: /^Pulp Fiction/ })).toBeVisible();
  await page.getByRole('combobox', { name: 'Series' }).click();
  await page.getByRole('option', { name: /^Kill Bill/ }).first().click();
  await expect(page.getByTestId('creator-section')).toHaveCount(1);
  await expect(page.getByTestId('creator-section')).toContainText('Kill Bill: Volume 2');
  // box office of a major film, with the inflation-adjusted figure
  await page.getByRole('combobox', { name: 'Series' }).click();
  await page.getByRole('option', { name: /^All titles/ }).click();
  await expect(view.locator('[data-work] [data-testid="box-office"]').first()).toContainText(/money\)/);
});

test('actors: pick an actor; their films show box office and records', async ({ page }) => {
  await page.goto('/?u=marvel&c=mcu');
  await page.getByTestId('actors-button').click();
  await expect(page).toHaveURL(/view=actors/);
  await page.getByRole('combobox', { name: 'Actor' }).click();
  await page.getByPlaceholder(/Search \d+ people/).fill('Clark Gable');
  await page.getByRole('option', { name: /^Clark Gable/ }).first().click();
  const view = page.getByTestId('creators-view');
  await expect(view.getByRole('heading', { name: 'Clark Gable' })).toBeVisible({ timeout: 20_000 });
  const gwtw = view.locator('li[data-work]', { hasText: 'Gone with the Wind' });
  await expect(gwtw.getByTestId('box-office')).toContainText(/billion in \d{4} money/);
  await expect(gwtw.getByTestId('record').first()).toBeVisible();
});

test('presets, saved filters and copy link', async ({ page, isMobile }) => {
  await page.goto('/?u=marvel&c=mcu&view=release');
  await page.getByTestId('result-count').waitFor({ state: 'attached' });
  if (isMobile) await page.getByRole('button', { name: 'Filters' }).click();
  const scope = isMobile ? page.getByRole('dialog') : page.getByRole('complementary', { name: 'Filters sidebar' });
  await scope.getByRole('button', { name: 'Live action' }).click();
  await expect(page).toHaveURL(/quick=(%21|!)animated/);
  await expect(scope.getByRole('button', { name: 'Live action' })).toHaveAttribute('aria-pressed', 'true');
  await scope.getByRole('button', { name: 'Save current…' }).click();
  await scope.getByRole('textbox', { name: 'Name for these filters' }).fill('No cartoons');
  await scope.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(scope.getByRole('button', { name: 'No cartoons', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await scope.getByRole('button', { name: 'Live action' }).click();
  await expect(page).not.toHaveURL(/quick=/);
  await scope.getByRole('button', { name: 'No cartoons', exact: true }).click();
  await expect(page).toHaveURL(/quick=(%21|!)animated/);
});

test('planner, compare orders, mark a section done, notes and more like this', async ({ page }) => {
  await page.goto('/?u=marvel&c=mcu');
  await page.getByTestId('result-count').waitFor({ state: 'attached' });
  await expect(page.getByTestId('planner')).toContainText('left');
  await page.getByRole('button', { name: 'Compare orders' }).click();
  const dlg = page.getByRole('dialog', { name: 'Compare watch orders' });
  await expect(dlg.getByRole('table')).toBeVisible();
  await dlg.getByRole('button', { name: 'Iron Man', exact: true }).click();
  const drawer = page.getByRole('dialog');
  await expect(drawer.getByRole('heading', { name: 'Iron Man', exact: true })).toBeVisible();
  await drawer.getByRole('radio', { name: '4 stars' }).click();
  await expect(drawer.getByRole('radio', { name: '4 stars' })).toHaveAttribute('aria-checked', 'true');
  await drawer.getByRole('textbox', { name: 'My notes' }).fill('Rewatch the cave scene');
  await expect(drawer.getByRole('heading', { name: 'More like this' })).toBeVisible();
  await expect(drawer.getByRole('link', { name: /Find where to watch/ })).toHaveAttribute('href', /justwatch\.com\/[a-z]{2}\/search\?q=Iron%20Man/);
  await page.reload();
  await expect(page.getByRole('dialog').getByRole('textbox', { name: 'My notes' })).toHaveValue('Rewatch the cave scene');
  await page.keyboard.press('Escape');
  const mark = page.getByRole('button', { name: /^Mark all watched \(\d+\) in / }).first();
  await mark.click();
  await expect(page.getByRole('button', { name: /^All watched, undo for / }).first()).toBeVisible();
});

test('display settings, timeline zoom, episodes, watch list and year in review', async ({ page, isMobile }) => {
  await page.goto('/?u=marvel&c=mcu');
  await page.getByTestId('result-count').waitFor({ state: 'attached' });
  // display settings persist across a reload
  await page.getByRole('button', { name: 'Display and app settings' }).click();
  await page.getByRole('switch', { name: 'High contrast' }).click();
  await page.getByRole('radio', { name: 'Larger' }).click();
  await expect(page.locator('html')).toHaveClass(/\bhc\b/);
  await page.keyboard.press('Escape');
  await page.reload();
  await expect(page.locator('html')).toHaveClass(/\bhc\b/);
  expect(await page.evaluate(() => document.documentElement.style.fontSize)).toBe('125%');
  // zoom out to decades
  await page.getByRole('radio', { name: 'Decades' }).click();
  await expect(page.locator('details summary').first()).toBeVisible();
  // episodes and watch list from the details panel
  await page.goto('/?u=marvel&c=mcu&unit=loki-s1');
  const drawer = page.getByRole('dialog');
  await drawer.getByRole('button', { name: 'One more episode' }).click();
  await expect(drawer.getByRole('group', { name: 'Episodes done' })).toContainText('1 of 6');
  await drawer.getByRole('button', { name: 'Add to watch list' }).click();
  await expect(drawer.getByRole('button', { name: 'In my watch list' })).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('Escape');
  await expect(page.locator('[data-unit="loki-s1"]').first()).toContainText('1 of 6 episodes');
  await page.getByRole('button', { name: 'My watch list (1)' }).click();
  await expect(page).toHaveURL(/[?&]l=[0-9a-z]{6}(&|$)/); // short code, not the id
  await expect(page.getByRole('status').filter({ hasText: 'Watch list of 1 entry' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Print checklist' })).toBeVisible();
  // year in review (nothing done yet)
  if (!isMobile) {
    await page.getByRole('button', { name: /Open done-list menu/ }).click();
    await page.getByRole('menuitem', { name: 'Year in review…' }).click();
    await expect(page.getByRole('dialog', { name: 'Year in review' })).toContainText('Nothing marked done yet', { timeout: 60_000 });
  }
});

test('TV season: time with and without adverts, the latter cited', async ({ page }) => {
  await page.goto('/?u=friends&unit=friends-s1');
  const d = page.getByRole('dialog');
  await expect(d).toContainText('12 h with adverts', { timeout: 20_000 });
  await expect(d).toContainText('8 h to 8 h 48 min without adverts (20–22 min an episode)');
});

test('your data on this device: kept copy comes back, details listed, clearing asks first', async ({ page }) => {
  await page.goto('/?u=marvel&c=mcu&unit=iron-man');
  await page.getByRole('dialog').getByRole('button', { name: 'Add to watch list' }).click();
  await page.keyboard.press('Escape');
  await page.waitForTimeout(5500); // the copy in IndexedDB is refreshed every few seconds
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.getByText("put back from this browser's backup copy")).toBeVisible({ timeout: 20_000 });
  expect(await page.evaluate(() => localStorage.getItem('timeliner.watchlist.v1'))).toContain('iron-man');
  await page.getByRole('button', { name: 'Your data on this device' }).click();
  const d = page.getByRole('dialog', { name: 'Your data on this device' });
  await expect(d.getByRole('listitem').filter({ hasText: 'Watch list' })).toContainText('1 entry');
  await expect(d.getByRole('button', { name: 'Download backup file' })).toBeVisible();
  await d.getByRole('button', { name: 'Clear watch list' }).click();
  await expect(d.getByRole('alert')).toContainText('Clear watch list (1 entry)?');
  await d.getByRole('button', { name: 'Yes, clear' }).click();
  await expect.poll(() => page.evaluate(() => localStorage.getItem('timeliner.watchlist.v1')), { timeout: 15_000 }).toBeNull();
  await page.waitForTimeout(1500); // the page reloads after clearing
  await page.waitForLoadState('domcontentloaded');
  await expect(page.getByTestId('result-count')).toBeVisible({ timeout: 20_000 });
  expect(await page.evaluate(() => localStorage.getItem('timeliner.watchlist.v1'))).toBeNull(); // not put back after the reload
});


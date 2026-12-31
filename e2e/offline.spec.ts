import { expect, test } from '@playwright/test';

// The only tests with the service worker running (playwright.config.ts blocks it elsewhere).
test.use({ serviceWorkers: 'allow' });

test('offline support: manifest and service worker are served', async ({ request }) => {
  const m = await request.get('manifest.webmanifest');
  expect(m.ok()).toBe(true);
  expect((await m.json()).name).toBe('TimeLiner');
  expect((await request.get('sw.js')).ok()).toBe(true);
});

test('with the service worker in control, switching views keeps loading data (regression)', async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto('/?u=arcane');
  await expect(page.getByTestId('result-count')).toBeVisible({ timeout: 30_000 });
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload(); // now controlled
  expect(await page.evaluate(() => !!navigator.serviceWorker.controller)).toBe(true);
  for (const view of ['release', 'platform', 'studio', 'tags', 'continuities', 'spine']) {
    await page.goto(`/?u=arcane&view=${view}`);
    await expect(page.getByTestId('result-count')).toBeVisible({ timeout: 30_000 });
    await expect(page.getByText(/Failed to load/)).toHaveCount(0);
  }
});

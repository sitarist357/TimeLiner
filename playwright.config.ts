import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'e2e',
  // Split by test, not by file, so CI shards (--shard=i/n) stay even: one file holds the per-universe layout checks.
  fullyParallel: true,
  timeout: 30_000,
  retries: process.env.CI ? 1 : 0,
  // Service workers off by default (their background caching competes with the page for the test server); e2e/offline.spec.ts turns it on.
  use: { baseURL: 'http://localhost:4199', trace: 'retain-on-failure', serviceWorkers: 'block' },
  // Always build fresh and serve on a dedicated port so tests never hit a stale server.
  webServer: { command: 'npx vite build && npx vite preview --port 4199 --strictPort', port: 4199, reuseExistingServer: false, timeout: 300_000 },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    // The layout checks set their own viewport sizes (phone included), so they run once, under desktop. Not even
    // creating them here keeps CI shards even: skipped tests count toward a shard's share but take no time.
    { name: 'mobile', use: { ...devices['Pixel 7'] }, testIgnore: /layout\.spec\.ts/ },
  ],
});

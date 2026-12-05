// Runs the browser tests on GitHub Actions instead of this PC.
//
//   npm run e2e:gh                      all tests, waits for the result
//   npm run e2e:gh -- --grep upcoming   only tests whose title matches
//   npm run e2e:gh -- --no-watch        push and print the run link, don't wait
//
// It snapshots the working tree (uncommitted and untracked files included, .gitignore respected) into a commit
// built with a temporary index, so the real index, HEAD and branches are untouched. That commit is force-pushed to
// the scratch branch e2e/wip, which triggers .github/workflows/e2e.yml. Failed runs' Playwright traces are
// downloaded to test-results-gh/.
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const BRANCH = 'e2e/wip';
const args = process.argv.slice(2);
const grepAt = args.indexOf('--grep');
const grep = grepAt >= 0 ? args[grepAt + 1] : '';
const watch = !args.includes('--no-watch');

const run = (cmd, argv, opts = {}) => {
  const r = spawnSync(cmd, argv, { encoding: 'utf8', ...opts });
  if (r.status !== 0 && !opts.allowFail) {
    console.error(`${cmd} ${argv.join(' ')} failed:\n${r.stderr || r.stdout}`);
    process.exit(1);
  }
  return (r.stdout || '').trim();
};
const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

// Act as the repository's owner without switching gh's active account (other sessions on this PC rely on it):
// GH_TOKEN is read by every gh call below and by `gh auth git-credential` for the push. Uses the token gh stores
// for the account named like the owner in the origin URL, when gh has it; otherwise gh's active account as before.
if (!process.env.GH_TOKEN) {
  const owner = run('git', ['remote', 'get-url', 'origin']).match(/github\.com[/:]([^/]+)\//)?.[1];
  const token = owner ? spawnSync('gh', ['auth', 'token', '--user', owner], { encoding: 'utf8' }).stdout?.trim() : '';
  if (token) process.env.GH_TOKEN = token;
  console.log(`GitHub account: ${token ? owner : 'gh active account'} (gh's active account is not changed)`);
}

// 1. Snapshot the working tree with a throwaway index.
const dir = mkdtempSync(join(tmpdir(), 'e2e-index-'));
const env = { ...process.env, GIT_INDEX_FILE: join(dir, 'index') };
let sha;
try {
  run('git', ['read-tree', 'HEAD'], { env });
  run('git', ['add', '-A'], { env });
  const tree = run('git', ['write-tree'], { env });
  const message = `Browser test run of the working tree${grep ? `\n\ne2e-grep: ${grep}` : ''}`;
  sha = run('git', ['commit-tree', tree, '-p', 'HEAD', '-m', message]);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
console.log(`Snapshot ${sha.slice(0, 8)} -> ${BRANCH}${grep ? ` (only "${grep}")` : ''}`);

// 2. Push it (through the gh login, as for every push from this repo).
run('git', ['-c', 'credential.helper=', '-c', 'credential.helper=!gh auth git-credential',
  'push', '--force', '--quiet', 'origin', `${sha}:refs/heads/${BRANCH}`]);

// 3. Find the run GitHub started for that commit.
let id, url;
// Matched by commit, not with --branch: gh's branch filter returns nothing for "e2e/wip".
for (let i = 0; i < 60 && !id; i++) {
  await sleep(5000);
  const list = JSON.parse(run('gh', ['run', 'list', '--workflow', 'e2e.yml',
    '--json', 'databaseId,headSha,url', '--limit', '10'], { allowFail: true }) || '[]');
  const hit = list.find((r) => r.headSha === sha);
  if (hit) ({ databaseId: id, url } = hit);
}
if (!id) {
  console.error('Pushed, but no run showed up within five minutes. Check the Actions tab.');
  process.exit(1);
}
console.log(`Run: ${url}`);
if (!watch) process.exit(0);

// 4. Follow it (gh polls GitHub; nothing heavy runs here).
// `gh run watch` also exits non-zero on a dropped connection, so re-check the run's real state before trusting it.
const state = () => {
  const r = spawnSync('gh', ['run', 'view', String(id), '--json', 'status,conclusion'], { encoding: 'utf8' });
  try { return JSON.parse(r.stdout); } catch { return null; }
};
let s = null;
for (let tries = 0; tries < 20; tries++) {
  spawnSync('gh', ['run', 'watch', String(id), '--exit-status', '--compact', '--interval', '30'], { stdio: 'inherit' });
  s = state();
  if (s?.status === 'completed') break;
  console.log('Lost track of the run (network?); following it again ...');
  await sleep(30000);
}
if (s?.status === 'completed' && s.conclusion === 'success') {
  console.log('All browser tests passed.');
  process.exit(0);
}
console.log('Some tests failed. Downloading the Playwright results to test-results-gh/ ...');
rmSync('test-results-gh', { recursive: true, force: true });
spawnSync('gh', ['run', 'download', String(id), '--dir', 'test-results-gh'], { stdio: 'inherit' });
spawnSync('gh', ['run', 'view', String(id), '--log-failed'], { stdio: 'inherit' });
process.exit(1);

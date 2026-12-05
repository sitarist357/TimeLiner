// Usage: tsx scripts/check-community.ts [--json out.json] [universe…]
// Re-checks every link in data/<universe>/community.json and reports the ones that went bad. Never edits data: the fix is
// a refresh (scripts/fetch/community*.ts, then scripts/build/apply-community.ts) or an entry in data/community-reject.json.
// Run monthly by .github/workflows/data-audit.yml.
//  - Discord: the invite must still answer Discord's invite API (not expired, server found).
//  - Reddit: the subreddit must be in the Arctic Shift archive, public or restricted, not NSFW or quarantined.
//  - Wikis, forums, Q&A tags, Steam hubs: the page must answer (status under 400) on the same site (a closed Fandom
//    wiki redirects to Fandom's "closed wiki" page).
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { CommunityFile } from '../src/domain/schema.ts';
import { USER_AGENT } from './fetch/http.ts';

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const args = process.argv.slice(2);
const jsonOut = args.includes('--json') ? args[args.indexOf('--json') + 1] : null;
const only = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--json');
const universes = JSON.parse(readFileSync('data/universes.json', 'utf8')) as { id: string; data_dir: string }[];

async function get(url: string, json = true): Promise<{ status: number; body: unknown; finalUrl: string }> {
  for (let k = 0; k < 4; k++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': USER_AGENT, Accept: json ? 'application/json' : 'text/html' }, redirect: 'follow' });
      if (r.status === 429 || r.status >= 500) { await sleep(Number(r.headers.get('retry-after') ?? 0) * 1000 || 5000 * (k + 1)); continue; }
      let body: unknown = null; if (json) { try { body = await r.json(); } catch { /* not JSON */ } } else await r.body?.cancel();
      return { status: r.status, body, finalUrl: r.url };
    } catch { await sleep(5000 * (k + 1)); }
  }
  return { status: 0, body: null, finalUrl: url };
}

interface Problem { universe: string; kind: string; label: string; url: string; problem: string }
const problems: Problem[] = [];
let checked = 0, unreachable = 0;
for (const u of universes) {
  if (only.length && !only.includes(u.id)) continue;
  const f = `data/${u.data_dir}/community.json`;
  if (!existsSync(f)) continue;
  for (const l of CommunityFile.parse(JSON.parse(readFileSync(f, 'utf8')))) {
    checked++;
    const bad = (problem: string) => problems.push({ universe: u.id, kind: l.kind, label: l.label, url: l.url, problem });
    if (l.kind === 'discord') {
      await sleep(1500);
      const code = l.url.split('/').pop()!;
      const { status, body } = await get(`https://discord.com/api/v10/invites/${encodeURIComponent(code)}?with_counts=true`);
      const b = body as { guild?: unknown; expires_at?: string | null } | null;
      if (status === 0) unreachable++;
      else if (status !== 200 || !b?.guild) bad(`invite no longer works (HTTP ${status})`);
      else if (b.expires_at) bad('invite now expires');
    } else if (l.kind === 'reddit') {
      await sleep(1500);
      const name = l.url.match(/\/r\/([^/]+)/)![1]!;
      const { status, body } = await get(`https://arctic-shift.photon-reddit.com/api/subreddits/search?subreddit=${name}`);
      const x = (body as { data?: { display_name: string; subreddit_type: string; over18: boolean; quarantine: boolean }[] } | null)?.data?.find((d) => d.display_name.toLowerCase() === name.toLowerCase());
      if (status !== 200 || !Array.isArray((body as { data?: unknown })?.data)) unreachable++;
      else if (!x) bad('not in the Reddit archive');
      else if (!['public', 'restricted'].includes(x.subreddit_type)) bad(`now ${x.subreddit_type}`);
      else if (x.over18 || x.quarantine) bad(x.quarantine ? 'quarantined' : 'now marked NSFW');
    } else {
      // Fandom and Stack Exchange answer bots' page requests with 403, so their APIs are asked instead.
      await sleep(700);
      const url = new URL(l.url), host = url.hostname.replace(/^www\./, '');
      const steam = l.url.match(/steamcommunity\.com\/app\/(\d+)/);
      const tag = host.endsWith('stackexchange.com') || host === 'stackoverflow.com' ? l.url.match(/\/tags\/([^/?#]+)/) : null;
      if (/\.(fandom\.com|wiki\.gg|miraheze\.org)$/.test(host)) {
        const api = `${url.origin}${host.endsWith('miraheze.org') ? '/w' : ''}/api.php?action=query&meta=siteinfo&format=json`;
        const { status, body, finalUrl } = await get(api);
        if (status === 0) unreachable++;
        else if (status !== 200 || !(body as { query?: unknown } | null)?.query) bad(`wiki API answers HTTP ${status}`);
        else if (new URL(finalUrl).hostname !== url.hostname) bad(`wiki moved or closed (now ${new URL(finalUrl).hostname})`);
      } else if (steam) {
        const { status, body } = await get(`https://store.steampowered.com/api/appdetails?appids=${steam[1]}&filters=basic`);
        if (status !== 200) unreachable++;
        else if (!(body as Record<string, { success?: boolean }> | null)?.[steam[1]!]?.success) bad('game no longer on Steam');
      } else if (tag) {
        const site = host.replace(/\.stackexchange\.com$/, '').replace(/\.com$/, '');
        const { status, body } = await get(`https://api.stackexchange.com/2.3/tags/${tag[1]}/info?site=${site}`);
        if (status !== 200) unreachable++;
        else if (!((body as { items?: unknown[] } | null)?.items ?? []).length) bad('tag no longer exists');
      } else {
        const { status, finalUrl } = await get(l.url, false);
        if (status === 0 || status === 403 || status === 429) unreachable++; // 403: the site refuses bots, not a dead page
        else if (status >= 400) bad(`page answers HTTP ${status}`);
        else if (new URL(finalUrl).hostname.replace(/^www\./, '') !== host) bad(`redirects to ${finalUrl}`);
      }
    }
  }
}
console.log(`community links: ${checked} checked, ${problems.length} problems, ${unreachable} could not be checked`);
for (const p of problems) console.log(`  [${p.kind}] ${p.universe}: ${p.label} (${p.url}): ${p.problem}`);
if (jsonOut) writeFileSync(jsonOut, JSON.stringify({ checked, unreachable, problems }, null, 1) + '\n');

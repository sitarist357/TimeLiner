// Usage: tsx scripts/fetch/community-research.ts
// Checks the web-research candidates in data/sources/community/research-*.json (main subreddits, Discord servers and
// forums per universe, each with the page it was seen on) and writes data/sources/community/research-checked.json:
//  - Discord: every invite is looked up live through Discord's public invite API; dead or expired ones are dropped.
//    A server counts as official when Discord has verified it, or when the evidence is an official franchise page.
//  - Subreddits: valid Reddit names with an evidence URL. Reddit refuses automated checks (see community.ts), so
//    these rest on the evidence page.
//  - Forums: kept only when the site answers (HTTP status below 400).
// scripts/build/apply-community.ts merges this with the Wikidata results.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { USER_AGENT, politePause } from './http.ts';

/* eslint-disable @typescript-eslint/no-explicit-any */
const dir = 'data/sources/community';
const today = new Date().toISOString().slice(0, 10);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
export interface CheckedInvite { code: string; evidence: string; note: string; claimed_official: boolean; ok: boolean; name: string | null; members: number | null; verified: boolean; checked: string }
export interface Checked { subreddits: { name: string; about: string; evidence: string }[]; invites: CheckedInvite[]; forums: { label: string; url: string; evidence: string; checked: string }[] }

const SUB = /^[A-Za-z0-9][A-Za-z0-9_]{1,20}$/;
const isUrl = (s: unknown): s is string => typeof s === 'string' && /^https?:\/\/\S+$/.test(s);
const LISTING = /disboard\.org|top\.gg|discords\.com|discordservers\.com|discord\.me\b/i;
const codeOf = (s: string) => s.trim().replace(/^https?:\/\//, '').replace(/^(www\.)?(discord\.gg|discord(app)?\.com\/invite)\//, '').replace(/[/?#].*$/, '');

const seen = new Map<string, Omit<CheckedInvite, 'evidence' | 'note' | 'claimed_official'>>();
async function check(code: string) {
  if (seen.has(code)) return seen.get(code)!;
  let res: Response | null = null;
  for (let k = 0; k < 4; k++) {
    await politePause(1200);
    res = await fetch(`https://discord.com/api/v10/invites/${encodeURIComponent(code)}?with_counts=true`, { headers: { 'User-Agent': USER_AGENT } });
    if (res.status !== 429) break;
    await sleep((Number(res.headers.get('retry-after') ?? 5) + 1) * 1000);
  }
  const body: any = res && res.ok ? await res.json() : null;
  const ok = !!body?.guild && !body.expires_at;
  const v = { code, ok, name: ok ? body.guild.name : null, members: ok ? body.approximate_member_count ?? null : null, verified: ok && (body.guild.features ?? []).includes('VERIFIED'), checked: today };
  seen.set(code, v);
  return v;
}
async function alive(url: string) {
  try { const r = await fetch(url, { method: 'GET', redirect: 'follow', headers: { 'User-Agent': USER_AGENT } }); return r.status < 400; } catch { return false; }
}

const out: Record<string, Checked> = {};
const files = readdirSync(dir).filter((f) => /^research-\d+\.json$/.test(f)).sort();
let invites = 0, live = 0, subs = 0;
for (const f of files) {
  const j = JSON.parse(readFileSync(`${dir}/${f}`, 'utf8'));
  for (const [u, e] of Object.entries<any>(j)) {
    if (u.startsWith('_') || !e || typeof e !== 'object') continue;
    const c: Checked = { subreddits: [], invites: [], forums: [] };
    for (const s of e.subreddits ?? []) {
      const name = String(s.name ?? '').replace(/^\/?r\//, '');
      if (!SUB.test(name) || !isUrl(s.evidence) || c.subreddits.some((x) => x.name.toLowerCase() === name.toLowerCase())) continue;
      c.subreddits.push({ name, about: String(s.about ?? ''), evidence: s.evidence }); subs++;
    }
    for (const d of e.discord ?? []) {
      const code = codeOf(String(d.invite ?? ''));
      if (!/^[A-Za-z0-9-]{2,32}$/.test(code) || !isUrl(d.evidence) || LISTING.test(d.evidence)) continue;
      invites++;
      const v = await check(code);
      if (v.ok) live++;
      c.invites.push({ ...v, evidence: d.evidence, note: String(d.note ?? ''), claimed_official: d.official === true });
    }
    for (const fo of e.forums ?? []) {
      if (!isUrl(fo.url) || !isUrl(fo.evidence) || !fo.label) continue;
      if (await alive(fo.url)) c.forums.push({ label: String(fo.label), url: fo.url, evidence: fo.evidence, checked: today });
    }
    out[u] = c;
  }
}
const prev = existsSync(`${dir}/research-checked.json`) ? JSON.parse(readFileSync(`${dir}/research-checked.json`, 'utf8')).universes : {};
writeFileSync(`${dir}/research-checked.json`, JSON.stringify({ checked_at: today, universes: { ...prev, ...out } }, null, 1) + '\n');
console.log(`${Object.keys(out).length} universes: ${subs} subreddits, ${live}/${invites} live Discord invites`);

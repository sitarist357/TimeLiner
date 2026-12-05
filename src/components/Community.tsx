// Community: where fans of the open universe talk (Discord servers, subreddits, fan wikis), from
// data/<universe>/community.json. The button only exists for universes that have links.
import { useEffect, useState } from 'react';
import { useApp } from '@/app/context';
import { hasCommunity, loadCommunity, universes } from '@/state/data';
import type { CommunityLink } from '@/domain/schema';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tip } from '@/components/Tip';
import { BadgeCheck, ExternalLink, UsersRound } from 'lucide-react';

const KINDS: { kind: CommunityLink['kind']; heading: string }[] = [
  { kind: 'discord', heading: 'Discord servers' },
  { kind: 'reddit', heading: 'Reddit' },
  { kind: 'wiki', heading: 'Fan wikis' },
  { kind: 'forum', heading: 'Forums and Q&A' },
];
const fmt = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 });
const fmtDate = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });

export function CommunityButton() {
  const { state } = useApp();
  const [open, setOpen] = useState(false);
  const [links, setLinks] = useState<CommunityLink[] | null>(null);
  const u = state.u;
  useEffect(() => { setLinks(null); setOpen(false); }, [u]);
  useEffect(() => { if (open && links === null) void loadCommunity(u).then(setLinks); }, [open, links, u]);
  if (u === 'all' || !hasCommunity(u)) return null;
  const name = universes.find((x) => x.id === u)?.name ?? '';
  return (
    <>
      <Tip content={`Fan communities for ${name}: Discord servers, subreddits and fan wikis`}>
        {/* icon only on narrower screens (like Feedback), so the crowded header row keeps its layout */}
        <Button type="button" variant="outline" onClick={() => setOpen(true)} data-testid="community-button">
          <UsersRound aria-hidden className="size-4" /><span className="max-xl:sr-only">Community</span>
        </Button>
      </Tip>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{name} communities</DialogTitle>
            <DialogDescription>
              Places where fans talk about {name}. They are run by their own moderators, not by TimeLiner; most are fan-run.
            </DialogDescription>
          </DialogHeader>
          {links === null ? <p className="text-sm text-muted-foreground">Loading…</p> : (
            <div className="flex flex-col gap-4">
              {KINDS.map(({ kind, heading }) => {
                const xs = links.filter((l) => l.kind === kind);
                if (!xs.length) return null;
                return (
                  <section key={kind} aria-label={heading}>
                    <h3 className="mb-1.5 text-sm font-semibold">{heading}</h3>
                    <ul className="flex flex-col gap-2">
                      {xs.map((l) => <LinkRow key={l.url} link={l} />)}
                    </ul>
                  </section>
                );
              })}
              <p className="text-xs text-muted-foreground">
                Links come from Wikidata, the fan wikis' own pages and web research. Discord invites, wikis, Q&amp;A tags and Steam
                hubs were checked on the date shown. Reddit blocks automated checks, so subreddit sizes come from the Arctic Shift
                Reddit archive, as last seen on the date shown. Each entry links its source.
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

function LinkRow({ link: l }: { link: CommunityLink }) {
  const facts = [
    l.about && `About ${l.about}`,
    l.members !== null && `${fmt.format(l.members)} members`,
    l.articles !== null && `${fmt.format(l.articles)} articles`,
    l.questions !== null && `${fmt.format(l.questions)} questions`,
    l.run_by,
  ].filter(Boolean).join(' · ');
  return (
    <li className="rounded-md border border-border p-2.5">
      <div className="flex flex-wrap items-center gap-2">
        <a href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium underline-offset-4 hover:underline">
          {l.label}<ExternalLink aria-hidden className="size-3.5" /><span className="sr-only">(opens in new tab)</span>
        </a>
        {l.official === true && <Badge variant="secondary" className="gap-1"><BadgeCheck aria-hidden className="size-3" />Official</Badge>}
      </div>
      {facts && <p className="mt-0.5 text-xs text-muted-foreground">{facts}</p>}
      <p className="mt-0.5 text-xs text-muted-foreground">
        Checked {fmtDate(l.checked)} · <a href={l.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">source<span className="sr-only"> (opens in new tab)</span></a>
      </p>
    </li>
  );
}

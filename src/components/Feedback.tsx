// Feedback dialog (R-83): pick a kind, fill a few fields, then send it (form service, no account needed) or
// continue on GitHub (a pre-filled public issue). Opened from the header button, the footer, and the details panel.
import { useEffect, useId, useMemo, useState } from 'react';
import { MessageSquarePlus, ExternalLink, Check } from 'lucide-react';
import { useApp } from '@/app/context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import {
  FORM_ID, KINDS, formEndpoint, formPayload, githubIssueUrl, isComplete, kindDef,
  type Feedback as FeedbackData, type FeedbackContext, type FeedbackKind,
} from '@/domain/feedback';

const OPEN_EVENT = 'timeliner:feedback';
interface OpenDetail { kind?: FeedbackKind; entryKey?: string }
/** Open the feedback dialog from anywhere, optionally about one entry. */
export function openFeedback(detail: OpenDetail = {}) {
  window.dispatchEvent(new CustomEvent<OpenDetail>(OPEN_EVENT, { detail }));
}

function device(): string {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string; mobile?: boolean } };
  const platform = nav.userAgentData?.platform || (/Android/.test(navigator.userAgent) ? 'Android' : /iPhone|iPad/.test(navigator.userAgent) ? 'iOS' : /Mac/.test(navigator.userAgent) ? 'macOS' : /Windows/.test(navigator.userAgent) ? 'Windows' : /Linux/.test(navigator.userAgent) ? 'Linux' : '');
  const touch = window.matchMedia('(pointer: coarse)').matches ? 'touch' : '';
  return [`${window.innerWidth}×${window.innerHeight}`, platform, touch].filter(Boolean).join(', ');
}

type Status = { s: 'idle' } | { s: 'sending' } | { s: 'sent' } | { s: 'error'; msg: string };

export function FeedbackDialog() {
  const { rows, state, ds } = useApp();
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<FeedbackKind>('feature');
  const [entryKey, setEntryKey] = useState<string | undefined>();
  const [title, setTitle] = useState('');
  const [fields, setFields] = useState<Record<string, string>>({});
  const [contact, setContact] = useState('');
  const [withContext, setWithContext] = useState(true);
  const [honey, setHoney] = useState('');
  const [status, setStatus] = useState<Status>({ s: 'idle' });
  const uid = useId();

  useEffect(() => {
    const onOpen = (e: Event) => {
      const d = (e as CustomEvent<OpenDetail>).detail ?? {};
      setKind(d.kind ?? 'feature');
      setEntryKey(d.entryKey);
      setTitle(''); setFields({}); setStatus({ s: 'idle' });
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  const ctx = useMemo<FeedbackContext>(() => {
    if (!open) return { page: '' };
    const row = rows.find((r) => r.key === (entryKey ?? state.unit));
    const uni = ds.universes.find((u) => u.id === state.u);
    const cont = ds.continuities.find((c) => c.id === state.c);
    return {
      page: window.location.href,
      universe: row?.universe.name ?? uni?.name,
      continuity: row?.continuity.name ?? cont?.name,
      entry: row?.name, entryId: row?.key,
      device: device(),
    };
  }, [open, rows, entryKey, state.unit, state.u, state.c, ds]);

  const def = kindDef(kind);
  const data: FeedbackData = { kind, title, fields, contact, context: withContext ? ctx : { page: ctx.page } };
  const complete = isComplete(data);
  const ghUrl = githubIssueUrl(data);

  const send = async () => {
    if (!FORM_ID || !complete) return;
    if (honey) { setStatus({ s: 'sent' }); return; } // a bot filled the hidden field
    setStatus({ s: 'sending' });
    try {
      const res = await fetch(formEndpoint(FORM_ID), { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(formPayload(data)) });
      if (!res.ok) throw new Error(`The form service answered ${res.status}.`);
      setStatus({ s: 'sent' });
    } catch (e) {
      setStatus({ s: 'error', msg: (e as Error).message || 'Could not reach the form service.' });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[90dvh] gap-0 overflow-y-auto p-0 sm:top-[10vh] sm:left-[10vw] sm:h-[80vh] sm:max-h-none sm:w-[80vw] sm:max-w-none sm:translate-x-0 sm:translate-y-0 sm:content-start" data-testid="feedback-dialog">
        <DialogHeader className="border-b border-border px-5 py-4">
          <DialogTitle className="font-heading text-lg">Feedback and suggestions</DialogTitle>
          <DialogDescription className="text-sm">Ideas, missing franchises, wrong dates, bugs: all welcome.</DialogDescription>
        </DialogHeader>
        {status.s === 'sent' ? (
          <div className="space-y-3 px-5 py-8 text-center text-sm" role="status">
            <Check className="mx-auto size-8" style={{ color: 'var(--u-primary)' }} aria-hidden />
            <p className="font-medium">Thanks, it’s on its way.</p>
            <p className="text-muted-foreground">Suggestions are read and worked through in batches.</p>
            <Button variant="outline" onClick={() => setOpen(false)}>Close</Button>
          </div>
        ) : (
          <form className="grid gap-x-8 gap-y-4 px-5 py-4 text-sm lg:grid-cols-[minmax(16rem,1fr)_2fr]" onSubmit={(e) => { e.preventDefault(); void send(); }}>
            <fieldset>
              <legend className="mb-2 font-medium">What is it about?</legend>
              <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-1" role="radiogroup" aria-label="Kind of feedback">
                {KINDS.map((k) => (
                  <button key={k.id} type="button" role="radio" aria-checked={kind === k.id} onClick={() => setKind(k.id)}
                    className={cn('border px-3 py-2 text-left transition-colors', kind === k.id ? 'border-[var(--u-primary)] bg-accent' : 'border-border hover:bg-accent/50')}>
                    <span className="block font-medium">{k.label}</span>
                    <span className="block text-xs text-muted-foreground">{k.blurb}</span>
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="min-w-0 space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor={`${uid}-title`}>{kind === 'universe' ? 'Franchise or universe' : 'Short summary'}</Label>
              <Input id={`${uid}-title`} value={title} onChange={(e) => setTitle(e.target.value)} placeholder={def.titleHint} maxLength={140} />
            </div>
            {def.fields.map((f) => (
              <div key={`${kind}-${f.id}`} className="space-y-1.5">
                <Label htmlFor={`${uid}-${f.id}`}>{f.label}{f.required && <span aria-hidden className="text-muted-foreground"> *</span>}</Label>
                {f.hint && <p id={`${uid}-${f.id}-hint`} className="text-xs text-muted-foreground">{f.hint}</p>}
                {f.long
                  ? <Textarea id={`${uid}-${f.id}`} rows={4} required={f.required} aria-describedby={f.hint ? `${uid}-${f.id}-hint` : undefined} value={fields[f.id] ?? ''} onChange={(e) => setFields({ ...fields, [f.id]: e.target.value })} maxLength={4000} />
                  : <Input id={`${uid}-${f.id}`} required={f.required} aria-describedby={f.hint ? `${uid}-${f.id}-hint` : undefined} value={fields[f.id] ?? ''} onChange={(e) => setFields({ ...fields, [f.id]: e.target.value })} maxLength={500} />}
              </div>
            ))}
            {FORM_ID && (
              <div className="space-y-1.5">
                <Label htmlFor={`${uid}-contact`}>Email (optional)</Label>
                <p id={`${uid}-contact-hint`} className="text-xs text-muted-foreground">Only if you’d like a reply. Never shown publicly, and not added to GitHub.</p>
                <Input id={`${uid}-contact`} type="email" autoComplete="email" aria-describedby={`${uid}-contact-hint`} value={contact} onChange={(e) => setContact(e.target.value)} />
              </div>
            )}
            {/* Honeypot for spam bots: hidden from people and assistive tech. */}
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" value={honey} onChange={(e) => setHoney(e.target.value)} />
            <div className="flex items-start gap-2 border border-border bg-muted/40 p-3">
              <Checkbox id={`${uid}-ctx`} checked={withContext} onCheckedChange={(v) => setWithContext(v === true)} className="mt-0.5" />
              <div className="space-y-0.5">
                <Label htmlFor={`${uid}-ctx`} className="font-normal">Include where I am</Label>
                <p className="text-xs text-muted-foreground">
                  {[ctx.entry && `the entry “${ctx.entry}”`, ctx.universe && `${ctx.universe}${ctx.continuity ? ` (${ctx.continuity})` : ''}`, 'this page’s link', 'screen size and system'].filter(Boolean).join(', ')}. Helps find the problem; nothing personal.
                </p>
              </div>
            </div>
            </div>
            {status.s === 'error' && <p role="alert" className="text-sm text-destructive lg:col-span-2">{status.msg} You can still post it on GitHub.</p>}
            <DialogFooter className="lg:col-span-2 flex-col gap-2 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted-foreground">{FORM_ID ? 'Send needs no account. GitHub posts it publicly, so others can follow and upvote it.' : 'Posted publicly on GitHub (free account needed), so others can follow and upvote it.'}</p>
              <div className="flex shrink-0 flex-wrap gap-2">
                <Button asChild variant={FORM_ID ? 'outline' : 'default'} aria-disabled={!complete} className={cn(!complete && 'pointer-events-none opacity-50')}>
                  <a href={complete ? ghUrl : undefined} target="_blank" rel="noreferrer noopener" data-testid="feedback-github" onClick={() => complete && setOpen(false)}>
                    {FORM_ID ? 'Post on GitHub' : 'Continue on GitHub'}<ExternalLink aria-hidden className="size-3.5" /><span className="sr-only">(opens in new tab)</span>
                  </a>
                </Button>
                {FORM_ID && <Button type="submit" disabled={!complete || status.s === 'sending'} data-testid="feedback-send">{status.s === 'sending' ? 'Sending…' : 'Send'}</Button>}
              </div>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

/** Header button. Icon only on phones. */
export function FeedbackButton() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline" onClick={() => openFeedback()} aria-label="Feedback and suggestions" data-testid="feedback-button">
          <MessageSquarePlus aria-hidden className="size-4" /><span className="max-lg:sr-only">Feedback</span>
        </Button>
      </TooltipTrigger>
      <TooltipContent>Suggest a feature or franchise, or report a problem</TooltipContent>
    </Tooltip>
  );
}

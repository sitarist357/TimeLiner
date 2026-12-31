import { useCallback, useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import {
  CATEGORIES, autoBackupStatus, autoBackupSupported, backupJson, chooseBackupFile, clearEverything, clearKeys, clearOfflineCopy,
  isKept, keepData, offlineFiles, reconnectBackup, restoreBackup, restoredAtStart, snapshot, stopAutoBackup, type AutoBackup,
} from '@/state/storage';

interface Line { id: string; label: string; what: string | null; keys: string[] }

function lines(): Line[] {
  const data = snapshot();
  return CATEGORIES.map((c) => ({ id: c.id, label: c.label, keys: c.keys, what: c.describe(c.keys.map((k) => data[k] ?? null)) }));
}

const fmt = (iso?: string) => (iso ? new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }) : '');

/** Footer link + dialog: what is stored on this device, how to keep it safe, and clearing it (each with a confirm step). */
export function YourDataButton() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (restoredAtStart) toast.success("Your progress was put back from this browser's backup copy.");
  }, []);
  return (
    <>
      <button type="button" className="underline" onClick={() => setOpen(true)}>Your data on this device</button>
      {open && <YourData open={open} onOpenChange={setOpen} />}
    </>
  );
}

function YourData({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const [rows, setRows] = useState<Line[]>(lines);
  const [offline, setOffline] = useState<number | null>(null);
  const [kept, setKept] = useState<boolean | null>(null);
  const [auto, setAuto] = useState<AutoBackup>({ state: 'off' });
  const [confirm, setConfirm] = useState<string | null>(null); // category id, 'offline' or 'all'
  const file = useRef<HTMLInputElement>(null);

  const refresh = useCallback(() => {
    setRows(lines());
    void offlineFiles().then(setOffline);
    void isKept().then(setKept);
    void autoBackupStatus().then(setAuto);
  }, []);
  useEffect(refresh, [refresh]);

  const stored = rows.filter((r) => r.what);
  const done = (msg: string) => { toast.success(msg); setTimeout(() => location.reload(), 600); };

  const download = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([backupJson()], { type: 'application/json' }));
    a.download = `timeliner-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  const restore = async (f: File) => {
    const r = await restoreBackup(await f.text());
    if (typeof r === 'string') toast.error(r);
    else done(`Restored ${r} ${r === 1 ? 'item' : 'items'} from the backup.`);
  };

  const confirmRow = (id: string, text: string, run: () => Promise<void>) => (
    confirm === id ? (
      <div className="mt-1 flex flex-wrap items-center gap-2 border border-destructive p-2 text-sm" role="alert">
        <span>{text} This can&apos;t be undone unless you have a backup file.</span>
        <span className="ml-auto flex gap-1">
          <Button size="sm" variant="destructive" onClick={async () => { await run(); setConfirm(null); }}>Yes, clear</Button>
          <Button size="sm" variant="outline" onClick={() => setConfirm(null)}>Cancel</Button>
        </span>
      </div>
    ) : null
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Your data on this device</DialogTitle>
          <DialogDescription>
            TimeLiner has no accounts. Everything below is stored only in this browser on this device and is never sent anywhere.
          </DialogDescription>
        </DialogHeader>

        <section aria-labelledby="yd-what" className="space-y-1">
          <h3 id="yd-what" className="font-semibold">What is stored</h3>
          {!stored.length && <p className="text-sm text-muted-foreground">Nothing yet.</p>}
          <ul className="divide-y divide-border text-sm">
            {stored.map((r) => (
              <li key={r.id} className="py-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-medium">{r.label}</span>
                  <span className="text-muted-foreground">{r.what}</span>
                  <Button size="sm" variant="outline" className="ml-auto" aria-label={`Clear ${r.label.toLowerCase()}`} onClick={() => setConfirm(r.id)}>Clear</Button>
                </div>
                {confirmRow(r.id, `Clear ${r.label.toLowerCase()} (${r.what?.toLowerCase()})?`, async () => { await clearKeys(r.keys); done(`${r.label} cleared.`); })}
              </li>
            ))}
            {!!offline && (
              <li className="py-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-medium">Offline copy</span>
                  <span className="text-muted-foreground">{offline} files saved so pages you opened work without internet</span>
                  <Button size="sm" variant="outline" className="ml-auto" aria-label="Clear offline copy" onClick={() => setConfirm('offline')}>Clear</Button>
                </div>
                {confirm === 'offline' && (
                  <div className="mt-1 flex flex-wrap items-center gap-2 border border-border p-2 text-sm" role="alert">
                    <span>Remove the offline copy? Your progress is not affected; pages are saved again as you open them.</span>
                    <span className="ml-auto flex gap-1">
                      <Button size="sm" variant="destructive" onClick={async () => { await clearOfflineCopy(); setConfirm(null); refresh(); toast.success('Offline copy removed.'); }}>Yes, remove</Button>
                      <Button size="sm" variant="outline" onClick={() => setConfirm(null)}>Cancel</Button>
                    </span>
                  </div>
                )}
              </li>
            )}
          </ul>
          {(stored.length > 0 || !!offline) && (
            <div className="pt-1">
              <Button size="sm" variant="destructive" onClick={() => setConfirm('all')}>Clear everything</Button>
              {confirmRow('all', `Clear everything: ${[...stored.map((r) => r.label.toLowerCase()), offline ? 'the offline copy' : ''].filter(Boolean).join(', ')}, and the automatic backup link?`,
                async () => { await clearEverything(); done('Everything cleared from this device.'); })}
            </div>
          )}
        </section>

        <section aria-labelledby="yd-safe" className="space-y-2 border-t border-border pt-3 text-sm">
          <h3 id="yd-safe" className="font-semibold">Keeping it safe</h3>
          <p className="text-muted-foreground">
            A second copy is kept in this browser&apos;s database and put back if the first is emptied. Clearing this site&apos;s
            &ldquo;cookies and site data&rdquo; in the browser removes both; only a backup file on your disk survives that.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="outline" onClick={download}>Download backup file</Button>
            <Button size="sm" variant="outline" onClick={() => file.current?.click()}>Restore from backup file…</Button>
            <input ref={file} type="file" accept="application/json,.json" className="hidden" aria-label="Backup file to restore"
              onChange={(e) => { const f = e.target.files?.[0]; if (f) void restore(f); e.target.value = ''; }} />
          </div>
          {autoBackupSupported() ? (
            <div className="space-y-1">
              {auto.state === 'off' && (
                <p><Button size="sm" variant="outline" onClick={async () => { if (await chooseBackupFile()) { refresh(); toast.success('Automatic backup on.'); } }}>Turn on automatic backup…</Button>{' '}
                  <span className="text-muted-foreground">Pick a file once; it is rewritten after every change.</span></p>
              )}
              {auto.state === 'on' && (
                <p>Automatic backup to <strong>{auto.name}</strong>{auto.last && <>, last saved {fmt(auto.last)}</>}.{' '}
                  <Button size="sm" variant="ghost" onClick={async () => { await stopAutoBackup(); refresh(); }}>Turn off</Button></p>
              )}
              {auto.state === 'needs-permission' && (
                <p>The browser needs your OK again before writing to <strong>{auto.name}</strong>.{' '}
                  <Button size="sm" variant="outline" onClick={async () => { if (await reconnectBackup()) { refresh(); toast.success('Backup saved.'); } }}>Allow and save now</Button>{' '}
                  <Button size="sm" variant="ghost" onClick={async () => { await stopAutoBackup(); refresh(); }}>Turn off</Button></p>
              )}
            </div>
          ) : (
            <p className="text-muted-foreground">Automatic backup to a file needs Chrome or Edge; download a backup file now and then instead.</p>
          )}
          {kept !== null && (
            <p>
              {kept ? 'The browser has agreed not to remove this data when the disk is low.' : 'The browser may remove this data if the disk runs low.'}{' '}
              {!kept && <Button size="sm" variant="ghost" onClick={async () => { const ok = await keepData(); setKept(ok); toast[ok ? 'success' : 'info'](ok ? 'The browser will keep your data.' : 'The browser declined. Installing the app or using the site more often usually changes that.'); }}>Ask the browser to keep it</Button>}
            </p>
          )}
        </section>
      </DialogContent>
    </Dialog>
  );
}

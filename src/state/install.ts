// "Install app": the browser's install prompt is captured when offered and replayed from our button.
import { useEffect, useState } from 'react';

interface InstallPrompt extends Event { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> }
let deferred: InstallPrompt | null = null;
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());

export function listenForInstall() {
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e as InstallPrompt; emit(); });
  window.addEventListener('appinstalled', () => { deferred = null; emit(); });
}

/** Whether the browser offers installing, and a function that shows its prompt. */
export function useInstall() {
  const [, tick] = useState(0);
  useEffect(() => { const f = () => tick((n) => n + 1); subs.add(f); return () => { subs.delete(f); }; }, []);
  const installed = typeof window !== 'undefined' && window.matchMedia?.('(display-mode: standalone)').matches;
  return {
    available: Boolean(deferred) && !installed,
    installed,
    install: async () => { if (!deferred) return; await deferred.prompt(); await deferred.userChoice; deferred = null; emit(); },
  };
}

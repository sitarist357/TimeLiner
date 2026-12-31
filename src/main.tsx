import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { App } from './app/App';
import { applyDisplay, loadDisplay } from './state/display';
import { listenForInstall } from './state/install';

applyDisplay(loadDisplay());
performance.setResourceTimingBufferSize?.(5000); // the offline copy lists every data file loaded (default buffer: 250)
listenForInstall();

// Offline support (built site only; the dev server never registers it).
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => { /* offline support is optional */ });
    // Hand the files this page loaded to the worker for its offline copy (it fetches them slowly in the background).
    const sent = new Set<string>();
    const share = () => {
      const urls = performance.getEntriesByType('resource').map((r) => r.name).filter((u) => u.startsWith(location.origin) && !sent.has(u));
      if (!urls.length) return;
      navigator.serviceWorker.ready.then((reg) => { reg.active?.postMessage({ type: 'cache-urls', urls }); urls.forEach((u) => sent.add(u)); });
    };
    setTimeout(share, 15_000);
    setInterval(share, 120_000);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') share(); });
  });
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);

// Display settings (per browser): high contrast and text size. Applied to <html> so every rem-based size scales.
import { useCallback, useState } from 'react';

export const DISPLAY_KEY = 'timeliner.display.v1';
export interface Display { contrast: 'normal' | 'high'; text: 100 | 112 | 125 }
const DEFAULTS: Display = { contrast: 'normal', text: 100 };

export function loadDisplay(): Display {
  try {
    const j = JSON.parse(localStorage.getItem(DISPLAY_KEY) ?? '{}');
    return { contrast: j.contrast === 'high' ? 'high' : 'normal', text: [112, 125].includes(j.text) ? j.text : 100 };
  } catch { return DEFAULTS; }
}

export function applyDisplay(d: Display) {
  const html = document.documentElement;
  html.classList.toggle('hc', d.contrast === 'high');
  html.style.fontSize = d.text === 100 ? '' : `${d.text}%`;
}

export function useDisplay() {
  const [d, setD] = useState<Display>(loadDisplay);
  const set = useCallback((patch: Partial<Display>) => setD((cur) => {
    const next = { ...cur, ...patch };
    try { localStorage.setItem(DISPLAY_KEY, JSON.stringify(next)); } catch { /* storage unavailable */ }
    applyDisplay(next);
    return next;
  }), []);
  return [d, set] as const;
}

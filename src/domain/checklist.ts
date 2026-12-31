// Printable checklist of the current order, as a standalone HTML page (opened in a new tab and printed). Pure.
import type { Row } from './model.ts';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function checklistHtml(rows: Row[], heading: string, sub: string, done: Set<string>): string {
  const items = rows.map((r, i) => `<li><span class="box">${done.has(r.key) ? '☑' : '☐'}</span><span class="n">${i + 1}.</span> <span class="t">${esc(r.name)}</span>`
    + `<span class="m">${esc([r.unit.in_universe.label, r.unit.release.year ? `released ${r.unit.release.year}` : r.unit.status].filter(Boolean).join(' · '))}</span></li>`).join('\n');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(heading)} checklist</title><style>
body{font:12pt/1.35 system-ui,sans-serif;margin:2cm;color:#000}h1{font-size:18pt;margin:0}p{margin:.2em 0 1em;color:#444}
ol{list-style:none;padding:0;columns:2;column-gap:1.2cm}li{break-inside:avoid;margin:.15em 0;display:flex;flex-wrap:wrap;gap:.3em}
.box{font-size:13pt;line-height:1}.n{color:#666;min-width:2.2em;text-align:right}.m{flex-basis:100%;padding-left:3.6em;color:#555;font-size:9pt}
@media print{body{margin:0}}</style></head><body><h1>${esc(heading)}</h1><p>${esc(sub)} · ${rows.length} entries · ☑ = done (TimeLiner)</p><ol>
${items}
</ol><script>window.onload=()=>window.print()</script></body></html>`;
}

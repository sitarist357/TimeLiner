// iCalendar (.ics) export of upcoming releases. Only entries with an exact release day are included: a month or a
// year is not a calendar date, and we never invent one. Pure.
import type { Row } from './model.ts';

const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
/** RFC 5545 line folding: lines longer than 75 characters continue on the next line after one space. */
const fold = (line: string) => (line.length <= 75 ? line : line.match(/.{1,74}/g)!.join('\r\n '));
const day = (iso: string) => iso.replace(/-/g, '');
const nextDay = (iso: string) => { const d = new Date(`${iso}T00:00:00Z`); d.setUTCDate(d.getUTCDate() + 1); return d.toISOString().slice(0, 10); };

export const hasExactDay = (r: Row): boolean => /^\d{4}-\d{2}-\d{2}$/.test(r.unit.release.date ?? '');

export function upcomingIcs(rows: Row[], stamp: string, siteUrl: string): string {
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//TimeLiner//Upcoming releases//EN', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:TimeLiner upcoming releases'];
  for (const r of rows.filter(hasExactDay)) {
    const d = r.unit.release.date!;
    lines.push('BEGIN:VEVENT', `UID:${r.key}@timeliner`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${day(d)}`, `DTEND;VALUE=DATE:${day(nextDay(d))}`,
      `SUMMARY:${esc(r.name)}`, `DESCRIPTION:${esc(`${r.continuity.name}. Release date as listed on TimeLiner; dates can change.`)}`,
      `URL:${siteUrl}?u=${encodeURIComponent(r.universe.id)}&unit=${encodeURIComponent(r.key)}`, 'END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  return lines.map(fold).join('\r\n') + '\r\n';
}

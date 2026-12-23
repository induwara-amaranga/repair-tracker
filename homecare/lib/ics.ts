// Calendar file (RFC 5545) with one repeating all-day event per task.
export type CalendarTask = { title: string; note: string; date: string; everyDays: number }; // date: YYYY-MM-DD

const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
const compact = (iso: string) => iso.replace(/-/g, "");

/** Lines longer than 75 bytes continue on the next line after a space. */
function fold(line: string) {
  const out: string[] = [];
  let cur = "", bytes = 0;
  for (const ch of line) {
    const n = new TextEncoder().encode(ch).length;
    if (bytes + n > 74) { out.push(cur); cur = " "; bytes = 1; }
    cur += ch; bytes += n;
  }
  return [...out, cur].join("\r\n");
}

/** Whole months repeat by month so dates don't drift; other gaps repeat by day. */
function rule(days: number) {
  if (days % 365 === 0) return `FREQ=YEARLY;INTERVAL=${days / 365}`;
  if (days % 30 === 0) return `FREQ=MONTHLY;INTERVAL=${days / 30}`;
  return `FREQ=DAILY;INTERVAL=${days}`;
}

export function buildCalendar(tasks: CalendarTask[], now: Date) {
  const stamp = now.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Repair Tracker//Maintenance schedule//EN", "CALSCALE:GREGORIAN"];
  tasks.forEach((t, i) => lines.push(
    "BEGIN:VEVENT", `UID:${stamp}-${i}@repairtracker.southsft.com`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${compact(t.date)}`,
    `RRULE:${rule(t.everyDays)}`, `SUMMARY:${esc(t.title)}`, `DESCRIPTION:${esc(t.note)}`, "TRANSP:TRANSPARENT",
    "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${esc(t.title)}`, "TRIGGER:PT9H", "END:VALARM", "END:VEVENT"));
  return [...lines, "END:VCALENDAR", ""].map(fold).join("\r\n");
}

/** First due date. Matches how the calendar repeats; the 29th to 31st move to the 28th so no month is skipped. */
export function firstDue(startIso: string, days: number) {
  const d = new Date(`${startIso}T00:00:00Z`);
  if (days % 365 === 0 || days % 30 === 0) {
    d.setUTCDate(Math.min(d.getUTCDate(), 28));
    d.setUTCMonth(d.getUTCMonth() + (days % 365 === 0 ? (days / 365) * 12 : days / 30));
  } else d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

const DAY = 86_400_000;

/** Today's date (YYYY-MM-DD) in Sri Lanka time. */
export function todayIso() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Colombo" }).format(new Date());
}

export const lkr = (n: number | null | undefined) => `LKR ${(n ?? 0).toLocaleString("en-LK")}`;

export function formatDate(iso: string) {
  return new Date(iso.slice(0, 10) + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

/** Whole days from today to the given date (negative = in the past). */
export function daysFromToday(iso: string, today = todayIso()) {
  return Math.round((new Date(iso.slice(0, 10) + "T00:00:00").getTime() - new Date(today + "T00:00:00").getTime()) / DAY);
}

export function dueLabel(iso: string) {
  const d = daysFromToday(iso);
  if (d < 0) return `${-d} day${d === -1 ? "" : "s"} overdue`;
  if (d === 0) return "Due today";
  if (d === 1) return "Due tomorrow";
  return `Due in ${d} days`;
}

export function ageYears(iso: string) {
  return (-daysFromToday(iso) / 365.25).toFixed(1);
}

export function addDays(iso: string, days: number) {
  // UTC throughout: local midnight + toISOString() lands on the previous day east of UTC (Sri Lanka is +5:30)
  const d = new Date(iso.slice(0, 10) + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function updatedAgo(iso: string) {
  const d = -daysFromToday(iso);
  if (d <= 0) return "Updated today";
  if (d === 1) return "Updated yesterday";
  return `Updated ${d} days ago`;
}

/** Distance in km between two coordinates (haversine). */
export function distanceKm(lat1: number, lng1: number, lat2: number, lng2: number) {
  const r = (x: number) => (x * Math.PI) / 180;
  const a = Math.sin(r(lat2 - lat1) / 2) ** 2 + Math.cos(r(lat1)) * Math.cos(r(lat2)) * Math.sin(r(lng2 - lng1) / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export const waLink = (num: string, text: string) => `https://wa.me/${num.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
export const directionsLink = (lat: number, lng: number) => `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

const UNITS: Record<string, string> = { uf: "µF", vac: "VAC", v: "V", w: "W", mm: "mm", c: "°C", pct: "%" };
/** "capacitance_uf" → "Capacitance (µF)" */
export function specLabel(key: string) {
  const parts = key.split("_");
  const unit = UNITS[parts[parts.length - 1]];
  const words = (unit ? parts.slice(0, -1) : parts).join(" ");
  const label = words.charAt(0).toUpperCase() + words.slice(1);
  return unit ? `${label} (${unit})` : label;
}

export const cn =(...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

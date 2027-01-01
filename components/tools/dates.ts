/** Calendar dates as UTC-midnight timestamps, so daylight saving never shifts a day. */
export const DAY = 86_400_000;

export function parseDate(iso: string, minYear = 1000): { value: number | null; error?: string } {
  if (!iso) return { value: null };
  const value = new Date(`${iso}T00:00:00Z`).getTime();
  if (Number.isNaN(value)) return { value: null, error: "Enter a valid date" };
  const year = new Date(value).getUTCFullYear();
  if (year < minYear || year > 9999) return { value: null, error: `Enter a year from ${minYear} to 9999` };
  return { value };
}

/** Adds months and clamps to the month end: 31 Jan + 1 month = 28/29 Feb. */
export function addMonths(time: number, months: number) {
  const d = new Date(time);
  const y = d.getUTCFullYear();
  const m = d.getUTCMonth() + months;
  const lastDay = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return Date.UTC(y, m, Math.min(d.getUTCDate(), lastDay));
}

/** Requires from <= to. */
export function calendarDiff(from: number, to: number) {
  const a = new Date(from);
  const b = new Date(to);
  let months = (b.getUTCFullYear() - a.getUTCFullYear()) * 12 + b.getUTCMonth() - a.getUTCMonth();
  if (addMonths(from, months) > to) months--;
  return {
    years: Math.floor(months / 12),
    months: months % 12,
    days: Math.round((to - addMonths(from, months)) / DAY),
  };
}

export const plural = (n: number, unit: string) => `${n.toLocaleString("en-IN")} ${unit}${n === 1 ? "" : "s"}`;

export const formatDiff = (d: { years: number; months: number; days: number }) =>
  `${plural(d.years, "year")}, ${plural(d.months, "month")}, ${plural(d.days, "day")}`;

export const formatDate = (time: number) =>
  new Date(time).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

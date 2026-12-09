import { differenceInCalendarDays, isValid, parseISO } from "date-fns";

/**
 * Number of calendar days from `now` until `date` (a `yyyy-MM-dd` string),
 * counted in local time. Returns `null` when `date` is not a valid day.
 */
export function daysUntil(date: string, now: Date): number | null {
  const target = parseISO(date);
  if (!isValid(target)) return null;
  return differenceInCalendarDays(target, now);
}

/** Replaces every `{days}` in `template` with `days`. */
export function formatMessage(template: string, days: number): string {
  return template.replace(/\{days\}/g, String(days));
}

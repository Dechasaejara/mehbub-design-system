import type {
  CalendarView,
  DateConstraints,
  DateRange,
  DisabledDateMatcher,
} from "./types.js";

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function isValidDate(value: unknown): value is Date {
  return value instanceof Date && !Number.isNaN(value.getTime());
}

export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function isSameMonth(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
}

export function addDays(date: Date, amount: number): Date {
  const next = startOfDay(date);
  next.setDate(next.getDate() + amount);
  return next;
}

export function addMonths(date: Date, amount: number): Date {
  const day = date.getDate();
  const next = new Date(date.getFullYear(), date.getMonth() + amount, 1);
  const last = new Date(next.getFullYear(), next.getMonth() + 1, 0).getDate();
  next.setDate(Math.min(day, last));
  return startOfDay(next);
}

export function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function endOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
}

export function startOfWeek(date: Date, weekStartsOn: 0 | 1 = 0): Date {
  const day = startOfDay(date);
  const diff = (day.getDay() - weekStartsOn + 7) % 7;
  return addDays(day, -diff);
}

/** Six-week matrix so the calendar height stays stable. */
export function buildMonthGrid(month: Date, weekStartsOn: 0 | 1 = 0): Date[] {
  const start = startOfWeek(startOfMonth(month), weekStartsOn);
  return Array.from({ length: 42 }, (_, index) => addDays(start, index));
}

export function pad(value: number): string {
  return String(value).padStart(2, "0");
}

export function isoDate(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function formatMonthDayYear(date: Date): string {
  return `${pad(date.getMonth() + 1)}/${pad(date.getDate())}/${date.getFullYear()}`;
}

export function formatTimeLabel(date: Date): string {
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const suffix = hours >= 12 ? "PM" : "AM";
  hours %= 12;
  if (hours === 0) hours = 12;
  return `${pad(hours)}:${pad(minutes)} ${suffix}`;
}

export function formatDatePickerValue(
  date: Date | null,
  options?: { view?: CalendarView; withTime?: boolean; locale?: string },
): string {
  if (!isValidDate(date)) return "";
  const view = options?.view ?? "day";
  if (view === "year") return String(date.getFullYear());
  if (view === "month") {
    return new Intl.DateTimeFormat(options?.locale ?? "en", {
      month: "long",
      year: "numeric",
    }).format(date);
  }
  const day = formatMonthDayYear(date);
  if (options?.withTime) return `${day} ${formatTimeLabel(date)}`;
  return day;
}

export function formatDateRangeValue(range: DateRange): string {
  if (!isValidDate(range.start)) return "";
  if (!isValidDate(range.end)) return formatMonthDayYear(range.start);
  return `${formatMonthDayYear(range.start)} – ${formatMonthDayYear(range.end)}`;
}

function buildDate(
  year: number,
  month: number,
  day: number,
  hours = 0,
  minutes = 0,
): Date | null {
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) return null;
  const date = new Date(year, month - 1, day, hours, minutes, 0, 0);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  return date;
}

export function parseDatePickerValue(
  text: string,
  view: CalendarView = "day",
): Date | null {
  const value = text.trim();
  if (!value) return null;

  if (view === "year") {
    if (!/^\d{4}$/.test(value)) return null;
    const year = Number(value);
    if (year < 1000 || year > 9999) return null;
    return new Date(year, 0, 1);
  }

  if (view === "month") {
    const numeric = /^(\d{1,2})\s*\/\s*(\d{4})$/.exec(value);
    if (numeric) return buildDate(Number(numeric[2]), Number(numeric[1]), 1);
    const named = new Date(`${value} 1`);
    if (Number.isNaN(named.getTime())) return null;
    return new Date(named.getFullYear(), named.getMonth(), 1);
  }

  const match =
    /^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2})\s*(AM|PM))?$/i.exec(
      value,
    );
  if (match) {
    let hours = 0;
    let minutes = 0;
    if (match[4]) {
      hours = Number(match[4]) % 12;
      if (match[6]?.toUpperCase() === "PM") hours += 12;
      minutes = Number(match[5]);
    }
    return buildDate(
      Number(match[3]),
      Number(match[1]),
      Number(match[2]),
      hours,
      minutes,
    );
  }

  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!iso) return null;
  return buildDate(Number(iso[1]), Number(iso[2]), Number(iso[3]));
}

export function parseDateRangeValue(text: string): DateRange | null {
  const parts = text
    .trim()
    .split(/\s*[–—-]\s*/)
    .filter(Boolean);
  if (parts.length === 0) return { start: null, end: null };
  const start = parseDatePickerValue(parts[0] ?? "", "day");
  if (!start) return null;
  if (parts.length === 1) return { start, end: null };
  const end = parseDatePickerValue(parts[1] ?? "", "day");
  if (!end) return null;
  return compareDay(end, start) < 0
    ? { start: end, end: start }
    : { start, end };
}

export function compareDay(a: Date, b: Date): number {
  return startOfDay(a).getTime() - startOfDay(b).getTime();
}

export function isBetweenDays(date: Date, start: Date, end: Date): boolean {
  const time = startOfDay(date).getTime();
  const from = Math.min(startOfDay(start).getTime(), startOfDay(end).getTime());
  const to = Math.max(startOfDay(start).getTime(), startOfDay(end).getTime());
  return time > from && time < to;
}

export function orderedRange(
  start: Date,
  end: Date,
): { start: Date; end: Date } {
  return compareDay(end, start) < 0
    ? { start: startOfDay(end), end: startOfDay(start) }
    : { start: startOfDay(start), end: startOfDay(end) };
}

function matchesDisabledList(
  date: Date,
  matcher: DisabledDateMatcher,
): boolean {
  if (Array.isArray(matcher)) {
    return matcher.some((item) => isValidDate(item) && isSameDay(item, date));
  }
  return matcher(startOfDay(date));
}

export function isDateDisabled(
  date: Date,
  constraints: DateConstraints,
  options?: { byTime?: boolean },
): boolean {
  if (options?.byTime) {
    if (constraints.minDate && date.getTime() < constraints.minDate.getTime()) {
      return true;
    }
    if (constraints.maxDate && date.getTime() > constraints.maxDate.getTime()) {
      return true;
    }
  } else {
    const day = startOfDay(date).getTime();
    if (
      constraints.minDate &&
      day < startOfDay(constraints.minDate).getTime()
    ) {
      return true;
    }
    if (
      constraints.maxDate &&
      day > startOfDay(constraints.maxDate).getTime()
    ) {
      return true;
    }
  }
  if (!constraints.disabledDates) return false;
  return matchesDisabledList(date, constraints.disabledDates);
}

export function isMonthDisabled(
  month: Date,
  constraints: DateConstraints,
): boolean {
  const start = startOfMonth(month);
  const end = endOfMonth(month);
  if (constraints.minDate && end < startOfDay(constraints.minDate)) return true;
  if (constraints.maxDate && start > startOfDay(constraints.maxDate))
    return true;
  if (!constraints.disabledDates) return false;
  for (let day = 1; day <= end.getDate(); day += 1) {
    const cursor = new Date(start.getFullYear(), start.getMonth(), day);
    if (!isDateDisabled(cursor, constraints)) return false;
  }
  return true;
}

export function isYearDisabled(
  year: number,
  constraints: DateConstraints,
): boolean {
  const start = new Date(year, 0, 1);
  const end = new Date(year, 11, 31);
  if (constraints.minDate && end < startOfDay(constraints.minDate)) return true;
  if (constraints.maxDate && start > startOfDay(constraints.maxDate))
    return true;
  if (!constraints.disabledDates) return false;
  for (let month = 0; month < 12; month += 1) {
    if (!isMonthDisabled(new Date(year, month, 1), constraints)) return false;
  }
  return true;
}

export type TimeSlot = { hours: number; minutes: number; label: string };

export function timeSlots(stepMinutes = 30): TimeSlot[] {
  const step = Math.min(60, Math.max(1, stepMinutes));
  const slots: TimeSlot[] = [];
  for (let cursor = 0; cursor < 24 * 60; cursor += step) {
    const hours = Math.floor(cursor / 60);
    const minutes = cursor % 60;
    const probe = new Date(2026, 0, 1, hours, minutes, 0, 0);
    slots.push({ hours, minutes, label: formatTimeLabel(probe) });
  }
  return slots;
}

export function weekdayLabels(locale: string, weekStartsOn: 0 | 1): string[] {
  const monday = new Date(2026, 0, 5);
  const start = addDays(monday, weekStartsOn === 0 ? -1 : 0);
  return Array.from({ length: 7 }, (_, index) =>
    new Intl.DateTimeFormat(locale, { weekday: "short" }).format(
      addDays(start, index),
    ),
  );
}

export function monthLabel(
  date: Date,
  locale: string,
  width: "long" | "short" = "long",
): string {
  return new Intl.DateTimeFormat(locale, {
    month: width,
    year: "numeric",
  }).format(date);
}

export function monthNames(locale: string): string[] {
  return Array.from({ length: 12 }, (_, month) =>
    new Intl.DateTimeFormat(locale, { month: "short" }).format(
      new Date(2026, month, 1),
    ),
  );
}

export function dayAriaLabel(date: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(date);
}

/** Twelve years beginning at the decade that contains `anchorYear`. */
export function decadeYears(anchorYear: number): number[] {
  const start = Math.floor(anchorYear / 10) * 10;
  return Array.from({ length: 12 }, (_, index) => start + index);
}

export function withTime(date: Date, hours: number, minutes: number): Date {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    hours,
    minutes,
    0,
    0,
  );
}

export function hiddenDateValue(
  date: Date | null,
  view: CalendarView,
  withTime: boolean,
): string {
  if (!isValidDate(date)) return "";
  if (view === "year") return String(date.getFullYear());
  if (view === "month")
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}`;
  if (withTime) {
    return `${isoDate(date)}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }
  return isoDate(date);
}

export function chunk<T>(items: T[], size: number): T[][] {
  const rows: T[][] = [];
  for (let index = 0; index < items.length; index += size) {
    rows.push(items.slice(index, index + size));
  }
  return rows;
}

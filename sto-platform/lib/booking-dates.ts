import type { BookingRules } from "./types";

export interface BookableDay {
  /** "2026-12-15" — используется как value и для сравнения. */
  iso: string;
  /** "Пн, 15 дек" — для отображения клиенту. */
  label: string;
}

/**
 * Список дат, доступных для записи, начиная с сегодня — пропускает
 * выходные дни СТО (booking.workDays). Пересчитывается от текущей даты
 * при каждом вызове, поэтому всегда актуален.
 */
export function listBookableDays(rules: BookingRules, now: Date = new Date()): BookableDay[] {
  const days: BookableDay[] = [];
  for (let offset = 0; days.length < rules.daysAhead && offset < rules.daysAhead * 2; offset++) {
    const date = new Date(now);
    date.setDate(date.getDate() + offset);
    if (!rules.workDays.includes(date.getDay())) continue;
    days.push({
      iso: toIsoDate(date),
      label: date.toLocaleDateString("ru-RU", { weekday: "short", day: "numeric", month: "short" }),
    });
  }
  return days;
}

export function toIsoDate(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Проверяет, что дата входит в список разрешённых для записи (не в прошлом, рабочий день, в пределах daysAhead). */
export function isBookableDate(iso: string, rules: BookingRules, now: Date = new Date()): boolean {
  return listBookableDays(rules, now).some((d) => d.iso === iso);
}

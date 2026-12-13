import type { BookingStatus } from "@/lib/types";

export const STATUS_LABELS: Record<BookingStatus, string> = {
  new: "Новая",
  confirmed: "Подтверждена",
  in_progress: "В работе",
  waiting_parts: "Встала (ждёт)",
  done: "Выполнена",
  cancelled: "Отменена",
};

export const STATUS_ORDER: BookingStatus[] = ["new", "confirmed", "in_progress", "waiting_parts", "done", "cancelled"];

export const STATUS_COLOR_VARS: Record<BookingStatus, { bg: string; fg: string }> = {
  new: { bg: "var(--color-accent-soft)", fg: "var(--color-accent)" },
  confirmed: { bg: "var(--color-accent-soft)", fg: "var(--color-accent)" },
  in_progress: { bg: "var(--color-success-soft)", fg: "var(--color-success)" },
  waiting_parts: { bg: "var(--color-warning-soft)", fg: "var(--color-warning)" },
  done: { bg: "var(--color-success-soft)", fg: "var(--color-success)" },
  cancelled: { bg: "var(--color-danger-soft)", fg: "var(--color-danger)" },
};

export function statusLabel(status: string): string {
  return STATUS_LABELS[status as BookingStatus] ?? status;
}

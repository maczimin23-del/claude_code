"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { updateBookingStatus } from "@/lib/actions/bookings-admin";
import { STATUS_ORDER, statusLabel } from "@/lib/bookingStatus";
import type { BookingStatus } from "@/lib/types";
import type { BookingRow } from "@/lib/actions/bookings-admin";

export function BookingDetailForm({ booking }: { booking: BookingRow }) {
  const router = useRouter();
  const [status, setStatus] = useState<BookingStatus>(booking.status as BookingStatus);
  const [statusReason, setStatusReason] = useState(booking.statusReason ?? "");
  const [notes, setNotes] = useState(booking.notes ?? "");
  const [finalPrice, setFinalPrice] = useState(booking.finalPrice != null ? String(booking.finalPrice) : "");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const needsReason = status === "waiting_parts" || status === "cancelled";

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    await updateBookingStatus(booking.id, {
      status,
      statusReason: needsReason ? statusReason : "",
      notes,
      finalPrice: finalPrice.trim() ? Number(finalPrice) : undefined,
    });
    setSaving(false);
    setSaved(true);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="mt-5 space-y-4 rounded-2xl bg-[var(--color-surface)] p-4 ring-1 ring-[var(--color-border)]">
      <div>
        <p className="mb-1.5 text-sm font-semibold">Статус</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {STATUS_ORDER.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatus(s)}
              className={`rounded-xl p-2.5 text-center text-xs font-semibold ring-1 ${
                status === s
                  ? "bg-[var(--color-accent)] text-[var(--color-accent-fg)] ring-[var(--color-accent)]"
                  : "bg-[var(--color-surface-muted)] ring-[var(--color-border)]"
              }`}
            >
              {statusLabel(s)}
            </button>
          ))}
        </div>
      </div>

      {needsReason && (
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">
            Причина {status === "waiting_parts" ? "простоя" : "отмены"}
          </span>
          <input
            type="text"
            value={statusReason}
            onChange={(e) => setStatusReason(e.target.value)}
            placeholder={status === "waiting_parts" ? "Например: ждём тормозные колодки" : "Например: клиент отменил"}
            className="w-full rounded-xl bg-[var(--color-surface-muted)] p-3 text-sm ring-1 ring-[var(--color-border)] outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
          />
        </label>
      )}

      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold">
          Заметки <span className="font-normal text-[var(--color-fg-muted)]">(для мастеров/себя — что нужно, что сделано)</span>
        </span>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          className="w-full resize-none rounded-xl bg-[var(--color-surface-muted)] p-3 text-sm ring-1 ring-[var(--color-border)] outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
        />
      </label>

      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold">
          Итоговая сумма, ₸ <span className="font-normal text-[var(--color-fg-muted)]">(факт — для выручки; если пусто, считается по нижней вилке)</span>
        </span>
        <input
          type="number"
          value={finalPrice}
          onChange={(e) => setFinalPrice(e.target.value)}
          placeholder={`${booking.priceMin}`}
          className="w-full rounded-xl bg-[var(--color-surface-muted)] p-3 text-sm ring-1 ring-[var(--color-border)] outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
        />
      </label>

      <button
        type="submit"
        disabled={saving}
        className="flex w-full items-center justify-center rounded-2xl bg-[var(--color-accent)] px-5 py-3 font-semibold text-[var(--color-accent-fg)] disabled:opacity-60"
      >
        {saving ? "Сохраняем…" : saved ? "Сохранено ✓" : "Сохранить"}
      </button>
    </form>
  );
}

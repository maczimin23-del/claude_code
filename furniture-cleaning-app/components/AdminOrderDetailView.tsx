"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronLeft } from "lucide-react";
import { pricingConfig } from "@/config/pricing";
import { formatPrice } from "@/lib/format";
import { getSnapshotAddOnLabels, getSnapshotConditionLabel, getSnapshotFurnitureLabel } from "@/lib/orderText";
import { updateOrderAdmin, type AdminOrderDetail } from "@/lib/actions/orders";
import { useLocale } from "@/lib/i18n/LocaleContext";
import type { OrderStatus } from "@/lib/i18n/translations";

const STATUSES: OrderStatus[] = ["new", "confirmed", "in_progress", "done", "cancelled"];

function toLocalInputValue(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function fromLocalInputValue(value: string): string | null {
  if (!value) return null;
  return new Date(value).toISOString();
}

export function AdminOrderDetailView({ order }: { order: AdminOrderDetail | null }) {
  const { t } = useLocale();
  const [status, setStatus] = useState<OrderStatus>(order?.status ?? "new");
  const [finalPrice, setFinalPrice] = useState(order?.finalPrice != null ? String(order.finalPrice) : "");
  const [scheduledAt, setScheduledAt] = useState(toLocalInputValue(order?.scheduledAt ?? null));
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!order) {
    return (
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
        <p className="text-sm text-[var(--color-fg-muted)]">{t.status.notFoundHint}</p>
        <Link href="/admin/dashboard" className="rounded-full bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--color-accent-fg)]">
          {t.admin.backToList}
        </Link>
      </div>
    );
  }

  async function handleSave() {
    if (!order) return;
    setSaving(true);
    setError(null);
    setSaved(false);
    const parsedPrice = finalPrice.trim() === "" ? null : Number.parseInt(finalPrice, 10);
    const result = await updateOrderAdmin({
      publicToken: order.publicToken,
      status,
      finalPrice: parsedPrice != null && Number.isFinite(parsedPrice) && parsedPrice > 0 ? parsedPrice : null,
      scheduledAt: fromLocalInputValue(scheduledAt),
    });
    setSaving(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-1 flex-col px-4 pt-[max(1.5rem,env(safe-area-inset-top,0px))] pb-6">
      <div className="flex items-center gap-3 pb-4">
        <Link href="/admin/dashboard" className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-surface-muted)]">
          <ChevronLeft size={18} />
        </Link>
        <h1 className="font-display text-xl font-bold">{t.admin.orderDetailTitle}</h1>
      </div>

      <div className="space-y-4">
        <div className="rounded-2xl bg-[var(--color-surface)] p-4 ring-1 ring-[var(--color-border)]">
          <p className="text-sm font-semibold text-[var(--color-fg-muted)]">{t.admin.contactTitle}</p>
          <p className="mt-1 font-semibold">{order.contactName}</p>
          <p className="text-sm">{order.contactPhone}</p>
          {order.address && <p className="mt-1 text-sm text-[var(--color-fg-muted)]">{order.address}</p>}
          {order.comment && <p className="mt-1 text-sm text-[var(--color-fg-muted)]">{order.comment}</p>}
          {(order.preferredDate || order.preferredTimeSlot) && (
            <p className="mt-2 rounded-xl bg-[var(--color-accent-soft)] p-2 text-xs font-semibold text-[var(--color-accent)]">
              {t.admin.preferredLabel}:{" "}
              {order.preferredDate && new Date(order.preferredDate).toLocaleDateString("ru-RU", { day: "numeric", month: "long" })}
              {order.preferredDate && order.preferredTimeSlot && ", "}
              {order.preferredTimeSlot && t.admin.preferredSlotLabels[order.preferredTimeSlot]}
            </p>
          )}
          <p className="mt-2 text-xs text-[var(--color-fg-muted)]">
            {t.admin.createdAtLabel}: {new Date(order.createdAt).toLocaleString("ru-RU")}
          </p>
        </div>

        <div className="rounded-2xl bg-[var(--color-surface)] p-4 ring-1 ring-[var(--color-border)]">
          <p className="mb-2 text-sm font-semibold text-[var(--color-fg-muted)]">{t.admin.itemsTitle}</p>
          <ul className="space-y-2 text-sm">
            {order.items.items.map((item, index) => {
              const addOnLabels = getSnapshotAddOnLabels(item, t);
              return (
                <li key={index} className="border-b border-[var(--color-border)] pb-2 last:border-0 last:pb-0">
                  <p className="font-medium">{getSnapshotFurnitureLabel(item, t)}</p>
                  <p className="text-[var(--color-fg-muted)]">{getSnapshotConditionLabel(item, t)}</p>
                  {addOnLabels.length > 0 && <p className="text-[var(--color-fg-muted)]">+ {addOnLabels.join(", ")}</p>}
                </li>
              );
            })}
          </ul>
          <div className="mt-2 flex justify-between text-sm">
            <span className="text-[var(--color-fg-muted)]">{t.admin.estimateLabel}</span>
            <span className="font-semibold tabular-nums">{formatPrice(order.estimateTotal, pricingConfig.currency)}</span>
          </div>
        </div>

        <div className="rounded-2xl bg-[var(--color-surface)] p-4 ring-1 ring-[var(--color-border)]">
          <p className="mb-2 text-sm font-semibold text-[var(--color-fg-muted)]">{t.admin.photosTitle}</p>
          {order.photos.length === 0 ? (
            <p className="text-sm text-[var(--color-fg-muted)]">{t.admin.noPhotos}</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {order.photos.map((photo, index) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={index}
                  src={photo}
                  alt=""
                  className="h-20 w-20 rounded-xl object-cover ring-1 ring-[var(--color-border)]"
                />
              ))}
            </div>
          )}
        </div>

        <div className="space-y-3 rounded-2xl bg-[var(--color-surface)] p-4 ring-1 ring-[var(--color-border)]">
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold">{t.admin.statusLabel}</span>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as OrderStatus)}
              className="w-full rounded-xl bg-[var(--color-surface-muted)] p-3 text-sm outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {t.admin.statusLabels[s]}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold">{t.admin.finalPriceLabel}</span>
            <input
              type="number"
              inputMode="numeric"
              value={finalPrice}
              onChange={(e) => setFinalPrice(e.target.value)}
              placeholder={t.admin.finalPricePlaceholder}
              className="w-full rounded-xl bg-[var(--color-surface-muted)] p-3 text-sm outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold">{t.admin.scheduledAtLabel}</span>
            <input
              type="datetime-local"
              value={scheduledAt}
              onChange={(e) => setScheduledAt(e.target.value)}
              className="w-full rounded-xl bg-[var(--color-surface-muted)] p-3 text-sm outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            />
          </label>

          {error && <p className="rounded-xl bg-[var(--color-danger-soft)] p-3 text-sm text-[var(--color-danger)]">{error}</p>}

          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="flex w-full items-center justify-center rounded-2xl bg-[var(--color-accent)] px-5 py-3.5 font-semibold text-[var(--color-accent-fg)] disabled:opacity-60"
          >
            {saving ? t.admin.saving : saved ? t.admin.saved : t.admin.saveButton}
          </button>
        </div>
      </div>
    </div>
  );
}

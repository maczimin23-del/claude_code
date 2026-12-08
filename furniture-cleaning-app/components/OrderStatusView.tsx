"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Check, Copy, MessageCircle, Repeat } from "lucide-react";
import { pricingConfig } from "@/config/pricing";
import { snapshotToCartItems } from "@/lib/calculate";
import { replaceStoredCart } from "@/lib/cart";
import { copyToClipboard } from "@/lib/clipboard";
import { formatPrice } from "@/lib/format";
import { getSnapshotAddOnLabels, getSnapshotConditionLabel, getSnapshotFurnitureLabel } from "@/lib/orderText";
import { buildOrderMessage, buildWhatsAppLink } from "@/lib/whatsapp";
import { useLocale } from "@/lib/i18n/LocaleContext";
import type { OrderStatus } from "@/lib/i18n/translations";
import type { OrderItemsSnapshot, PreferredTimeSlot } from "@/lib/types";

export interface OrderStatusData {
  publicToken: string;
  status: OrderStatus;
  items: OrderItemsSnapshot;
  estimateTotal: number;
  finalPrice: number | null;
  scheduledAt: string | null;
  preferredDate: string | null;
  preferredTimeSlot: PreferredTimeSlot | null;
  contactName: string;
  contactPhone: string;
  photoCount: number;
}

const STATUS_COLOR: Record<OrderStatus, string> = {
  new: "bg-[var(--color-warning-soft)] text-[var(--color-warning)]",
  confirmed: "bg-[var(--color-accent-soft)] text-[var(--color-accent)]",
  in_progress: "bg-[var(--color-accent-soft)] text-[var(--color-accent)]",
  done: "bg-[var(--color-success-soft)] text-[var(--color-success)]",
  cancelled: "bg-[var(--color-danger-soft)] text-[var(--color-danger)]",
};

function formatDateTime(iso: string, locale: string): string {
  try {
    return new Date(iso).toLocaleString(locale === "kk" ? "kk-KZ" : "ru-RU", {
      day: "numeric",
      month: "long",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

function formatDate(iso: string, locale: string): string {
  try {
    return new Date(iso).toLocaleDateString(locale === "kk" ? "kk-KZ" : "ru-RU", {
      day: "numeric",
      month: "long",
    });
  } catch {
    return iso;
  }
}

const FINISHED_STATUSES: OrderStatus[] = ["done", "cancelled"];

export function OrderStatusView({ order }: { order: OrderStatusData | null }) {
  const { t, locale } = useLocale();
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [pageUrl, setPageUrl] = useState<string | undefined>(undefined);

  // window.location — только после монтирования, иначе разметка ссылки
  // на сервере и при гидратации не совпадёт.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    setPageUrl(window.location.href);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  if (!order) {
    return (
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-1 flex-col items-center justify-center gap-2 px-6 text-center">
        <p className="font-display text-lg font-semibold">{t.status.notFoundTitle}</p>
        <p className="text-sm text-[var(--color-fg-muted)]">{t.status.notFoundHint}</p>
      </div>
    );
  }

  const whatsappMessage = buildOrderMessage(
    {
      items: [],
      rawTotal: order.items.rawTotal,
      roundedTotal: order.items.roundedTotal,
      minOrderApplied: order.items.minOrderApplied,
      total: order.estimateTotal,
    },
    pricingConfig,
    t,
    pageUrl,
  );
  const whatsappLink = buildWhatsAppLink(pricingConfig.whatsappNumber, whatsappMessage);

  async function handleCopyLink() {
    const ok = await copyToClipboard(window.location.href);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  }

  function handleRepeatOrder() {
    if (!order) return;
    replaceStoredCart(snapshotToCartItems(order.items.items));
    router.push("/cart");
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-1 flex-col px-4 pt-[max(1.75rem,env(safe-area-inset-top,0px))] pb-6">
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
        <p className="text-sm text-[var(--color-fg-muted)]">{t.status.orderNumberLabel}</p>
        <h1 className="font-display text-xl font-bold">#{order.publicToken.slice(0, 8).toUpperCase()}</h1>
        <span className={`mt-2 inline-flex rounded-full px-3 py-1 text-sm font-semibold ${STATUS_COLOR[order.status]}`}>
          {t.status.statusLabels[order.status]}
        </span>
        <p className="mt-2 text-sm text-[var(--color-fg-muted)]">{t.status.statusHints[order.status]}</p>
      </motion.div>

      <div className="space-y-3 rounded-3xl bg-[var(--color-surface)] p-4 ring-1 ring-[var(--color-border)]">
        <p className="text-sm font-semibold text-[var(--color-fg-muted)]">{t.status.itemsTitle}</p>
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

        {order.finalPrice != null ? (
          <div className="flex items-center justify-between rounded-2xl bg-[var(--color-success-soft)] p-3">
            <span className="text-sm font-semibold text-[var(--color-success)]">{t.status.finalPriceLabel}</span>
            <span className="font-display text-lg font-bold tabular-nums text-[var(--color-success)]">
              {formatPrice(order.finalPrice, pricingConfig.currency)}
            </span>
          </div>
        ) : (
          <div className="flex items-center justify-between rounded-2xl bg-[var(--color-surface-muted)] p-3">
            <span className="text-sm text-[var(--color-fg-muted)]">{t.status.estimateLabel}</span>
            <span className="font-semibold tabular-nums">{formatPrice(order.estimateTotal, pricingConfig.currency)}</span>
          </div>
        )}
        {order.finalPrice == null && <p className="text-xs text-[var(--color-fg-muted)]">{t.status.estimateNote}</p>}

        {order.scheduledAt && (
          <div className="flex items-center justify-between rounded-2xl bg-[var(--color-accent-soft)] p-3">
            <span className="text-sm font-semibold text-[var(--color-accent)]">{t.status.scheduledAtLabel}</span>
            <span className="font-semibold text-[var(--color-accent)]">{formatDateTime(order.scheduledAt, locale)}</span>
          </div>
        )}

        {!order.scheduledAt && (order.preferredDate || order.preferredTimeSlot) && (
          <div className="flex items-center justify-between rounded-2xl bg-[var(--color-surface-muted)] p-3">
            <span className="text-sm text-[var(--color-fg-muted)]">{t.status.preferredLabel}</span>
            <span className="text-right text-sm font-semibold">
              {order.preferredDate && formatDate(order.preferredDate, locale)}
              {order.preferredDate && order.preferredTimeSlot && ", "}
              {order.preferredTimeSlot && t.status.preferredSlotLabels[order.preferredTimeSlot]}
            </span>
          </div>
        )}

        {!order.finalPrice && !order.scheduledAt && (
          <p className="rounded-2xl bg-[var(--color-warning-soft)] p-3 text-sm text-[var(--color-warning)]">
            {t.status.waitingConfirmation}
          </p>
        )}
      </div>

      {FINISHED_STATUSES.includes(order.status) && (
        <div className="mt-4 rounded-3xl bg-[var(--color-surface)] p-4 ring-1 ring-[var(--color-border)]">
          <button
            type="button"
            onClick={handleRepeatOrder}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-[var(--color-accent-fg)]"
          >
            <Repeat size={16} />
            {t.status.repeatOrderButton}
          </button>
          <p className="mt-2 text-center text-xs text-[var(--color-fg-muted)]">{t.status.repeatOrderHint}</p>
        </div>
      )}

      <div className="mt-4 space-y-2">
        {whatsappLink ? (
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 py-3.5 font-semibold text-white"
          >
            <MessageCircle size={18} />
            {t.status.whatsappButton}
          </a>
        ) : (
          <p className="rounded-xl bg-[var(--color-warning-soft)] p-3 text-center text-xs text-[var(--color-warning)]">
            {t.common.missingNumber}
          </p>
        )}
        <button
          type="button"
          onClick={handleCopyLink}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--color-surface-muted)] px-5 py-3 text-sm font-semibold"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? t.status.copied : t.status.copyLink}
        </button>
      </div>
    </div>
  );
}

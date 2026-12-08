"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Inbox } from "lucide-react";
import { pricingConfig } from "@/config/pricing";
import { formatPrice } from "@/lib/format";
import { staggerContainer, fadeUp } from "@/lib/motion";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { LogoutButton } from "@/components/LogoutButton";
import type { AdminOrderListItem } from "@/lib/actions/orders";
import type { OrderStatus } from "@/lib/i18n/translations";

const STATUS_COLOR: Record<OrderStatus, string> = {
  new: "bg-[var(--color-warning-soft)] text-[var(--color-warning)]",
  confirmed: "bg-[var(--color-accent-soft)] text-[var(--color-accent)]",
  in_progress: "bg-[var(--color-accent-soft)] text-[var(--color-accent)]",
  done: "bg-[var(--color-success-soft)] text-[var(--color-success)]",
  cancelled: "bg-[var(--color-danger-soft)] text-[var(--color-danger)]",
};

const STATUSES: OrderStatus[] = ["new", "confirmed", "in_progress", "done", "cancelled"];

export function AdminOrderList({ orders }: { orders: AdminOrderListItem[] }) {
  const { t } = useLocale();
  const [filter, setFilter] = useState<OrderStatus | "all">("all");

  const filtered = useMemo(
    () => (filter === "all" ? orders : orders.filter((o) => o.status === filter)),
    [orders, filter],
  );

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-1 flex-col px-4 pt-[max(1.5rem,env(safe-area-inset-top,0px))] pb-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="font-display text-xl font-bold">{t.admin.dashboardTitle}</h1>
        <LogoutButton />
      </div>

      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm font-semibold ${
            filter === "all" ? "bg-[var(--color-accent)] text-[var(--color-accent-fg)]" : "bg-[var(--color-surface-muted)]"
          }`}
        >
          {t.admin.filterAll}
        </button>
        {STATUSES.map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setFilter(status)}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm font-semibold ${
              filter === status ? "bg-[var(--color-accent)] text-[var(--color-accent-fg)]" : "bg-[var(--color-surface-muted)]"
            }`}
          >
            {t.admin.statusLabels[status]}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-3 py-16 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-surface-muted)] text-[var(--color-fg-muted)]">
            <Inbox size={26} />
          </span>
          <p className="text-sm text-[var(--color-fg-muted)]">{t.admin.ordersEmpty}</p>
        </div>
      ) : (
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-2.5">
          {filtered.map((order) => (
            <motion.div key={order.publicToken} variants={fadeUp}>
              <Link
                href={`/admin/dashboard/${order.publicToken}`}
                className="block rounded-2xl bg-[var(--color-surface)] p-4 ring-1 ring-[var(--color-border)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold">{order.contactName}</p>
                    <p className="text-sm text-[var(--color-fg-muted)]">{order.contactPhone}</p>
                  </div>
                  <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${STATUS_COLOR[order.status]}`}>
                    {t.admin.statusLabels[order.status]}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between text-sm">
                  <span className="text-[var(--color-fg-muted)]">
                    {order.itemsSummaryCount} · {new Date(order.createdAt).toLocaleDateString("ru-RU")}
                  </span>
                  <span className="font-semibold tabular-nums">
                    {formatPrice(order.finalPrice ?? order.estimateTotal, pricingConfig.currency)}
                  </span>
                </div>
                {(order.preferredDate || order.preferredTimeSlot) && (
                  <p className="mt-1.5 text-xs font-semibold text-[var(--color-accent)]">
                    {t.admin.preferredLabel}:{" "}
                    {order.preferredDate &&
                      new Date(order.preferredDate).toLocaleDateString("ru-RU", { day: "numeric", month: "long" })}
                    {order.preferredDate && order.preferredTimeSlot && ", "}
                    {order.preferredTimeSlot && t.admin.preferredSlotLabels[order.preferredTimeSlot]}
                  </p>
                )}
              </Link>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}

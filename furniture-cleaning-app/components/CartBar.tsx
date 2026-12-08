"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ShoppingBag } from "lucide-react";
import { formatPrice } from "@/lib/format";
import { useLocale } from "@/lib/i18n/LocaleContext";
import type { CartBreakdown } from "@/lib/types";

export function CartBar({ breakdown, currency }: { breakdown: CartBreakdown; currency: string }) {
  const { t } = useLocale();
  const itemCount = breakdown.items.length;

  return (
    <AnimatePresence>
      {itemCount > 0 && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 36 }}
          className="sticky bottom-0 z-20 border-t border-[var(--color-border)] bg-[var(--color-surface)]/95 px-4 py-3 backdrop-blur"
          style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom, 0px))" }}
        >
          <Link
            href="/cart"
            className="flex items-center justify-between gap-3 rounded-2xl bg-[var(--color-accent)] px-4 py-3.5 text-[var(--color-accent-fg)]"
          >
            <span className="flex items-center gap-2 font-semibold">
              <ShoppingBag size={18} />
              {t.cart.itemsCount(itemCount)}
            </span>
            <span className="flex items-center gap-2 font-semibold tabular-nums">
              {formatPrice(breakdown.total, currency)}
              <span aria-hidden>→</span>
            </span>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

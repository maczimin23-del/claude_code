"use client";

import Link from "next/link";
import { useMemo } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ShoppingBag } from "lucide-react";
import { pricingConfig } from "@/config/pricing";
import { calculateCart } from "@/lib/calculate";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { staggerContainer, fadeUp } from "@/lib/motion";
import { CartItemRow } from "@/components/CartItemRow";
import { useLocale } from "@/lib/i18n/LocaleContext";

export default function CartPage() {
  const { t } = useLocale();
  const { items, hydrated, updateItem, removeItem } = useCart();
  const breakdown = useMemo(() => calculateCart(items, pricingConfig), [items]);

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-1 flex-col px-4 pt-[max(1.5rem,env(safe-area-inset-top,0px))] pb-4">
      <div className="flex items-center gap-3 pb-4">
        <Link href="/" className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-surface-muted)]">
          <ChevronLeft size={18} />
        </Link>
        <h1 className="font-display text-xl font-bold">{t.cart.title}</h1>
      </div>

      {hydrated && items.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-3 py-16 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-surface-muted)] text-[var(--color-fg-muted)]">
            <ShoppingBag size={26} />
          </span>
          <p className="font-display text-lg font-semibold">{t.cart.empty}</p>
          <p className="text-sm text-[var(--color-fg-muted)]">{t.cart.emptyHint}</p>
          <Link href="/" className="mt-2 rounded-full bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--color-accent-fg)]">
            {t.cart.continueShopping}
          </Link>
        </div>
      ) : (
        <>
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="flex-1 space-y-3">
            {breakdown.items.map((itemBreakdown) => {
              const item = items.find((i) => i.cartItemId === itemBreakdown.cartItemId);
              if (!item) return null;
              return (
                <motion.div key={item.cartItemId} variants={fadeUp}>
                  <CartItemRow
                    item={item}
                    breakdown={itemBreakdown}
                    onChange={(patch) => updateItem(item.cartItemId, patch)}
                    onRemove={() => removeItem(item.cartItemId)}
                  />
                </motion.div>
              );
            })}
          </motion.div>

          {items.length > 0 && (
            <div className="sticky bottom-0 mt-4 space-y-3 border-t border-[var(--color-border)] bg-[var(--color-bg)] pt-4" style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}>
              <div className="space-y-1 text-sm text-[var(--color-fg-muted)]">
                <div className="flex justify-between">
                  <span>{t.cart.subtotal}</span>
                  <span className="tabular-nums">{formatPrice(breakdown.roundedTotal, pricingConfig.currency)}</span>
                </div>
                {breakdown.minOrderApplied && (
                  <div className="flex justify-between text-[var(--color-warning)]">
                    <span>
                      {t.cart.minOrderLabel} ({t.cart.minOrderApplied})
                    </span>
                    <span className="tabular-nums">{formatPrice(pricingConfig.minOrderPrice, pricingConfig.currency)}</span>
                  </div>
                )}
                <div className="flex justify-between font-display text-base font-bold text-[var(--color-fg)]">
                  <span>{t.cart.total}</span>
                  <span className="tabular-nums">{formatPrice(breakdown.total, pricingConfig.currency)}</span>
                </div>
              </div>
              <Link
                href="/checkout"
                className="flex w-full items-center justify-center rounded-2xl bg-[var(--color-accent)] px-5 py-3.5 text-center font-semibold text-[var(--color-accent-fg)]"
              >
                {t.cart.goToCheckout}
              </Link>
              <Link href="/" className="block text-center text-sm font-medium text-[var(--color-fg-muted)]">
                {t.cart.continueShopping}
              </Link>
            </div>
          )}
        </>
      )}
    </div>
  );
}

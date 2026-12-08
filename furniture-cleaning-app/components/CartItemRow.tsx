"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Trash2 } from "lucide-react";
import { pricingConfig } from "@/config/pricing";
import { FURNITURE_ART } from "@/components/illustrations/FurnitureArt";
import { ItemConfigurator } from "@/components/ItemConfigurator";
import { formatPrice } from "@/lib/format";
import { getAddOnLabels, getConditionLabel, getFurnitureLabel } from "@/lib/orderText";
import { useLocale } from "@/lib/i18n/LocaleContext";
import type { CartItem, ItemBreakdown } from "@/lib/types";

interface CartItemRowProps {
  item: CartItem;
  breakdown: ItemBreakdown;
  onChange: (patch: Partial<CartItem>) => void;
  onRemove: () => void;
}

export function CartItemRow({ item, breakdown, onChange, onRemove }: CartItemRowProps) {
  const { t } = useLocale();
  const [editing, setEditing] = useState(false);
  const Art = FURNITURE_ART[breakdown.furnitureType.id];
  const addOnLabels = getAddOnLabels(breakdown, t);

  return (
    <motion.div layout className="overflow-hidden rounded-3xl bg-[var(--color-surface)] ring-1 ring-[var(--color-border)]">
      <div className="flex items-start gap-3 p-4">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
          {Art ? <Art className="h-9 w-9" /> : null}
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display font-semibold">{getFurnitureLabel(breakdown, t)}</p>
          <p className="text-sm text-[var(--color-fg-muted)]">{getConditionLabel(breakdown, t)}</p>
          {addOnLabels.length > 0 && <p className="text-sm text-[var(--color-fg-muted)]">+ {addOnLabels.join(", ")}</p>}
        </div>
        <div className="flex shrink-0 flex-col items-end gap-2">
          <span className="font-semibold tabular-nums">{formatPrice(breakdown.lineTotal, pricingConfig.currency)}</span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setEditing((v) => !v)}
              aria-label={t.cart.edit}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-surface-muted)] text-[var(--color-fg-muted)]"
            >
              <motion.span animate={{ rotate: editing ? 180 : 0 }}>
                <ChevronDown size={16} />
              </motion.span>
            </button>
            <button
              type="button"
              onClick={onRemove}
              aria-label={t.cart.remove}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-danger-soft)] text-[var(--color-danger)]"
            >
              <Trash2 size={15} />
            </button>
          </div>
        </div>
      </div>
      <AnimatePresence initial={false}>
        {editing && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="space-y-4 border-t border-[var(--color-border)] p-4">
              <ItemConfigurator furnitureType={breakdown.furnitureType} value={item} onChange={onChange} />
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="w-full rounded-2xl bg-[var(--color-surface-muted)] px-5 py-3 font-semibold"
              >
                {t.cart.done}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

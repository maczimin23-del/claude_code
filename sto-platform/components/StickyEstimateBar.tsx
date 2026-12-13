"use client";

import { AnimatePresence, motion } from "motion/react";
import { formatMinutes } from "@/lib/calculate";
import { formatPriceRange } from "@/lib/format";
import type { PriceEstimate } from "@/lib/types";

export function StickyEstimateBar({
  estimate,
  currency,
  onContinue,
}: {
  estimate: PriceEstimate;
  currency: string;
  onContinue: () => void;
}) {
  return (
    <AnimatePresence>
      {estimate.priceMax > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
          className="sticky bottom-0 z-30 -mx-4 border-t border-[var(--color-border)] bg-[var(--color-surface)]/95 px-4 py-3 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border"
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs text-[var(--color-fg-muted)]">Ориентировочно, ~{formatMinutes(estimate.minutes)}</p>
              <AnimatePresence mode="wait">
                <motion.p
                  key={`${estimate.priceMin}-${estimate.priceMax}`}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="font-display text-lg font-bold tabular-nums"
                >
                  {formatPriceRange(estimate.priceMin, estimate.priceMax, currency)}
                </motion.p>
              </AnimatePresence>
            </div>
            <button
              type="button"
              onClick={onContinue}
              className="shrink-0 rounded-full bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--color-accent-fg)] transition-transform hover:scale-[1.03] active:scale-[0.97]"
            >
              К записи
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

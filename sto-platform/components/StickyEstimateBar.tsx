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
  if (estimate.priceMax === 0) return null;

  return (
    <div className="sticky bottom-0 z-30 -mx-4 border-t border-[var(--color-border)] bg-[var(--color-surface)]/95 px-4 py-3 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs text-[var(--color-fg-muted)]">Ориентировочно, ~{formatMinutes(estimate.minutes)}</p>
          <p className="font-display text-lg font-bold tabular-nums">
            {formatPriceRange(estimate.priceMin, estimate.priceMax, currency)}
          </p>
        </div>
        <button
          type="button"
          onClick={onContinue}
          className="shrink-0 rounded-full bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--color-accent-fg)]"
        >
          К записи
        </button>
      </div>
    </div>
  );
}

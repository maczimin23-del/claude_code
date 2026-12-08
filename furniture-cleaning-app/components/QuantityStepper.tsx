"use client";

import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleContext";

interface QuantityStepperProps {
  value: number;
  min: number;
  max: number;
  unitLabel: string;
  onChange: (next: number) => void;
}

/**
 * Степпер количества с крупными кнопками (40px — удобная тап-зона на
 * телефоне) вместо текстового поля ввода: на мобильном проще нажать
 * +/-, чем открывать клавиатуру ради одной цифры.
 */
export function QuantityStepper({ value, min, max, unitLabel, onChange }: QuantityStepperProps) {
  const { t } = useLocale();
  const canDecrease = value > min;
  const canIncrease = value < max;

  return (
    <div className="flex items-center justify-between rounded-2xl bg-[var(--color-surface-muted)] p-3">
      <span className="text-sm font-medium text-[var(--color-fg-muted)]">{unitLabel}</span>
      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label={t.quantity.decrease}
          disabled={!canDecrease}
          onClick={() => onChange(value - 1)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-surface)] text-[var(--color-fg-muted)] transition-colors enabled:hover:opacity-80 disabled:opacity-30"
        >
          <Minus size={16} strokeWidth={2.5} />
        </button>
        <span className="relative w-6 text-center text-lg font-semibold tabular-nums">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={value}
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -8, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="block"
            >
              {value}
            </motion.span>
          </AnimatePresence>
        </span>
        <button
          type="button"
          aria-label={t.quantity.increase}
          disabled={!canIncrease}
          onClick={() => onChange(value + 1)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-accent)] text-[var(--color-accent-fg)] transition-colors enabled:hover:opacity-90 disabled:opacity-30"
        >
          <Plus size={16} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}

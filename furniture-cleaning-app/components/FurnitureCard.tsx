"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Check } from "lucide-react";
import { pricingConfig } from "@/config/pricing";
import { calculateItem, createCartItem } from "@/lib/calculate";
import { formatPrice } from "@/lib/format";
import { FURNITURE_ART } from "@/components/illustrations/FurnitureArt";
import { ItemConfigurator } from "@/components/ItemConfigurator";
import { useLocale } from "@/lib/i18n/LocaleContext";
import type { CartItem, FurnitureType } from "@/lib/types";

interface FurnitureCardProps {
  furnitureType: FurnitureType;
  expanded: boolean;
  onToggleExpand: () => void;
  onAdd: (item: CartItem) => void;
}

export function FurnitureCard({ furnitureType, expanded, onToggleExpand, onAdd }: FurnitureCardProps) {
  const { t } = useLocale();
  const headingId = useId();
  const Art = FURNITURE_ART[furnitureType.id];

  const [draft, setDraft] = useState<CartItem>(() => createCartItem(furnitureType, pricingConfig, "draft"));
  const [justAdded, setJustAdded] = useState(false);
  const [mounted, setMounted] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const breakdown = useMemo(() => calculateItem(draft, pricingConfig), [draft]);
  const typeLabel = t.furnitureTypes[furnitureType.id]?.label ?? furnitureType.id;

  /* eslint-disable react-hooks/set-state-in-effect -- createPortal needs document, only available post-mount */
  useEffect(() => {
    setMounted(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  // При разворачивании карточки — подскроллить её к верху, чтобы сразу
  // было видно настройки, не ища их ниже по странице.
  useEffect(() => {
    if (expanded) {
      const id = window.setTimeout(() => {
        cardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
      return () => window.clearTimeout(id);
    }
  }, [expanded]);

  function handleAdd() {
    onAdd({ ...draft, cartItemId: crypto.randomUUID() });
    setJustAdded(true);
    setDraft(createCartItem(furnitureType, pricingConfig, "draft"));
    window.setTimeout(() => setJustAdded(false), 1600);
    onToggleExpand();
  }

  return (
    <motion.div
      ref={cardRef}
      layout
      className="overflow-hidden rounded-3xl bg-[var(--color-surface)] ring-1 ring-[var(--color-border)] scroll-mt-4"
    >
      <button
        type="button"
        onClick={onToggleExpand}
        aria-expanded={expanded}
        aria-controls={headingId}
        className="flex w-full items-center gap-4 p-4 text-left"
      >
        <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
          {Art ? <Art className="h-11 w-11" /> : null}
        </span>
        <span className="flex-1">
          <span className="block font-display text-base font-semibold">{typeLabel}</span>
          <span className="block text-sm text-[var(--color-fg-muted)]">
            {furnitureType.unit === "size"
              ? furnitureType.sizes?.map((s) => t.sizes[s.id]?.label).join(" / ")
              : formatPrice(furnitureType.pricePerUnit ?? 0, pricingConfig.currency) +
                " / " +
                (furnitureType.unit === "seat" ? t.quantity.seats : t.quantity.pieces).toLowerCase()}
          </span>
        </span>
        <AnimatePresence mode="wait" initial={false}>
          {justAdded ? (
            <motion.span
              key="added"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.6, opacity: 0 }}
              className="flex items-center gap-1 rounded-full bg-[var(--color-success-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--color-success)]"
            >
              <Check size={14} /> {t.cart.added}
            </motion.span>
          ) : (
            <motion.span key="chevron" animate={{ rotate: expanded ? 180 : 0 }} className="text-[var(--color-fg-muted)]">
              <ChevronDown size={20} />
            </motion.span>
          )}
        </AnimatePresence>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            id={headingId}
            key="panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="space-y-4 border-t border-[var(--color-border)] p-4 pb-24">
              <ItemConfigurator
                furnitureType={furnitureType}
                value={draft}
                onChange={(patch) => setDraft((d) => ({ ...d, ...patch }))}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {expanded && mounted
        ? createPortal(
            <AnimatePresence>
              <motion.div
                key="floating-add"
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 80, opacity: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 36 }}
                className="fixed inset-x-0 bottom-0 z-30 mx-auto w-full max-w-md border-t border-[var(--color-border)] bg-[var(--color-surface)]/95 px-4 py-3 backdrop-blur"
                style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom, 0px))" }}
              >
                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex w-full items-center justify-between rounded-2xl bg-[var(--color-accent)] px-5 py-3.5 font-semibold text-[var(--color-accent-fg)] transition-opacity active:opacity-90"
                >
                  <span>{t.cart.addButton}</span>
                  <span className="tabular-nums">{formatPrice(breakdown.lineTotal, pricingConfig.currency)}</span>
                </button>
              </motion.div>
            </AnimatePresence>,
            document.body,
          )
        : null}
    </motion.div>
  );
}

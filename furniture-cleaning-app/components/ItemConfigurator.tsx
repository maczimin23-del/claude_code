"use client";

import { pricingConfig } from "@/config/pricing";
import { formatPrice } from "@/lib/format";
import { QuantityStepper } from "@/components/QuantityStepper";
import { useLocale } from "@/lib/i18n/LocaleContext";
import type { CartItem, FurnitureType } from "@/lib/types";

interface ItemConfiguratorProps {
  furnitureType: FurnitureType;
  value: CartItem;
  onChange: (patch: Partial<CartItem>) => void;
}

/** Общий редактор позиции (размер/количество, состояние, доп. услуги) —
 * используется и при добавлении мебели в каталоге, и при редактировании
 * уже добавленной позиции в корзине, чтобы логика и вёрстка не расходились. */
export function ItemConfigurator({ furnitureType, value, onChange }: ItemConfiguratorProps) {
  const { t } = useLocale();

  return (
    <div className="space-y-4">
      {furnitureType.unit === "size" ? (
        <div className="flex flex-wrap gap-2">
          {furnitureType.sizes?.map((size) => {
            const active = value.sizeId === size.id;
            return (
              <button
                key={size.id}
                type="button"
                onClick={() => onChange({ sizeId: size.id })}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active ? "bg-[var(--color-accent)] text-[var(--color-accent-fg)]" : "bg-[var(--color-surface-muted)] text-[var(--color-fg-muted)]"
                }`}
              >
                {t.sizes[size.id]?.label ?? size.id}
              </button>
            );
          })}
        </div>
      ) : (
        <QuantityStepper
          value={value.quantity}
          min={furnitureType.minQuantity}
          max={furnitureType.maxQuantity}
          unitLabel={furnitureType.unit === "seat" ? t.quantity.seats : t.quantity.pieces}
          onChange={(next) => onChange({ quantity: next })}
        />
      )}

      <div>
        <p className="mb-2 text-sm font-semibold text-[var(--color-fg-muted)]">{t.steps.condition}</p>
        <div className="grid grid-cols-2 gap-2">
          {pricingConfig.conditionLevels.map((condition) => {
            const active = value.conditionId === condition.id;
            return (
              <button
                key={condition.id}
                type="button"
                onClick={() => onChange({ conditionId: condition.id })}
                className={`rounded-xl p-2.5 text-left text-sm transition-colors ${
                  active ? "bg-[var(--color-accent-soft)] ring-1 ring-[var(--color-accent)]" : "bg-[var(--color-surface-muted)]"
                }`}
              >
                <span className="block font-medium">{t.conditions[condition.id]?.label ?? condition.id}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold text-[var(--color-fg-muted)]">{t.steps.addOns}</p>
        <div className="space-y-2">
          {pricingConfig.addOns.map((addOn) => {
            const active = value.addOnIds.includes(addOn.id);
            return (
              <label
                key={addOn.id}
                className={`flex cursor-pointer items-center justify-between rounded-xl p-2.5 text-sm transition-colors ${
                  active ? "bg-[var(--color-accent-soft)] ring-1 ring-[var(--color-accent)]" : "bg-[var(--color-surface-muted)]"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={active}
                    onChange={() =>
                      onChange({
                        addOnIds: active ? value.addOnIds.filter((id) => id !== addOn.id) : [...value.addOnIds, addOn.id],
                      })
                    }
                    className="h-4 w-4 accent-[var(--color-accent)]"
                  />
                  {t.addOns[addOn.id]?.label ?? addOn.id}
                </span>
                <span className="text-[var(--color-fg-muted)]">+{formatPrice(addOn.pricePerUnit, pricingConfig.currency)}</span>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
}

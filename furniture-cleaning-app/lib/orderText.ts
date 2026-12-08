import { pricingConfig } from "@/config/pricing";
import type { Dictionary } from "./i18n/translations";
import type { ItemBreakdown, OrderItemSnapshot } from "./types";

/**
 * Подписи по разбивке одной позиции корзины — используются и в UI
 * (корзина, смета, статус заявки), и в тексте заявки для WhatsApp, чтобы
 * формулировки не могли разойтись между тем, что видит клиент, и тем, что
 * уходит мастеру.
 */
export function getFurnitureLabel(item: ItemBreakdown, t: Dictionary): string {
  const typeLabel = t.furnitureTypes[item.furnitureType.id]?.label ?? item.furnitureType.id;

  if (item.furnitureType.unit === "size") {
    const sizeLabel = item.size ? (t.sizes[item.size.id]?.label ?? item.size.id) : "";
    return sizeLabel ? `${typeLabel}, ${sizeLabel}` : typeLabel;
  }

  return `${typeLabel} × ${item.quantity}`;
}

export function getConditionLabel(item: ItemBreakdown, t: Dictionary): string {
  return t.conditions[item.condition.id]?.label ?? item.condition.id;
}

export function getAddOnLabels(item: ItemBreakdown, t: Dictionary): string[] {
  return item.addOns.map((addOn) => t.addOns[addOn.id]?.label ?? addOn.id);
}

/**
 * То же самое, но по "замороженному" снимку позиции заказа (хранится в
 * базе) — ищет тип мебели в текущем config/pricing.ts только чтобы узнать
 * unit/sizes для форматирования подписи; цены при этом не пересчитываются.
 */
export function getSnapshotFurnitureLabel(item: OrderItemSnapshot, t: Dictionary): string {
  const furnitureType = pricingConfig.furnitureTypes.find((f) => f.id === item.furnitureTypeId);
  const typeLabel = t.furnitureTypes[item.furnitureTypeId]?.label ?? item.furnitureTypeId;

  if (furnitureType?.unit === "size" || item.sizeId) {
    const sizeLabel = item.sizeId ? (t.sizes[item.sizeId]?.label ?? item.sizeId) : "";
    return sizeLabel ? `${typeLabel}, ${sizeLabel}` : typeLabel;
  }

  return `${typeLabel} × ${item.quantity}`;
}

export function getSnapshotConditionLabel(item: OrderItemSnapshot, t: Dictionary): string {
  return t.conditions[item.conditionId]?.label ?? item.conditionId;
}

export function getSnapshotAddOnLabels(item: OrderItemSnapshot, t: Dictionary): string[] {
  return item.addOnIds.map((id) => t.addOns[id]?.label ?? id);
}

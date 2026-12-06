import type { Dictionary } from '../i18n/translations'
import type { OrderBreakdown } from '../types'

/**
 * Подписи по текущей разбивке заказа — используются и в смете на экране,
 * и в тексте заявки для WhatsApp, чтобы формулировки не могли разойтись
 * между тем, что видит клиент, и тем, что уходит мастеру.
 */
export function getFurnitureLabel(breakdown: OrderBreakdown, t: Dictionary): string {
  const typeLabel = t.furnitureTypes[breakdown.furnitureType.id]?.label ?? breakdown.furnitureType.id

  if (breakdown.furnitureType.unit === 'size') {
    const sizeLabel = breakdown.size ? (t.sizes[breakdown.size.id]?.label ?? breakdown.size.id) : ''
    return sizeLabel ? `${typeLabel}, ${sizeLabel}` : typeLabel
  }

  return `${typeLabel} × ${breakdown.quantity}`
}

export function getConditionLabel(breakdown: OrderBreakdown, t: Dictionary): string {
  return t.conditions[breakdown.condition.id]?.label ?? breakdown.condition.id
}

export function getAddOnLabels(breakdown: OrderBreakdown, t: Dictionary): string[] {
  return breakdown.addOns.map((addOn) => t.addOns[addOn.id]?.label ?? addOn.id)
}

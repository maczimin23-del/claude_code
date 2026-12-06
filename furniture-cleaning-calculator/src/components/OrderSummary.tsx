import { ChevronDown } from 'lucide-react'
import type { OrderBreakdown } from '../types'
import { formatPrice } from '../lib/format'

interface OrderSummaryProps {
  breakdown: OrderBreakdown
  currency: string
}

/**
 * Смета закреплена снизу экрана (sticky) и приподнята над контентом
 * тенью, чтобы на телефоне итог был виден всегда, даже когда
 * пользователь скроллит карточки выбора выше — единственное место,
 * где заметно обновление цены в реальном времени без скролла обратно.
 */
export function OrderSummary({ breakdown, currency }: OrderSummaryProps) {
  const furnitureLabel =
    breakdown.furnitureType.unit === 'size'
      ? `${breakdown.furnitureType.label}, ${breakdown.size?.label ?? ''}`
      : `${breakdown.furnitureType.label} × ${breakdown.quantity}`

  return (
    <div className="sticky bottom-0 rounded-t-3xl bg-white/95 shadow-[0_-12px_40px_-12px_rgba(15,23,42,0.25)] ring-1 ring-slate-900/5 backdrop-blur">
      <details className="group px-4 pt-3">
        <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium text-slate-500 [&::-webkit-details-marker]:hidden">
          Детали расчёта
          <ChevronDown size={16} className="transition-transform group-open:rotate-180" />
        </summary>
        <dl className="mt-2 space-y-1.5 text-sm text-slate-600">
          <div className="flex justify-between">
            <dt>{furnitureLabel}</dt>
            <dd className="tabular-nums">{formatPrice(breakdown.baseSubtotal, currency)}</dd>
          </div>
          {breakdown.condition.multiplier !== 1 && (
            <div className="flex justify-between">
              <dt>{breakdown.condition.label}</dt>
              <dd className="tabular-nums">
                +{formatPrice(breakdown.afterConditionSubtotal - breakdown.baseSubtotal, currency)}
              </dd>
            </div>
          )}
          {breakdown.addOns.map((addOn) => (
            <div key={addOn.id} className="flex justify-between">
              <dt>{addOn.label}</dt>
              <dd className="tabular-nums">+{formatPrice(addOn.total, currency)}</dd>
            </div>
          ))}
          {breakdown.minOrderApplied && (
            <div className="flex justify-between font-medium text-amber-600">
              <dt>Минимальная сумма заказа</dt>
              <dd>применена</dd>
            </div>
          )}
        </dl>
      </details>

      <div className="flex items-center justify-between px-4 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <span className="font-medium text-slate-900">Итого</span>
        <span className="text-2xl font-bold tracking-tight text-emerald-600 tabular-nums">
          {formatPrice(breakdown.total, currency)}
        </span>
      </div>
    </div>
  )
}

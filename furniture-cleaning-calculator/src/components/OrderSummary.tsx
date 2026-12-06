import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { useLocale } from '../i18n/LocaleContext'
import { formatPrice } from '../lib/format'
import type { OrderBreakdown } from '../types'
import { AnimatedNumber } from './AnimatedNumber'

interface OrderSummaryProps {
  breakdown: OrderBreakdown
  currency: string
}

/**
 * Смета закреплена снизу экрана (sticky) и приподнята над контентом
 * тенью, чтобы на телефоне итог был виден всегда, даже когда
 * пользователь скроллит карточки выбора выше. Детали расчёта разворачиваются
 * через анимацию высоты (а не нативный <details>), чтобы раскрытие не было
 * резким прыжком — так понятнее, что это один и тот же блок, а не новый экран.
 */
export function OrderSummary({ breakdown, currency }: OrderSummaryProps) {
  const { t } = useLocale()
  const [detailsOpen, setDetailsOpen] = useState(false)

  const furnitureLabel =
    breakdown.furnitureType.unit === 'size'
      ? `${t.furnitureTypes[breakdown.furnitureType.id]?.label ?? breakdown.furnitureType.id}, ${
          breakdown.size ? (t.sizes[breakdown.size.id]?.label ?? breakdown.size.id) : ''
        }`
      : `${t.furnitureTypes[breakdown.furnitureType.id]?.label ?? breakdown.furnitureType.id} × ${breakdown.quantity}`

  return (
    <div className="sticky bottom-0 rounded-t-3xl bg-white/95 shadow-[0_-12px_40px_-12px_rgba(15,23,42,0.25)] ring-1 ring-slate-900/5 backdrop-blur">
      <button
        type="button"
        onClick={() => setDetailsOpen((open) => !open)}
        className="flex w-full items-center justify-between px-4 pt-3 text-sm font-medium text-slate-500"
      >
        {t.summary.details}
        <motion.span animate={{ rotate: detailsOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown size={16} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {detailsOpen && (
          <motion.div
            key="details"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden px-4"
          >
            <dl className="mt-2 space-y-1.5 pb-1 text-sm text-slate-600">
              <div className="flex justify-between">
                <dt>{furnitureLabel}</dt>
                <dd className="tabular-nums">{formatPrice(breakdown.baseSubtotal, currency)}</dd>
              </div>
              {breakdown.condition.multiplier !== 1 && (
                <div className="flex justify-between">
                  <dt>{t.conditions[breakdown.condition.id]?.label ?? breakdown.condition.id}</dt>
                  <dd className="tabular-nums">
                    +
                    {formatPrice(
                      breakdown.afterConditionSubtotal - breakdown.baseSubtotal,
                      currency,
                    )}
                  </dd>
                </div>
              )}
              <AnimatePresence initial={false}>
                {breakdown.addOns.map((addOn) => (
                  <motion.div
                    key={addOn.id}
                    layout
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex justify-between overflow-hidden"
                  >
                    <dt>{t.addOns[addOn.id]?.label ?? addOn.id}</dt>
                    <dd className="tabular-nums">+{formatPrice(addOn.total, currency)}</dd>
                  </motion.div>
                ))}
              </AnimatePresence>
              {breakdown.minOrderApplied && (
                <div className="flex justify-between font-medium text-amber-600">
                  <dt>{t.summary.minOrderLabel}</dt>
                  <dd>{t.summary.minOrderApplied}</dd>
                </div>
              )}
            </dl>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center justify-between px-4 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <span className="font-medium text-slate-900">{t.summary.total}</span>
        <span className="text-2xl font-bold tracking-tight text-emerald-600 tabular-nums">
          <AnimatedNumber value={breakdown.total} /> {currency}
        </span>
      </div>
    </div>
  )
}

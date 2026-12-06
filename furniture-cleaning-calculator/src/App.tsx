import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import { AddOnsStep } from './components/AddOnsStep'
import { ConditionStep } from './components/ConditionStep'
import { FurnitureStep } from './components/FurnitureStep'
import { LanguageSwitch } from './components/LanguageSwitch'
import { OrderSummary } from './components/OrderSummary'
import { pricingConfig } from './config/pricing'
import { useLocale } from './i18n/LocaleContext'
import { calculateOrder, createDefaultSelection } from './lib/calculate'
import type { CalculatorSelection, PricingConfig } from './types'

function App() {
  const config = pricingConfig

  // Пустой furnitureTypes/conditionLevels — это ошибка конфигурации при
  // адаптации под нового клиента (не пользовательский ввод), но без этой
  // проверки calculateOrder() упадёт на несуществующем furnitureTypes[0].
  // Лучше понятное сообщение для разработчика, чем белый экран.
  if (config.furnitureTypes.length === 0 || config.conditionLevels.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6 text-center text-sm text-slate-500">
        Ошибка конфигурации: в config/pricing.ts должен быть хотя бы один
        элемент в furnitureTypes и conditionLevels.
      </div>
    )
  }

  return <Calculator config={config} />
}

function Calculator({ config }: { config: PricingConfig }) {
  const { t } = useLocale()
  const [selection, setSelection] = useState<CalculatorSelection>(() =>
    createDefaultSelection(config),
  )

  const breakdown = useMemo(() => calculateOrder(selection, config), [selection, config])
  const selectedType = breakdown.furnitureType

  function handleSelectType(id: string) {
    const nextType = config.furnitureTypes.find((type) => type.id === id)
    if (!nextType) return
    setSelection((prev) => ({
      ...prev,
      furnitureTypeId: id,
      quantity: nextType.defaultQuantity,
      sizeId: nextType.sizes?.[0]?.id,
    }))
  }

  function handleQuantityChange(quantity: number) {
    setSelection((prev) => ({ ...prev, quantity }))
  }

  function handleSizeChange(sizeId: string) {
    setSelection((prev) => ({ ...prev, sizeId }))
  }

  function handleConditionChange(conditionId: string) {
    setSelection((prev) => ({ ...prev, conditionId }))
  }

  function handleAddOnToggle(addOnId: string) {
    setSelection((prev) => ({
      ...prev,
      addOnIds: prev.addOnIds.includes(addOnId)
        ? prev.addOnIds.filter((id) => id !== addOnId)
        : [...prev.addOnIds, addOnId],
    }))
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col bg-slate-50">
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="relative overflow-hidden rounded-b-3xl bg-gradient-to-br from-indigo-700 via-indigo-600 to-blue-600 px-4 pt-8 pb-7 text-white shadow-lg shadow-indigo-900/20"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/10 blur-2xl"
        />
        <div className="relative flex items-start justify-between">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
            <Sparkles size={20} />
          </span>
          <LanguageSwitch />
        </div>
        <h1 className="relative mt-3 text-xl font-bold tracking-tight">{config.businessName}</h1>
        <p className="relative mt-1 text-sm text-indigo-100">{t.header.subtitle}</p>
      </motion.header>

      <main className="flex-1 space-y-5 px-4 pt-5 pb-4">
        <FurnitureStep
          config={config}
          selection={selection}
          selectedType={selectedType}
          onSelectType={handleSelectType}
          onQuantityChange={handleQuantityChange}
          onSizeChange={handleSizeChange}
        />
        <ConditionStep
          conditions={config.conditionLevels}
          selectedId={selection.conditionId}
          onSelect={handleConditionChange}
        />
        <AddOnsStep
          addOns={config.addOns}
          selectedIds={selection.addOnIds}
          onToggle={handleAddOnToggle}
        />
      </main>

      <OrderSummary breakdown={breakdown} config={config} />
    </div>
  )
}

export default App

import { Sparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import { AddOnsStep } from './components/AddOnsStep'
import { ConditionStep } from './components/ConditionStep'
import { FurnitureStep } from './components/FurnitureStep'
import { OrderSummary } from './components/OrderSummary'
import { pricingConfig } from './config/pricing'
import { calculateOrder, createDefaultSelection } from './lib/calculate'
import type { CalculatorSelection } from './types'

function App() {
  const config = pricingConfig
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
      <header className="rounded-b-3xl bg-gradient-to-br from-indigo-600 to-violet-600 px-4 pt-8 pb-7 text-white shadow-lg">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
          <Sparkles size={20} />
        </span>
        <h1 className="mt-3 text-xl font-bold tracking-tight">{config.businessName}</h1>
        <p className="mt-1 text-sm text-white/80">
          Выберите мебель и состояние — расчёт обновится сразу.
        </p>
      </header>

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

      <OrderSummary breakdown={breakdown} currency={config.currency} />
    </div>
  )
}

export default App

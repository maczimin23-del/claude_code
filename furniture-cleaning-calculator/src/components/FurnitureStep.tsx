import { motion } from 'framer-motion'
import { Armchair, BedDouble, RockingChair, Sofa } from 'lucide-react'
import type { ReactNode } from 'react'
import { useLocale } from '../i18n/LocaleContext'
import { staggerContainer } from '../lib/motion'
import type { CalculatorSelection, FurnitureType, PricingConfig } from '../types'
import { QuantityStepper } from './QuantityStepper'
import { SelectableCard } from './SelectableCard'
import { StepHeading } from './StepHeading'

// Иконка — чисто оформительская деталь UI, поэтому мэппинг живёт здесь,
// а не в config/pricing.ts: бизнес-конфиг не должен знать про React/иконки.
const FURNITURE_ICONS: Record<string, ReactNode> = {
  sofa_straight: <Sofa size={20} />,
  sofa_corner: <Sofa size={20} />,
  armchair: <Armchair size={20} />,
  chair: <RockingChair size={20} />,
  mattress: <BedDouble size={20} />,
}

interface FurnitureStepProps {
  config: PricingConfig
  selection: CalculatorSelection
  selectedType: FurnitureType
  onSelectType: (id: string) => void
  onQuantityChange: (quantity: number) => void
  onSizeChange: (sizeId: string) => void
}

export function FurnitureStep({
  config,
  selection,
  selectedType,
  onSelectType,
  onQuantityChange,
  onSizeChange,
}: FurnitureStepProps) {
  const { t } = useLocale()

  return (
    <section>
      <StepHeading step={1} title={t.steps.furniture} />
      <motion.div
        className="grid grid-cols-2 gap-2.5"
        role="radiogroup"
        aria-label="Тип мебели"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {config.furnitureTypes.map((type) => (
          <SelectableCard
            key={type.id}
            layout="column"
            selected={type.id === selectedType.id}
            onSelect={() => onSelectType(type.id)}
            title={t.furnitureTypes[type.id]?.label ?? type.id}
            icon={FURNITURE_ICONS[type.id] ?? <Sofa size={20} />}
          />
        ))}
      </motion.div>

      <motion.div layout className="mt-2.5">
        {selectedType.unit === 'size' ? (
          <motion.div
            className="grid grid-cols-3 gap-2.5"
            role="radiogroup"
            aria-label="Размер матраса"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {(selectedType.sizes ?? []).map((size) => (
              <SelectableCard
                key={size.id}
                layout="column"
                selected={size.id === selection.sizeId}
                onSelect={() => onSizeChange(size.id)}
                title={t.sizes[size.id]?.label ?? size.id}
              />
            ))}
          </motion.div>
        ) : (
          <QuantityStepper
            value={selection.quantity}
            min={selectedType.minQuantity}
            max={selectedType.maxQuantity}
            unitLabel={selectedType.unit === 'seat' ? t.quantity.seats : t.quantity.pieces}
            onChange={onQuantityChange}
          />
        )}
      </motion.div>
    </section>
  )
}

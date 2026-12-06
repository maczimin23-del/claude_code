import { Droplets, PawPrint, Sparkles, Wind } from 'lucide-react'
import type { ReactNode } from 'react'
import type { ConditionLevel } from '../types'
import { SelectableCard } from './SelectableCard'
import { StepHeading } from './StepHeading'

const CONDITION_ICONS: Record<string, ReactNode> = {
  normal: <Sparkles size={18} />,
  heavy_stains: <Droplets size={18} />,
  pet_hair: <PawPrint size={18} />,
  odor: <Wind size={18} />,
}

interface ConditionStepProps {
  conditions: ConditionLevel[]
  selectedId: string
  onSelect: (id: string) => void
}

export function ConditionStep({ conditions, selectedId, onSelect }: ConditionStepProps) {
  return (
    <section>
      <StepHeading step={2} title="Состояние мебели" />
      <div className="flex flex-col gap-2" role="radiogroup" aria-label="Состояние мебели">
        {conditions.map((condition) => (
          <SelectableCard
            key={condition.id}
            variant="radio"
            selected={condition.id === selectedId}
            onSelect={() => onSelect(condition.id)}
            title={condition.label}
            description={condition.description}
            icon={CONDITION_ICONS[condition.id] ?? <Sparkles size={18} />}
          />
        ))}
      </div>
    </section>
  )
}

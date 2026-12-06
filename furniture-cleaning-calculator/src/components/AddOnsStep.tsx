import { ShieldCheck, SprayCan, Zap } from 'lucide-react'
import type { ReactNode } from 'react'
import type { AddOnOption } from '../types'
import { SelectableCard } from './SelectableCard'
import { StepHeading } from './StepHeading'

const ADD_ON_ICONS: Record<string, ReactNode> = {
  stain_protection: <ShieldCheck size={18} />,
  deep_odor_removal: <SprayCan size={18} />,
  express: <Zap size={18} />,
}

interface AddOnsStepProps {
  addOns: AddOnOption[]
  selectedIds: string[]
  onToggle: (id: string) => void
}

export function AddOnsStep({ addOns, selectedIds, onToggle }: AddOnsStepProps) {
  if (addOns.length === 0) return null

  return (
    <section>
      <StepHeading step={3} title="Доп. услуги" />
      <div className="flex flex-col gap-2">
        {addOns.map((addOn) => (
          <SelectableCard
            key={addOn.id}
            variant="checkbox"
            selected={selectedIds.includes(addOn.id)}
            onSelect={() => onToggle(addOn.id)}
            title={addOn.label}
            description={addOn.description}
            icon={ADD_ON_ICONS[addOn.id] ?? <ShieldCheck size={18} />}
          />
        ))}
      </div>
    </section>
  )
}

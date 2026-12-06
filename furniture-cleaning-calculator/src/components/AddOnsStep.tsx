import { motion } from 'framer-motion'
import { ShieldCheck, SprayCan, Zap } from 'lucide-react'
import type { ReactNode } from 'react'
import { useLocale } from '../i18n/LocaleContext'
import { staggerContainer } from '../lib/motion'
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
  const { t } = useLocale()

  if (addOns.length === 0) return null

  return (
    <section>
      <StepHeading step={3} title={t.steps.addOns} />
      <motion.div
        className="flex flex-col gap-2"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {addOns.map((addOn) => (
          <SelectableCard
            key={addOn.id}
            variant="checkbox"
            selected={selectedIds.includes(addOn.id)}
            onSelect={() => onToggle(addOn.id)}
            title={t.addOns[addOn.id]?.label ?? addOn.id}
            description={t.addOns[addOn.id]?.description}
            icon={ADD_ON_ICONS[addOn.id] ?? <ShieldCheck size={18} />}
          />
        ))}
      </motion.div>
    </section>
  )
}

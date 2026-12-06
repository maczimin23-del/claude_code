import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import type { ReactNode } from 'react'
import { fadeUp } from '../lib/motion'

interface SelectableCardProps {
  selected: boolean
  onSelect: () => void
  title: string
  description?: string
  icon?: ReactNode
  /** 'radio' — одиночный выбор (состояние), 'checkbox' — множественный (доп. услуги). */
  variant?: 'radio' | 'checkbox'
  /** 'row' — иконка слева, текст справа (нужен описание); 'column' — иконка сверху по центру (компактная сетка, без описания). */
  layout?: 'row' | 'column'
}

/**
 * Карточка-кнопка под выбор пальцем на телефоне: весь прямоугольник —
 * тап-зона. Выбранное состояние подчёркнуто цветной рамкой-кольцом +
 * заливкой иконки + галочкой, а не просто сменой цвета бордера — так
 * разница между "выбрано"/"не выбрано" считывается с одного взгляда.
 *
 * `variants={fadeUp}` без собственных initial/animate — анимация входа
 * управляется родительским staggerContainer (framer-motion прокидывает
 * это через контекст), поэтому карточки в списке появляются по очереди.
 */
export function SelectableCard({
  selected,
  onSelect,
  title,
  description,
  icon,
  variant = 'radio',
  layout = 'row',
}: SelectableCardProps) {
  const isColumn = layout === 'column'

  return (
    <motion.button
      type="button"
      role={variant === 'radio' ? 'radio' : 'checkbox'}
      aria-checked={selected}
      onClick={onSelect}
      layout
      variants={fadeUp}
      whileTap={{ scale: 0.96 }}
      transition={{ layout: { duration: 0.2, ease: 'easeOut' } }}
      className={`relative flex w-full rounded-2xl p-3.5 text-left ring-1 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 ${
        isColumn ? 'flex-col items-center gap-2 text-center' : 'items-start gap-3'
      } ${
        selected
          ? 'bg-indigo-50 shadow-sm shadow-indigo-900/10 ring-2 ring-indigo-600'
          : 'bg-white shadow-sm ring-1 ring-slate-200 hover:ring-indigo-300'
      }`}
    >
      {icon && (
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
            selected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400'
          }`}
        >
          {icon}
        </span>
      )}
      <span className={isColumn ? 'min-w-0' : 'min-w-0 flex-1 pt-0.5'}>
        <span className="block text-sm leading-snug font-medium text-slate-900">{title}</span>
        {description && (
          <span className="mt-0.5 block text-xs leading-snug text-slate-500">{description}</span>
        )}
      </span>
      <AnimatePresence>
        {selected && !isColumn && (
          <motion.span
            key="check"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 25 }}
            className="absolute top-3 right-3 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-white"
          >
            <Check size={12} strokeWidth={3} />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  )
}

interface StepHeadingProps {
  step: number
  title: string
}

/** Номер шага в цветном кружке — упрощает сканирование длинной формы на телефоне. */
export function StepHeading({ step, title }: StepHeadingProps) {
  return (
    <div className="mb-3 flex items-center gap-2.5">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
        {step}
      </span>
      <h2 className="text-base font-semibold text-slate-900">{title}</h2>
    </div>
  )
}

import { motion } from 'framer-motion'
import { useLocale } from '../i18n/LocaleContext'
import { locales, localeLabels } from '../i18n/translations'

/**
 * Переключатель языка с бегущим индикатором (shared layout animation):
 * вместо того чтобы просто перекрашивать активную кнопку, белая "таблетка"
 * физически едет к выбранному языку — такой микро-переход считывается
 * как единый интерфейс, а не два независимых состояния.
 */
export function LanguageSwitch() {
  const { locale, setLocale } = useLocale()

  return (
    <div className="inline-flex rounded-full bg-white/15 p-1" role="radiogroup" aria-label="Язык">
      {locales.map((option) => (
        <button
          key={option}
          type="button"
          role="radio"
          aria-checked={option === locale}
          onClick={() => setLocale(option)}
          className="relative rounded-full px-3 py-1 text-xs font-semibold"
        >
          {option === locale && (
            <motion.span
              layoutId="locale-pill"
              className="absolute inset-0 rounded-full bg-white"
              transition={{ type: 'spring', stiffness: 500, damping: 35 }}
            />
          )}
          <span className={`relative z-10 ${option === locale ? 'text-indigo-700' : 'text-white'}`}>
            {localeLabels[option]}
          </span>
        </button>
      ))}
    </div>
  )
}
